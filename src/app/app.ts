import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommandPalette } from './layout/command-palette';
import { SiteFooter } from './layout/site-footer';
import { SiteHeader } from './layout/site-header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SiteHeader, SiteFooter, CommandPalette],
  templateUrl: './app.html',
})
export class App {}
