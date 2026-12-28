import {prisma} from "../../lib/prisma";
import {mapPrismaToClubReview} from "../mappers/review.mapper";
import type {Review} from "@knigolub/shared";
import type {UpdateClubReview} from "../types/update-club-review.type";
import {NotFoundError} from "../errors/not-found.error";
import {ForbiddenError} from "../errors/forbidden.error";
import type {CreateBookReviewInput} from "../types/create-book-review-input.type";
import type {GetBookReviewsOptions} from "../types/get-book-reviews-options.type";

/**
 * Получает список отзывов о клубе.
 *
 * @param options - Объект с параметрами пагинации.
 * @param options.take - Количество отзывов для выборки (ожидается число).
 * @param options.skip - Количество пропускаемых отзывов (ожидается число).
 * @returns Массив отзывов о клубе, готовых для отправки клиенту.
 */
export class BookReviewService {
    public async getBookReviews(options: GetBookReviewsOptions): Promise<Review[]> {
        const bookReviews = await prisma.bookReview.findMany({
            where: {bookId: options.bookId},
            take: options.take,
            skip: options.skip,
            orderBy: {createdAt: "desc"},
            select: {
                id: true,
                text: true,
                rating: true,
                user: {
                    select: {
                        username: true,
                        avatarUrl: true,
                    },
                },
            }
        });

        return bookReviews.map(mapPrismaToClubReview);
    }

    /**
     * Создаёт отзыв о книге.
     *
     * @param input - Объект с данными об отзыве.
     * @param input.userId - Id автора отзыва (из JWT).
     * @param input.rating - Оценка книге.
     * @param input.text - Текст отзыва
     * @returns Созданный отзыв с данными автора.
     */
    public async createBookReview(
        input: CreateBookReviewInput,
    ): Promise<Review> {
        const {userId, rating, text, bookId} = input;

        const prismaBookReview = await prisma.bookReview.create({
            data: {rating, text, userId, bookId},
            select: {
                id: true,
                text: true,
                rating: true,
                user: {
                    select: {
                        username: true,
                        avatarUrl: true,
                    },
                },
            },
        });

        return mapPrismaToClubReview(prismaBookReview);
    }

    /**
     * Обновляет отзыв пользователя о книге.
     *
     * @param input - Объект с данными для обновления отзыва.
     * @param input.userId - ID текущего пользователя (из JWT).
     * @param input.reviewId - ID отзыва для редактирования.
     * @param input.rating - оценка отзыва (опционально).
     * @param input.text - текст отзыва (опционально).
     * @throws NotFoundError(404) - отзыв по reviewId не найден.
     * @throws ForbiddenError(403) - отзыв не принадлежит пользователю.
     * @returns Обновлённый отзыв пользователя о клубе.
     */
    public async updateBookReview(input: UpdateClubReview) {
        const existing = await prisma.bookReview.findUnique({
            where: {id: input.reviewId},
            select: {userId: true},
        });

        if (!existing) {
            throw new NotFoundError(`Отзыв с ${input.reviewId} не найден`);
        }

        if (input.userId !== existing.userId) {
            throw new ForbiddenError("Нельзя редактировать чужой отзыв");
        }

        const prismaReview = await prisma.bookReview.update({
            where: {id: input.reviewId},
            data: {
                rating: input.rating,
                text: input.text,
            },
            select: {
                id: true,
                text: true,
                rating: true,
                user: {
                    select: {
                        username: true,
                        avatarUrl: true,
                    },
                },
            },
        });

        return mapPrismaToClubReview(prismaReview);
    }
}