import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { HomeComponent } from './components/home/home';
import { PortfolioPageComponent } from './components/portfolio-page/portfolio-page';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, HomeComponent, PortfolioPageComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app with a header', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(fixture.componentInstance).toBeTruthy();
    expect(compiled.querySelector('app-header nav')).toBeTruthy();
  });

  it('should render the hero heading, call to action and stats', async () => {
    const fixture = TestBed.createComponent(HomeComponent);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Building reliable software');
    expect(compiled.querySelector('.cta-primary')?.textContent).toContain('See my projects');
    expect(compiled.querySelector('.hero-cta')?.textContent).toContain('Get in touch');
    expect(compiled.querySelectorAll('.stat').length).toBe(4);
    expect(compiled.querySelector('.status')?.textContent).toContain('Open to new opportunities');
  });

  it('should have exactly one h1 on the portfolio page', async () => {
    const fixture = TestBed.createComponent(PortfolioPageComponent);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('h1').length).toBe(1);
    expect([...compiled.querySelectorAll('h2')].map((h2) => h2.textContent)).toEqual([
      'Overview',
      'Skills',
      'Journey',
      'Work',
      'Connect',
    ]);
  });
});
