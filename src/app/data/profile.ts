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
}

export interface JourneyEntry {
  id: string;
  date: string;
  title: string;
  summary: string;
  tags: string[];
  details: string[];
}

/** The animated drawings in components/project-visual. */
export type ProjectVisual = 'gitops' | 'observability' | 'shortener' | 'notifications' | 'wallet';

export interface Project {
  id: string;
  title: string;
  summary: string;
  problem: string;
  role?: string;
  highlights: string[];
  stack: string[];
  /** Projects with a drawing are shown large, the others under "More Projects". */
  visual?: ProjectVisual;
  /** Only numbers that were measured and are explained in the project's README. */
  results?: Stat[];
  /** Optional tag next to the title, e.g. 'In Development'. */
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
  role: 'Backend & DevOps Engineer',
  currentRole: 'Software Engineer at LTM',
  focus: 'DevOps & Production Reliability',
  email: 'sulaimaan.works@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/muhammadsulaimaan',
    github: 'https://github.com/sulaimaangit',
    calendar: 'https://calendar.app.google/oArVS3S9dbDfCv6Q7',
  },
  careerStart: '2024-06',
  availability: 'Open to New Opportunities',
  location: 'Chennai, India · Open to Relocation',
  domains: 'Retail & Banking',
  lookingFor: 'DevOps Engineer Roles',
  learning: 'AWS Certification · Networking',
};

/** Quick facts shown in the Overview section, in display order. */
export const overviewFacts: { label: string; value: string }[] = [
  { label: 'Based In', value: profile.location },
  { label: 'Currently', value: profile.currentRole },
  { label: 'Domains', value: profile.domains },
  { label: 'Looking For', value: profile.lookingFor },
  { label: 'Learning', value: profile.learning },
];

/**
 * Rough, honest figures from the LTM role. They feed the Journey points, the
 * Highlights list and the homepage stats, so update them here only.
 */
export const impact = {
  incidents: '75+',
  deployments: '50+',
  users: '10,000+',
};

