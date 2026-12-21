import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AppRoute, BASE_URL } from '../constants/const';
import { Book, BookResponse } from '@knigolub/shared';

/**
 * Сервис для работы с книгами.
 * Отвечает за загрузку списка книг и данных отдельной книги.
 */
@Injectable({
  providedIn: 'root',
})
export class BookService {
  private http = inject(HttpClient);

  /**
   * Получает список книг с пагинацией.
   *
   * @param page - Номер страницы (начиная с 1).
   * @returns Поток с ответом, содержащим список книг и метаданные пагинации.
   */
  public getBooks(page: number): Observable<BookResponse> {
    return this.http.get<BookResponse>(`${BASE_URL}/books?page=${page}&limit=8`);
  }

  /**
   * Получает книгу по её идентификатору.
   *
   * @param bookId - Идентификатор книги.
   * @returns Поток с данными книги.
   */
  public getBookById(bookId: string): Observable<Book> {
    return this.http.get<Book>(`${BASE_URL}/${AppRoute.BOOK}/${bookId}`);
  }
}
