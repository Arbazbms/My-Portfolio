import { afterNextRender, DestroyRef, Directive, ElementRef, inject, input } from '@angular/core';

/**
 * Fades and slides an element in the first time it scrolls into view.
 * Does nothing (content stays visible) when the user prefers reduced motion
 * or the browser has no IntersectionObserver.
 */
@Directive({
  selector: '[appReveal]',
  host: { '[style.--reveal-delay]': 'revealDelay() + "ms"' },
})
export class Reveal {
  /** Stagger delay in milliseconds. */
  readonly revealDelay = input(0);

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    const canAnimate =
      typeof IntersectionObserver !== 'undefined' &&
      typeof matchMedia === 'function' &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!canAnimate) {
      return;
    }

    this.el.classList.add('reveal');

    afterNextRender(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
      );

      observer.observe(this.el);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
