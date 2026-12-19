import {describe, expect, it} from 'vitest';
import {
  evaluateVectorFieldWorkFlux,
  getVecFieldModels
} from './vector-fields-work-flux';

describe('VCA-002 · Thomas §16.2 Vector Fields: Work, Circulation, and Flux', () => {
  it('exposes 4 canonical models with valid parameter intervals', () => {
    const models = getVecFieldModels();
    expect(models).toHaveLength(4);
    for (const m of models) {
      expect(m.tMax).toBeGreaterThan(m.tMin);
    }
  });

  it('computes pure vortex circulation 2*pi*R^2 with zero flux and flips sign on reverse orientation', () => {
    const fwd = evaluateVectorFieldWorkFlux({
      modelId: 'thomas-ex1-vortex-circulation',
      scaleR: 1,
      orientation: 'forward',
      segments: 20,
      probeU: 0.25
    });
    const rev = evaluateVectorFieldWorkFlux({
      modelId: 'thomas-ex1-vortex-circulation',
      scaleR: 1,
      orientation: 'reverse',
      segments: 20,
      probeU: 0.25
    });

    expect(fwd.exactWork).toBeCloseTo(2 * Math.PI, 10);
    expect(fwd.approxWork).toBeCloseTo(2 * Math.PI, 10);
    expect(fwd.exactFlux).toBeCloseTo(0, 10);
    expect(fwd.approxFlux).toBeCloseTo(0, 10);
    // Reversing orientation flips work/circulation sign
    expect(rev.exactWork).toBeCloseTo(-2 * Math.PI, 10);
    expect(rev.approxWork).toBeCloseTo(-2 * Math.PI, 10);
  });

  it('computes pure radial source flux 2*pi*R^2 with zero circulation', () => {
    const res = evaluateVectorFieldWorkFlux({
      modelId: 'thomas-ex2-radial-source-flux',
      scaleR: 1.5,
      orientation: 'forward',
      segments: 20,
      probeU: 0.25
    });

    expect(res.exactWork).toBeCloseTo(0, 10);
    expect(res.approxWork).toBeCloseTo(0, 10);
    expect(res.exactFlux).toBeCloseTo(2 * Math.PI * 2.25, 10);
    expect(res.approxFlux).toBeCloseTo(2 * Math.PI * 2.25, 10);
  });

  it('separates distinct circulation (4*pi*R^2) and flux (3*pi*R^2) in mixed flow', () => {
    const res = evaluateVectorFieldWorkFlux({
      modelId: 'thomas-ex3-mixed-work-flux',
      scaleR: 1,
      orientation: 'forward',
      segments: 20,
      probeU: 0.25
    });

    expect(res.exactWork).toBeCloseTo(4 * Math.PI, 10);
    expect(res.exactFlux).toBeCloseTo(3 * Math.PI, 10);
    expect(res.workAbsError).toBeLessThan(1e-10);
    expect(res.fluxAbsError).toBeLessThan(1e-10);
  });

  it('evaluates AI open parabolic work (1.25) and cross-path flux (-0.30) with O(1/n^2) convergence', () => {
    const res = evaluateVectorFieldWorkFlux({
      modelId: 'ai-vector-field-open-work',
      scaleR: 1,
      orientation: 'forward',
      segments: 20,
      probeU: 0.5
    });

    expect(res.exactWork).toBeCloseTo(1.25, 10);
    expect(res.exactFlux).toBeCloseTo(-0.3, 10);
    expect(res.workAbsError).toBeLessThan(0.002);
    expect(res.fluxAbsError).toBeLessThan(0.001);
    expect(res.convergenceRows[3]!.workErr).toBeLessThan(
      res.convergenceRows[0]!.workErr
    );
  });
});
