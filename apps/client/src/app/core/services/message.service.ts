import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DeleteMessageResponse, Message, NewMention } from '@knigolub/shared';
import { APIRoute, BASE_URL } from '../constants/const';
import { UpdateMessageInput } from '../types/update-message-input.type';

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
   * @param replyToId - ID сообщения на которое отвечают.
   * @returns Сообщение с данными автора.
   */
  public createMessage(
    text: string,
    mentions: NewMention[],
    replyToId: string | undefined,
  ): Observable<Message> {
    return this.http.post<Message>(`${BASE_URL}/${APIRoute.MESSAGES}`, {
      text,
      mentions,
      replyToId,
    });
  }

  /**
   * Получает список сообщений с сервера (GET /messages).
   *
   * @returns Список сообщений.
   */
  public getMessages(): Observable<Message[]> {
    return this.http.get<Message[]>(`${BASE_URL}/${APIRoute.MESSAGES}`);
  }

  /**
   * Обновляет сообщение.
   *
   * @param messageId - ID сообщения.
   * @param input - Данный для обновления сообщения.
   * @param input.text - Текст сообщения.
   * @param input.mentions - Массив упоминаний.
   * @returns Обновлённое сообщение.
   */
  public updateMessage(messageId: string, input: UpdateMessageInput): Observable<Message> {
    return this.http.patch<Message>(`${BASE_URL}/${APIRoute.MESSAGES}/${messageId}`, input);
  }

  /**
   * Удаляет сообщение и оставляет информатор.
   *
   * @param messageId - ID сообщения.
   * @returns Идентификаторы сообщения и автора, время проставления информатора.
   */
  public deleteMessage(messageId: string): Observable<DeleteMessageResponse> {
    return this.http.delete<DeleteMessageResponse>(`${BASE_URL}/${APIRoute.MESSAGES}/${messageId}`);
  }
}
