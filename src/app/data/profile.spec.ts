import { achievements, buildStats, journey, overviewFacts, projects, skillGroups, yearsSince } from './profile';

describe('profile data', () => {
  it('computes experience in half-year steps', () => {
    expect(yearsSince('2024-06', new Date(2024, 5, 15))).toBe(0);
    expect(yearsSince('2024-06', new Date(2025, 0, 1))).toBe(0.5);
    expect(yearsSince('2024-06', new Date(2026, 11, 24))).toBe(2.5);
    expect(yearsSince('2024-06', new Date(2020, 0, 1))).toBe(0);
  });

  it('builds four stats with a dynamic experience value', () => {
    const stats = buildStats(new Date(2026, 11, 24));
    expect(stats).toHaveLength(4);
    expect(stats[0]).toEqual({ value: '2.5+', label: 'Years of Experience' });
    expect(stats[1]).toEqual({ value: '50+', label: 'Production Deployments' });
    expect(stats[2]).toEqual({ value: '75+', label: 'Incidents Resolved' });
    expect(Number(stats[3].value)).toBeGreaterThan(0);
  });

  it('starts every label and sentence with a capital, and ends sentences with a full stop', () => {
    const sentences = [
      ...achievements,
      ...journey.flatMap((entry) => entry.details),
      ...projects.flatMap((project) => [project.summary, project.problem, project.role ?? [], project.highlights].flat()),
    ];
    const labels = [
      ...overviewFacts.flatMap((fact) => [fact.label, fact.value]),
      ...journey.flatMap((entry) => [entry.title, entry.summary, ...entry.tags]),
      ...projects.flatMap((project) => [project.title, ...project.stack, ...(project.results ?? []).map((result) => result.label)]),
      ...skillGroups.flatMap((group) => [group.label, ...group.items]),
    ];
    // k6 is written in lower case by its makers.
    expect([...sentences, ...labels].filter((text) => !/^([A-Z]|k6\b)/.test(text))).toEqual([]);
    expect(sentences.filter((text) => !text.endsWith('.'))).toEqual([]);
  });

  it('gives every repository an address on the right GitHub account', () => {
    for (const { repoUrl } of projects) {
      if (repoUrl) {
        expect(repoUrl).toMatch(/^https:\/\/github\.com\/sulaimaangit\/[\w-]+$/);
      }
    }
  });
});
