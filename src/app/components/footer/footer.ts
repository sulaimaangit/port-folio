import { Component, HostListener, signal } from '@angular/core';
import { profile } from '../../data/profile';
import { scrollToSection } from '../../utils/scroll-to-section';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class FooterComponent {
  readonly name = profile.name;
  readonly year = new Date().getFullYear();
  readonly showBackToTop = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.showBackToTop.set(window.scrollY > window.innerHeight * 0.8);
  }

  backToTop(): void {
    scrollToSection('home');
  }
}
