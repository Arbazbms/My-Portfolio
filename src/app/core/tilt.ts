import { Directive, ElementRef, inject } from '@angular/core';

/**
 * Subtle 3D tilt that follows the mouse. Ignored for touch input and when the
 * user prefers reduced motion. The element's CSS reads --tilt-x / --tilt-y.
 */
@Directive({
  selector: '[appTilt]',
  host: {
    '(pointermove)': 'onMove($event)',
    '(pointerleave)': 'reset()',
    '(pointercancel)': 'reset()',
  },
})
export class Tilt {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly enabled =
    typeof matchMedia === 'function' && !matchMedia('(prefers-reduced-motion: reduce)').matches;

  protected onMove(event: PointerEvent): void {
    if (!this.enabled || event.pointerType === 'touch') {
      return;
    }

    const rect = this.el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    this.el.style.setProperty('--tilt-x', `${(-y * 8).toFixed(2)}deg`);
    this.el.style.setProperty('--tilt-y', `${(x * 10).toFixed(2)}deg`);
  }

  protected reset(): void {
    this.el.style.removeProperty('--tilt-x');
    this.el.style.removeProperty('--tilt-y');
  }
}
