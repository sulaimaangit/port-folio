import { Component, DestroyRef, inject, signal } from '@angular/core';
import { profile } from '../../data/profile';
import { ProjectVisualComponent } from '../project-visual/project-visual';

/** Facts a recruiter asks for first, with the local time to pick a good moment to call. */
@Component({
  selector: 'app-availability',
  imports: [ProjectVisualComponent],
  templateUrl: './availability.html',
  styleUrl: './availability.css',
})
export class AvailabilityComponent {
  readonly facts = [
    { label: 'Location', value: profile.location },
    { label: 'Current Role', value: profile.currentRole },
    { label: 'Looking For', value: profile.lookingFor },
    { label: 'Work Mode', value: profile.workMode },
    { label: 'Notice Period', value: profile.noticePeriod },
  ].filter((fact) => fact.value !== null);

  private readonly clock = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: profile.timeZone,
  });
  readonly localTime = signal(this.clock.format());

  constructor() {
    const timer = setInterval(() => this.localTime.set(this.clock.format()), 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }
}
