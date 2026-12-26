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
  /** Projects with a drawing are shown large, the others under "More projects". */
  visual?: ProjectVisual;
  /** Only numbers that were measured and are explained in the project's README. */
  results?: Stat[];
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
  role: 'Backend & DevOps Engineer',
  currentRole: 'Software Engineer @ LTM',
  focus: 'DevOps & production reliability',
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
  lookingFor: 'DevOps Engineer roles',
  learning: 'AWS certification · Networking',
};

/** Quick facts shown in the Overview section, in display order. */
export const overviewFacts: { label: string; value: string }[] = [
  { label: 'Based in', value: profile.location },
  { label: 'Currently', value: profile.currentRole },
  { label: 'Domains', value: profile.domains },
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
    summary: 'Backend development, release management, and production operations',
    tags: ['Deployments', 'Monitoring', 'Incident response', 'Java', 'Spring Boot'],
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
      'A service that reaches its Kubernetes cluster only through git. A push is tested, scanned, published and rolled out, and nobody runs kubectl.',
    problem:
      'Deployments done by hand are hard to repeat, and nobody can say for sure what is running or who changed it.',
    results: [
      { value: '0 of 34,000', label: 'requests failed during 3 updates' },
      { value: '79 s', label: 'to roll back with git revert' },
      { value: '32 s', label: 'to go from 2 to 4 pods under load' },
    ],
    highlights: [
      'Argo CD pulls every change from git, so GitHub holds no key to the cluster.',
      'The security scan runs before publishing. It stopped the very first build, with 19 serious findings.',
      'A production release is a one-line change in git, and a rollback is a git revert.',
      'A load test showed that busy pods were taken for dead ones. Health checks now have their own port.',
    ],
    stack: ['Kubernetes', 'Helm', 'Argo CD', 'GitHub Actions', 'Docker', 'Trivy', 'Spring Boot'],
    repoUrl: 'https://github.com/sulaimaangit/gitops-kubernetes',
  },
  {
    id: 'observability-stack',
    title: 'Observability Stack',
    visual: 'observability',
    summary:
      'Two services with metrics, logs, traces, SLOs and alerts. A switch breaks one of them on purpose, so you can follow the alert to the cause.',
    problem:
      'When something breaks in production, the team should hear it from an alert and not from a customer, and then find the cause quickly.',
    results: [
      { value: '2 min 5 s', label: 'from fault to alert email' },
      { value: '19 ms', label: 'median time to place an order' },
      { value: '1.5 GB', label: 'of memory for the whole stack' },
    ],
    highlights: [
      'Alerts follow what customers notice: failed orders and slow orders, measured against an SLO.',
      'Each alert checks a long and a short window, so it ignores blips and clears soon after a fix.',
      'The alert rules have their own tests, which feed them made-up traffic.',
      'Includes a runbook and an incident report of a real run.',
    ],
    stack: ['Prometheus', 'Grafana', 'Loki', 'Tempo', 'Alertmanager', 'k6', 'Spring Boot', 'Docker'],
    repoUrl: 'https://github.com/sulaimaangit/observability-stack',
  },
  {
    id: 'url-shortener',
    title: 'URL Shortener',
    visual: 'shortener',
    summary:
      'Two app instances behind Nginx share one rate limit through Redis. When Redis goes down, redirects keep working.',
    problem:
      'A cache and a rate limiter should protect a service. They should not become a new way for it to fail.',
    results: [
      { value: '7,798/s', label: 'redirects on one PC' },
      { value: '0 of 20,001', label: 'failed when Redis was stopped mid-run' },
      { value: '1.6 ms', label: 'median redirect' },
    ],
    highlights: [
      'The rate limit is a token bucket in one Lua script, so two instances never both take the last token.',
      'Stopping Redis revealed redirects that took 4 to 5 seconds. A background check now keeps them fast.',
      'Clicks are counted in batches, so a popular link does not become a queue for one database row.',
      'Only http and https addresses are accepted, and look-alike addresses with a user name are refused.',
    ],
    stack: ['Java', 'Spring Boot', 'Redis', 'Lua', 'PostgreSQL', 'Nginx', 'Docker', 'k6'],
    repoUrl: 'https://github.com/sulaimaangit/url-shortener',
  },
  {
    id: 'notification-service',
    title: 'Notification Service',
    visual: 'notifications',
    summary:
      'Turns events into emails and does not lose any, even when the service, Kafka or the mail server is killed halfway.',
    problem:
      'An order confirmation that never arrives is a support call. One that arrives five times is embarrassing.',
    results: [
      { value: '0', label: 'events lost in 3 crash tests' },
      { value: '3', label: 'duplicate emails for 3,000 events' },
      { value: '50 → 1', label: 'copies of an event, one email' },
    ],
    highlights: [
      'Events are saved with an outbox row in one transaction, so nothing gets lost between the database and Kafka.',
      'A failed email moves to a retry topic and does not hold up the ones behind it.',
      'After the last attempt it goes to a dead-letter topic and can be replayed with one request.',
      'The README explains when a duplicate can still happen, and why no design avoids it completely.',
    ],
    stack: ['Java', 'Spring Boot', 'Kafka', 'PostgreSQL', 'Docker', 'Testcontainers'],
    repoUrl: 'https://github.com/sulaimaangit/notification-service',
  },
  {
    id: 'wallet-service',
    title: 'Wallet Service',
    visual: 'wallet',
    summary:
      'Moves money between accounts with a double-entry ledger. A repeated request never pays twice, and no balance drops below zero.',
    problem:
      'With money, two requests at the same moment or one impatient second click must never change the total.',
    results: [
      { value: '1,234/s', label: 'transfers on one PC' },
      { value: '67,406', label: 'transactions that add up to exactly 0' },
      { value: '0', label: 'accounts that differ from the ledger' },
    ],
    highlights: [
      'Every transfer writes two entries that cancel out, and the database itself refuses anything else.',
      'Accounts are always locked in the same order, so transfers in opposite directions cannot deadlock.',
      'An idempotency key makes a repeated request return the original receipt.',
      'The load test sends one request in ten twice and checks the ledger afterwards.',
    ],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'Flyway', 'Docker', 'k6'],
    repoUrl: 'https://github.com/sulaimaangit/wallet-service',
  },
  {
    id: 'rigforge',
    title: 'RigForge',
    status: 'In development',
    summary:
      'An online shop for PC parts, built as Spring Boot microservices with an Angular storefront.',
    problem:
      'A shopping flow touches many concerns (accounts, catalog, checkout, orders) that become hard to change and scale when they live in one codebase.',
    role: 'Designed and built the Spring Boot services and the Angular frontend that consumes them.',
    highlights: [
      'A gateway and separate services for accounts, catalog and orders, each with its own database.',
      'Checkout is a saga over Kafka that reserves stock, takes the payment and confirms the order.',
      'Login with rotating refresh tokens, Google sign-in and email verification.',
      'Payments run through Stripe in test mode, or through a built-in stand-in.',
    ],
    stack: ['Java', 'Spring Boot', 'Microservices', 'Kafka', 'PostgreSQL', 'Angular', 'Docker'],
    repoUrl: 'https://github.com/sulaimaangit/e_commerce_application',
  },
  {
    id: 'ipl-auction',
    title: 'IPL Auction Website',
    status: 'In development',
    summary:
      'A cricket player auction with live bidding, from the player list to the final squads.',
    problem:
      'An auction organizer has to keep track of every team, every player, and who has been sold to whom, all in one place.',
    role: 'Built the Spring Boot backend and the Angular frontend as a single monolithic application.',
    highlights: [
      'Live bidding with a 60-second clock, which a late bid extends.',
      'Budgets and squad limits are enforced: at most 25 players, 8 of them from overseas.',
      'Separate rights for bidders, organizers and admins.',
      'The backend tests run against a real PostgreSQL on every push.',
    ],
    stack: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'PostgreSQL', 'Docker'],
    repoUrl: 'https://github.com/sulaimaangit/ipl-auction-platform',
  },
  {
    id: 'cloud-delivery',
    title: 'Cloud Delivery & Operations',
    status: 'In development',
    summary:
      'Spring Boot applications deployed to AWS with scoped IAM roles, CI/CD pipelines, and monitoring.',
    problem:
      'Shipping an application is only half the job: it has to be deployed safely, monitored, and kept stable once real users arrive.',
    role: 'Owned deployments, access setup, and day-to-day production operations.',
    highlights: [
      'Deployed Spring Boot and Angular applications to AWS.',
      'Secured access to cloud resources with scoped IAM roles.',
      'Automated build and release steps with CI/CD pipelines.',
      'Monitored application health and traced production incidents to their root cause.',
    ],
    stack: ['AWS', 'IAM', 'CI/CD', 'Linux', 'Spring Boot', 'Angular'],
  },
];

