import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { BookReviewService } from '../../../core/services/book-review.service';
import * as BookReviewActions from '../actions/book-review.actions';
import { catchError, exhaustMap, map, of, switchMap } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { normalizeError } from '../../../core/utils/error.utils';

@Injectable()
export class BookReviewEffects {
  private actions$ = inject(Actions);
  private bookReviewService = inject(BookReviewService);

  loadBookReviews$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BookReviewActions.loadBookReviews),
      switchMap(({ bookId }) =>
        this.bookReviewService.getBookReviews(bookId).pipe(
          map((bookReviews) => BookReviewActions.loadBookReviewsSuccess({ bookReviews })),
          catchError((error: HttpErrorResponse) =>
            of(BookReviewActions.loadBookReviewsFailure({ error: normalizeError(error.error) })),
          ),
        ),
      ),
    ),
  );

  createBookReview$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BookReviewActions.createBookReview),
      exhaustMap(({ input }) =>
        this.bookReviewService.createBookReview(input).pipe(
          map((review) => BookReviewActions.createBookReviewSuccess({ review })),
          catchError((error: HttpErrorResponse) =>
            of(BookReviewActions.createBookReviewFailure({ error: normalizeError(error.error) })),
          ),
        ),
      ),
    ),
  );

  updateBookReview$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BookReviewActions.updateBookReview),
      switchMap(({ reviewId, input }) =>
        this.bookReviewService.updateBookReview(reviewId, input).pipe(
          map((review) => BookReviewActions.updateBookReviewSuccess({ review })),
          catchError((error: HttpErrorResponse) =>
            of(BookReviewActions.updateBookReviewFailure({ error: normalizeError(error.error) })),
          ),
        ),
      ),
    ),
  );
}
