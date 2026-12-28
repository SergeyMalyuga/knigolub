import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import {
  ACTIVE_OPERATION,
  DIALOG_RESULT,
  NOTIFICATION_MESSAGE,
  OPERATION_STATUS,
  REVIEW_TYPES,
} from '../../../core/constants/const';
import { ReviewDialogData } from '../../../core/models/review-dialog-data.model';
import { Store } from '@ngrx/store';
import { AppState } from '../../../core/models/app.state';
import {
  createClubReview,
  resetClubReviewActiveOperation,
  resetClubReviewStatus,
  updateUserClubReview,
} from '../../../store/club-review/actions/club-review.actions';
import { FormsModule } from '@angular/forms';
import {
  selectClubReviewActiveOperation,
  selectClubReviewStatus,
  selectUserClubReview,
} from '../../../store/club-review/selectors/club-review.selectors';
import { NotificationService } from '../../../core/services/notification.service';
import { first, take } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DialogResult } from '../../../core/types/dialog-result.type';
import { ReviewFormComponents } from '../review-form/review-form.components';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { ReviewFormValue } from '../review-form/types/review-form-value.type';

@Component({
  selector: 'review-dialog',
  imports: [FormsModule, ReviewFormComponents, MatIconButton, MatIcon],
  templateUrl: './review-dialog.component.html',
  styleUrl: './review-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReviewDialogComponent implements OnInit {
  private data = inject<ReviewDialogData>(DIALOG_DATA);
  private destroyRef = inject(DestroyRef);
  private store = inject(Store<AppState>);
  private notificationService = inject(NotificationService);

  protected readonly reviewType = this.data.reviewType;
  protected readonly book = this.data.book;

  public dialogRef = inject(DialogRef);

  public reviewStatus = this.store.selectSignal(selectClubReviewStatus);
  public reviewActiveOperation = this.store.selectSignal(selectClubReviewActiveOperation);
  public userClubReview = this.store.selectSignal(selectUserClubReview);
  public currentRating = signal<number>(this.userClubReview()?.rating ?? 0);

  public isSubmitting = computed(() => {
    return this.reviewStatus() === OPERATION_STATUS.LOADING;
  });

  ngOnInit(): void {
    this.store
      .select(selectClubReviewStatus)
      .pipe(
        first((status) => status === OPERATION_STATUS.SUCCESS),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        // this.reviewForm().reset();
        this.dialogRef.close(DIALOG_RESULT.SUCCESS);
      });

    this.dialogRef.closed.pipe(take(1)).subscribe((result: DialogResult) => {
      if (
        result === DIALOG_RESULT.SUCCESS &&
        this.reviewActiveOperation() === ACTIVE_OPERATION.UPDATE
      ) {
        this.notificationService.showSuccessMessage(NOTIFICATION_MESSAGE.review.update.SUCCESS);
      } else if (result === DIALOG_RESULT.SUCCESS) {
        this.notificationService.showSuccessMessage(NOTIFICATION_MESSAGE.review.create.SUCCESS);
      }
      this.store.dispatch(resetClubReviewStatus());
      this.store.dispatch(resetClubReviewActiveOperation());
    });
  }

  protected get isClubReview(): boolean {
    return this.reviewType === REVIEW_TYPES.CLUB;
  }

  protected get dialogTitle(): string {
    const actionText = this.userClubReview() ? 'Редактировать' : 'Оставить';

    return this.isClubReview
      ? `${actionText} отзыв о «Книголюбе»`
      : `${actionText} отзыв на «${this.book?.title}»`;
  }

  protected get ratingGroupLabel(): string {
    return this.isClubReview ? 'Оценка клуба' : `Оценка книги «${this.book?.title}»`;
  }

  public onSubmitted(values: ReviewFormValue) {
    const validRating = Number(values.rating);
    const isRatingValid = Number.isFinite(validRating);
    const reviewId = this.userClubReview()?.id;

    if (reviewId) {
      this.store.dispatch(
        updateUserClubReview({
          reviewId,
          input: {
            rating: isRatingValid ? validRating : undefined,
            text: values.text,
          },
        }),
      );
    } else {
      if (isRatingValid) {
        this.store.dispatch(
          createClubReview({ input: { rating: validRating, text: values.text } }),
        );
      }
    }
  }
}
