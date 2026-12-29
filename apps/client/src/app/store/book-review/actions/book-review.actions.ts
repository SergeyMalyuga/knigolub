import { createAction, props } from '@ngrx/store';
import { ErrorResponse, Review } from '@knigolub/shared';
import { CreateBookReviewInput } from '../../../core/types/create-book-review-input.type';
import { UpdateReviewInput } from '../../../core/types/update-review-input.type';

export const loadBookReviews = createAction(
  '[Book Component] Load Book Reviews',
  props<{ bookId: string }>(),
);
export const loadBookReviewsSuccess = createAction(
  '[Book Component] Load Book Reviews Success',
  props<{ bookReviews: Review[] }>(),
);
export const loadBookReviewsFailure = createAction(
  '[Book Component] Load Book Reviews Failure',
  props<{ error: ErrorResponse }>(),
);

export const createBookReview = createAction(
  '[Book Component] Create Book Review',
  props<{ input: CreateBookReviewInput }>(),
);
export const createBookReviewSuccess = createAction(
  '[Book Component] Create Book Review Success',
  props<{ review: Review }>(),
);
export const createBookReviewFailure = createAction(
  '[Book Component] Create Book Review Failure',
  props<{ error: ErrorResponse }>(),
);

export const updateBookReview = createAction(
  '[Book Component] Update Book Review',
  props<{ reviewId: string; input: UpdateReviewInput }>(),
);
export const updateBookReviewSuccess = createAction(
  '[Book Component] Update Book Review Success',
  props<{ review: Review }>(),
);
export const updateBookReviewFailure = createAction(
  '[Book Component] Update Book Review Failure',
  props<{ error: ErrorResponse }>(),
);
