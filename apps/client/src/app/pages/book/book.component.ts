import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject, OnDestroy,
  OnInit,
  signal,
} from '@angular/core';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { catchError, EMPTY, first, map, switchMap, timeout } from 'rxjs';
import { Book } from '@knigolub/shared';
import { AppRoute, BOOK_LOAD_TIMEOUT_MS } from '../../core/constants/const';
import { BookService } from '../../core/services/book.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AUTHOR_LABELS, GENRE_LABELS } from './constatnts/const';
import { AuthorLabel } from './types/author-label.type';
import { GenreLabel } from './types/genre-label.type';
import {ChatGatewayService} from '../../core/services/chat-gateway.service';

@Component({
  selector: 'app-book',
  imports: [HeaderComponent, FooterComponent],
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

  protected book = signal<Book | null>(null);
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
    const bookId = this.book()?.id
    if (bookId) {
      this.chatGatewayService.leaveBook(bookId);
    }
  }
}
