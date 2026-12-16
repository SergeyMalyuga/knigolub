import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  OnDestroy,
  OnInit,
  Signal,
  signal,
  viewChild,
} from '@angular/core';
import { CdkDrag, CdkDragHandle } from '@angular/cdk/drag-drop';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { ChatService } from '../../../core/services/chat.service';
import { ChatDragConstraintDirective } from '../../directives/chat-drag-constraint.directive';
import { CloseOnEscapeDirective } from '../../directives/close-on-escape.directive';
import { Store } from '@ngrx/store';
import { AppState } from '../../../core/models/app.state';
import {
  selectChatUser,
  selectLastReadMessage,
  selectUpdateUserStatus,
  selectUserId,
} from '../../../store/user/selectors/user.selectors';
import { MatFormField, MatLabel } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { NgClass } from '@angular/common';
import { CHAT_STATUS_CONFIG, ChatStatus, Message, NewMention, OnlineUser } from '@knigolub/shared';
import {
  resetUserUpdateStatus,
  updateUserChatStatus,
  updateUserLastReadMessage,
} from '../../../store/user/actions/user.actions';
import { filter } from 'rxjs';
import {
  ICONS,
  MESSAGE_ERRORS_MESSAGES,
  MESSAGE_PANEL_MODE,
  OPERATION_STATUS,
  RELATIVE_DAY_LABELS,
  SCROLL_BEHAVIORS,
  SEPARATOR_HIDE_GRACE_MS,
  UpdateUserStatus,
} from '../../../core/constants/const';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EmojiComponent } from '../emoji-picker/emoji.component';
import { InsertAtCursorDirective } from '../../directives/insert-at-cursor.directive';
import { Emoji } from '@nicematic/emoji-picker';
import { MessageCreateDto } from '../../../core/types/message-create.dto';
import { form, FormField, minLength, required, validate } from '@angular/forms/signals';
import { messageValidator } from '../../validators/message.validator';
import { FormsModule } from '@angular/forms';
import {
  selectMessages,
  selectMessageStatus,
} from '../../../store/message/selectors/message.selectors';
import {
  createMessage,
  resetMessageStatus,
  updateMessage,
} from '../../../store/message/actions/message.actions';
import { MessageCardComponent } from '../message-card/message-card.component';
import { ChatScrollBottomDirective } from '../../directives/chat-scroll-bottom.directive';
import {
  selectUsersOnline,
  selectUsersOnlineTotal,
} from '../../../store/online-user/selectors/online-user.selectors';
import { OnlineUserComponent } from '../online-user/online-user.component';
import { isTagInText } from '../../../core/utils/tag.utils';
import { MessagePanelState } from '../../../core/types/message-panel-state.type';
import { MessagePanelMode } from '../../../core/types/message-panel-mode.type';
import { ChatScrollToMessageDirective } from './chat-scroll-to-message.directive';
import { format, isSameDay, isToday, isYesterday } from 'date-fns';
import { ru } from 'date-fns/locale';
import { SectionObserverDirective } from '../../directives/section-observer.directive';
import { UnreadObservableDirective } from '../../directives/unread-observable.directive';
import { MatBadge } from '@angular/material/badge';
import {
  selectUnreadMessages,
  selectUnreadMessagesTotal,
} from '../../../store/shared/selectors/unread.selectors';

