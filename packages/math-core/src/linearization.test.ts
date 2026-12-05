import {describe, expect, it} from 'vitest';
import {
  computeSphereMeasurementError,
  evaluateLinearizationFunctionAndDerivative,
  evaluateFirstOrderOptimizationStep,
  evaluateLinearization,
  getLinearizationModelMeta,
  LINEARIZATION_MODELS
} from './linearization';

describe('Linearization and Differentials Math Engine (Thomas 3.11)', () => {
  describe('Model Metadata and Listing', () => {
    it('provides all 6 models with valid metadata', () => {
      expect(LINEARIZATION_MODELS.length).toBe(6);
      for (const model of LINEARIZATION_MODELS) {
        expect(model.id).toBeDefined();
        expect(model.nameTr).toBeTruthy();
        expect(model.nameEn).toBeTruthy();
        expect(model.formulaLatex).toBeTruthy();
        expect(model.minX).toBeLessThan(model.maxX);
        expect(getLinearizationModelMeta(model.id)).toBe(model);
      }
    });
  });

  describe('Function and Derivative Evaluations', () => {
    it('evaluates sqrt(1+x) and derivative accurately', () => {
      const at0 = evaluateLinearizationFunctionAndDerivative('sqrt-one-plus-x', 0);
      expect(at0.fVal).toBe(1.0);
      expect(at0.fPrimeVal).toBe(0.5);

      const at3 = evaluateLinearizationFunctionAndDerivative('sqrt-one-plus-x', 3);
      expect(at3.fVal).toBe(2.0);
      expect(at3.fPrimeVal).toBe(0.25);
    });

    it('evaluates cos(x) and derivative accurately', () => {
      const at0 = evaluateLinearizationFunctionAndDerivative('cos-x', 0);
      expect(at0.fVal).toBe(1.0);
      expect(at0.fPrimeVal).toBe(-0.0);
    });

    it('evaluates reciprocal 1/(1-x) and derivative', () => {
      const at0 = evaluateLinearizationFunctionAndDerivative('reciprocal-one-minus-x', 0);
      expect(at0.fVal).toBe(1.0);
      expect(at0.fPrimeVal).toBe(1.0);
    });

    it('evaluates cube root (1+x)^(1/3) and derivative', () => {
      const at0 = evaluateLinearizationFunctionAndDerivative('cube-root', 0);
      expect(at0.fVal).toBe(1.0);
      expect(at0.fPrimeVal).toBeCloseTo(1 / 3, 6);
    });

    it('evaluates sin(x) and derivative', () => {
      const at0 = evaluateLinearizationFunctionAndDerivative('sin-x', 0);
      expect(at0.fVal).toBe(0.0);
      expect(at0.fPrimeVal).toBe(1.0);
    });

    it('throws domain errors when appropriate', () => {
      expect(() => evaluateLinearizationFunctionAndDerivative('sqrt-one-plus-x', -1.5)).toThrow(/Domain error/);
      expect(() => evaluateLinearizationFunctionAndDerivative('reciprocal-one-minus-x', 1.0)).toThrow(/Domain error/);
      expect(() => evaluateLinearizationFunctionAndDerivative('sphere-volume', -2)).toThrow(/Domain error/);
    });
  });

  describe('Linearization Evaluation & Golden Cases', () => {
    it('matches Golden Case 1: sqrt(1+x) at a = 0, x = 0.2', () => {
      const res = evaluateLinearization('sqrt-one-plus-x', 0, 0.2);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      const v = res.value;
      expect(v.centerA).toBe(0);
      expect(v.evalX).toBe(0.2);
      expect(v.dx).toBe(0.2);
      expect(v.fOfA).toBe(1.0);
      expect(v.fPrimeOfA).toBe(0.5);

      // L(0.2) = 1 + 0.5 * 0.2 = 1.1
      expect(v.linearizationVal).toBeCloseTo(1.1, 6);

      // Exact f(0.2) = sqrt(1.2) = 1.095445...
      expect(v.actualVal).toBeCloseTo(Math.sqrt(1.2), 6);

      // dy = 0.5 * 0.2 = 0.1
      expect(v.dy).toBeCloseTo(0.1, 6);

      // Delta y = sqrt(1.2) - 1 = 0.095445...
      expect(v.deltaY).toBeCloseTo(Math.sqrt(1.2) - 1, 6);

      // Error = |sqrt(1.2) - 1.1| = |0.095445 - 0.1| = 0.004555...
      expect(v.approxError).toBeCloseTo(Math.abs(Math.sqrt(1.2) - 1.1), 6);
      expect(v.percentError).toBeCloseTo((v.approxError / v.actualVal) * 100, 4);

      // Points generated
      expect(v.curvePoints.length).toBeGreaterThan(10);
      expect(v.tangentPoints.length).toBeGreaterThan(10);
    });

    it('matches Golden Case 2: cos(x) at a = 0, x = 0.1', () => {
      const res = evaluateLinearization('cos-x', 0, 0.1);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      const v = res.value;
      expect(v.linearizationVal).toBe(1.0);
      expect(v.actualVal).toBeCloseTo(Math.cos(0.1), 6);
      expect(v.dy).toBe(-0.0);
      expect(v.approxError).toBeCloseTo(1 - Math.cos(0.1), 6);
    });

    it('matches 1/(1-x) at a = 0, x = 0.1', () => {
      const res = evaluateLinearization('reciprocal-one-minus-x', 0, 0.1);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      const v = res.value;
      expect(v.linearizationVal).toBeCloseTo(1.1, 6);
      expect(v.actualVal).toBeCloseTo(1 / 0.9, 6);
      expect(v.dy).toBeCloseTo(0.1, 6);
      expect(v.approxError).toBeCloseTo(1 / 0.9 - 1.1, 6);
    });

    it('matches cube root at a = 0, x = 0.3', () => {
      const res = evaluateLinearization('cube-root', 0, 0.3);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      const v = res.value;
      expect(v.linearizationVal).toBeCloseTo(1.1, 6);
      expect(v.actualVal).toBeCloseTo(Math.cbrt(1.3), 6);
      expect(v.approxError).toBeCloseTo(1.1 - Math.cbrt(1.3), 6);
    });

    it('returns error result gracefully on domain issue', () => {
      const res = evaluateLinearization('sqrt-one-plus-x', -2, 0);
      expect(res.ok).toBe(false);
      if (res.ok) return;
      expect(res.issues[0]?.code).toBe('DOMAIN');
    });
  });

  describe('Measurement Uncertainty & Differential Propagation', () => {
    it('computes spherical volume differential error and 3x rule', () => {
      const res = computeSphereMeasurementError(10, 0.1);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      const v = res.value;
      expect(v.baseValue).toBe(10);
      expect(v.measurementDx).toBe(0.1);

      // V(10) = 4000 pi / 3 = 4188.790...
      expect(v.computedValue).toBeCloseTo((4 / 3) * Math.PI * 1000, 4);

      // dV = 4 pi (10)^2 (0.1) = 40 pi = 125.6637...
      expect(v.differentialDy).toBeCloseTo(40 * Math.PI, 4);

      // Actual Delta V = 4/3 pi (10.1)^3 - 4/3 pi (10)^3 = 126.9294...
      expect(v.actualDeltaY).toBeCloseTo((4 / 3) * Math.PI * (Math.pow(10.1, 3) - 1000), 4);

      // Discrepancy between Delta V and dV is small (~1.265)
      expect(v.absoluteError).toBeCloseTo(Math.abs(v.actualDeltaY - v.differentialDy), 4);

      // Relative error is exactly 3 * (dr / r) = 3 * (0.1 / 10) = 0.03 = 3%
      expect(v.relativeError).toBeCloseTo(0.03, 5);
      expect(v.percentError).toBeCloseTo(3.0, 4);
      expect(v.propagatedPercentError).toBeCloseTo(1.0, 4);
    });

    it('rejects negative radius', () => {
      const res = computeSphereMeasurementError(-5, 0.1);
      expect(res.ok).toBe(false);
    });
  });

  describe('AI Optimization & First-Order Trust Region', () => {
    it('confirms small learning rate remains inside trust region', () => {
      const res = evaluateFirstOrderOptimizationStep(2.0, 0.01);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      const v = res.value;
      expect(v.isInTrustRegion).toBe(true);
      expect(v.gradient).toBe(Math.pow(2.0, 3) - 2 * 2.0); // 8 - 4 = 4
      expect(v.nextWeightPredicted).toBeCloseTo(2.0 - 0.01 * 4, 6);
      expect(v.firstOrderDiscrepancy).toBeLessThan(0.05);
    });

    it('detects large learning rate leaving trust region', () => {
      const res = evaluateFirstOrderOptimizationStep(2.0, 1.5);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      const v = res.value;
      expect(v.isInTrustRegion).toBe(false);
      expect(v.firstOrderDiscrepancy).toBeGreaterThan(1.0);
    });
  });
});
