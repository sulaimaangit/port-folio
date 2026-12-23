import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { HomeComponent } from './components/home/home';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, HomeComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app with header and footer', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(fixture.componentInstance).toBeTruthy();
    expect(compiled.querySelector('app-header nav')).toBeTruthy();
    expect(compiled.querySelector('app-footer footer')).toBeTruthy();
  });

  it('should render the hero heading, call to action and stats', async () => {
    const fixture = TestBed.createComponent(HomeComponent);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Building reliable software');
    expect(compiled.querySelector('h1 .cursor')).toBeTruthy();
    expect(compiled.querySelector('.cta-primary')?.textContent).toContain('Get in touch');
    expect(compiled.querySelectorAll('.stat').length).toBe(4);
  });
});
