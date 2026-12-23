import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './components/footer/footer';
import { HeaderComponent } from './components/header/header';
import { scrollToSection } from './utils/scroll-to-section';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, RouterOutlet, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  skipToContent(event: Event): void {
    event.preventDefault();
    scrollToSection('about');
    document.getElementById('about')?.focus({ preventScroll: true });
  }
}
