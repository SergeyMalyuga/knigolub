import {inject, Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {BookReviewService} from '../../../core/services/book-review.service';
import * as BookReviewActions from '../actions/book-review.actions';
import {catchError, exhaustMap, map, of, switchMap, tap} from 'rxjs';
import {HttpErrorResponse} from '@angular/common/http';
import {normalizeError} from '../../../core/utils/error.utils';
import {NotificationService} from '../../../core/services/notification.service';
import {Store} from '@ngrx/store';
import {AppState} from '../../../core/models/app.state';
import {selectUserName} from '../../user/selectors/user.selectors';
import {NOTIFICATION_MESSAGE} from '../../../core/constants/const';

@Injectable()
export class BookReviewEffects {
  private store = inject(Store<AppState>);
  private actions$ = inject(Actions);
  private bookReviewService = inject(BookReviewService);
  private notificationService = inject(NotificationService);
  private userName = this.store.selectSignal(selectUserName);

  loadBookReviews$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BookReviewActions.loadBookReviews),
      switchMap(({bookId}) =>
        this.bookReviewService.getBookReviews(bookId).pipe(
          map((bookReviews) => BookReviewActions.loadBookReviewsSuccess({bookReviews})),
          catchError((error: HttpErrorResponse) =>
            of(BookReviewActions.loadBookReviewsFailure({error: normalizeError(error.error)})),
          ),
        ),
      ),
    ),
  );

  createBookReview$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BookReviewActions.createBookReview),
      exhaustMap(({input}) =>
        this.bookReviewService.createBookReview(input).pipe(
          tap((review => {
            if (review.author.name === this.userName()) {
              this.notificationService.showSuccessMessage(NOTIFICATION_MESSAGE.review.create.SUCCESS)
            }
          })),
          map((review) => BookReviewActions.createBookReviewSuccess({review})),
          catchError((error: HttpErrorResponse) =>
            of(BookReviewActions.createBookReviewFailure({error: normalizeError(error.error)})),
          ),
        ),
      ),
    ),
  );

  updateBookReview$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BookReviewActions.updateBookReview),
      switchMap(({reviewId, input}) =>
        this.bookReviewService.updateBookReview(reviewId, input).pipe(
          tap((review => {
            if (review.author.name === this.userName()) {
              this.notificationService.showSuccessMessage(NOTIFICATION_MESSAGE.review.update.SUCCESS)
            }
          })),
          map((review) => BookReviewActions.updateBookReviewSuccess({review})),
          catchError((error: HttpErrorResponse) =>
            of(BookReviewActions.updateBookReviewFailure({error: normalizeError(error.error)})),
          ),
        ),
      ),
    ),
  );
}
