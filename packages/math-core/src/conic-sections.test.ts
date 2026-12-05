import { describe, expect, it } from 'vitest';
import {
  evaluateConicSectionLab,
  listConicSectionModels
} from './conic-sections';

describe('conic-sections math engine (Thomas 11.6)', () => {
  it('lists all 4 canonical conic section models', () => {
    const models = listConicSectionModels();
    expect(models.map((m) => m.id)).toEqual([
      'ellipse-standard',
      'hyperbola-standard',
      'parabola-right',
      'shifted-ellipse'
    ]);
  });

  it('evaluates Standard Ellipse x^2/25 + y^2/16 = 1 at u = 0.60', () => {
    const res = evaluateConicSectionLab({
      modelId: 'ellipse-standard',
      u: 0.6
    });
    expect(res.eccentricity).toBeCloseTo(0.6, 6);
    expect(res.position.x).toBeCloseTo(4.126678, 6);
    expect(res.position.y).toBeCloseTo(2.258570, 6);
    expect(res.pfPrimary).toBeCloseTo(2.523993, 6);
    expect(res.invariantValue).toBeCloseTo(10.0, 6);
    expect(res.focusDirectrixRatio).toBeCloseTo(0.6, 6);
  });

  it('evaluates Standard Hyperbola x^2/4 - y^2/5 = 1 at u = 0.60', () => {
    const res = evaluateConicSectionLab({
      modelId: 'hyperbola-standard',
      u: 0.6
    });
    expect(res.eccentricity).toBeCloseTo(1.5, 6);
    expect(res.position.x).toBeCloseTo(2.370930, 6);
    expect(res.position.y).toBeCloseTo(1.423601, 6);
    expect(res.pfPrimary).toBeCloseTo(1.556396, 6);
    expect(res.invariantValue).toBeCloseTo(4.0, 6);
    expect(res.focusDirectrixRatio).toBeCloseTo(1.5, 6);
    expect(res.secondaryBranchSamples.length).toBeGreaterThan(10);
  });

  it('evaluates Standard Parabola y^2 = 8x at u = 0.60', () => {
    const res = evaluateConicSectionLab({
      modelId: 'parabola-right',
      u: 0.6
    });
    expect(res.eccentricity).toBeCloseTo(1.0, 6);
    expect(res.position.x).toBeCloseTo(0.72, 6);
    expect(res.position.y).toBeCloseTo(2.4, 6);
    expect(res.pfPrimary).toBeCloseTo(2.72, 6);
    expect(res.pdDirectrix).toBeCloseTo(2.72, 6);
    expect(res.focusDirectrixRatio).toBeCloseTo(1.0, 6);
  });

  it('evaluates Shifted Ellipse (x+1)^2/16 + y^2/15 = 1 at u = 0.60', () => {
    const res = evaluateConicSectionLab({
      modelId: 'shifted-ellipse',
      u: 0.6
    });
    expect(res.eccentricity).toBeCloseTo(0.25, 6);
    expect(res.position.x).toBeCloseTo(2.301342, 6);
    expect(res.position.y).toBeCloseTo(2.186851, 6);
    expect(res.invariantValue).toBeCloseTo(8.0, 6);
    expect(res.focusDirectrixRatio).toBeCloseTo(0.25, 6);
  });

  it('clamps non-finite or out-of-range u inputs safely', () => {
    const nanRes = evaluateConicSectionLab({
      modelId: 'ellipse-standard',
      u: Number.NaN
    });
    expect(nanRes.u).toBe(-3.15);
    expect(nanRes.invariantValue).toBeCloseTo(10.0, 6);
  });
});

