import type {NextFunction, Request, Response} from "express";
import {
    createBookReviewSchema,
    getBookReviewsParamSchema,
    getBookReviewsQuerySchema,
    updateBookReviewParamSchema,
    updateBookReviewSchema,
} from "../schemas/book-review.schema";
import {BookReviewService} from "../services/book-review.service";
import type {AuthRequest} from "../types/auth-request.type";
import {chatGateway} from "../services/chat-gateway.service";
import {SOCKET_SERVER_EVENTS} from "@knigolub/shared";

export class BookReviewController {
    private bookReviewService = new BookReviewService();

    /**
     * Получает отзывы о клубе с пагинацией.
     *
     * Маршрут: GET /book-reviews
     *
     * @param req - Express Request.
     * @param req.query.take - (string, опционально) Количество отзывов (по умолчанию 8).
     * @param req.query.page - (string, опционально) Страница с отзывами (по умолчанию 1).
     * @param res - Express response объект.
     * @param next - Express next функция для передачи ошибок.
     * @returns JSON c последними отзывами о книге с пагинацией.
     */
    public async getBookReviews(res: Response, req: Request, next: NextFunction) {
        try {
            const parsed = getBookReviewsQuerySchema.safeParse(req.query);
            const parsedParam = getBookReviewsParamSchema.safeParse(req.params);

            if (!parsed.success) {
                return next(parsed.error);
            } else if (!parsedParam.success) {
                return next(parsedParam.error);
            }

            const {page, take} = parsed.data;
            const {id: bookId} = parsedParam.data;

            const skip = (page - 1) * take;

            const bookReviews = await this.bookReviewService.getBookReviews({
                take,
                skip,
                bookId,
            });

            return res.status(200).json(bookReviews);
        } catch (error: any) {
            next(error);
        }
    }

    /**
     * Создаёт новый отзыв о книге. Требует аутентификации (JWT).
     *
     * Маршрут: POST /book-reviews
     *
     * @param req - Express request объект.
     * @param res - Express response объект.
     * @param next - Express next функция для передачи ошибок.
     * @returns JSON с отзывом о книге с данными автора.
     */
    public async createBookReview(
        req: AuthRequest,
        res: Response,
        next: NextFunction,
    ) {
        const userId = req.user.id;

        try {
            const io = chatGateway.getIO();
            const parsed = createBookReviewSchema.safeParse(req.body);

            if (!parsed.success) {
                return next(parsed.error);
            }

            const {rating, text, bookId} = parsed.data;

            const bookReview = await this.bookReviewService.createBookReview({
                rating,
                text,
                bookId,
                userId,
            });

            io.to(`book:${bookId}`).emit(SOCKET_SERVER_EVENTS.NEW_BOOK_REVIEW, bookReview);

            return res.status(201).json(bookReview);
        } catch (error: any) {
            next(error);
        }
    }

    /**
     * Обновляет отзыв пользователя о книге.
     *
     * Маршрут: PATCH /club-reviews/:id
     *
     * @param req - Express request объект.
     * @param res - Express response объект.
     * @param next - Express next функция для передачи ошибок.
     * @returns JSON с обновлённым отзывом пользователя о книге.
     */
    public async updateBookReview(
        req: AuthRequest,
        res: Response,
        next: NextFunction,
    ) {
        const userId = req.user.id;

        try {
            const io = chatGateway.getIO();
            const parsed = updateBookReviewSchema.safeParse(req.body);
            const parsedParam = updateBookReviewParamSchema.safeParse(req.params);

            if (!parsed.success) {
                return next(parsed.error);
            } else if (!parsedParam.success) {
                return next(parsedParam.error);
            }

            const {rating, text} = parsed.data;
            const {id: reviewId} = parsedParam.data;

            const {bookId, review: updatedBookReview} = await this.bookReviewService.updateBookReview({
                rating,
                text,
                reviewId,
                userId,
            });

            io.to(`book:${bookId}`).emit(SOCKET_SERVER_EVENTS.UPDATE_BOOK_REVIEW, updatedBookReview);
            return res.status(200).json(updatedBookReview);
        } catch (error: any) {
            next(error);
        }
    }
}
