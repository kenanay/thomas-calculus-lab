/**
 * Thomas' Calculus 13e Section 8.5: Integration of Rational Functions by Partial Fractions
 * (Basit Kesirler Yöntemiyle Rasyonel Fonksiyonların İntegrasyonu)
 *
 * Core mathematical engine providing:
 * 1. Decomposition of rational functions P(x)/Q(x):
 *    - Case 1: Distinct Linear Factors (Heaviside Cover-Up Method)
 *    - Case 2: Repeated Linear Factors
 *    - Case 3: Irreducible Quadratic Factors (Logarithm + Arctangent)
 *    - Case 4: Improper Rational Functions with Polynomial Long Division
 * 2. Exact analytical antiderivatives F(x) and definite integrals
 * 3. Component function decomposition curves for simultaneous visualization
 * 4. Fundamental Theorem of Calculus (FTC) numerical derivative verification: |F'(x) - f(x)| < 1e-4
 * 5. Scientific & AI Bridge:
 *    - State-Space AI Models (SSMs, S4, Mamba) and Transfer Function Pole Decomposition
 *
 * Developer: Kenan AY
 */

export type PartialFractionModelId =
  | 'distinct-linear'
  | 'repeated-linear'
  | 'irreducible-quadratic'
  | 'improper-division';

export interface PartialFractionComponent {
  readonly labelTr: string;
  readonly labelEn: string;
  readonly formulaLatex: string;
  readonly color: string;
  readonly evaluate: (x: number) => number;
}

export interface PartialFractionCurvePoint {
  readonly x: number;
  readonly y: number;
  readonly components: readonly number[];
}

export interface PartialFractionModelMeta {
  readonly id: PartialFractionModelId;
  readonly nameTr: string;
  readonly nameEn: string;
  readonly shortLabelTr: string;
  readonly shortLabelEn: string;
  readonly caseTypeTr: string;
  readonly caseTypeEn: string;
  readonly integrandLatex: string;
  readonly decompositionLatex: string;
  readonly antiderivativeLatex: string;
  readonly defaultLower: number;
  readonly defaultUpper: number;
  readonly xMin: number;
  readonly xMax: number;
  readonly poles: readonly number[];
  readonly descriptionTr: string;
  readonly descriptionEn: string;
  readonly components: readonly PartialFractionComponent[];
}

