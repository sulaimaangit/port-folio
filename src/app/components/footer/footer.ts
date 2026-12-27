import { Component } from '@angular/core';
import { profile } from '../../data/profile';

/** Filled in by the deploy workflow, empty everywhere else. */
declare const BUILD_VERSION: string;
declare const BUILD_DATE: string;

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class FooterComponent {
  readonly profile = profile;
  readonly year = new Date().getFullYear();
  readonly version = BUILD_VERSION;
  readonly released = BUILD_DATE;
}
