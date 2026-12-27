import { TestBed } from '@angular/core/testing';
import { profile } from '../../data/profile';
import { ContactComponent } from './contact';

describe('ContactComponent', () => {
  const { resume } = profile;

  afterEach(() => {
    profile.resume = resume;
  });

  async function downloadLink(): Promise<HTMLAnchorElement | null> {
    const fixture = TestBed.createComponent(ContactComponent);
    await fixture.whenStable();
    return (fixture.nativeElement as HTMLElement).querySelector('a[download]');
  }

  it('offers the resume only when there is a file', async () => {
    profile.resume = null;
    expect(await downloadLink()).toBeNull();

    profile.resume = 'Resume.pdf';
    expect((await downloadLink())?.getAttribute('href')).toBe('Resume.pdf');
  });
});
