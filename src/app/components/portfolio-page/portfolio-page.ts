import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  QueryList,
  ViewChildren,
  inject,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RevealDirective } from '../../directives/reveal';
import { ActiveSectionService } from '../../services/active-section';
import { scrollToSection } from '../../utils/scroll-to-section';
import { AboutComponent } from '../about/about';
import { ContactComponent } from '../contact/contact';
import { ExperienceComponent } from '../experience/experience';
import { HomeComponent } from '../home/home';
import { ProjectsComponent } from '../projects/projects';
import { SkillsComponent } from '../skills/skills';

@Component({
  selector: 'app-portfolio-page',
  imports: [
    HomeComponent,
    AboutComponent,
    SkillsComponent,
    ExperienceComponent,
    ProjectsComponent,
    ContactComponent,
    RevealDirective,
  ],
  templateUrl: './portfolio-page.html',
  styleUrl: './portfolio-page.css',
})
export class PortfolioPageComponent implements AfterViewInit, OnDestroy {
  @ViewChildren('pageSection', { read: ElementRef })
  private pageSections!: QueryList<ElementRef<HTMLElement>>;

  private readonly route = inject(ActivatedRoute);
  private readonly activeSection = inject(ActiveSectionService);
  private destroyed = false;

  ngAfterViewInit(): void {
    this.activeSection.observe(this.pageSections.map(({ nativeElement }) => nativeElement));

    const sectionId = this.route.snapshot.data['scrollTo'];
    if (typeof sectionId !== 'string') {
      return;
    }

    const section = this.pageSections.find(({ nativeElement }) => nativeElement.id === sectionId);
    if (!section) {
      throw new Error(`Portfolio section "${sectionId}" does not exist.`);
    }

    scrollToSection(sectionId);

    // Fonts that are still loading change the height of the sections above, so aim again
    // once they are there. Not for the top of the page, which does not move.
    if (sectionId !== 'home' && document.fonts?.status === 'loading') {
      void document.fonts.ready.then(() => {
        if (!this.destroyed) {
          scrollToSection(sectionId);
        }
      });
    }
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.activeSection.disconnect();
  }
}
