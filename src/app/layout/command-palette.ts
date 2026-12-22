import { DOCUMENT } from '@angular/common';
import { Component, computed, effect, ElementRef, HostListener, inject, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { PaletteService } from '../core/palette';
import { profile } from '../core/profile';
import { ThemeService } from '../core/theme';

interface PaletteAction {
  id: string;
  label: string;
  group: string;
  keywords: string;
  run: () => void;
}

@Component({
  selector: 'app-command-palette',
  templateUrl: './command-palette.html',
})
export class CommandPalette {
  protected readonly palette = inject(PaletteService);
  protected readonly query = signal('');
  protected readonly activeIndex = signal(0);

  private readonly theme = inject(ThemeService);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput');
  private returnFocusTo: HTMLElement | null = null;

  private readonly actions = computed<PaletteAction[]>(() => {
    const sections = [
      ...profile.nav.map((item) => ({ id: item.fragment, label: item.label })),
      { id: 'contact', label: 'Contact' },
    ];

    const goTo = sections.map<PaletteAction>((section) => ({
      id: `go-${section.id}`,
      label: `Go to ${section.label}`,
      group: 'Navigate',
      keywords: section.id,
      run: () => this.goToSection(section.id),
    }));

    const nextTheme = this.theme.theme() === 'dark' ? 'light' : 'dark';
    const appearance: PaletteAction = {
      id: 'toggle-theme',
      label: `Switch to ${nextTheme} theme`,
      group: 'Appearance',
      keywords: 'theme dark light mode toggle appearance',
      run: () => this.theme.toggle(),
    };

    const links = profile.socials.map<PaletteAction>((link) => ({
      id: `link-${link.label}`,
      label: `Open ${link.label}`,
      group: 'Links',
      keywords: `${link.label} social link profile`,
      run: () => this.openLink(link.href),
    }));

    return [...goTo, appearance, ...links];
  });

  protected readonly results = computed(() => {
    const words = this.query().trim().toLowerCase().split(/\s+/).filter(Boolean);
    const all = this.actions();
    if (words.length === 0) {
      return all;
    }
    return all.filter((action) => {
      const haystack = `${action.label} ${action.keywords} ${action.group}`.toLowerCase();
      return words.every((word) => haystack.includes(word));
    });
  });

  constructor() {
    effect(() => {
      if (this.palette.isOpen()) {
        this.returnFocusTo = this.document.activeElement as HTMLElement | null;
        this.query.set('');
        this.activeIndex.set(0);
        setTimeout(() => this.searchInput()?.nativeElement.focus());
      } else if (this.returnFocusTo) {
        this.returnFocusTo.focus();
        this.returnFocusTo = null;
      }
    });
  }

  @HostListener('document:keydown', ['$event'])
  protected onDocumentKeydown(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.palette.toggle(true);
      return;
    }

    if (event.key === 'Escape' && this.palette.isOpen()) {
      event.preventDefault();
      this.palette.close();
    }
  }

  protected onQuery(value: string): void {
    this.query.set(value);
    this.activeIndex.set(0);
  }

  protected onInputKeydown(event: KeyboardEvent): void {
    const count = this.results().length;

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (count) {
          this.activeIndex.update((index) => (index + 1) % count);
          this.keepActiveVisible();
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (count) {
          this.activeIndex.update((index) => (index - 1 + count) % count);
          this.keepActiveVisible();
        }
        break;
      case 'Enter':
        event.preventDefault();
        this.run(this.results()[this.activeIndex()]);
        break;
      case 'Tab':
        // The input is the only interactive element; keep focus inside the dialog.
        event.preventDefault();
        break;
    }
  }

  protected run(action: PaletteAction | undefined): void {
    if (!action) {
      return;
    }
    this.palette.close();
    action.run();
  }

  private keepActiveVisible(): void {
    setTimeout(() =>
      this.document
        .getElementById(`palette-option-${this.activeIndex()}`)
        ?.scrollIntoView({ block: 'nearest' }),
    );
  }

  private goToSection(id: string): void {
    // Navigating handles arriving from another route (e.g. the 404 page);
    // the scroll below covers the case where the URL fragment is unchanged.
    void this.router.navigate(['/'], { fragment: id });
    setTimeout(() => this.document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }

  private openLink(href: string): void {
    const view = this.document.defaultView;
    if (!view) {
      return;
    }
    if (href.startsWith('mailto:')) {
      view.location.href = href;
    } else {
      view.open(href, '_blank', 'noopener,noreferrer');
    }
  }
}
