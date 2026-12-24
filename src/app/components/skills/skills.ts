import { Component } from '@angular/core';
import { achievements, certifications, skillGroups } from '../../data/profile';
import { ScrambleDirective } from '../../directives/scramble';

@Component({
  selector: 'app-skills',
  imports: [ScrambleDirective],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class SkillsComponent {
  readonly skillGroups = skillGroups;
  readonly achievements = achievements;
  readonly certifications = certifications;
}
