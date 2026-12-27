import { Component, signal } from '@angular/core';
import { profile } from '../../data/profile';
import { ProjectVisualComponent } from '../project-visual/project-visual';

@Component({
  selector: 'app-contact',
  imports: [ProjectVisualComponent],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactComponent {
  readonly profile = profile;
  readonly copied = signal(false);
  readonly opportunityMailto =
    `mailto:${profile.email}?subject=${encodeURIComponent("Let's Discuss an Opportunity")}` +
    `&body=${encodeURIComponent(
      `Hi ${profile.shortName},\r\n\r\nI'd like to discuss a role, a project, or a collaboration.\r\n\r\nHere's a little context:\r\n\r\nBest,\r\n`,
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