export const PARTIAL_FRACTION_MODELS: Record<PartialFractionModelId, PartialFractionModelMeta> = {
  'distinct-linear': {
    id: 'distinct-linear',
    nameTr: 'Model 1: Farklı Doğrusal Çarpanlar',
    nameEn: 'Model 1: Distinct Linear Factors',
    shortLabelTr: 'Farklı Doğrusal (x - r)',
    shortLabelEn: 'Distinct Linear (x - r)',
    caseTypeTr: 'Durum 1: Q(x) = (x - 1)(x + 2) — Heaviside Örtme Yöntemi',
    caseTypeEn: 'Case 1: Q(x) = (x - 1)(x + 2) — Heaviside Cover-Up',
    integrandLatex: 'f(x) = \\frac{x + 5}{x^2 + x - 2}',
    decompositionLatex: '\\frac{x + 5}{(x - 1)(x + 2)} = \\frac{2}{x - 1} - \\frac{1}{x + 2}',
    antiderivativeLatex: 'F(x) = 2\\ln|x - 1| - \\ln|x + 2| = \\ln\\left(\\frac{(x - 1)^2}{|x + 2|}\\right)',
    defaultLower: 2,
    defaultUpper: 3,
    xMin: 1.2,
    xMax: 4.5,
    poles: [1, -2],
    descriptionTr: 'Thomas 8.5 Örnek 1: [2, 3] aralığında kesin integral ln(16/5) = ln(3.2) ≈ 1.163151.',
    descriptionEn: 'Thomas 8.5 Example 1: Definite integral on [2, 3] is ln(16/5) = ln(3.2) ≈ 1.163151.',
    components: [
      {
        labelTr: 'Kesir 1: 2 / (x - 1)',
        labelEn: 'Term 1: 2 / (x - 1)',
        formulaLatex: '\\frac{2}{x - 1}',
        color: '#38bdf8',
        evaluate: (x: number) => (x !== 1 ? 2 / (x - 1) : 0)
      },
      {
        labelTr: 'Kesir 2: -1 / (x + 2)',
        labelEn: 'Term 2: -1 / (x + 2)',
        formulaLatex: '-\\frac{1}{x + 2}',
        color: '#f59e0b',
        evaluate: (x: number) => (x !== -2 ? -1 / (x + 2) : 0)
      }
    ]
  },

  'repeated-linear': {
    id: 'repeated-linear',
    nameTr: 'Model 2: Tekrarlayan Doğrusal Çarpanlar',
    nameEn: 'Model 2: Repeated Linear Factors',
    shortLabelTr: 'Tekrarlayan (x - r)²',
    shortLabelEn: 'Repeated Linear (x - r)²',
    caseTypeTr: 'Durum 2: Q(x) = (x + 1)² — Yüksek Dereceli Payda Kuvvetleri',
    caseTypeEn: 'Case 2: Q(x) = (x + 1)² — Higher-Power Denominators',
    integrandLatex: 'f(x) = \\frac{x + 2}{(x + 1)^2}',
    decompositionLatex: '\\frac{x + 2}{(x + 1)^2} = \\frac{1}{x + 1} + \\frac{1}{(x + 1)^2}',
    antiderivativeLatex: 'F(x) = \\ln|x + 1| - \\frac{1}{x + 1}',
    defaultLower: 0,
    defaultUpper: 1,
    xMin: -0.2,
    xMax: 3.0,
    poles: [-1],
    descriptionTr: 'Thomas 8.5 Örnek 2: [0, 1] aralığında kesin integral ln(2) + 0.5 ≈ 1.193147.',
    descriptionEn: 'Thomas 8.5 Example 2: Definite integral on [0, 1] is ln(2) + 0.5 ≈ 1.193147.',
    components: [
      {
        labelTr: 'Basit Payda: 1 / (x + 1)',
        labelEn: 'Linear Term: 1 / (x + 1)',
        formulaLatex: '\\frac{1}{x + 1}',
        color: '#38bdf8',
        evaluate: (x: number) => (x !== -1 ? 1 / (x + 1) : 0)
      },
      {
        labelTr: 'Karesel Payda: 1 / (x + 1)²',
        labelEn: 'Squared Term: 1 / (x + 1)²',
        formulaLatex: '\\frac{1}{(x + 1)^2}',
        color: '#a855f7',
        evaluate: (x: number) => (x !== -1 ? 1 / ((x + 1) * (x + 1)) : 0)
      }
    ]
  },

  'irreducible-quadratic': {
    id: 'irreducible-quadratic',
    nameTr: 'Model 3: İndirgenemeyen İkinci Derece Çarpanlar',
    nameEn: 'Model 3: Irreducible Quadratic Factors',
    shortLabelTr: 'İkinci Derece (x² + 1)',
    shortLabelEn: 'Quadratic (x² + 1)',
    caseTypeTr: 'Durum 3: Q(x) = (x + 1)(x² + 1) — Doğrusal + Karesel Çarpan',
    caseTypeEn: 'Case 3: Q(x) = (x + 1)(x² + 1) — Linear + Quadratic Factor',
    integrandLatex: 'f(x) = \\frac{4x^2 - 3x + 2}{(x + 1)(x^2 + 1)}',
    decompositionLatex: '\\frac{4x^2 - 3x + 2}{(x + 1)(x^2 + 1)} = \\frac{9/2}{x + 1} - \\frac{x/2 + 5/2}{x^2 + 1}',
    antiderivativeLatex: 'F(x) = \\frac{9}{2}\\ln|x + 1| - \\frac{1}{4}\\ln(x^2 + 1) - \\frac{5}{2}\\arctan(x)',
    defaultLower: 0,
    defaultUpper: 1,
    xMin: -0.2,
    xMax: 2.5,
    poles: [-1],
    descriptionTr: 'Thomas 8.5 Örnek 4: [0, 1] aralığında kesin integral (17/4)ln(2) - (5π/8) ≈ 0.982381.',
    descriptionEn: 'Thomas 8.5 Example 4: Definite integral on [0, 1] is (17/4)ln(2) - (5π/8) ≈ 0.982381.',
    components: [
      {
        labelTr: 'Doğrusal Terim: 4.5 / (x + 1)',
        labelEn: 'Linear Term: 4.5 / (x + 1)',
        formulaLatex: '\\frac{9/2}{x + 1}',
        color: '#38bdf8',
        evaluate: (x: number) => (x !== -1 ? 4.5 / (x + 1) : 0)
      },
      {
        labelTr: 'Karesel Terim: -(0.5x + 2.5) / (x² + 1)',
        labelEn: 'Quadratic Term: -(0.5x + 2.5) / (x² + 1)',
        formulaLatex: '-\\frac{x/2 + 5/2}{x^2 + 1}',
        color: '#ec4899',
        evaluate: (x: number) => -(0.5 * x + 2.5) / (x * x + 1)
      }
    ]
  },

  'improper-division': {
    id: 'improper-division',
    nameTr: 'Model 4: Polinom Bölmesi Gerektiren Bileşik Rasyonel',
    nameEn: 'Model 4: Improper Rational Function with Long Division',
    shortLabelTr: 'Polinom Bölmesi (deg P ≥ deg Q)',
    shortLabelEn: 'Long Division (deg P ≥ deg Q)',
    caseTypeTr: 'Ön Adım: deg(P) = 3 ≥ deg(Q) = 2 ⟹ Polinom Bölmesi + Kalan İntegrali',
    caseTypeEn: 'Preliminary: deg(P) = 3 ≥ deg(Q) = 2 ⟹ Long Division + Remainder',
    integrandLatex: 'f(x) = \\frac{x^3 + x^2 + 1}{x^2 + 1}',
    decompositionLatex: '\\frac{x^3 + x^2 + 1}{x^2 + 1} = x + 1 - \\frac{x}{x^2 + 1}',
    antiderivativeLatex: 'F(x) = \\frac{x^2}{2} + x - \\frac{1}{2}\\ln(x^2 + 1)',
    defaultLower: 0,
    defaultUpper: 1,
    xMin: -0.5,
    xMax: 2.5,
    poles: [], // No real poles
    descriptionTr: 'Thomas 8.5 Örnek 5: [0, 1] aralığında kesin integral 1.5 - 0.5 ln(2) ≈ 1.153426.',
    descriptionEn: 'Thomas 8.5 Example 5: Definite integral on [0, 1] is 1.5 - 0.5 ln(2) ≈ 1.153426.',
    components: [
      {
        labelTr: 'Polinom Bölümü: x + 1',
        labelEn: 'Polynomial Quotient: x + 1',
        formulaLatex: 'x + 1',
        color: '#10b981',
        evaluate: (x: number) => x + 1
      },
      {
        labelTr: 'Rasyonel Kalan: -x / (x² + 1)',
        labelEn: 'Rational Remainder: -x / (x² + 1)',
        formulaLatex: '-\\frac{x}{x^2 + 1}',
        color: '#f59e0b',
        evaluate: (x: number) => -x / (x * x + 1)
      }
    ]
  }
};

