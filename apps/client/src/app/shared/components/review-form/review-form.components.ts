import {
  ChangeDetectionStrategy,
  Component,
  computed,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  signal,
  SimpleChanges
} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {MatError, MatFormField, MatHint, MatInput, MatLabel} from '@angular/material/input';
import {MatIcon} from '@angular/material/icon';
import {ReviewCreateDto} from '../../../core/models/review-create.dto';
import {
  MIN_REVIEW_LENGTH,
  RATING_STARS_AMOUNT,
  REVIEW_ERRORS_MESSAGES,
  REVIEW_ERRORS_TYPES,
  STAR_RATING
} from '../../../core/constants/const';
import {form, FormField, minLength, required} from '@angular/forms/signals';
import {NgClass} from '@angular/common';
import {ClubReview} from '@knigolub/shared';
import {ReviewFormValue} from './types/review-form-value.type';

@Component({
  selector: 'app-review-form',
  imports: [
    FormsModule,
    MatError,
    MatFormField,
    MatHint,
    MatIcon,
    MatInput,
    MatLabel,
    FormField,
    NgClass
  ],
  templateUrl: './review-form.components.html',
  styleUrl: './review-form.components.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReviewFormComponents implements OnChanges {
  @Input({required: true}) review!: ClubReview | null;
  @Input({required: true}) dialogTitle!: string;
  @Input({required: true}) ratingGroupLabel!: string;
  @Input({required: true}) ratingReview!: number;
  @Input({required: true}) isSubmitting!: boolean;
  @Input({required: true}) isReviewExist!: boolean;

  @Output() submitted = new EventEmitter<ReviewFormValue>();

  protected readonly STAR_RATING = STAR_RATING;
  protected readonly RATING_STARS_AMOUNT = RATING_STARS_AMOUNT;
  protected readonly MIN_REVIEW_LENGTH = MIN_REVIEW_LENGTH;
  protected readonly currentRating = signal<number>(this.ratingReview)

  public hoverRating = signal<number>(0);

  private reviewModel = signal<ReviewCreateDto>({
    rating: this.review?.rating.toString() ?? '',
    text: this.review?.text ?? '',
  });

  public isSimilarReviewData = computed(() => {
    const rating = this.review?.rating;
    const text = this.review?.text;
    return rating?.toString() === this.reviewModel().rating && text === this.reviewModel().text;
  });

  public reviewForm = form(this.reviewModel, (fieldPath) => {
    required(fieldPath.rating, {message: REVIEW_ERRORS_MESSAGES.rating.required});
    required(fieldPath.text, {message: REVIEW_ERRORS_MESSAGES.text.required});
    minLength(fieldPath.text, 50, {message: REVIEW_ERRORS_MESSAGES.text.minLength});
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['review']) {
      this.reviewModel.set({
        rating: this.review?.rating.toString() ?? '',
        text: this.review?.text ?? '',
      })
    }

    if (changes['ratingReview']) {
      this.currentRating.set(this.ratingReview);
    }
  }

  public ratingErrorVisible = computed(() => {
    const field = this.reviewForm.rating();
    return field.invalid() && field.touched();
  });

  public textErrorVisible = computed(() => {
    const field = this.reviewForm.text();
    return field.invalid() && field.touched() && this.textRequiredError();
  });

  public textRequiredError = computed(() =>
    this.reviewForm
      .text()
      .errors()
      .find((e) => e.kind === REVIEW_ERRORS_TYPES.REQUIRED),
  );

  public textLength = computed(() => this.reviewForm.text().value().length);
  public counterSuccess = computed(() => this.textLength() >= MIN_REVIEW_LENGTH);

  public onSubmit() {
    if (this.reviewForm().invalid()) {
      return;
    }

    const {rating, text} = this.reviewForm().value();

    const validRating = Number(rating);

    this.submitted.emit({rating: validRating, text});
  }
}
