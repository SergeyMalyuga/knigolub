import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Mention, Message, NewMention } from '@knigolub/shared';
import { APIRoute, BASE_URL } from '../constants/const';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  private http = inject(HttpClient);

  /**
   * Создаёт новое сообщение (POST /messages).
   *
   * @param text - Текст сообщения.
   * @param mentions - Массив с упоминаниями.
   * @returns Сообщение с данными автора.
   */
  public createMessage(text: string, mentions: NewMention[]): Observable<Message> {
    return this.http.post<Message>(`${BASE_URL}/${APIRoute.MESSAGES}`, { text, mentions });
  }

  /**
   * Получает список сообщений с сервера (GET /messages).
   *
   * @returns Список сообщений.
   */
  public getMessages(): Observable<Message[]> {
    return this.http.get<Message[]>(`${BASE_URL}/messages`);
  }
}
