export interface CreateBookReviewInput {
    bookId: string;
    userId: string;
    rating: number;
    text: string;
}