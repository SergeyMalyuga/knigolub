import {createEntityAdapter} from '@ngrx/entity';
import {BookReviewState} from '../../core/models/book-review.state';
import {createReducer} from '@ngrx/store';

export const bookReviewAdapter = createEntityAdapter();
const initialState: BookReviewState = bookReviewAdapter.getInitialState({
  isLoading: false,
  error: null,
});

export const bookReviewReducer = createReducer(
  initialState,
);
