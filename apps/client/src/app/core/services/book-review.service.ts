import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Review } from '@knigolub/shared';
import { APIRoute, BASE_URL } from '../constants/const';

@Injectable({
  providedIn: 'root',
})
export class BookReviewService {
  private http = inject(HttpClient);

  /**
   * Получает отзывы о книге.
   *
   * @param bookId - ID книги
   * @returns Список отзывов о книге.
   */
  public getBookReviews(bookId: string): Observable<Review[]> {
    return this.http.get<Review[]>(`${BASE_URL}/${APIRoute.BOOK_REVIEWS}/${bookId}`);
  }
}
