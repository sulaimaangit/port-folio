import { Component, signal } from '@angular/core';
import { profile } from '../../data/profile';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactComponent {
  readonly profile = profile;
  readonly copied = signal(false);
  readonly opportunityMailto =
    `mailto:${profile.email}?subject=${encodeURIComponent("Let's discuss an opportunity")}` +
    `&body=${encodeURIComponent(
      `Hi ${profile.name.split(' ')[0]},\r\n\r\nI'd like to discuss a role, project, or collaboration.\r\n\r\nHere's a little context:\r\n\r\nBest,\r\n`,
    )}`;

  private resetTimer?: ReturnType<typeof setTimeout>;

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(profile.email);
      this.copied.set(true);
      clearTimeout(this.resetTimer);
      this.resetTimer = setTimeout(() => this.copied.set(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }
}
