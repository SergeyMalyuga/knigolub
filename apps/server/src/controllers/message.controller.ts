import type {NextFunction, Response} from "express";
import {MessageService} from "../services/message.service";
import type {AuthRequest} from "../types/auth-request.type";
import {createMessageSchema, deleteMessageSchema, updateMessageSchema,} from "../schemas/message.schema";
import {chatGateway} from "../services/chat-gateway.service";
import {SOCKET_SERVER_EVENTS} from "@knigolub/shared";

export class MessageController {
    private messageService = new MessageService();

    /**
     * Создаёт сообщение.
     *
     * Маршрут: POST /messages
     *
     * @param req - Express request объект (валидация через схему createMessageSchema).
     * @param res - Express response объект.
     * @param next - Express next функция для передачи ошибок в глобальный обработчик.
     * @returns JSON с сообщением.
     */
    public async createMessage(
        req: AuthRequest,
        res: Response,
        next: NextFunction,
    ) {
        const userId = req.user.id;

        try {
            const io = chatGateway.getIO();
            const parsed = createMessageSchema.safeParse(req.body);

            if (!parsed.success) {
                return next(parsed.error);
            }

            const {text, mentions, replyToId} = parsed.data;
            const newMessage = await this.messageService.createMessage({
                userId,
                text,
                mentions,
                replyToId,
            });
            io.emit(SOCKET_SERVER_EVENTS.NEW_MESSAGE, newMessage);
            return res.status(201).json(newMessage);
        } catch (error: any) {
            next(error);
        }
    }

    /**
     * Получает сообщения.
     *
     * Маршрут: GET /messages
     *
     * @param req - Express request объект.
     * @param res - Express response объект.
     * @param next - Express next функция для передачи ошибок в глобальный обработчик.
     * @returns JSON с сообщениями.
     */
    public async getMessages(
        req: AuthRequest,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const messages = await this.messageService.getMessages();
            return res.status(200).json(messages);
        } catch (error: any) {
            next(error);
        }
    }

    /**
     * Обновляет сообщение.
     *
     * Маршрут: PATCH /messages
     *
     * @param req - Express request объект.
     * @param res - Express response объект.
     * @param next - Express next функция для передачи ошибок в глобальный обработчик.
     * @returns JSON с обновлённым сообщением.
     */
    public async updateMessage(
        req: AuthRequest,
        res: Response,
        next: NextFunction,
    ) {
        const userId = req.user.id;

        try {
            const io = chatGateway.getIO();
            const parsed = createMessageSchema.safeParse(req.body);
            const parsedParam = updateMessageSchema.safeParse(req.params);

            if (!parsed.success || !parsedParam.success) {
                return next(parsed.error);
            }

            const {text, mentions} = parsed.data;
            const {id: messageId} = parsedParam.data;

            const message = await this.messageService.updateMessage({
                messageId,
                userId,
                mentions,
                text,
            });

            io.emit(SOCKET_SERVER_EVENTS.UPDATE_MESSAGE, message);

            return res.status(200).json(message);
        } catch (error: any) {
            next(error);
        }
    }

    /**
     * Помечает сообщение удалённым. Отправляет событие клиентам.
     *
     * Проверка входных параметров через Zod-схему (deleteMessageSchema).
     * После успешной операции эмитит SOCKET_SERVER_EVENTS.DELETE_MESSAGE
     * с DeleteResponse в payload: клиенты обновляют карточку на месте,
     * а цитаты, ссылающиеся на сообщение, отображают заглушку.
     *
     * @param req - Express request объект.
     * @param res - Express response объект.
     * @param next - Express next функция для передачи ошибок в глобальный обработчик.
     * @returns JSON с идентификатором сообщения, идентификатором автора и временем проставления информатора.
     */
    public async deleteMessage(req: AuthRequest, res: Response, next: NextFunction) {
        const userId = req.user.id;

        try {
            const io = chatGateway.getIO();
            const parsed = deleteMessageSchema.safeParse(req.params);

            if (!parsed.success) {
                return next(parsed.error);
            }

            const {id: messageId} = parsed.data;

            const response = await this.messageService.deleteMessage({messageId, userId});

            io.emit(SOCKET_SERVER_EVENTS.DELETE_MESSAGE, response);

            return res.status(200).json(response);
        } catch (error: any) {
            next(error);
        }
    }
}
