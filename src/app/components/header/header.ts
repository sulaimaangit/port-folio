import { Component, ElementRef, HostListener, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ActiveSectionService } from '../../services/active-section';
import { scrollToSection as scrollToPageSection } from '../../utils/scroll-to-section';

interface NavLink {
  id: string;
  path: string;
  label: string;
}

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class HeaderComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly activeId = inject(ActiveSectionService).activeId;
  readonly progress = signal(0);
  readonly links: NavLink[] = [
    { id: 'about', path: '/about', label: 'About' },
    { id: 'skills', path: '/skills', label: 'Skills' },
    { id: 'experience', path: '/experience', label: 'Experience' },
    { id: 'projects', path: '/projects', label: 'Projects' },
    { id: 'contact', path: '/contact', label: 'Contact' },
  ];

  isMenuOpen = false;

  @HostListener('window:scroll')
  @HostListener('window:resize')
  updateProgress(): void {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.progress.set(max > 0 ? Math.min(1, window.scrollY / max) : 0);
  }

  @HostListener('document:click', ['$event'])
  closeOnOutsideClick(event: MouseEvent): void {
    if (this.isMenuOpen && !this.host.nativeElement.contains(event.target as Node)) {
      this.closeMenu();
    }
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  scrollToSection(id: string): void {
    scrollToPageSection(id);
  }
}
