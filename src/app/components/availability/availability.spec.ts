import { TestBed } from '@angular/core/testing';
import { profile } from '../../data/profile';
import { AvailabilityComponent } from './availability';

describe('AvailabilityComponent', () => {
  const { noticePeriod } = profile;

  afterEach(() => {
    profile.noticePeriod = noticePeriod;
    vi.useRealTimers();
  });

  async function labels(): Promise<(string | null)[]> {
    const fixture = TestBed.createComponent(AvailabilityComponent);
    await fixture.whenStable();
    return [...(fixture.nativeElement as HTMLElement).querySelectorAll('dt')].map((dt) => dt.textContent);
  }

  it('shows the notice period only when it is known', async () => {
    profile.noticePeriod = null;
    expect(await labels()).not.toContain('Notice Period');

    profile.noticePeriod = '30 Days';
    expect(await labels()).toContain('Notice Period');
  });

  it('shows the time in India wherever the visitor is, and keeps it current', () => {
    vi.useFakeTimers({ now: new Date('2026-12-27T06:29:58Z') });
    const { localTime } = TestBed.createComponent(AvailabilityComponent).componentInstance;
    expect(localTime()).toMatch(/^11:59\sAM$/);

    vi.advanceTimersByTime(3000);
    expect(localTime()).toMatch(/^12:00\sPM$/);
  });
});
