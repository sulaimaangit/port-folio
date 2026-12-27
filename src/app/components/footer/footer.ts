import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { profile } from '../../data/profile';
import { scrollToSection } from '../../utils/scroll-to-section';

/** Filled in by the deploy workflow, empty everywhere else. */
declare const BUILD_VERSION: string;
declare const BUILD_DATE: string;

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class FooterComponent {
  readonly profile = profile;
  readonly year = new Date().getFullYear();
  readonly version = BUILD_VERSION;
  readonly released = BUILD_DATE;
  readonly scrollToSection = scrollToSection;
}
