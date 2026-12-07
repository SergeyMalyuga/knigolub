import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  inject,
  Input,
  Output,
  signal,
} from '@angular/core';
import { Message, ReplyPreview } from '@knigolub/shared';
import { DatePipe, NgClass } from '@angular/common';
import { Store } from '@ngrx/store';
import { AppState } from '../../../core/models/app.state';
import { selectUserId } from '../../../store/user/selectors/user.selectors';
import { MessagePanelState } from '../../../core/types/message-panel-state.type';
import { MESSAGE_PANEL_MODE } from '../../../core/constants/const';
import { isEqual } from 'date-fns';

@Component({
  selector: 'app-message-card',
  imports: [DatePipe, NgClass],
  templateUrl: './message-card.component.html',
  styleUrl: './message-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessageCardComponent {
  @Input({ required: true }) message!: Message;
  @Input({ required: true }) isOwner!: boolean;
  @Input({ required: true }) shouldShowHeader!: boolean;
  @Input({ required: true }) replyPreview!: ReplyPreview | null;

  @Output() editMessageRequested = new EventEmitter<MessagePanelState>();
  @Output() replyToMessageRequested = new EventEmitter<MessagePanelState>();
  @Output() scrollToMessageRequested = new EventEmitter<string>();

  private readonly store = inject(Store<AppState>);
  private userId = this.store.selectSignal(selectUserId);

  protected isEditBtnVisible = signal<boolean>(false);

  protected isMention(): boolean {
    return this.message.mentions.some((mention) => mention.userId === this.userId());
  }

  protected showEditBtn() {
    this.isEditBtnVisible.set(true);
  }

  protected hideEditBtn() {
    this.isEditBtnVisible.set(false);
  }

  protected requestEditMessage(): void {
    this.editMessageRequested.emit({ mode: MESSAGE_PANEL_MODE.EDIT, message: this.message });
  }

  protected requestReplyToMessage(): void {
    this.replyToMessageRequested.emit({ mode: MESSAGE_PANEL_MODE.REPLY, message: this.message });
  }

  protected requestScrollToMessage() {
    const messageId = this.message.replyTo?.id;
    if (messageId) {
      this.scrollToMessageRequested.emit(messageId);
    }
  }

  protected get isEdited(): boolean {
    return !isEqual(this.message.createdAt, this.message.updatedAt);
  }

  protected get displayedTime(): Date {
    return this.isEdited ? this.message.updatedAt : this.message.createdAt;
  }
}
