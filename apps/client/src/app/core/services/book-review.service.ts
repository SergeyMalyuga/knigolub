import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Review} from '@knigolub/shared';
import {APIRoute, BASE_URL} from '../constants/const';
import {CreateBookReviewInput} from '../types/create-book-review-input.type';

@Injectable({
  providedIn: 'root',
})
export class BookReviewService {
  private http = inject(HttpClient);

  /**
   * Получает отзывы о книге.
   *
   * @param bookId - ID книги.
   * @returns Список отзывов о книге.
   */
  public getBookReviews(bookId: string): Observable<Review[]> {
    return this.http.get<Review[]>(`${BASE_URL}/${APIRoute.BOOK_REVIEWS}/${bookId}`);
  }

  /**
   * Создаёт отзыв на книгу.
   *
   * @param input - Данные создания отзыва.
   * @param input.rating - Рейтинг отзыва.
   * @param input.text - Текст отзыва.
   * @param input.bookId - ID книги.
   * @returns Отзыв на книгу.
   */
  public createBookReview(input: CreateBookReviewInput): Observable<Review> {
    return this.http.post<Review>(`${BASE_URL}/${APIRoute.BOOK_REVIEWS}`, input);
  }
}
