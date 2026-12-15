import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { UserService } from '../../../core/services/user.service';
import * as UserActions from '../actions/user.actions';
import { catchError, concatMap, exhaustMap, map, of, switchMap, tap } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';
import { AppRoute, DEFAULT_PAGE } from '../../../core/constants/const';
import { loadFavoriteBooks } from '../../favorite/actions/favorite-book.actions';
import { loadBooks } from '../../book/actions/book.actions';
import { loadUserClubReview } from '../../club-review/actions/club-review.actions';
import { normalizeError } from '../../../core/utils/error.utils';
import { ChatGatewayService } from '../../../core/services/chat-gateway.service';
import { loadMessages } from '../../message/actions/message.actions';

@Injectable()
export class UserEffects {
  private actions$ = inject(Actions);
  private userService = inject(UserService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private chatGatewayService = inject(ChatGatewayService);

  public registerUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.registerUser),
      exhaustMap(({ newUser }) =>
        this.userService.registerUser(newUser).pipe(
          tap((userDto) => {
            this.authService.setToken(userDto.token);
            this.chatGatewayService.connect();
          }),
          map((userDto) => UserActions.registerUserSuccess({ userDto })),
          catchError((error: HttpErrorResponse) =>
            of(UserActions.registerUserFailure({ error: normalizeError(error.error) })),
          ),
        ),
      ),
    ),
  );

  public login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.login),
      switchMap(({ credential }) =>
        this.userService.login(credential).pipe(
          tap((userDto) => {
            this.authService.setToken(userDto.token);
            this.chatGatewayService.connect();
          }),
          map((userDto) => UserActions.loginSuccess({ userDto })),
          catchError((error: HttpErrorResponse) =>
            of(UserActions.loginFailure({ error: normalizeError(error.error) })),
          ),
        ),
      ),
    ),
  );

  public loadUserDataOnLoginSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.loginSuccess),
      concatMap(() => [
        loadBooks({ page: DEFAULT_PAGE }),
        loadFavoriteBooks(),
        loadUserClubReview(),
        loadMessages(),
      ]),
    ),
  );

  public checkAuth$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.checkAuth),
      switchMap(() => {
        const token = this.authService.getToken();
        if (token) {
          return this.userService.getCurrentUser().pipe(
            tap(() => this.chatGatewayService.connect()),
            map((user) => UserActions.checkAuthSuccess({ user })),
            catchError((error: HttpErrorResponse) =>
              of(UserActions.checkAuthFailure({ error: normalizeError(error.error) })),
            ),
          );
        }
        return of(UserActions.checkAuthNoToken());
      }),
    ),
  );

  public loadDataOnAuthSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.checkAuthSuccess),
      concatMap(() => [loadFavoriteBooks(), loadUserClubReview(), loadMessages()]),
    ),
  );

  public logout$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(UserActions.logout),
        tap(() => {
          this.authService.removeToken();
          this.router.navigate([AppRoute.LOGIN]);
          this.chatGatewayService.disconnect();
        }),
      ),
    { dispatch: false },
  );

  public uploadUserAvatar$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.uploadUserAvatar),
      switchMap(({ file }) => {
        const formData = new FormData();
        formData.append('avatarUrl', file);
        return this.userService.updateAvatar(formData).pipe(
          map((response) => UserActions.uploadUserAvatarSuccess({ response })),
          catchError((error: HttpErrorResponse) =>
            of(UserActions.uploadUserAvatarFailure({ error: normalizeError(error.error) })),
          ),
        );
      }),
    ),
  );

  public updateUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.updateUser),
      switchMap(({ updateUserDto }) =>
        this.userService.updateUser(updateUserDto).pipe(
          map((user) => UserActions.updateUserSuccess({ user })),
          catchError((error: HttpErrorResponse) =>
            of(UserActions.updateUserFailure({ error: normalizeError(error.error) })),
          ),
        ),
      ),
    ),
  );

  public updateUserChatStatus$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.updateUserChatStatus),
      exhaustMap(({ chatStatus }) =>
        this.userService.updateChatStatus(chatStatus).pipe(
          map((response) => UserActions.updateUserChatStatusSuccess({ response })),
          catchError((error: HttpErrorResponse) =>
            of(UserActions.updateUserChatStatusFailure({ error: normalizeError(error.error) })),
          ),
        ),
      ),
    ),
  );

  public updateUserLastReadMessage$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.updateUserLastReadMessage),
      switchMap(({ messageId }) =>
        this.userService.updateLastReadMessage(messageId).pipe(
          map((response) => UserActions.updateUserLastReadMessageSuccess({ response })),
          catchError((error: HttpErrorResponse) =>
            of(
              UserActions.updateUserLastReadMessageFailure({ error: normalizeError(error.error) }),
            ),
          ),
        ),
      ),
    ),
  );
}
