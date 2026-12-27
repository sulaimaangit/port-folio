import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { HeaderComponent } from './components/header/header';

describe('routes', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter(routes)] }));

  it.each([
    ['/journey', '/experience'],
    ['/work', '/projects'],
    ['/connect', '/contact'],
    ['/unknown', '/'],
  ])('sends %s to %s', async (from, to) => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl(from);
    expect(router.url).toBe(to);
  });

  it('has an address for every link in the menu', async () => {
    const router = TestBed.inject(Router);
    for (const { path } of TestBed.createComponent(HeaderComponent).componentInstance.links) {
      await router.navigateByUrl(path);
      expect(router.url).toBe(path);
    }
  });
});
