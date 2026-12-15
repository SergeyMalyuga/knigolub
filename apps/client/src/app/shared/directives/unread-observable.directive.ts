import { AfterViewInit, Directive, ElementRef, inject } from '@angular/core';
import { SectionObserverDirective } from './section-observer.directive';

@Directive({
  selector: '[appUnreadObservable]',
})
export class UnreadObservableDirective implements AfterViewInit {
  private elementRef = inject(ElementRef);
  private section = inject(SectionObserverDirective);

  ngAfterViewInit(): void {
    const target = this.elementRef.nativeElement as HTMLElement;
    if (target.hasAttribute('data-unread')) {
      this.section.track(target);
    }
  }
}
