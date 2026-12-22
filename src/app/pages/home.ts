import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { profile } from '../core/profile';
import { Reveal } from '../core/reveal';
import { Tilt } from '../core/tilt';
import { SocialIcon } from '../layout/social-icon';

@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule, Reveal, Tilt, SocialIcon],
  templateUrl: './home.html',
})
export class Home {
  protected readonly profile = profile;
  protected readonly submitted = signal(false);
  /** tel: link with spaces and punctuation stripped so phones can dial it. */
  protected readonly phoneHref = `tel:${profile.phone.replace(/[^\d+]/g, '')}`;
  /** The role currently shown (and typed out) in the hero. */
  protected readonly typedRole = signal<string>(profile.roles[0] ?? '');

  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      this.route.fragment.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((fragment) => {
        if (!fragment) {
          return;
        }
        document.getElementById(fragment)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    afterNextRender(() => this.startRoleRotation());
  }

  protected readonly contactForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(12)]],
  });

  sendMessage(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const { name, email, message } = this.contactForm.getRawValue();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    this.submitted.set(true);
  }

  /** Types out and deletes each role in turn. With reduced motion, shows all roles statically. */
  private startRoleRotation(): void {
    const roles: readonly string[] = profile.roles;
    if (roles.length === 0) {
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.typedRole.set(roles.join(' · '));
      return;
    }

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = roles[roleIndex];
      charIndex += deleting ? -1 : 1;
      this.typedRole.set(current.slice(0, charIndex));

      let delay = deleting ? 35 : 70;
      if (!deleting && charIndex === current.length) {
        deleting = true;
        delay = 1800;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 300;
      }

      timer = setTimeout(tick, delay);
    };

    // The first role is already fully visible; let it sit before it starts rotating.
    timer = setTimeout(tick, 1800);
    this.destroyRef.onDestroy(() => clearTimeout(timer));
  }
}
