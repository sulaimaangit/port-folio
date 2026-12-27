import { TestBed } from '@angular/core/testing';
import { FooterComponent } from './footer';

describe('FooterComponent', () => {
  async function text(version: string): Promise<string | null> {
    const fixture = TestBed.createComponent(FooterComponent);
    Object.assign(fixture.componentInstance, { version, released: '27 Dec 2026' });
    await fixture.whenStable();
    return (fixture.nativeElement as HTMLElement).textContent;
  }

  it('names the live version', async () => {
    expect(await text('abc1234')).toContain('Live Version abc1234 · 27 Dec 2026');
  });

  it('claims no live version for a build from someone’s own computer', async () => {
    expect(await text('')).not.toContain('Live Version');
  });
});
