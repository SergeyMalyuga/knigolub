import {prisma} from "../../lib/prisma";
import {mapPrismaBookToBook} from "../mappers/book.mapper";
import type {Book} from "@knigolub/shared";
import type {GetBookInput} from "../types/get-book-input.type";


export class BookService {
    /**
     * Получает список книг с пагинацией и информацией об избранном.
     *
     * @param skip - Количество записей для пропуска (для пагинации).
     * @param limit - Максимальное количество записей для возврата.
     * @param userId - ID пользователя для проверки избранного (опционально).
     * @returns Объект с массивом книг и общим количеством записей.
     * @returns.books - Массив книг с флагом isFavorite.
     * @returns.totalCount - Общее количество книг в базе данных.
     */
    public async getBooks(
        skip: number,
        limit: number,
        userId: string | undefined,
    ) {
        const [prismaBooks, totalCount] = await Promise.all([
            prisma.book.findMany({
                skip: skip,
                take: limit,
                orderBy: {createdAt: "desc"},
                include: {
                    favorites: userId
                        ? {
                            where: {userId},
                        }
                        : false,
                },
            }),
            prisma.book.count(),
        ]);

        const books = prismaBooks.map((book) => ({
            ...mapPrismaBookToBook(book),
            isFavorite: userId ? book.favorites.length > 0 : false,
        }));

        return {books, totalCount};
    }

    /**
     * Получает книгу по ID.
     *
     * @param input - Данные для получения книги.
     * @param input.bookId - ID книги.
     * @param input.userId - ID пользователя (из JWT).
     * @returns Книга.
     */
    public async getBookById(input: GetBookInput): Promise<Book> {
        const book = await prisma.book.findUniqueOrThrow({
            where: {id: input.bookId},
            include: {
                favorites: input.userId
                    ? {
                        where: {userId: input.userId},
                    }
                    : false,
            },
        });

        return {...mapPrismaBookToBook(book), isFavorite: input.userId ? book.favorites.length > 0 : false}
    }
}
