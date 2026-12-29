import {createFeatureSelector, createSelector} from '@ngrx/store';
import {AppState} from '../../../core/models/app.state';
import {selectUserName} from '../../user/selectors/user.selectors';
import {bookReviewAdapter} from '../book-review.reducer';

const selectBookReviewState = createFeatureSelector<AppState['bookReview']>('bookReview');

const bookReviewSelectors = bookReviewAdapter.getSelectors(selectBookReviewState);

export const selectUserBookReview = createSelector(
  selectUserName,
  selectBookReviewState,
  (userName, bookState) =>
    Object.values(bookState.entities).find((review) => review?.author.name === userName),
);

export const selectBookReviewStatus = createSelector(
  selectBookReviewState,
  (state) => state.status,
);

export const selectBookReviews = bookReviewSelectors.selectAll;
export const selectBookReviewsTotal = bookReviewSelectors.selectTotal;
