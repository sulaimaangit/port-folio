import { LAND } from './land';
import { project } from './globe';

const RADIANS = Math.PI / 180;
const at = (latitude: number, longitude: number) => ({
  longitude: longitude * RADIANS,
  sin: Math.sin(latitude * RADIANS),
  cos: Math.cos(latitude * RADIANS),
});

describe('globe', () => {
  it('keeps every row of the map a whole circle of dots', () => {
    LAND.forEach((row, index) => {
      const latitude = 82.5 - index * 2.5;
      expect(row).toMatch(/^[#.]+$/);
      expect(row.length).toBe(Math.round((360 * Math.cos(latitude * RADIANS)) / 2.5));
    });
  });

  it('shows the place it is turned to in front, and the far side behind', () => {
    const chennai = at(13.08, 80.27);
    const facing = project(chennai, -80.27 * RADIANS);
    expect(facing.x).toBeCloseTo(0);
    expect(facing.depth).toBeGreaterThan(0.99);
    expect(project(chennai, 99.73 * RADIANS).depth).toBeLessThan(0);
  });

  it('puts east to the right and north at the top', () => {
    expect(project(at(0, 20), 0).x).toBeGreaterThan(0);
    expect(project(at(40, 0), 0).y).toBeLessThan(project(at(0, 0), 0).y);
  });
});
