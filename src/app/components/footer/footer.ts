import { Component, HostListener, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { profile } from '../../data/profile';
import { scrollToSection } from '../../utils/scroll-to-section';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class FooterComponent {
  readonly profile = profile;
  readonly year = new Date().getFullYear();
  readonly showBackToTop = signal(false);
  readonly links = [
    { id: 'about', path: '/about', label: 'Overview' },
    { id: 'skills', path: '/skills', label: 'Skills' },
    { id: 'journey', path: '/journey', label: 'Journey' },
    { id: 'work', path: '/work', label: 'Work' },
    { id: 'connect', path: '/connect', label: 'Connect' },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.showBackToTop.set(window.scrollY > window.innerHeight * 0.8);
  }

  scrollTo(id: string): void {
    scrollToSection(id);
  }
}
