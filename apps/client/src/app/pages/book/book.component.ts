import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { catchError, EMPTY, first, map, switchMap, timeout } from 'rxjs';
import { Book } from '@knigolub/shared';
import {AppRoute, AuthStatus, BOOK_LOAD_TIMEOUT_MS, OPERATION_STATUS} from '../../core/constants/const';
import { BookService } from '../../core/services/book.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AUTHOR_LABELS, GENRE_LABELS } from './constatnts/const';
import { AuthorLabel } from './types/author-label.type';
import { GenreLabel } from './types/genre-label.type';
import { ChatGatewayService } from '../../core/services/chat-gateway.service';
import { ReviewFormComponents } from '../../shared/components/review-form/review-form.components';
import { Store } from '@ngrx/store';
import { AppState } from '../../core/models/app.state';
import {
  selectBookReviews,
  selectBookReviewStatus, selectBookReviewsTotal,
  selectUserBookReview,
} from '../../store/book-review/selectors/book-review.selectors';
import { ReviewFormValue } from '../../shared/components/review-form/types/review-form-value.type';
import {
  createBookReview,
  loadBookReviews,
  updateBookReview,
} from '../../store/book-review/actions/book-review.actions';
import {BookReviewCardComponent} from '../../shared/components/book-review-card/book-review-card.component';
import {selectAuthStatus} from '../../store/user/selectors/user.selectors';

@Component({
  selector: 'app-book',
  imports: [HeaderComponent, FooterComponent, ReviewFormComponents, BookReviewCardComponent],
  templateUrl: './book.component.html',
  styleUrl: './book.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookComponent implements OnInit, OnDestroy {
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);
  private title = inject(Title);
  private bookService = inject(BookService);
  private chatGatewayService = inject(ChatGatewayService);
  private store = inject(Store<AppState>);
  private reviewStatus = this.store.selectSignal(selectBookReviewStatus);

  protected book = signal<Book | null>(null);
  protected readonly bookReview = this.store.selectSignal(selectUserBookReview);
  protected readonly bookReviews = this.store.selectSignal(selectBookReviews);
  protected readonly bookReviewsTotal = this.store.selectSignal(selectBookReviewsTotal);
  protected readonly authStatus = this.store.selectSignal(selectAuthStatus);

  protected readonly ratingGroupLabel = computed(() => `Оценка книги «${this.book()?.title}»`);
  protected readonly dialogTitle = computed(() => {
    const actionText = this.bookReview() ? 'Редактировать' : 'Оставить';
    return `${actionText} отзыв на «${this.book()?.title}»`;
  });
  protected readonly ratingReview = computed(() => this.bookReview()?.rating ?? 0);
  protected readonly isReviewExist = computed(() => !!this.bookReview());
  public isSubmitting = computed(() => this.reviewStatus() !== OPERATION_STATUS.IDLE);

  private destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.activatedRoute.paramMap
      .pipe(
        map((params) => params.get('id')),
        first((id): id is string => id !== null),
        switchMap((id) => this.bookService.getBookById(id)),
        timeout(BOOK_LOAD_TIMEOUT_MS),
        catchError(() => {
          this.router.navigate([AppRoute.MAIN]);
          return EMPTY;
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((book) => {
        this.title.setTitle(book.title);
        this.book.set(book);
        this.store.dispatch(loadBookReviews({ bookId: book.id }));
        this.chatGatewayService.joinBook(book.id);
      });
  }

  protected readonly authorLabel = computed<AuthorLabel>(() => {
    const authors = this.book()?.authors;
    if (!authors || authors.length === 0) return AUTHOR_LABELS.AUTHOR;
    return authors.length > 1 ? AUTHOR_LABELS.AUTHORS : AUTHOR_LABELS.AUTHOR;
  });

  protected readonly genreLabel = computed<GenreLabel>(() => {
    const genres = this.book()?.categories;
    if (!genres || genres.length === 0) return GENRE_LABELS.GENRE;
    return genres.length > 1 ? GENRE_LABELS.GENRES : GENRE_LABELS.GENRE;
  });

  ngOnDestroy(): void {
    const bookId = this.book()?.id;
    if (bookId) {
      this.chatGatewayService.leaveBook(bookId);
    }
  }

  public onSubmitted(values: ReviewFormValue) {
    const validRating = Number(values.rating);
    const isRatingValid = Number.isFinite(validRating);
    const reviewId = this.bookReview()?.id;
    const bookId = this.book()?.id;

    if (reviewId) {
      this.store.dispatch(
        updateBookReview({
          reviewId,
          input: {
            rating: isRatingValid ? validRating : undefined,
            text: values.text,
          },
        }),
      );
    } else {
      if (bookId && isRatingValid) {
        this.store.dispatch(
          createBookReview({
            input: {
              text: values.text,
              rating: validRating,
              bookId,
            },
          }),
        );
      }
    }
  }

  protected readonly AuthStatus = AuthStatus;
}
