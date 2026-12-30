import {inject, Injectable} from '@angular/core';
import {createEffect} from '@ngrx/effects';
import {ChatGatewayService} from '../../core/services/chat-gateway.service';
import {selectUserName} from '../user/selectors/user.selectors';
import {Store} from '@ngrx/store';
import {AppState} from '../../core/models/app.state';
import {filter, map} from 'rxjs';
import {createBookReviewSuccess, updateBookReviewSuccess} from '../book-review/actions/book-review.actions';

@Injectable()
export class BookReviewSocketEffects {

  private readonly store = inject(Store<AppState>);
  private readonly chatGateway = inject(ChatGatewayService);
  private readonly currentUserName = this.store.selectSignal(selectUserName);

  readonly bookReviewCreate$ = createEffect(() =>
    this.chatGateway.bookReviewCreate$.pipe(
      filter(review => review.author.name !== this.currentUserName()),
      map(review => createBookReviewSuccess({review}))));

  readonly bookReviewUpdate$ = createEffect(() =>
    this.chatGateway.bookReviewUpdate$.pipe(
      filter(review => review.author.name !== this.currentUserName()),
      map(review => updateBookReviewSuccess({review}))));
}
