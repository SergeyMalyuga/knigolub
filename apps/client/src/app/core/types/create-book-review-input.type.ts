import { CreateReviewInput } from './create-review-input.type';

export interface CreateBookReviewInput extends CreateReviewInput {
  bookId: string;
}