export const journey: JourneyEntry[] = [
  {
    id: 'mechatronics-degree',
    date: '2019 – 2023',
    title: 'B.E. Mechatronics Engineering · Sona College of Engineering',
    summary: 'Bachelor of Engineering',
    tags: ['Engineering Systems', 'Teamwork', 'Event Planning'],
    details: [
      'Built a foundation in mechatronics engineering and learned how different engineering systems work together.',
      'Stayed active in sports and extracurricular activities alongside my studies.',
      'Organized events with several college clubs, working with fellow students to make them happen.',
      'Developed teamwork, communication, and planning skills through these experiences.',
    ],
  },
  {
    id: 'ltimindtree-internship',
    date: 'Dec 2022 – Feb 2023',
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
    date: 'Jun 2024 – Present',
    title: 'Software Engineer · LTM',
    summary: 'Backend Development, Release Management, and Production Operations',
    tags: ['Deployments', 'Monitoring', 'Incident Response', 'Java', 'Spring Boot'],
    details: [
      `Managed ${impact.deployments} production deployments and routine maintenance for an application serving ${impact.users} users.`,
      'Monitored application health and responded to incidents to reduce downtime and improve reliability.',
      `Traced ${impact.incidents} production incidents to their root cause.`,
      'Developed and enhanced backend features using Java and Spring Boot.',
      'Built and maintained REST APIs that supported key application functionality.',
      'Worked closely with the development team to resolve critical issues and make the application more stable.',
      'Collaborated with the team to fix defects, improve code quality, and deliver features on schedule.',
      'Bridged operations and development by sharing production insights that led to permanent fixes.',
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'gitops-kubernetes',
    title: 'GitOps on Kubernetes',
    visual: 'gitops',
    summary:
      'A Kubernetes cluster that changes only through Git. Every push is tested, scanned, published, and rolled out without anyone running kubectl.',
    problem:
      'Manual deployments are hard to repeat, and nobody can say for sure what is running or who changed it.',
    results: [
      { value: '0 of 34,000', label: 'Requests failed in 3 updates' },
      { value: '79 s', label: 'Rollback with one git revert' },
      { value: '32 s', label: 'Scale-up from 2 to 4 pods' },
    ],
    highlights: [
      'Argo CD pulls every change from Git, so GitHub holds no credentials for the cluster.',
      'The security scan runs before anything is published. It blocked the very first build, which had 19 serious findings.',
      'A production release is a one-line change in Git, and a rollback is a single git revert.',
      'A load test showed that busy pods were being mistaken for dead ones, so health checks now have their own port.',
    ],
    stack: ['Kubernetes', 'Helm', 'Argo CD', 'GitHub Actions', 'Docker', 'Trivy', 'Spring Boot'],
    repoUrl: 'https://github.com/sulaimaangit/gitops-kubernetes',
  },
  {
    id: 'observability-stack',
    title: 'Observability Stack',
    visual: 'observability',
    summary:
      'Two services with metrics, logs, traces, SLOs, and alerts. One can be broken on purpose to trace an alert to its cause.',
    problem:
      'When something breaks in production, the team should learn about it from an alert, not from a customer, and then find the cause quickly.',
    results: [
      { value: '2 min 5 s', label: 'From fault to alert email' },
      { value: '19 ms', label: 'Median time to place an order' },
      { value: '1.5 GB', label: 'Memory used by the whole stack' },
    ],
    highlights: [
      'Alerts track what customers notice: failed and slow orders, measured against an SLO.',
      'Each alert checks a long and a short time window, so it ignores brief spikes and clears soon after a fix.',
      'The alert rules have their own tests, which feed them simulated traffic.',
      'The repository includes a runbook and an incident report from a real run.',
    ],
    stack: ['Prometheus', 'Grafana', 'Loki', 'Tempo', 'Alertmanager', 'k6', 'Spring Boot', 'Docker'],
    repoUrl: 'https://github.com/sulaimaangit/observability-stack',
  },
  {
    id: 'url-shortener',
    title: 'URL Shortener',
    visual: 'shortener',
    summary:
      'Two app instances behind Nginx share one rate limit through Redis. If Redis goes down, redirects keep working.',
    problem:
      'A cache and a rate limiter should protect a service, not become a new way for it to fail.',
    results: [
      { value: '7,798/s', label: 'Redirects on a single PC' },
      { value: '0 of 20,001', label: 'Failed when Redis was stopped' },
      { value: '1.6 ms', label: 'Median redirect time' },
    ],
    highlights: [
      'The rate limit is a token bucket in a single Lua script, so two instances can never both take the last token.',
      'Stopping Redis exposed redirects that took 4 to 5 seconds. A background check now keeps them fast.',
      'Clicks are counted in batches, so a popular link does not create a queue for a single database row.',
      'Only HTTP and HTTPS addresses are accepted, and misleading addresses that contain a user name are rejected.',
    ],
    stack: ['Java', 'Spring Boot', 'Redis', 'Lua', 'PostgreSQL', 'Nginx', 'Docker', 'k6'],
    repoUrl: 'https://github.com/sulaimaangit/url-shortener',
  },
  {
    id: 'notification-service',
    title: 'Notification Service',
    visual: 'notifications',
    summary:
      'Turns events into emails without losing any, even when the service, Kafka, or the mail server is killed halfway through.',
    problem:
      'An order confirmation that never arrives leads to a support call. One that arrives five times is embarrassing.',
    results: [
      { value: '0', label: 'Events lost in 3 crash tests' },
      { value: '3', label: 'Duplicate emails for 3,000 events' },
      { value: '50 → 1', label: 'Copies received, email sent' },
    ],
    highlights: [
      'Each event is saved together with an outbox row in one transaction, so nothing is lost between the database and Kafka.',
      'A failed email moves to a retry topic and does not hold up the ones behind it.',
      'After the last attempt, the email goes to a dead-letter topic and can be replayed with a single request.',
      'The README explains when a duplicate can still occur and why no design can rule it out completely.',
    ],
    stack: ['Java', 'Spring Boot', 'Kafka', 'PostgreSQL', 'Docker', 'Testcontainers'],
    repoUrl: 'https://github.com/sulaimaangit/notification-service',
  },
  {
    id: 'wallet-service',
    title: 'Wallet Service',
    visual: 'wallet',
    summary:
      'Moves money between accounts using a double-entry ledger. A repeated request never pays twice, and no balance drops below zero.',
    problem:
      'When money is involved, two simultaneous requests or an impatient second click must never change the total.',
    results: [
      { value: '1,234/s', label: 'Transfers on a single PC' },
      { value: '67,406', label: 'Transactions that balance to 0' },
      { value: '0', label: 'Mismatches with the ledger' },
    ],
    highlights: [
      'Every transfer writes two entries that cancel each other out, and the database itself rejects anything else.',
      'Accounts are always locked in the same order, so transfers in opposite directions cannot deadlock.',
      'An idempotency key makes a repeated request return the original receipt.',
      'The load test sends one request in ten twice and then checks the ledger.',
    ],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'Flyway', 'Docker', 'k6'],
    repoUrl: 'https://github.com/sulaimaangit/wallet-service',
  },
  {
    id: 'rigforge',
    title: 'RigForge',
    status: 'In Development',
    summary:
      'An online store for PC parts, built with Spring Boot microservices and an Angular storefront.',
    problem:
      'Accounts, catalog, checkout, and orders become hard to change and scale when they all live in one codebase.',
    role: 'Designed and built the Spring Boot services and the Angular frontend that uses them.',
    highlights: [
      'A gateway sits in front of separate services for accounts, catalog, and orders, each with its own database.',
      'Checkout is a saga over Kafka that reserves stock, takes the payment, and confirms the order.',
      'Login supports Google sign-in, email verification, and rotating refresh tokens.',
      'Payments run through Stripe in test mode or through a built-in simulator.',
    ],
    stack: ['Java', 'Spring Boot', 'Microservices', 'Kafka', 'PostgreSQL', 'Angular', 'Docker'],
    repoUrl: 'https://github.com/sulaimaangit/e_commerce_application',
  },
  {
    id: 'ipl-auction',
    title: 'IPL Auction Website',
    status: 'In Development',
    summary:
      'A cricket player auction with live bidding, from the player list to the final squads.',
    problem:
      'An auction organizer has to keep track of every team, every player, and every sale in one place.',
    role: 'Built the Spring Boot backend and the Angular frontend as a single monolithic application.',
    highlights: [
      'Live bidding runs on a 60-second clock, and a late bid extends it.',
      'Budgets and squad limits are enforced, with at most 25 players per squad and no more than 8 from overseas.',
      'Bidders, organizers, and admins each have their own permissions.',
      'The backend tests run against a real PostgreSQL database on every push.',
    ],
    stack: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'PostgreSQL', 'Docker'],
    repoUrl: 'https://github.com/sulaimaangit/ipl-auction-platform',
  },
];

