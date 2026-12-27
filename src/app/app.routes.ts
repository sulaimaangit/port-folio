import { Routes } from '@angular/router';
import { PortfolioPageComponent } from './components/portfolio-page/portfolio-page';

export const routes: Routes = [
  { path: '', component: PortfolioPageComponent, data: { scrollTo: 'home' }, title: 'Home' },
  { path: 'about', component: PortfolioPageComponent, data: { scrollTo: 'about' }, title: 'About' },
  { path: 'skills', component: PortfolioPageComponent, data: { scrollTo: 'skills' }, title: 'Skills' },
  { path: 'experience', component: PortfolioPageComponent, data: { scrollTo: 'experience' }, title: 'Experience' },
  { path: 'projects', component: PortfolioPageComponent, data: { scrollTo: 'projects' }, title: 'Projects' },
  { path: 'contact', component: PortfolioPageComponent, data: { scrollTo: 'contact' }, title: 'Contact' },
  // Earlier addresses, so that links people already have keep working.
  { path: 'journey', redirectTo: 'experience' },
  { path: 'work', redirectTo: 'projects' },
  { path: 'connect', redirectTo: 'contact' },
  { path: '**', redirectTo: '' },
];
