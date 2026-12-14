import { inject, Injectable, signal } from '@angular/core';
import { Overlay } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { ChatComponent } from '../../shared/components/chat/chat.component';

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private static readonly STORAGE_KEY = 'knigolub:chat:is_sidebar_open';
  private overlay = inject(Overlay);
  private overlayRef = this.overlay.create({
    positionStrategy: this.overlay.position().global().right('20px').bottom('20px'),
    hasBackdrop: false,
    scrollStrategy: this.overlay.scrollStrategies.noop(),
    panelClass: 'chat-overlay',
  });

  public isOpen = signal<boolean>(false);

  public openChat() {
    if (this.overlayRef.hasAttached()) {
      return;
    }

    this.overlayRef.attach(new ComponentPortal(ChatComponent));
    this.isOpen.set(true);
  }

  public closeChat() {
    if (this.overlayRef) {
      this.overlayRef.detach();
      this.isOpen.set(false);
    }
  }

  public getSidebarState(): boolean {
    try {
      return sessionStorage.getItem(ChatService.STORAGE_KEY) === 'true';
    } catch {
      return true;
    }
  }

  public setSidebarState(isOpen: boolean) {
    try {
      sessionStorage.setItem(ChatService.STORAGE_KEY, String(isOpen));
    } catch (error) {
      console.warn('[ChatService] состояние сайдбара не сохранено', error);
    }
  }
}
