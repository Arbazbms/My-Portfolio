import { Component } from '@angular/core';
import { profile } from '../core/profile';
import { SocialIcon } from './social-icon';

@Component({
  selector: 'app-site-footer',
  imports: [SocialIcon],
  templateUrl: './site-footer.html',
})
export class SiteFooter {
  protected readonly profile = profile;
  protected readonly year = new Date().getFullYear();
}
