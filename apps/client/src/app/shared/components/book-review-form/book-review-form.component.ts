import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-book-review-form',
  imports: [],
  templateUrl: './book-review-form.component.html',
  styleUrl: './book-review-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookReviewFormComponent {}
