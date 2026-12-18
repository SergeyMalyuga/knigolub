import {ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit, signal} from '@angular/core';
import {HeaderComponent} from '../../shared/components/header/header.component';
import {FooterComponent} from '../../shared/components/footer/footer.component';
import {Title} from '@angular/platform-browser';
import {ActivatedRoute, Router} from '@angular/router';
import {catchError, EMPTY, first, map, switchMap, timeout,} from 'rxjs';
import {Book} from '@knigolub/shared';
import {AppRoute, BOOK_LOAD_TIMEOUT_MS} from '../../core/constants/const';
import {BookService} from '../../core/services/book.service';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-book',
  imports: [
    HeaderComponent,
    FooterComponent
  ],
  templateUrl: './book.component.html',
  styleUrl: './book.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookComponent implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);
  private title = inject(Title);
  private bookService = inject(BookService);

  protected book = signal<Book | null>(null);
  private destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.activatedRoute.paramMap.pipe(
      map(params => params.get('id')),
      first((id): id is string => id !== null),
      switchMap(id => this.bookService.getBookById(id)),
      timeout(BOOK_LOAD_TIMEOUT_MS),
      catchError(() => {
        this.router.navigate([AppRoute.MAIN]);
        return EMPTY;
      }),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(book => {
      this.title.setTitle(book.title);
      this.book.set(book)
    });
  }
}
