import { Component } from '@angular/core';
import { aboutFacts, profile, yearsSince } from '../../data/profile';
import { TerminalComponent } from '../terminal/terminal';

@Component({
  selector: 'app-about',
  imports: [TerminalComponent],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class AboutComponent {
  readonly years = yearsSince(profile.careerStart);
  readonly facts = aboutFacts;
}
