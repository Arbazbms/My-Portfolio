import { Injectable, signal } from '@angular/core';

/** Open/closed state of the command palette, shared by the header button and the palette itself. */
@Injectable({ providedIn: 'root' })
export class PaletteService {
  readonly isOpen = signal(false);
  /** True when the palette was opened with the keyboard shortcut, which reveals the easter egg. */
  readonly viaShortcut = signal(false);

  open(viaShortcut = false): void {
    this.viaShortcut.set(viaShortcut);
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
  }

  toggle(viaShortcut = false): void {
    if (this.isOpen()) {
      this.close();
    } else {
      this.open(viaShortcut);
    }
  }
}
