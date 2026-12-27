import { Component } from '@angular/core';
import { profile } from '../../data/profile';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class FooterComponent {
  readonly profile = profile;
  readonly year = new Date().getFullYear();
}
