import { Component } from '@angular/core';
import { projects } from '../../data/profile';
import { RevealDirective } from '../../directives/reveal';
import { ProjectCardComponent } from '../project-card/project-card';

@Component({
  selector: 'app-work',
  imports: [ProjectCardComponent, RevealDirective],
  templateUrl: './work.html',
  styleUrl: './work.css',
})
export class WorkComponent {
  readonly featured = projects.filter((project) => project.visual);
  readonly others = projects.filter((project) => !project.visual);
}
