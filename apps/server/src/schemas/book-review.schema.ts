import {z} from "zod";

export const getBookReviewsQuerySchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    take: z.coerce.number().int().min(1).max(8).default(8),
});

export const getBookReviewsParamSchema = z.object({
    id: z.string()
});

export const createBookReviewSchema = z.object({
    rating: z.number().int().min(1).max(5),
    text: z.string().trim().min(50).max(2000),
    bookId: z.string()
});

export const updateBookReviewSchema = z
    .object({
        rating: z.number().int().min(1).max(5).optional(),
        text: z.string().trim().min(50).max(5000).optional(),
    })
    .refine((data) => data.rating !== undefined || data.text !== undefined, {
        message: "Необходимо передать хотя бы одно поле для обновления",
    });

export const updateBookReviewParamSchema = z
    .object({
        reviewId: z.string()
    });