export const skillGroups: SkillGroup[] = [
  { id: 'platform', label: 'Cloud & DevOps', items: ['AWS', 'IAM', 'Docker', 'CI/CD', 'Linux', 'Deployments'] },
  {
    id: 'operations',
    label: 'Operations',
    items: ['Release Management', 'Incident Response', 'Root-Cause Analysis', 'Monitoring & Alerting', 'Jira & ServiceNow', 'Git & Version Control'],
  },
  {
    id: 'backend',
    label: 'Backend',
    items: ['Java', 'Spring Boot', 'Microservices', 'REST APIs', 'MySQL & PostgreSQL', 'SQL Server (SSMS)'],
  },
  { id: 'frontend', label: 'Frontend', items: ['Angular', 'TypeScript', 'HTML & CSS'] },
  {
    id: 'projects',
    label: 'Used in My Projects',
    items: ['Kubernetes', 'Helm', 'Argo CD', 'GitHub Actions', 'Prometheus & Grafana', 'Kafka', 'Redis', 'Nginx', 'k6 Load Testing', 'Testcontainers'],
  },
];

export const achievements: string[] = [
  `Handled ${impact.deployments} production deployments for an application serving ${impact.users} users.`,
  'Automated a monitoring alert that notifies the team as soon as database corruption is detected.',
  `Resolved ${impact.incidents} production incidents as the engineer the team turns to when something breaks.`,
  'Fixed recurring cloud-uplink outages at a retail store by tracing them to two conflicting networks on one internet connection.',
  'Traced a failed bill confirmation to a persistent lock that was blocking database inserts, a bug that appeared only under real user load.',
  'Grew from an intern into a full-time Software Engineer, moving from backend development into deployments and production operations.',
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
    skillGroups.filter((group) => group.id !== 'operations').flatMap((group) => group.items),
  );

  return [
    { value: `${yearsSince(profile.careerStart, now)}+`, label: 'Years of Experience' },
    { value: impact.deployments, label: 'Production Deployments' },
    { value: impact.incidents, label: 'Incidents Resolved' },
    { value: `${technologies.size}`, label: 'Technologies' },
  ];
}
