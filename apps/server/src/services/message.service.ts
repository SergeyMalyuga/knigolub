import {prisma} from "../../lib/prisma";
import type {CreateMessageInput} from "../types/create-message-input.type";
import {mapPrismaToMessage} from "../mappers/message.mapper";
import type {DeleteMessageResponse, Message} from "@knigolub/shared";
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
     * Помечает сообщение удалённым: мягкое удаление с информатором.
     *
     * Строка остаётся в базе, чтобы ответы сохранили контекст цитаты.
     * Текст очищается, упоминания снимаются, проставляется deletedAt;
     * клиенты отображают такое сообщение заглушкой «Сообщение удалено»,
     * а цитаты, ссылающиеся на него, — заглушкой в превью.
     *
     * @param input - Данные для удаления сообщения.
     * @param input.messageId - ID сообщения.
     * @param input.userId - ID автора, проверяемый против авторства строки.
     * @throws ForbiddenError - Если пользователь не является автором сообщения.
     * @throws NotFoundError - Если сообщение не найдено.
     * @returns Идентификатор сообщения и время проставления информатора.
     */
    public async deleteMessage(input: DeleteMessageInput): Promise<DeleteMessageResponse> {
        const existMessage = await prisma.message.findUniqueOrThrow({
            where: {id: input.messageId},
        });

        if (existMessage.userId !== input.userId) {
            throw new ForbiddenError('Удалить сообщение может только автор')
        }

        const deletedAt = new Date();

        await prisma.message.update({
            where: {id: input.messageId},
            data: {
                text: '',
                deletedAt,
                mentions: {
                    deleteMany: {},
                }
            },
            select: {
                id: true,
                deletedAt: true
            }
        });

        return {id: input.messageId, deletedAt, authorId: input.userId}
    }
}
