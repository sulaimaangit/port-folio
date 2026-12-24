import { buildStats, yearsSince } from './profile';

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
    expect(stats[0]).toEqual({ value: '2.5+', label: 'Years of experience' });
    expect(Number(stats[1].value)).toBeGreaterThan(0);
    expect(stats[3]).toEqual({ value: '25+', label: 'Incidents resolved' });
  });
});
