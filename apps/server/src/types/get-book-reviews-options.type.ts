import type { GetReviewsOptions } from "./get-reviews-options.type";

export interface GetBookReviewsOptions extends GetReviewsOptions {
  bookId: string;
}
