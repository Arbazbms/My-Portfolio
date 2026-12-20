import { Component, HostListener, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { profile } from '../core/profile';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink],
  templateUrl: './site-header.html',
})
export class SiteHeader {
  protected readonly profile = profile;
  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 12);
  }
}