@Component({
  selector: 'app-chat',
  imports: [
    CdkDrag,
    MatIconButton,
    MatIcon,
    CdkDragHandle,
    ChatDragConstraintDirective,
    CloseOnEscapeDirective,
    MatFormField,
    MatLabel,
    MatSelect,
    MatOption,
    NgClass,
    EmojiComponent,
    InsertAtCursorDirective,
    FormField,
    FormsModule,
    MessageCardComponent,
    ChatScrollBottomDirective,
    OnlineUserComponent,
    ChatScrollToMessageDirective,
    SectionObserverDirective,
    UnreadObservableDirective,
    MatBadge,
  ],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatComponent implements OnInit, OnDestroy {
  private readonly store = inject(Store<AppState>);
  private readonly chatService = inject(ChatService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly insertAtCursorDirective = viewChild.required(InsertAtCursorDirective);
  private readonly chatScrollDirective = viewChild.required(ChatScrollBottomDirective);
  private readonly chatScrollToMessageDirective = viewChild.required(ChatScrollToMessageDirective);
  private readonly messageModel = signal<MessageCreateDto>({ text: '' });
  private separatorHideTimer: ReturnType<typeof setTimeout> | null = null;

  protected readonly CHAT_STATUS_CONFIG = CHAT_STATUS_CONFIG;
  protected readonly showScrollButton = computed(() => !this.chatScrollDirective().isNearBottom());
  protected readonly ICONS = ICONS;
  protected readonly lastReadMessage = this.store.selectSignal(selectLastReadMessage);
  protected readonly userId = this.store.selectSignal(selectUserId);

  protected messageToEdit = signal<Message | null>(null);
  protected messageReplyTo = signal<Message | null>(null);
  protected messagePanel = signal<MessagePanelMode | null>(null);
  protected isPreviewVisible = computed(() => this.messagePanel() !== null);

  protected readonly messagePreviewTitle = computed(() => {
    return this.messagePanel() === MESSAGE_PANEL_MODE.EDIT
      ? 'Редактировать сообщение'
      : `Ответ для ${this.messageReplyTo()?.author?.name}`;
  });

  protected readonly messagePreviewText = computed(() => {
    return this.messagePanel() === MESSAGE_PANEL_MODE.EDIT
      ? this.messageToEdit()?.text
      : this.messageReplyTo()?.text;
  });

  protected readonly unreadMessages = this.store.selectSignal(selectUnreadMessages);
  protected readonly unreadMessagesTotal = this.store.selectSignal(selectUnreadMessagesTotal);

  private firstUnreadMessage = signal<Message | null>(null);

  protected readonly messagesWithMeta = computed(() => {
    const messages = this.messages();
    const lastReadCreatedAt = this.lastReadMessage()?.createdAt;

    const boundary = lastReadCreatedAt ? new Date(lastReadCreatedAt) : null;

    const firstUnreadMessage = this.firstUnreadMessage();

    return messages.map((message, index) => {
      const messageDate = new Date(message.createdAt);
      return {
        message,
        showHeader: this.shouldShowHeader(index, messages),
        showDateSeparator: !this.isSameDay(index, messages),
        isConsecutive: this.isSameAuthor(index, messages),
        isUnread: boundary === null || messageDate > boundary,
        isFirstUnread: firstUnreadMessage?.id === message.id,
      };
    });
  });

  public user = this.store.selectSignal(selectChatUser);
  public chatStatus = computed<ChatStatus>(() => this.user().chatStatus);
  public messages: Signal<Message[]> = this.store.selectSignal(selectMessages);
  public usersOnlineTotal = this.store.selectSignal(selectUsersOnlineTotal);
  public usersOnline = this.store.selectSignal(selectUsersOnline);
  public mentions: NewMention[] = [];
  public isSidebarOpen = signal<boolean>(this.chatService.getSidebarState());
  public isFirstOpen = signal<boolean>(true);

  public messageForm = form(this.messageModel, (fieldPath) => {
    required(fieldPath.text, { message: MESSAGE_ERRORS_MESSAGES.message.required });
    minLength(fieldPath.text, 1, { message: MESSAGE_ERRORS_MESSAGES.message.minLength });
    validate(fieldPath.text, (ctx) => messageValidator(ctx.value()));
  });

  constructor() {
    effect(() => {
      if (!this.firstUnreadMessage()) return;
      if (this.separatorHideTimer !== null) return;

      const unreadMessageTotal = this.unreadMessagesTotal();
      if (unreadMessageTotal === 0) {
        this.separatorHideTimer = setTimeout(
          () => this.firstUnreadMessage.set(null),
          SEPARATOR_HIDE_GRACE_MS,
        );
      }
    });

    afterRenderEffect(() => {
      if (!this.isFirstOpen()) return;
      if (this.messages().length === 0) return;

      if (this.unreadMessagesTotal() > 0) {
        const [firstUnread] = this.unreadMessages();
        this.firstUnreadMessage.set(firstUnread);
        this.chatScrollToMessageDirective().scrollToMessage(firstUnread.id, SCROLL_BEHAVIORS.AUTO);
      }

      this.isFirstOpen.set(false);
    });
  }

  ngOnDestroy(): void {
    if (this.separatorHideTimer !== null) {
      clearTimeout(this.separatorHideTimer);
      this.separatorHideTimer = null;
    }
  }

  ngOnInit(): void {
    this.store
      .select(selectUpdateUserStatus)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        filter(
          (status) => status === UpdateUserStatus.SUCCESS || status === UpdateUserStatus.ERROR,
        ),
      )
      .subscribe(() => this.store.dispatch(resetUserUpdateStatus()));

    this.store
      .select(selectMessageStatus)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        filter(
          (status) => status === OPERATION_STATUS.SUCCESS || status === OPERATION_STATUS.ERROR,
        ),
      )
      .subscribe(() => {
        this.messageForm().reset({ text: '' });
        this.store.dispatch(resetMessageStatus());
      });
  }

  /**
   * Определяет итоговый список упоминаний сообщения: выбранные при наборе
   * плюс упоминания редактируемого сообщения, минус те, чьи теги исчезли из текста.
   */
  private resolveMentions(text: string): NewMention[] {
    const existing = new Set(this.mentions.map((mention) => mention.tag));
    const edited = this.messageToEdit();
    const merged = edited
      ? [...this.mentions, ...edited.mentions.filter((mention) => !existing.has(mention.tag))]
      : this.mentions;
    return merged.filter((mention) => isTagInText(mention.tag, text));
  }

  private isSameDay(index: number, messages: Message[]) {
    if (index === 0) return false;

    const prevMessage = messages[index - 1];
    const currentMessage = messages[index];

    return isSameDay(prevMessage.createdAt, currentMessage.createdAt);
  }

  private shouldShowHeader(index: number, messages: Message[]) {
    if (index === 0) return true;

    const prevMessage = messages[index - 1];
    const currentMessage = messages[index];

    return prevMessage.author.id !== currentMessage.author.id;
  }

  private isSameAuthor(index: number, messages: Message[]) {
    if (index + 1 >= messages.length) return false;

    const currentMsg = messages[index];
    const nextMsg = messages[index + 1];

    return currentMsg.author.id === nextMsg.author.id;
  }

  protected openMessagePreview(state: MessagePanelState): void {
    if (state.mode === MESSAGE_PANEL_MODE.EDIT) {
      if (this.messageReplyTo()) {
        this.messageReplyTo.set(null);
      }
      this.messageForm.text().value.set(state.message.text);
      this.messageToEdit.set(state.message);
    } else {
      this.messageForm.text().reset('');
      if (this.messageToEdit()) {
        this.messageToEdit.set(null);
      }
      this.messageReplyTo.set(state.message);
    }
    this.messagePanel.set(state.mode);
  }

  protected closeMessagePreview(): void {
    if (this.messageToEdit()) {
      this.messageToEdit.set(null);
    } else {
      this.messageReplyTo.set(null);
    }
    this.messagePanel.set(null);
    this.messageForm.text().reset('');
  }

  protected scrollToMessage(messageId: string): void {
    this.chatScrollToMessageDirective().scrollToMessage(messageId);
  }

  protected displayedDay(date: Date): string {
    if (isYesterday(date)) {
      return RELATIVE_DAY_LABELS.YESTERDAY;
    } else if (isToday(date)) {
      return RELATIVE_DAY_LABELS.TODAY;
    }
    return format(date, 'dd MMMM yyyy', { locale: ru });
  }

  public closeChat(): void {
    this.chatService.closeChat();
  }

  public selectChatStatus(status: ChatStatus): void {
    this.store.dispatch(updateUserChatStatus({ chatStatus: status }));
  }

  public onEmojiSelected(emoji: Emoji) {
    this.insertAtCursorDirective().insert(emoji.char);
  }

  public scrollDown(): void {
    this.chatScrollDirective().scrollBottom();
  }

  public onSubmit() {
    if (this.messageForm().valid()) {
      const { text } = this.messageForm().value();
      this.mentions = this.resolveMentions(text);
      const message = this.messageToEdit();
      if (message) {
        this.store.dispatch(
          updateMessage({ messageId: message.id, input: { text, mentions: this.mentions } }),
        );
      } else {
        this.store.dispatch(
          createMessage({
            text,
            mentions: this.mentions,
            replyToId: this.messageReplyTo()?.id,
          }),
        );
      }
      this.closeMessagePreview();
      this.mentions = [];
    }
  }

  public mentionUser(user: OnlineUser): void {
    const text = this.messageForm.text().value();
    const tag = `@${user.name}`;
    if (!isTagInText(tag, text)) {
      if (!this.mentions.some((mention) => mention.userId === user.id)) {
        this.mentions.push({ userId: user.id, tag });
      }
    }
    this.insertAtCursorDirective().insert(tag);
  }

  protected toggleSidebar(): void {
    this.isSidebarOpen.set(!this.isSidebarOpen());
    this.chatService.setSidebarState(this.isSidebarOpen());
  }

  protected updateLastReadMessage(messageId: string): void {
    this.store.dispatch(updateUserLastReadMessage({ messageId }));
  }
}