export const skillGroups: SkillGroup[] = [
  { id: 'platform', label: 'Cloud & DevOps', items: ['AWS', 'IAM', 'Docker', 'CI/CD', 'Linux', 'Deployments'] },
  {
    id: 'operations',
    label: 'Operations',
    items: ['Release management', 'Incident response', 'Root-cause analysis', 'Monitoring & alerting', 'Jira & ServiceNow', 'Git & version control'],
  },
  {
    id: 'backend',
    label: 'Backend',
    items: ['Java', 'Spring Boot', 'Microservices', 'REST APIs', 'MySQL & PostgreSQL', 'SQL Server (SSMS)'],
  },
  { id: 'frontend', label: 'Frontend', items: ['Angular', 'TypeScript', 'HTML & CSS'] },
  {
    id: 'projects',
    label: 'Used in my projects',
    items: ['Kubernetes', 'Helm', 'Argo CD', 'GitHub Actions', 'Prometheus & Grafana', 'Kafka', 'Redis', 'Nginx', 'k6 load tests', 'Testcontainers'],
  },
];

export const achievements: string[] = [
  `Handled ${impact.deployments} production deployments for an application serving ${impact.users} users.`,
  'Automated a monitoring alert that notifies the team as soon as the database is corrupted.',
  `Resolved ${impact.incidents} production incidents as the team's go-to engineer when something breaks.`,
  'Fixed a recurring cloud-uplink outage at a retail store by tracing it to two conflicting networks on one internet connection.',
  'Traced a failed bill confirmation to a persistent lock that was blocking database inserts, a bug that only appeared under real user load.',
  'Grew from intern to full-time Software Engineer, moving from backend development into deployments and production operations.',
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
    { value: `${yearsSince(profile.careerStart, now)}+`, label: 'Years of experience' },
    { value: impact.deployments, label: 'Production deployments' },
    { value: impact.incidents, label: 'Incidents resolved' },
    { value: `${technologies.size}`, label: 'Technologies' },
  ];
}
