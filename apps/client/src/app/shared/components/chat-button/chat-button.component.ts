import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ChatService } from '../../../core/services/chat.service';
import { NgClass } from '@angular/common';
import { MatBadge } from '@angular/material/badge';
import { Store } from '@ngrx/store';
import { AppState } from '../../../core/models/app.state';
import { selectMessages } from '../../../store/message/selectors/message.selectors';
import { selectLastReadMessage, selectUserId } from '../../../store/user/selectors/user.selectors';

@Component({
  selector: 'app-chat-button',
  imports: [NgClass, MatBadge],
  templateUrl: './chat-button.component.html',
  styleUrl: './chat-button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatButtonComponent {
  private readonly store = inject(Store<AppState>);
  private chatService = inject(ChatService);
  private readonly messages = this.store.selectSignal(selectMessages);
  private readonly lastReadMessage = this.store.selectSignal(selectLastReadMessage);
  private readonly userId = this.store.selectSignal(selectUserId);

  protected unreadMessagesTotal = computed(() => {
    const index = this.messages().findIndex((m) => m.id === this.lastReadMessage()?.id);
    if (index > -1) {
      return this.messages()
        .slice(index + 1)
        .filter((m) => m.author.id !== this.userId()); //TODO добавить вне окна времени
    }
    return [];
  });

  public isOpen = this.chatService.isOpen;

  onOpenChat() {
    this.chatService.openChat();
  }
}
