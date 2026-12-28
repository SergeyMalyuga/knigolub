import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AppState } from '../../../core/models/app.state';
import { selectUserName } from '../../user/selectors/user.selectors';

const selectBookReviewState = createFeatureSelector<AppState['bookReview']>('bookReview');

export const selectUserBookReview = createSelector(
  selectUserName,
  selectBookReviewState,
  (userName, bookState) =>
    Object.values(bookState.entities).find((review) => review?.author.name === userName),
);

export const selectIsBookReviewLoading = createSelector(
  selectBookReviewState,
  (state) => state.isLoading,
);
