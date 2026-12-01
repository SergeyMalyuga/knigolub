import {ChangeDetectionStrategy, Component, inject, Input} from '@angular/core';
import {Message} from '@knigolub/shared';
import {DatePipe, NgClass} from '@angular/common';
import {Store} from '@ngrx/store';
import {AppState} from '../../../core/models/app.state';
import {selectUserId} from '../../../store/user/selectors/user.selectors';

@Component({
  selector: 'app-message-card',
  imports: [DatePipe, NgClass],
  templateUrl: './message-card.component.html',
  styleUrl: './message-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessageCardComponent {
  @Input({required: true}) message!: Message;
  @Input({required: true}) isOwner!: boolean;
  @Input({required: true}) shouldShowHeader!: boolean;

  private readonly store = inject(Store<AppState>);
  private userId = this.store.selectSignal(selectUserId);

  protected isMention(): boolean {
   return this.message.mentions.some(mention => mention.userId === this.userId());
  }
}
