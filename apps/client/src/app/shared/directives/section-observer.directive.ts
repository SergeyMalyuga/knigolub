import { Directive, ElementRef, inject, OnDestroy, output } from '@angular/core';

@Directive({
  selector: '[appSectionObserver]',
})
export class SectionObserverDirective implements OnDestroy {
  private readonly elementRef = inject<ElementRef<HTMLUListElement>>(ElementRef);
  private readonly observer?: IntersectionObserver;

  public messageSeen = output<string>();

  constructor() {
    this.observer = new IntersectionObserver(this.callback, {
      root: this.elementRef.nativeElement,
      threshold: 0.7,
    });
  }

  private callback = (entries: IntersectionObserverEntry[]) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.7) {
        const messageId = entry.target.getAttribute('data-message-id');
        if (messageId) {
          this.observer?.unobserve(entry.target);
          this.messageSeen.emit(messageId);
        }
      }
    });
  };

  public ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  public track(el: Element) {
    this.observer?.observe(el);
  }
}
