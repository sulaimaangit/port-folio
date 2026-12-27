import { Component } from '@angular/core';
import { projects } from '../../data/profile';
import { RevealDirective } from '../../directives/reveal';
import { ProjectCardComponent } from '../project-card/project-card';

@Component({
  selector: 'app-projects',
  imports: [ProjectCardComponent, RevealDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class ProjectsComponent {
  readonly featured = projects.filter((project) => project.visual);
  readonly others = projects.filter((project) => !project.visual);
}
