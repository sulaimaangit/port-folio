import { Component } from '@angular/core';
import { certifications, skillGroups } from '../../data/profile';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class SkillsComponent {
  readonly skillGroups = skillGroups;
  readonly certifications = certifications;
}
