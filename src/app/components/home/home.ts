import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { buildStats, profile } from '../../data/profile';
import { scrollToSection as scrollToPageSection } from '../../utils/scroll-to-section';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {
  readonly profile = profile;
  readonly stats = buildStats();

  scrollToSection(id: string): void {
    scrollToPageSection(id);
  }
}
