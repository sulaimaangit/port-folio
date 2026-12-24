import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { projects } from '../../data/profile';
import { scrollToSection } from '../../utils/scroll-to-section';
import { ScrambleDirective } from '../../directives/scramble';

@Component({
  selector: 'app-work',
  imports: [ScrambleDirective, RouterLink],
  templateUrl: './work.html',
  styleUrl: './work.css',
})
export class WorkComponent {
  readonly projects = projects;
  readonly openId = signal<string | null>(null);

  toggle(id: string): void {
    this.openId.update((current) => (current === id ? null : id));
  }

  goToConnect(): void {
    scrollToSection('connect');
  }
}
