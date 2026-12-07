import {Directive, ElementRef, inject} from '@angular/core';

@Directive({
  selector: '[appChatScrollToMessage]',
})
export class ChatScrollToMessageDirective {
  private elementRef = inject<ElementRef<HTMLUListElement>>(ElementRef);

  public scrollToMessage(messageId: string) {
    const target = this.elementRef.nativeElement.querySelector(
      `[data-message-id="${messageId}"]`);

    if (!target) return;

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  }
}
