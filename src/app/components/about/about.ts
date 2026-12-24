import { Component } from '@angular/core';
import { profile, yearsSince } from '../../data/profile';
import { TerminalComponent } from '../terminal/terminal';
import { ScrambleDirective } from '../../directives/scramble';

@Component({
  selector: 'app-about',
  imports: [ScrambleDirective, TerminalComponent],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class AboutComponent {
  readonly profile = profile;
  readonly years = yearsSince(profile.careerStart);
}
