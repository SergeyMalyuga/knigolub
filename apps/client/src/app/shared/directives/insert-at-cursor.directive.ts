import { Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[appInsertAtCursor]',
})
export class InsertAtCursorDirective {
  private elementRef = inject<ElementRef<HTMLInputElement>>(ElementRef);

  public insert(text: string): void {
    const target = this.elementRef.nativeElement;

    target.focus();

    const start = target.selectionStart ?? target.value.length;
    const end = target.selectionEnd ?? target.value.length;

    target.setRangeText(text, start, end, 'end');

    target.dispatchEvent(new Event('input', { bubbles: true }));
  }
}