/**
 * Evaluate the rational integrand f(x)
 */
export function evaluatePartialFraction(modelId: PartialFractionModelId, x: number): number {
  switch (modelId) {
    case 'distinct-linear': {
      const denom = (x - 1) * (x + 2);
      if (Math.abs(denom) < 1e-12) return 0;
      return (x + 5) / denom;
    }
    case 'repeated-linear': {
      const u = x + 1;
      if (Math.abs(u) < 1e-12) return 0;
      return (x + 2) / (u * u);
    }
    case 'irreducible-quadratic': {
      const lin = x + 1;
      if (Math.abs(lin) < 1e-12) return 0;
      const quad = x * x + 1;
      return (4 * x * x - 3 * x + 2) / (lin * quad);
    }
    case 'improper-division': {
      const quad = x * x + 1;
      return (x * x * x + x * x + 1) / quad;
    }
  }
}

/**
 * Evaluate the exact analytical antiderivative F(x)
 */
export function evaluatePartialFractionAntiderivative(modelId: PartialFractionModelId, x: number): number {
  switch (modelId) {
    case 'distinct-linear': {
      const u1 = Math.abs(x - 1);
      const u2 = Math.abs(x + 2);
      if (u1 < 1e-12 || u2 < 1e-12) return 0;
      return 2 * Math.log(u1) - Math.log(u2);
    }
    case 'repeated-linear': {
      const u = Math.abs(x + 1);
      if (u < 1e-12) return 0;
      return Math.log(u) - 1 / (x + 1);
    }
    case 'irreducible-quadratic': {
      const lin = Math.abs(x + 1);
      if (lin < 1e-12) return 0;
      const quad = x * x + 1;
      return 4.5 * Math.log(lin) - 0.25 * Math.log(quad) - 2.5 * Math.atan(x);
    }
    case 'improper-division': {
      const quad = x * x + 1;
      return 0.5 * x * x + x - 0.5 * Math.log(quad);
    }
  }
}

