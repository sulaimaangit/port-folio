import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { projects } from '../../data/profile';
import { RevealDirective } from '../../directives/reveal';
import { scrollToSection } from '../../utils/scroll-to-section';
import { ProjectCardComponent } from '../project-card/project-card';

@Component({
  selector: 'app-work',
  imports: [ProjectCardComponent, RevealDirective, RouterLink],
  templateUrl: './work.html',
  styleUrl: './work.css',
})
export class WorkComponent {
  readonly featured = projects.filter((project) => project.visual);
  readonly others = projects.filter((project) => !project.visual);

  goToConnect(): void {
    scrollToSection('connect');
  }
}
