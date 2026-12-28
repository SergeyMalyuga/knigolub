import { createAction, props } from '@ngrx/store';
import { ErrorResponse, Review } from '@knigolub/shared';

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
