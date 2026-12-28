import { createEntityAdapter } from '@ngrx/entity';
import { BookReviewState } from '../../core/models/book-review.state';
import { createReducer, on } from '@ngrx/store';
import {
  loadBookReviews,
  loadBookReviewsFailure,
  loadBookReviewsSuccess,
} from './actions/book-review.actions';

export const bookReviewAdapter = createEntityAdapter();
const initialState: BookReviewState = bookReviewAdapter.getInitialState({
  isLoading: false,
  error: null,
});

export const bookReviewReducer = createReducer(
  initialState,
  on(loadBookReviews, (state) => ({
    ...state,
    isLoading: true,
    error: null,
  })),
  on(loadBookReviewsSuccess, (state, { bookReviews }) =>
    bookReviewAdapter.setAll(bookReviews, { ...state, isLoading: false, error: null }),
  ),
  on(loadBookReviewsFailure, (state, { error }) => ({
    ...state,
    isLoading: false,
    error,
  })),
);
