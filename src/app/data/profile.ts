/**
 * Single source of truth for the portfolio's content.
 * Edit this file to update the text shown across the site.
 */

export interface ProfileLinks {
  linkedin: string;
  github: string;
  calendar: string;
}

export interface Profile {
  name: string;
  shortName: string;
  role: string;
  currentRole: string;
  focus: string;
  location?: string;
  email: string;
  links: ProfileLinks;
  /** Path relative to the site root. Put the file at public/resume.pdf. */
  resumeUrl: string;
  /** First month of full-time work, as YYYY-MM. Drives the "years of experience" stat. */
  careerStart: string;
}

export interface JourneyEntry {
  id: string;
  date: string;
  title: string;
  summary: string;
  tags: string[];
  details: string[];
}

export interface Project {
  id: string;
  title: string;
  caption: [string, string];
  summary: string;
  problem: string;
  role: string;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  url?: string;
}

export interface Stat {
  value: string;
  label: string;
}

export const profile: Profile = {
  name: 'Muhammad Sulaimaan S',
  shortName: 'Sulaimaan',
  role: 'Java Full Stack Developer',
  currentRole: 'Software Engineer @ LTM',
  focus: 'Production reliability & DevOps',
  email: 'sulaimaan.works@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/muhammadsulaimaan',
    github: 'https://github.com/sulaimaangit',
    calendar: 'https://calendar.app.google/oArVS3S9dbDfCv6Q7',
  },
  resumeUrl: 'resume.pdf',
  careerStart: '2024-06',
};

export const journey: JourneyEntry[] = [
  {
    id: 'mechatronics-degree',
    date: '2019 — 2023',
    title: 'B.E. Mechatronics Engineering · Sona College of Engineering',
    summary: 'Bachelor of Engineering',
    tags: ['Engineering systems', 'Teamwork', 'Event planning'],
    details: [
      'Built a foundation in mechatronics engineering and learned how different engineering systems work together.',
      'Stayed active in sports and extracurricular activities alongside academic studies.',
      'Conducted programs through several college clubs and collaborated with fellow students to bring activities together.',
      'Developed teamwork, communication, and planning skills through these experiences.',
    ],
  },
  {
    id: 'ltimindtree-internship',
    date: 'DEC 2022 — FEB 2023',
    title: 'Internship · LTIMindtree',
    summary: 'Intern Trainee',
    tags: ['Java', 'Spring Boot', 'Angular', 'REST APIs'],
    details: [
      'Engineered backend modules using Java OOP principles and Spring Boot during my internship.',
      'Designed responsive Angular interfaces and integrated them seamlessly with backend REST APIs.',
      'Streamlined data access by implementing Spring-based database operations.',
      'Delivered complete CRUD functionality, enabling end-to-end data creation, retrieval, updates, and deletion.',
    ],
  },
  {
    id: 'ltm-software-engineer',
    date: 'JUN 2024 — PRESENT',
    title: 'Software Engineer · LTM',
    summary: 'Backend and Frontend Development, Production Support, and Application Stabilization',
    tags: ['Java', 'Spring Boot', 'Angular', 'Deployments', 'Incident response'],
    details: [
      'Developed and enhanced backend features using Java and Spring Boot in a full-time development role.',
      'Built and maintained REST APIs that supported key application functionality.',
      'Collaborated with the team to fix defects, improve code quality, and deliver features on schedule.',
      'Managed deployments and routine maintenance to keep production environments running smoothly.',
      'Identified and analyzed production bugs, tracing issues to their root cause.',
      'Worked closely with the development team to resolve critical issues and make the application more stable.',
      'Monitored application health and responded to incidents to reduce downtime and improve reliability.',
      'Bridged support and development by sharing production insights that led to permanent fixes.',
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'commerce-platform',
    title: 'E-Commerce Microservices Platform',
    caption: ['COMMERCE', 'PLATFORM'],
    summary:
      'Modular commerce services and Angular experiences for catalog, cart, checkout, and order tracking.',
    problem:
      'A shopping flow touches many concerns (catalog, cart, checkout, orders) that become hard to change and scale when they live in one codebase.',
    role: 'Designed and built the Spring Boot services and the Angular frontend that consumes them.',
    highlights: [
      'Split the domain into independent services for catalog, cart, checkout, and order tracking.',
      'Exposed each service through REST APIs consumed by a responsive Angular UI.',
      'Implemented full CRUD flows backed by Spring data access and SQL.',
      'Prepared the services for cloud deployment on AWS.',
    ],
    stack: ['Java', 'Spring Boot', 'Microservices', 'Angular', 'TypeScript', 'SQL', 'AWS'],
  },
  {
    id: 'cloud-delivery',
    title: 'Cloud-Ready Full Stack Delivery',
    caption: ['CLOUD', 'DELIVERY'],
    summary:
      'Spring Boot and Angular applications deployed with AWS, secure IAM roles, CI/CD, and production support.',
    problem:
      'Shipping an application is only half the job: it has to be deployed safely, monitored, and kept stable once real users arrive.',
    role: 'Owned deployments, access setup, and day-to-day production support.',
    highlights: [
      'Deployed Spring Boot and Angular applications to AWS.',
      'Secured access to cloud resources with scoped IAM roles.',
      'Automated build and release steps with CI/CD pipelines.',
      'Monitored application health and traced production incidents to their root cause.',
    ],
    stack: ['Spring Boot', 'Angular', 'AWS', 'IAM', 'CI/CD', 'Linux'],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    label: 'Backend',
    items: ['Java', 'Spring Boot', 'Microservices', 'REST APIs', 'SQL & PostgreSQL'],
  },
  { id: 'frontend', label: 'Frontend', items: ['Angular', 'TypeScript', 'HTML & CSS'] },
  { id: 'platform', label: 'Cloud & DevOps', items: ['AWS', 'IAM', 'CI/CD', 'Linux', 'Deployments'] },
  {
    id: 'practices',
    label: 'Practices',
    items: ['Production support', 'Root-cause analysis', 'Incident response', 'Git & version control'],
  },
];

export const achievements: string[] = [
  'Grew from intern to full-time Software Engineer working across backend, frontend, and production.',
  'The go-to engineer on the team when something breaks in production.',
  'Traced a failed bill confirmation to a persistent lock that was blocking database inserts, a bug that only appeared under real user load.',
  'Turned production insights into permanent fixes by bridging the support and development teams.',
];

/**
 * Add certifications here. The section stays hidden while this list is empty.
 * Example:
 *   { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', year: '2025', url: 'https://...' },
 */
export const certifications: Certification[] = [];

/** Whole and half years since `start` (YYYY-MM), e.g. 2.5. */
export function yearsSince(start: string, now: Date = new Date()): number {
  const [year, month] = start.split('-').map(Number);
  const months = (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month);
  return Math.max(0, Math.floor(months / 6) / 2);
}

export function buildStats(now: Date = new Date()): Stat[] {
  const technologies = new Set(
    skillGroups.filter((group) => group.id !== 'practices').flatMap((group) => group.items),
  );
  const roles = journey.filter((entry) => entry.id !== 'mechatronics-degree').length;

  return [
    { value: `${yearsSince(profile.careerStart, now)}+`, label: 'Years of experience' },
    { value: `${technologies.size}`, label: 'Technologies' },
    { value: `${roles}`, label: 'Engineering roles' },
    { value: '24/7', label: 'Production mindset' },
  ];
}
