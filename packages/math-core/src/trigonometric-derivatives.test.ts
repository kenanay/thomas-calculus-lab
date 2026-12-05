import { describe, expect, it } from 'vitest';
import {
  evaluateTrigFunction,
  evaluateHigherTrigDerivative,
  evaluateUnitCircleKinematics,
  computeSineDifferenceQuotient,
  sampleTrigCurves,
  TRIG_FUNCTIONS,
} from './trigonometric-derivatives';

describe('Trigonometric Derivatives Math Core (Thomas 3.5)', () => {
  it('d/dx[sin(x)] = cos(x) at key angles', () => {
    // x = 0: sin(0) = 0, sin'(0) = cos(0) = 1
    const res0 = evaluateTrigFunction('sin', 0);
    expect(res0.y).toBe(0);
    expect(res0.derivative).toBe(1);

    // x = pi/2: sin(pi/2) = 1, sin'(pi/2) = cos(pi/2) = 0
    const resPiOver2 = evaluateTrigFunction('sin', Math.PI / 2);
    expect(resPiOver2.y).toBeCloseTo(1, 10);
    expect(resPiOver2.derivative).toBeCloseTo(0, 10);

    // x = pi: sin(pi) = 0, sin'(pi) = cos(pi) = -1
    const resPi = evaluateTrigFunction('sin', Math.PI);
    expect(resPi.y).toBeCloseTo(0, 10);
    expect(resPi.derivative).toBeCloseTo(-1, 10);

    // x = pi/3: sin(pi/3) = sqrt(3)/2, sin'(pi/3) = cos(pi/3) = 0.5
    const resPiOver3 = evaluateTrigFunction('sin', Math.PI / 3);
    expect(resPiOver3.y).toBeCloseTo(Math.sqrt(3) / 2, 6);
    expect(resPiOver3.derivative).toBeCloseTo(0.5, 6);
  });

  it('d/dx[cos(x)] = -sin(x) at key angles', () => {
    // x = 0: cos(0) = 1, cos'(0) = -sin(0) = 0
    const res0 = evaluateTrigFunction('cos', 0);
    expect(res0.y).toBe(1);
    expect(res0.derivative).toBe(0);

    // x = pi/2: cos(pi/2) = 0, cos'(pi/2) = -sin(pi/2) = -1
    const resPiOver2 = evaluateTrigFunction('cos', Math.PI / 2);
    expect(resPiOver2.y).toBeCloseTo(0, 10);
    expect(resPiOver2.derivative).toBeCloseTo(-1, 10);

    // x = pi/3: cos(pi/3) = 0.5, cos'(pi/3) = -sqrt(3)/2
    const resPiOver3 = evaluateTrigFunction('cos', Math.PI / 3);
    expect(resPiOver3.y).toBeCloseTo(0.5, 6);
    expect(resPiOver3.derivative).toBeCloseTo(-Math.sqrt(3) / 2, 6);
  });

  it('d/dx[tan(x)] = sec^2(x) and correctly identifies asymptotes', () => {
    // x = 0: tan(0) = 0, tan'(0) = sec^2(0) = 1
    const res0 = evaluateTrigFunction('tan', 0);
    expect(res0.y).toBe(0);
    expect(res0.derivative).toBe(1);

    // x = pi/4: tan(pi/4) = 1, tan'(pi/4) = sec^2(pi/4) = 2
    const resPiOver4 = evaluateTrigFunction('tan', Math.PI / 4);
    expect(resPiOver4.y).toBeCloseTo(1, 6);
    expect(resPiOver4.derivative).toBeCloseTo(2, 6);

    // x = pi/3: tan(pi/3) = sqrt(3), tan'(pi/3) = sec^2(pi/3) = 4
    const resPiOver3 = evaluateTrigFunction('tan', Math.PI / 3);
    expect(resPiOver3.y).toBeCloseTo(Math.sqrt(3), 6);
    expect(resPiOver3.derivative).toBeCloseTo(4, 6);

    // x = pi/2 asymptote: not defined
    const resPiOver2 = evaluateTrigFunction('tan', Math.PI / 2);
    expect(resPiOver2.isDefined).toBe(false);
    expect(resPiOver2.isAsymptote).toBe(true);
    expect(resPiOver2.y).toBeNull();
    expect(resPiOver2.derivative).toBeNull();
  });

  it('d/dx[sec(x)] = sec(x)*tan(x)', () => {
    // x = 0: sec(0) = 1, sec'(0) = 1 * 0 = 0
    const res0 = evaluateTrigFunction('sec', 0);
    expect(res0.y).toBe(1);
    expect(res0.derivative).toBe(0);

    // x = pi/4: sec(pi/4) = sqrt(2), sec'(pi/4) = sqrt(2) * 1 = sqrt(2)
    const resPiOver4 = evaluateTrigFunction('sec', Math.PI / 4);
    expect(resPiOver4.y).toBeCloseTo(Math.SQRT2, 6);
    expect(resPiOver4.derivative).toBeCloseTo(Math.SQRT2, 6);

    // x = pi/2: asymptote
    const resPiOver2 = evaluateTrigFunction('sec', Math.PI / 2);
    expect(resPiOver2.isDefined).toBe(false);
    expect(resPiOver2.isAsymptote).toBe(true);
  });

  it('d/dx[csc(x)] = -csc(x)*cot(x) and d/dx[cot(x)] = -csc^2(x)', () => {
    // x = 0: csc and cot have asymptotes
    const csc0 = evaluateTrigFunction('csc', 0);
    expect(csc0.isAsymptote).toBe(true);
    const cot0 = evaluateTrigFunction('cot', 0);
    expect(cot0.isAsymptote).toBe(true);

    // x = pi/2: csc(pi/2) = 1, csc'(pi/2) = -1 * 0 = 0
    const cscPiOver2 = evaluateTrigFunction('csc', Math.PI / 2);
    expect(cscPiOver2.y).toBeCloseTo(1, 6);
    expect(cscPiOver2.derivative).toBeCloseTo(0, 6);

    // x = pi/2: cot(pi/2) = 0, cot'(pi/2) = -csc^2(pi/2) = -1
    const cotPiOver2 = evaluateTrigFunction('cot', Math.PI / 2);
    expect(cotPiOver2.y).toBeCloseTo(0, 6);
    expect(cotPiOver2.derivative).toBeCloseTo(-1, 6);
  });

  it('higher-order derivatives of sin(x) cycle with period 4', () => {
    const x = Math.PI / 6; // 30 deg
    const sinX = Math.sin(x);
    const cosX = Math.cos(x);

    // 0th: sin
    expect(evaluateHigherTrigDerivative('sin', 0, x).value).toBeCloseTo(sinX, 8);
    // 1st: cos
    expect(evaluateHigherTrigDerivative('sin', 1, x).value).toBeCloseTo(cosX, 8);
    // 2nd: -sin
    expect(evaluateHigherTrigDerivative('sin', 2, x).value).toBeCloseTo(-sinX, 8);
    // 3rd: -cos
    expect(evaluateHigherTrigDerivative('sin', 3, x).value).toBeCloseTo(-cosX, 8);
    // 4th: sin (cycle repeats)
    expect(evaluateHigherTrigDerivative('sin', 4, x).value).toBeCloseTo(sinX, 8);
    // 99th: 99 % 4 = 3 -> -cos
    expect(evaluateHigherTrigDerivative('sin', 99, x).value).toBeCloseTo(-cosX, 8);
  });

  it('unit circle kinematics: r and v are orthogonal and speed is 1', () => {
    const angles = [0, Math.PI / 6, Math.PI / 4, Math.PI / 3, Math.PI / 2, Math.PI, 1.234];

    for (const theta of angles) {
      const state = evaluateUnitCircleKinematics(theta);
      expect(state.speed).toBeCloseTo(1, 8);
      expect(state.dotProductPosVel).toBeCloseTo(0, 8);
      expect(state.isOrthogonal).toBe(true);

      // Centripetal acceleration: a = -r
      expect(state.acceleration.x).toBeCloseTo(-state.position.x, 8);
      expect(state.acceleration.y).toBeCloseTo(-state.position.y, 8);
    }
  });

  it('difference quotient converges to analytical derivative as h -> 0', () => {
    const x = Math.PI / 4;
    const dq1 = computeSineDifferenceQuotient(x, 0.1);
    const dq2 = computeSineDifferenceQuotient(x, 0.01);
    const dq3 = computeSineDifferenceQuotient(x, 0.001);

    expect(dq1.analyticalLimit).toBeCloseTo(Math.cos(x), 8);
    expect(dq3.error).toBeLessThan(dq2.error);
    expect(dq2.error).toBeLessThan(dq1.error);
    expect(dq3.quotient).toBeCloseTo(Math.cos(x), 3);
  });

  it('sampleTrigCurves generates correct number of points and flags asymptotes', () => {
    const sinCurves = sampleTrigCurves('sin', -Math.PI, Math.PI, 50);
    expect(sinCurves).toHaveLength(50);
    expect(sinCurves.every((p) => p.isDefined)).toBe(true);

    const tanCurves = sampleTrigCurves('tan', -Math.PI, Math.PI, 50);
    expect(tanCurves).toHaveLength(50);
    // Should have undefined points near -pi/2 and pi/2
    const undefinedPoints = tanCurves.filter((p) => !p.isDefined);
    expect(undefinedPoints.length).toBeGreaterThan(0);
  });

  it('TRIG_FUNCTIONS metadata covers all 6 basic functions', () => {
    const keys = Object.keys(TRIG_FUNCTIONS);
    expect(keys).toEqual(['sin', 'cos', 'tan', 'sec', 'csc', 'cot']);
    expect(TRIG_FUNCTIONS.sin.latexDerivative).toBe('\\cos(x)');
    expect(TRIG_FUNCTIONS.cos.latexDerivative).toBe('-\\sin(x)');
    expect(TRIG_FUNCTIONS.tan.latexDerivative).toBe('\\sec^2(x)');
  });
});
