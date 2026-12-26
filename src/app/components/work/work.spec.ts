import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { projects } from '../../data/profile';
import { WorkComponent } from './work';

describe('WorkComponent', () => {
  async function render(): Promise<{ page: HTMLElement; settle: () => Promise<unknown> }> {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(WorkComponent);
    await fixture.whenStable();
    return { page: fixture.nativeElement, settle: () => fixture.whenStable() };
  }

  it('shows every project and links each repository exactly once', async () => {
    const { page } = await render();
    expect(page.querySelectorAll('app-project-card')).toHaveLength(projects.length);

    const links = [...page.querySelectorAll<HTMLAnchorElement>('a.code-link')].map((link) => link.href);
    expect(links).toEqual(projects.flatMap((project) => project.repoUrl ?? []));
    expect(new Set(links).size).toBe(links.length);
  });

  it('draws a diagram for each featured project', async () => {
    const { page } = await render();
    const drawings = [...page.querySelectorAll('app-project-visual svg')];
    expect(drawings).toHaveLength(projects.filter((project) => project.visual).length);
    expect(drawings.every((drawing) => drawing.childElementCount > 0)).toBe(true);
  });

  it('opens and closes the details, and keeps closed ones out of reach', async () => {
    const { page, settle } = await render();
    const button = page.querySelector<HTMLButtonElement>('.toggle')!;
    const details = page.querySelector(`#${button.getAttribute('aria-controls')}`)!;
    expect(details.hasAttribute('inert')).toBe(true);

    button.click();
    await settle();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(details.hasAttribute('inert')).toBe(false);

    button.click();
    await settle();
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(details.hasAttribute('inert')).toBe(true);
  });
});
