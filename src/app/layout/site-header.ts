import { afterNextRender, Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PaletteService } from '../core/palette';
import { profile } from '../core/profile';
import { ThemeService } from '../core/theme';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink],
  templateUrl: './site-header.html',
})
export class SiteHeader {
  protected readonly profile = profile;
  protected readonly themeService = inject(ThemeService);
  protected readonly palette = inject(PaletteService);
  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);
  /** Page scroll progress from 0 to 1. */
  protected readonly progress = signal(0);
  /** Fragment of the section currently under the header, or '' above the first section. */
  protected readonly activeSection = signal('');

  private readonly sectionIds = [...profile.nav.map((item) => item.fragment), 'contact'];
  private frame = 0;

  constructor() {
    afterNextRender(() => this.update());
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  onViewportChange(): void {
    if (this.frame) {
      return;
    }
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      this.update();
    });
  }

  private update(): void {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    this.scrolled.set(window.scrollY > 12);
    this.progress.set(maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0);

    // A section is "current" once its top has passed just below the sticky header.
    const probe = 140;
    let current = '';
    for (const id of this.sectionIds) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= probe) {
        current = id;
      }
    }

    // At the very bottom, the last section is current even if it is too short to reach the probe line.
    if (maxScroll > 0 && window.scrollY >= maxScroll - 4) {
      current = this.sectionIds[this.sectionIds.length - 1];
    }

    this.activeSection.set(current);
  }
}
