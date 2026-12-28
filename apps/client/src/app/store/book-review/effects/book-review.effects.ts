import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { BookReviewService } from '../../../core/services/book-review.service';
import * as BookReviewActions from '../actions/book-review.actions';
import { catchError, map, of, switchMap } from 'rxjs';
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
}
