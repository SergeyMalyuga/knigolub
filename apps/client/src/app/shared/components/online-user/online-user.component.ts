import { ChangeDetectionStrategy, Component, computed, Input, input, output } from '@angular/core';
import { CHAT_STATUS_CONFIG, OnlineUser } from '@knigolub/shared';
import { interval, map, startWith } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { formatDistanceToNow } from 'date-fns';
import { ru } from 'date-fns/locale';

@Component({
  selector: 'li[app-online-user]',
  imports: [],
  host: { class: 'online-user' },
  templateUrl: './online-user.component.html',
  styleUrl: './online-user.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OnlineUserComponent {
  @Input({ required: true }) isFullView!: boolean;

  readonly onlineUser = input.required<OnlineUser>();
  readonly mentionRequested = output<OnlineUser>();

  private timer$ = interval(60000).pipe(
    startWith(0),
    map(() => Date.now()),
  );
  private now = toSignal(this.timer$);

  protected readonly CHAT_STATUS_CONFIG = CHAT_STATUS_CONFIG;

  protected readonly isOnline = computed(
    () => this.onlineUser().chatStatus === CHAT_STATUS_CONFIG.ONLINE.value,
  );

  protected readonly isOffline = computed(
    () => this.onlineUser().chatStatus === CHAT_STATUS_CONFIG.OFFLINE.value,
  );

  protected readonly isAway = computed(
    () => this.onlineUser().chatStatus === CHAT_STATUS_CONFIG.AWAY.value,
  );

  protected readonly sinceLabel = computed(() => {
    this.now();
    const user = this.onlineUser();
    if (user.chatStatus === CHAT_STATUS_CONFIG.ONLINE.value) {
      return `в сети: ${formatDistanceToNow(user.onlineSince, { locale: ru })}`;
    }
    return user.awaySince
      ? `отошёл: ${formatDistanceToNow(user.awaySince, { locale: ru, addSuffix: true })}`
      : 'отошёл';
  });

  protected readonly sinceIso = computed(() => {
    const user = this.onlineUser();
    return user.chatStatus === CHAT_STATUS_CONFIG.AWAY.value && user.awaySince
      ? user.awaySince
      : user.onlineSince;
  });

  public requestMention() {
    this.mentionRequested.emit(this.onlineUser());
  }
}
