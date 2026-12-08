import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { MessageService } from '../../../core/services/message.service';
import * as MessageActions from '../actions/message.actions';
import { catchError, concatMap, exhaustMap, map, of, switchMap } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { normalizeError } from '../../../core/utils/error.utils';

@Injectable()
export class MessageEffects {
  private actions$ = inject(Actions);
  private messageService = inject(MessageService);

  public createMessage$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MessageActions.createMessage),
      exhaustMap(({ text, mentions, replyToId }) =>
        this.messageService.createMessage(text, mentions, replyToId).pipe(
          map((message) => MessageActions.createMessageSuccess({ message })),
          catchError((error: HttpErrorResponse) =>
            of(MessageActions.createMessageFailure({ error: normalizeError(error.error) })),
          ),
        ),
      ),
    ),
  );

  public loadMessages$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MessageActions.loadMessages),
      concatMap(() =>
        this.messageService.getMessages().pipe(
          map((messages) => MessageActions.loadMessagesSuccess({ messages })),
          catchError((error: HttpErrorResponse) =>
            of(MessageActions.loadMessagesFailure({ error: normalizeError(error.error) })),
          ),
        ),
      ),
    ),
  );

  public updateMessage$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MessageActions.updateMessage),
      switchMap(({ messageId, input }) =>
        this.messageService.updateMessage(messageId, input).pipe(
          map((message) => MessageActions.updateMessageSuccess({ message })),
          catchError((error: HttpErrorResponse) =>
            of(MessageActions.updateMessageFailure({ error: normalizeError(error) })),
          ),
        ),
      ),
    ),
  );

  public deleteMessage$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MessageActions.deleteMessage),
      exhaustMap(({ messageId }) =>
        this.messageService
          .deleteMessage(messageId)
          .pipe(map((response) => MessageActions.deleteMessageSuccess({ response }))),
      ),
    ),
  );
}
