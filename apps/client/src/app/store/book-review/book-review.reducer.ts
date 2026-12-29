import { createEntityAdapter } from '@ngrx/entity';
import { BookReviewState } from '../../core/models/book-review.state';
import { createReducer, on } from '@ngrx/store';
import {
  createBookReview,
  createBookReviewFailure,
  createBookReviewSuccess,
  loadBookReviews,
  loadBookReviewsFailure,
  loadBookReviewsSuccess,
  updateBookReview,
  updateBookReviewFailure,
  updateBookReviewSuccess,
} from './actions/book-review.actions';
import { OPERATION_STATUS } from '../../core/constants/const';
import { Review } from '@knigolub/shared';

export const bookReviewAdapter = createEntityAdapter<Review>();
const initialState: BookReviewState = bookReviewAdapter.getInitialState({
  status: OPERATION_STATUS.IDLE,
  error: null,
});

export const bookReviewReducer = createReducer(
  initialState,
  on(loadBookReviews, (state) => ({
    ...state,
    status: OPERATION_STATUS.LOADING,
    error: null,
  })),
  on(loadBookReviewsSuccess, (state, { bookReviews }) =>
    bookReviewAdapter.setAll(bookReviews, {
      ...state,
      status: OPERATION_STATUS.IDLE,
      error: null,
    }),
  ),
  on(loadBookReviewsFailure, (state, { error }) => ({
    ...state,
    status: OPERATION_STATUS.ERROR,
    error,
  })),

  on(createBookReview, (state) => ({
    ...state,
    status: OPERATION_STATUS.CREATING,
    error: null,
  })),
  on(createBookReviewSuccess, (state, { review }) =>
    bookReviewAdapter.setOne(review, {
      ...state,
      status: OPERATION_STATUS.IDLE,
      error: null,
    }),
  ),
  on(createBookReviewFailure, (state, { error }) => ({
    ...state,
    status: OPERATION_STATUS.ERROR,
    error,
  })),

  on(updateBookReview, (state) => ({
    ...state,
    status: OPERATION_STATUS.UPDATING,
    error: null,
  })),
  on(updateBookReviewSuccess, (state, { review }) =>
    bookReviewAdapter.updateOne(
      { id: review.id, changes: { text: review.text, rating: review.rating } },
      { ...state, status: OPERATION_STATUS.IDLE, error: null },
    ),
  ),
  on(updateBookReviewFailure, (state, { error }) => ({
    ...state,
    status: OPERATION_STATUS.ERROR,
    error,
  })),
);
