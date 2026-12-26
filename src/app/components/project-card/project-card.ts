import { Component, input, signal } from '@angular/core';
import { Project } from '../../data/profile';
import { SpotlightDirective } from '../../directives/spotlight';
import { ProjectVisualComponent } from '../project-visual/project-visual';

@Component({
  selector: 'app-project-card',
  imports: [ProjectVisualComponent],
  templateUrl: './project-card.html',
  styleUrl: './project-card.css',
  hostDirectives: [SpotlightDirective],
  host: { '[class.is-open]': 'open()' },
})
export class ProjectCardComponent {
  readonly project = input.required<Project>();
  readonly open = signal(false);

  toggle(): void {
    this.open.update((open) => !open);
  }
}
