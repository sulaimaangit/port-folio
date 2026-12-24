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
  email: string;
  links: ProfileLinks;
  /** First month of full-time work, as YYYY-MM. Drives the "years of experience" stat. */
  careerStart: string;
  /** Status badge above the homepage headline. Set to null to hide it. */
  availability: string | null;
  location: string;
  domains: string;
  lookingFor: string;
  learning: string;
  /** Rough split of a typical week at the current job. */
  workSplit: string;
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
  /** Optional tag next to the title, e.g. 'In development'. */
  status?: string;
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
  role: 'Java Backend Engineer',
  currentRole: 'Software Engineer @ LTM',
  focus: 'Production reliability & DevOps',
  email: 'sulaimaan.works@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/muhammadsulaimaan',
    github: 'https://github.com/sulaimaangit',
    calendar: 'https://calendar.app.google/oArVS3S9dbDfCv6Q7',
  },
  careerStart: '2024-06',
  availability: 'Open to new opportunities',
  location: 'Chennai, India · Open to relocation',
  domains: 'Retail & Banking',
  lookingFor: 'Backend Engineer · DevOps roles',
  learning: 'AWS certification · Networking',
  workSplit: '~65% production support · ~25% development',
};

/** Quick facts shown in the Overview section, in display order. */
export const overviewFacts: { label: string; value: string }[] = [
  { label: 'Based in', value: profile.location },
  { label: 'Currently', value: profile.currentRole },
  { label: 'Domains', value: profile.domains },
  { label: 'Typical week', value: profile.workSplit },
  { label: 'Looking for', value: profile.lookingFor },
  { label: 'Learning', value: profile.learning },
];

/**
 * Rough, honest figures from the LTM role. They feed the Journey points, the
 * Highlights list and the homepage stats, so update them here only.
 */
export const impact = {
  incidents: '75+',
  deployments: '50+',
  users: '10k+',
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
      'Stayed active in sports and extracurricular activities alongside my studies.',
      'Organized events through several college clubs, working with fellow students to bring them together.',
      'Developed teamwork, communication, and planning skills through these experiences.',
    ],
  },
  {
    id: 'ltimindtree-internship',
    date: 'Dec 2022 — Feb 2023',
    title: 'Internship · LTIMindtree',
    summary: 'Intern Trainee',
    tags: ['Java', 'Spring Boot', 'Angular', 'REST APIs'],
    details: [
      'Engineered backend modules using Java OOP principles and Spring Boot during my internship.',
      'Designed responsive Angular interfaces and integrated them with backend REST APIs.',
      'Streamlined data access by implementing Spring-based database operations.',
      'Delivered complete CRUD functionality, enabling end-to-end data creation, retrieval, updates, and deletion.',
    ],
  },
  {
    id: 'ltm-software-engineer',
    date: 'Jun 2024 — Present',
    title: 'Software Engineer · LTM',
    summary: 'Backend and frontend development, production support, and application stability',
    tags: ['Java', 'Spring Boot', 'Angular', 'Deployments', 'Incident response'],
    details: [
      'Developed and enhanced backend features using Java and Spring Boot in a full-time development role.',
      `Managed ${impact.deployments} production deployments and routine maintenance for an application serving ${impact.users} users.`,
      `Traced ${impact.incidents} production incidents to their root cause.`,
      'Built and maintained REST APIs that supported key application functionality.',
      'Collaborated with the team to fix defects, improve code quality, and deliver features on schedule.',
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
      'Implemented full CRUD flows backed by Spring-based data access and SQL.',
      'Prepared the services for cloud deployment on AWS.',
    ],
    stack: ['Java', 'Spring Boot', 'Microservices', 'Angular', 'TypeScript', 'SQL', 'AWS'],
  },
  {
    id: 'cloud-delivery',
    title: 'Cloud-Ready Full-Stack Delivery',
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
  {
    id: 'ipl-auction',
    title: 'IPL Auction Website',
    caption: ['IPL', 'AUCTION'],
    status: 'In development',
    summary:
      "A monolithic Spring Boot and Angular web app that runs a cricket player auction, from live bids to each team's purse.",
    problem:
      'An auction moves fast: every team needs to see the latest bid quickly, and no team can spend more than its purse.',
    role: 'Built the Spring Boot backend and the Angular frontend as a single monolithic application.',
    highlights: [
      'Live bidding, with the Angular client polling the server so every team sees the latest bid.',
      "Tracks each team's remaining purse after every purchase and blocks bids it can't cover.",
      'Player catalogue with roles, base prices, and sold or unsold status.',
      'Role-based login that separates the auctioneer from the team owners.',
      'Runs on an embedded H2 database, so it starts with no external setup.',
    ],
    stack: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'REST APIs', 'H2'],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    label: 'Backend',
    items: ['Java', 'Spring Boot', 'Microservices', 'REST APIs', 'MySQL & PostgreSQL', 'SQL Server (SSMS)'],
  },
  { id: 'frontend', label: 'Frontend', items: ['Angular', 'TypeScript', 'HTML & CSS'] },
  { id: 'platform', label: 'Cloud & DevOps', items: ['AWS', 'IAM', 'Docker', 'CI/CD', 'Linux', 'Deployments'] },
  {
    id: 'practices',
    label: 'Practices',
    items: ['Production support', 'Root-cause analysis', 'Incident response', 'Monitoring & alerting', 'Jira & ServiceNow', 'Git & version control'],
  },
];

export const achievements: string[] = [
  'Grew from intern to full-time Software Engineer, working across backend, frontend, and production support.',
  `Resolved ${impact.incidents} production incidents as the team's go-to engineer when something breaks.`,
  `Handled ${impact.deployments} production deployments for an application serving ${impact.users} users.`,
  'Traced a failed bill confirmation to a persistent lock that was blocking database inserts, a bug that only appeared under real user load.',
  'Fixed a recurring cloud-uplink outage at a retail store by tracing it to two conflicting networks on one internet connection.',
  'Automated a monitoring alert that notifies the team as soon as the database is corrupted.',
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
    { value: impact.incidents, label: 'Incidents resolved' },
  ];
}
