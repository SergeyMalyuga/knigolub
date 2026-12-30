import {Injectable} from '@angular/core';
import {io, Socket} from 'socket.io-client';
import {
  ClientToServerEvents,
  DeleteMessageResponse,
  Message,
  OnlineUser,
  Review,
  ServerToClientEvents,
  SOCKET_CLIENT_EVENTS,
  SOCKET_SERVER_EVENTS,
} from '@knigolub/shared';
import {AUTH_TOKEN_KEY_NAME} from '../constants/const';
import {ReplaySubject, Subject} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ChatGatewayService {
  private readonly snapshotSubject = new ReplaySubject<OnlineUser[]>(1);
  private readonly userOnlineSubject = new Subject<OnlineUser>();
  private readonly userOfflineSubject = new Subject<string>();
  private readonly messageUpdatedSubject = new Subject<Message>();
  private readonly messageDeletedSubject = new Subject<DeleteMessageResponse>();
  private readonly bookReviewCreateSubject = new Subject<Review>();
  private readonly bookReviewUpdateSubject = new Subject<Review>();

  public readonly presenceSnapshot$ = this.snapshotSubject.asObservable();
  public readonly userOnline$ = this.userOnlineSubject.asObservable();
  public readonly userOffline$ = this.userOfflineSubject.asObservable();
  public readonly messageUpdated$ = this.messageUpdatedSubject.asObservable();
  public readonly messageDeleted$ = this.messageDeletedSubject.asObservable();
  public readonly bookReviewCreate$ = this.bookReviewCreateSubject.asObservable();
  public readonly bookReviewUpdate$ = this.bookReviewUpdateSubject.asObservable();

  private socket: Socket<ServerToClientEvents, ClientToServerEvents> | null = null;

  public getSocket(): Socket<ServerToClientEvents, ClientToServerEvents> {
    if (!this.socket) throw new Error('Сокет не инициализирован');
    return this.socket;
  }

  public connect() {
    if (this.socket?.connected) {
      return;
    }

    const token = localStorage.getItem(AUTH_TOKEN_KEY_NAME);

    this.socket = io('http://localhost:3000', {
      extraHeaders: {
        'x-token': token ?? '',
      },
      withCredentials: true,
    });

    this.socket.on('connect', () => console.log('Socket подключен:', this.socket?.id));
    this.socket.on('disconnect', () => console.log('Socket отключен'));
    this.socket.on('connect_error', (err) => console.error('Ошибка подключения:', err));

    this.socket.on(SOCKET_SERVER_EVENTS.PRESENCE_SNAPSHOT, (onlineUsers) =>
      this.snapshotSubject.next(onlineUsers),
    );
    this.socket.on(SOCKET_SERVER_EVENTS.PRESENCE_ONLINE, (onlineUser) =>
      this.userOnlineSubject.next(onlineUser),
    );
    this.socket.on(SOCKET_SERVER_EVENTS.PRESENCE_OFFLINE, (userId) =>
      this.userOfflineSubject.next(userId),
    );
    this.socket.on(SOCKET_SERVER_EVENTS.UPDATE_MESSAGE, (message) =>
      this.messageUpdatedSubject.next(message),
    );
    this.socket.on(SOCKET_SERVER_EVENTS.DELETE_MESSAGE, (response) =>
      this.messageDeletedSubject.next(response),
    );
    this.socket.on(SOCKET_SERVER_EVENTS.NEW_BOOK_REVIEW, (review) =>
      this.bookReviewCreateSubject.next(review));
    this.socket.on(SOCKET_SERVER_EVENTS.UPDATE_BOOK_REVIEW, (review) =>
      this.bookReviewUpdateSubject.next(review));
  }

  public joinBook(bookId: string) {
    this.socket?.emit(SOCKET_CLIENT_EVENTS.JOIN_BOOK, bookId);
  }

  public leaveBook(bookId: string) {
    this.socket?.emit(SOCKET_CLIENT_EVENTS.LEAVE_BOOK, bookId);
  }

  public disconnect(): void {
    this.socket?.off();
    this.socket?.disconnect();
    this.socket = null;
  }
}
