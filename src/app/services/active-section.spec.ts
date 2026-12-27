import { ActiveSectionService } from './active-section';

describe('ActiveSectionService', () => {
  let report: (entries: { target: Element; isIntersecting: boolean; intersectionRatio: number }[]) => void;
  let service: ActiveSectionService;
  const sections = ['home', 'projects', 'contact'].map((id) => Object.assign(document.createElement('section'), { id }));

  const scrollTo = (y: number): void => {
    vi.stubGlobal('scrollY', y);
    window.dispatchEvent(new Event('scroll'));
  };

  beforeEach(() => {
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: typeof report) {
          report = callback;
        }
        observe(): void {}
        disconnect(): void {}
      },
    );
    vi.stubGlobal('innerHeight', 900);
    vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(3000);
    service = new ActiveSectionService();
    service.observe(sections);
  });

  afterEach(() => {
    service.disconnect();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('follows the section at the top, and selects the last one at the end of the page', () => {
    scrollTo(1500);
    report([{ target: sections[1], isIntersecting: true, intersectionRatio: 0.5 }]);
    expect(service.activeId()).toBe('projects');

    // "projects" still fills the top of the screen here, because "contact" is short.
    scrollTo(2100);
    expect(service.activeId()).toBe('contact');

    scrollTo(1900);
    expect(service.activeId()).toBe('projects');
  });

  it('stops listening once disconnected', () => {
    service.disconnect();
    scrollTo(2100);
    expect(service.activeId()).toBe('home');
  });
});
