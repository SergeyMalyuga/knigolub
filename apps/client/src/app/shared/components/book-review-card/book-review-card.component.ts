import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {Review} from '@knigolub/shared';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-book-review-card',
  imports: [
    DatePipe
  ],
  templateUrl: './book-review-card.component.html',
  styleUrl: './book-review-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookReviewCardComponent {
  protected readonly ratings = [1, 2, 3, 4, 5];
  readonly review = input.required<Review>();
}
