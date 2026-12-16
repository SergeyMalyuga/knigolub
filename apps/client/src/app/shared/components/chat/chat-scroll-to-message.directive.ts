import { Directive, ElementRef, inject } from '@angular/core';
import { SCROLL_BEHAVIORS } from '../../../core/constants/const';
import { AppScrollBehavior } from '../../../core/types/scroll-behavior.type';

@Directive({
  selector: '[appChatScrollToMessage]',
})
export class ChatScrollToMessageDirective {
  private elementRef = inject<ElementRef<HTMLUListElement>>(ElementRef);

  public scrollToMessage(
    messageId: string,
    behavior: AppScrollBehavior = SCROLL_BEHAVIORS.SMOOTH,
  ): void {
    const target = this.elementRef.nativeElement.querySelector(`[data-message-id="${messageId}"]`);

    if (!target) return;

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : behavior, block: 'center' });
  }
}
