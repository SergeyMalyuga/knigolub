import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  AvatarResponse,
  ChatStatus,
  ChatStatusResponse,
  Credential,
  NewUser,
  UpdateLastReadMessageResponse,
  User,
  UserDto,
} from '@knigolub/shared';
import { APIRoute, BASE_URL } from '../constants/const';
import { updateUserDto } from '../models/update-user.dto';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private http = inject(HttpClient);

  /**
   * Регистрирует нового пользователя.
   *
   * @param newUser - Данные регистрируемого пользователя.
   * @returns Observable с созданным пользователем (публичный DTO).
   */
  public registerUser(newUser: NewUser): Observable<UserDto> {
    return this.http.post<UserDto>(`${BASE_URL}/${APIRoute.USER_REGISTER}`, newUser);
  }

  /**
   * Аутентифицирует пользователя по учётным данным.
   *
   * @param credential - Учётные данные для входа.
   * @returns Observable с аутентифицированным пользователем (публичный DTO).
   */
  public login(credential: Credential): Observable<UserDto> {
    return this.http.post<UserDto>(`${BASE_URL}/${APIRoute.USER_LOGIN}`, credential);
  }

  /**
   * Получает профиль текущего пользователя.
   *
   * @returns Observable с профилем текущего пользователя.
   */
  public getCurrentUser(): Observable<User> {
    return this.http.get<User>(`${BASE_URL}/${APIRoute.PROFILE}`);
  }

  /**
   * Обновляет аватар текущего пользователя.
   *
   * @param formData - Форма с файлом изображения (multipart/form-data).
   * @returns Observable с ответом обновления аватара.
   */
  public updateAvatar(formData: FormData): Observable<AvatarResponse> {
    return this.http.post<AvatarResponse>(`${BASE_URL}/${APIRoute.USER_AVATAR}`, formData);
  }

  /**
   * Частично обновляет профиль текущего пользователя.
   *
   * @param userUpdate - Обновляемые поля профиля.
   * @returns Observable с обновлённым профилем пользователя.
   */
  public updateUser(userUpdate: updateUserDto): Observable<User> {
    return this.http.patch<User>(`${BASE_URL}/${APIRoute.PROFILE}`, userUpdate);
  }

  /**
   * Обновляет статус в чате текущего пользователя.
   *
   * @param status - Новый статус в чате.
   * @returns Observable с ответом обновления статуса.
   */
  public updateChatStatus(status: ChatStatus): Observable<ChatStatusResponse> {
    return this.http.patch<ChatStatusResponse>(`${BASE_URL}/${APIRoute.USER_CHAT_STATUS}`, {
      chatStatus: status,
    });
  }

  /**
   * Обновляет границу последнего прочитанного сообщения текущего пользователя.
   * Граница монотонна: запрос со старым сообщением игнорируется сервером.
   *
   * @param messageId - ID последнего прочитанного сообщения.
   * @returns Observable с ответом, содержащим эффективное значение границы.
   */
  public updateLastReadMessage(messageId: string): Observable<UpdateLastReadMessageResponse> {
    return this.http.patch<UpdateLastReadMessageResponse>(
      `${BASE_URL}/${APIRoute.USER_LAST_READ_MESSAGE}`,
      { id: messageId },
    );
  }
}