/**
 * Evaluate each decomposed partial fraction component at x
 */
export function evaluatePartialFractionComponents(modelId: PartialFractionModelId, x: number): number[] {
  const meta = PARTIAL_FRACTION_MODELS[modelId];
  return meta.components.map((comp) => comp.evaluate(x));
}

/**
 * Calculate definite integral using Fundamental Theorem of Calculus: F(upper) - F(lower)
 */
export function evaluatePartialFractionDefinite(
  modelId: PartialFractionModelId,
  lower: number,
  upper: number
): number {
  return evaluatePartialFractionAntiderivative(modelId, upper) - evaluatePartialFractionAntiderivative(modelId, lower);
}

/**
 * Verify Fundamental Theorem of Calculus: d/dx [F(x)] = f(x)
 */
export function verifyPartialFractionFTC(
  modelId: PartialFractionModelId,
  x: number,
  delta = 1e-6
): { f: number; deriv: number; err: number; passed: boolean } {
  const f = evaluatePartialFraction(modelId, x);
  const F_plus = evaluatePartialFractionAntiderivative(modelId, x + delta);
  const F_minus = evaluatePartialFractionAntiderivative(modelId, x - delta);
  const deriv = (F_plus - F_minus) / (2 * delta);
  const err = Math.abs(deriv - f);
  return {
    f,
    deriv,
    err,
    passed: err < 1e-4
  };
}

/**
 * Generate curve sampling points with f(x) and decomposed components
 */
export function generatePartialFractionCurvePoints(
  modelId: PartialFractionModelId,
  samples = 120
): PartialFractionCurvePoint[] {
  const meta = PARTIAL_FRACTION_MODELS[modelId];
  const points: PartialFractionCurvePoint[] = [];
  const span = meta.xMax - meta.xMin;
  const step = span / (samples - 1);

  for (let i = 0; i < samples; i++) {
    const x = meta.xMin + i * step;

    // Check if x is too close to any pole
    const isNearPole = meta.poles.some((p) => Math.abs(x - p) < 0.08);
    if (isNearPole) continue;

    const y = evaluatePartialFraction(modelId, x);
    if (!Number.isFinite(y) || Math.abs(y) > 25) continue;

    const components = evaluatePartialFractionComponents(modelId, x);
    points.push({ x, y, components });
  }

  return points;
}

export interface PartialFractionState {
  readonly modelId: PartialFractionModelId;
  readonly lowerLimit: number;
  readonly upperLimit: number;
  readonly definiteIntegral: number;
  readonly fAtLower: number;
  readonly fAtUpper: number;
  readonly ftcCheck: { f: number; deriv: number; err: number; passed: boolean };
  readonly curvePoints: readonly PartialFractionCurvePoint[];
}

/**
 * Assemble comprehensive computation state
 */
export function calculatePartialFractionState(
  modelId: PartialFractionModelId,
  lowerLimit: number,
  upperLimit: number
): PartialFractionState {
  const definiteIntegral = evaluatePartialFractionDefinite(modelId, lowerLimit, upperLimit);
  const fAtLower = evaluatePartialFraction(modelId, lowerLimit);
  const fAtUpper = evaluatePartialFraction(modelId, upperLimit);
  const midX = (lowerLimit + upperLimit) / 2;
  const ftcCheck = verifyPartialFractionFTC(modelId, midX);
  const curvePoints = generatePartialFractionCurvePoints(modelId);

  return {
    modelId,
    lowerLimit,
    upperLimit,
    definiteIntegral,
    fAtLower,
    fAtUpper,
    ftcCheck,
    curvePoints
  };
}
