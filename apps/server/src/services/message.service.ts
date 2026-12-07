import {prisma} from "../../lib/prisma";
import type {CreateMessageInput} from "../types/create-message-input.type";
import {mapPrismaToMessage} from "../mappers/message.mapper";
import type {DeleteResponse, Message} from "@knigolub/shared";
import {MESSAGES_LIMIT} from "../constants/const";
import {getAbsoluteAvatarUrl} from "../utils/url.utils";
import {MESSAGE_SELECT} from "../selects/message.select";
import type {UpdateMessageInput} from "../types/update-message-input.type";
import {ForbiddenError} from "../errors/forbidden.error";
import type {DeleteMessageInput} from "../types/delete-message-input.type";

export class MessageService {
    /**
     * Создаёт сообщение.
     *
     * @param input - Данные для создания сообщения.
     * @param input.userId - ID пользователя (из JWT).
     * @param input.text - Текст сообщения.
     * @returns Сообщение с данными автора
     */
    public async createMessage(input: CreateMessageInput): Promise<Message> {
        const prismaMessage = await prisma.message.create({
            data: {
                text: input.text,
                userId: input.userId,
                replyToId: input.replyToId,
                mentions: {
                    create: input.mentions.map((mention) => ({
                        tag: mention.tag,
                        user: {connect: {id: mention.userId}},
                    })),
                },
            },
            select: MESSAGE_SELECT,
        });

        const message = mapPrismaToMessage(prismaMessage);
        message.author.avatarUrl = getAbsoluteAvatarUrl(message.author.avatarUrl);
        return message;
    }

    /**
     * Получает сообщения.
     *
     * @returns Список сообщений.
     */
    public async getMessages(): Promise<Message[]> {
        const prismaMessages = await prisma.message.findMany({
            orderBy: {
                createdAt: "desc",
            },
            take: MESSAGES_LIMIT,
            select: MESSAGE_SELECT,
        });
        return prismaMessages
            .reverse()
            .map((message) => mapPrismaToMessage(message));
    }

    /**
     * Обновляет сообщение.
     *
     * @param input - Данные для обновления сообщения.
     * @param input.userId - ID пользователя (из JWT).
     * @param input.messageId - ID сообщения.
     * @param input.text - Текст сообщения.
     * @param input.mentions - Массив с упоминаниями.
     * @returns Обновлённое сообщение
     */
    public async updateMessage(input: UpdateMessageInput): Promise<Message> {
        const existMessage = await prisma.message.findUniqueOrThrow({
            where: {id: input.messageId},
            select: {userId: true},
        });

        if (existMessage.userId !== input.userId) {
            throw new ForbiddenError("Редактировать сообщение может только автор");
        }

        const prismaMessage = await prisma.message.update({
            where: {id: input.messageId},
            data: {
                text: input.text,
                mentions: {
                    deleteMany: {},
                    create: input.mentions.map((mention) => ({
                        tag: mention.tag,
                        user: {connect: {id: mention.userId}},
                    })),
                },
            },
            select: MESSAGE_SELECT,
        });

        return mapPrismaToMessage(prismaMessage);
    }

  /**
   * Удаляет сообщение.
   *
   * @param input - Данные для удаления сообщения.
   * @param input.messageId - ID сообщения.
   * @param input.userId - ID автора сообщения.
   * @returns ID удалённого сообщения
   */
  public async deleteMessage(input: DeleteMessageInput): Promise<DeleteResponse> {
        const existMessage = await prisma.message.findUniqueOrThrow({
            where: {id: input.messageId},
        });

        if (existMessage.userId !== input.userId) {
            throw new ForbiddenError('Удалить сообщение может только автор')
        }

        return await prisma.message.delete({
            where: {id: input.messageId},
            select: {
                id: true
            }
        });
    }
}
