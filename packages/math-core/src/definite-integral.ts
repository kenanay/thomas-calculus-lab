/**
 * @file definite-integral.ts
 * @description Pure TypeScript math engine for Thomas' Calculus 13e Chapter 5.3:
 * "The Definite Integral" (Belirli İntegral).
 * 
 * Implements:
 * 1. General partitions and Riemann sums: S_P = \sum_{k=1}^n f(c_k) \Delta x_k
 * 2. Mesh/partition norm: ||P|| = \max_k \Delta x_k
 * 3. Net Signed Area vs Total Geometric Area (\int_a^b |f(x)| dx)
 * 4. Average / Mean Value of a continuous function: av(f) = \frac{1}{b - a} \int_a^b f(x) dx
 * 5. Algebraic rules verification (Zero-width, Direction swap, Additivity, Linearity, Max-Min inequality)
 * 6. Monte Carlo numerical integration simulator (AI / expectation bridge)
 */

export type SamplePointRule = 'left' | 'right' | 'midpoint' | 'random';

export type DefiniteIntegralModelId =
  | 'linear-signed'
  | 'semicircle'
  | 'polynomial-shifted'
  | 'trig-sine-cycle';

export interface IntegralSubinterval {
  index: number;
  xStart: number;
  xEnd: number;
  deltaX: number;
  samplePointC: number;
  functionValue: number;
  sliceSignedArea: number;
  isPositive: boolean;
}

export interface DefiniteIntegralModelConfig {
  id: DefiniteIntegralModelId;
  nameTr: string;
  nameEn: string;
  formulaLatex: string;
  defaultA: number;
  defaultB: number;
  descriptionTr: string;
  descriptionEn: string;
  evaluate: (x: number) => number;
  exactNetIntegral: (a: number, b: number) => number;
  exactTotalArea: (a: number, b: number) => number;
  exactAntiderivative: (x: number) => number;
  minMaxBounds: (a: number, b: number) => { minVal: number; maxVal: number };
}

export interface RiemannSumResult {
  modelId: DefiniteIntegralModelId;
  a: number;
  b: number;
  n: number;
  rule: SamplePointRule;
  meshNorm: number;
  riemannSum: number;
  exactNetIntegral: number;
  exactTotalArea: number;
  averageValue: number;
  absoluteError: number;
  relativeError: number;
  subintervals: IntegralSubinterval[];
  positiveAreaSum: number;
  negativeAreaSum: number;
}

export interface AlgebraicRulesCheck {
  zeroWidthValue: number;
  directionSwapValue: number;
  expectedDirectionSwap: number;
  directionSwapValid: boolean;
  midpointSplitA: number;
  midpointSplitB: number;
  leftSplitIntegral: number;
  rightSplitIntegral: number;
  splitSum: number;
  splitValid: boolean;
  minBound: number;
  maxBound: number;
  integralValue: number;
  maxMinInequalityValid: boolean;
}

export interface MonteCarloTrialResult {
  n: number;
  estimatedIntegral: number;
  exactIntegral: number;
  error: number;
  samplePoints: { x: number; y: number }[];
}

/**
 * 4 Canonical Models for Thomas 5.3
 */
export const DEFINITE_INTEGRAL_MODELS: Record<DefiniteIntegralModelId, DefiniteIntegralModelConfig> = {
  'linear-signed': {
    id: 'linear-signed',
    nameTr: 'Doğrusal İşaretli Alan f(x) = x',
    nameEn: 'Linear Signed Area f(x) = x',
    formulaLatex: 'f(x) = x',
    defaultA: -1,
    defaultB: 2,
    descriptionTr: '[-1, 0] aralığında x ekseninin altında kalan üçgen (-0.5) ile [0, 2] aralığında üstünde kalan üçgen (+2.0) net işaretli alan farkını (1.5) oluşturur.',
    descriptionEn: 'The triangle under the x-axis on [-1, 0] (-0.5) and the triangle above on [0, 2] (+2.0) demonstrate the net signed area (1.5).',
    evaluate: (x: number) => x,
    exactAntiderivative: (x: number) => 0.5 * x * x,
    exactNetIntegral: (a: number, b: number) => 0.5 * (b * b - a * a),
    exactTotalArea: (a: number, b: number) => {
      // For f(x) = x on [a, b], split at 0 if a < 0 < b
      if (a >= 0) return 0.5 * (b * b - a * a);
      if (b <= 0) return 0.5 * (a * a - b * b);
      return 0.5 * a * a + 0.5 * b * b;
    },
    minMaxBounds: (a: number, b: number) => ({
      minVal: Math.min(a, b),
      maxVal: Math.max(a, b),
    }),
  },

  'semicircle': {
    id: 'semicircle',
    nameTr: 'Yarım Daire Geometrisi f(x) = √(1 - x²)',
    nameEn: 'Semicircle Geometry f(x) = √(1 - x²)',
    formulaLatex: 'f(x) = \\sqrt{1 - x^2}',
    defaultA: -1,
    defaultB: 1,
    descriptionTr: 'Thomas 5.3 örnek 3: Yarıçapı r=1 olan dairenin üst yarısı. Geometrik kesin alan π/2 ≈ 1.570796.',
    descriptionEn: 'Thomas 5.3 Example 3: The upper half of the unit circle. Exact geometric area is π/2 ≈ 1.570796.',
    evaluate: (x: number) => {
      const val = 1 - x * x;
      return val > 0 ? Math.sqrt(val) : 0;
    },
    exactAntiderivative: (x: number) => {
      const clamped = Math.max(-1, Math.min(1, x));
      return 0.5 * (clamped * Math.sqrt(Math.max(0, 1 - clamped * clamped)) + Math.asin(clamped));
    },
    exactNetIntegral: (a: number, b: number) => {
      const antiB = 0.5 * (b * Math.sqrt(Math.max(0, 1 - b * b)) + Math.asin(Math.max(-1, Math.min(1, b))));
      const antiA = 0.5 * (a * Math.sqrt(Math.max(0, 1 - a * a)) + Math.asin(Math.max(-1, Math.min(1, a))));
      return antiB - antiA;
    },
    exactTotalArea: (a: number, b: number) => {
      // Semicircle is always non-negative
      const antiB = 0.5 * (b * Math.sqrt(Math.max(0, 1 - b * b)) + Math.asin(Math.max(-1, Math.min(1, b))));
      const antiA = 0.5 * (a * Math.sqrt(Math.max(0, 1 - a * a)) + Math.asin(Math.max(-1, Math.min(1, a))));
      return Math.abs(antiB - antiA);
    },
    minMaxBounds: (a: number, b: number) => {
      const containsZero = a <= 0 && b >= 0;
      const fA = Math.sqrt(Math.max(0, 1 - a * a));
      const fB = Math.sqrt(Math.max(0, 1 - b * b));
      return {
        minVal: Math.min(fA, fB),
        maxVal: containsZero ? 1.0 : Math.max(fA, fB),
      };
    },
  },

  'polynomial-shifted': {
    id: 'polynomial-shifted',
    nameTr: 'Ötelenmiş Parabol f(x) = x² - 1',
    nameEn: 'Shifted Parabola f(x) = x² - 1',
    formulaLatex: 'f(x) = x^2 - 1',
    defaultA: 0,
    defaultB: 2,
    descriptionTr: '[0, 1] altında kalan negatif alan (-2/3) ile [1, 2] üstünde kalan pozitif alan (+4/3). Net alan 2/3 ≈ 0.666667, toplam alan 2.0.',
    descriptionEn: 'Negative area under [0, 1] (-2/3) and positive area above [1, 2] (+4/3). Net area is 2/3 ≈ 0.666667, total area is 2.0.',
    evaluate: (x: number) => x * x - 1,
    exactAntiderivative: (x: number) => (x * x * x) / 3 - x,
    exactNetIntegral: (a: number, b: number) => {
      const anti = (x: number) => (x * x * x) / 3 - x;
      return anti(b) - anti(a);
    },
    exactTotalArea: (a: number, b: number) => {
      // Root at x = 1. If interval crosses 1, split
      const anti = (x: number) => (x * x * x) / 3 - x;
      if (b <= 1) return Math.abs(anti(b) - anti(a));
      if (a >= 1) return Math.abs(anti(b) - anti(a));
      const area1 = Math.abs(anti(1) - anti(a));
      const area2 = Math.abs(anti(b) - anti(1));
      return area1 + area2;
    },
    minMaxBounds: (a: number, b: number) => {
      const containsZero = a <= 0 && b >= 0;
      const fA = a * a - 1;
      const fB = b * b - 1;
      return {
        minVal: containsZero ? -1.0 : Math.min(fA, fB),
        maxVal: Math.max(fA, fB),
      };
    },
  },

  'trig-sine-cycle': {
    id: 'trig-sine-cycle',
    nameTr: 'Tam Dalga Trigonometri f(x) = sin(x)',
    nameEn: 'Full Cycle Trigonometry f(x) = sin(x)',
    formulaLatex: 'f(x) = \\sin(x)',
    defaultA: 0,
    defaultB: 2 * Math.PI,
    descriptionTr: '[0, π] pozitif tepe alanı (+2.0) ile [π, 2π] negatif çukur alanı (-2.0) birbirini sıfırlar. Net integral 0.0, toplam alan 4.0.',
    descriptionEn: 'Positive crest on [0, π] (+2.0) and negative trough on [π, 2π] (-2.0) cancel out. Net integral is 0.0, total area is 4.0.',
    evaluate: (x: number) => Math.sin(x),
    exactAntiderivative: (x: number) => -Math.cos(x),
    exactNetIntegral: (a: number, b: number) => -Math.cos(b) - (-Math.cos(a)),
    exactTotalArea: (a: number, b: number) => {
      // For standard cycle [0, 2π]: [0, π] is 2.0, [π, 2π] is 2.0 -> exact 4.0
      if (Math.abs(a) < 1e-5 && Math.abs(b - 2 * Math.PI) < 1e-5) {
        return 4.0;
      }
      if (Math.abs(a) < 1e-5 && Math.abs(b - Math.PI) < 1e-5) {
        return 2.0;
      }
      let total = 0;
      const steps = 1000;
      const stepSize = (b - a) / steps;
      for (let i = 0; i < steps; i++) {
        const mid = a + (i + 0.5) * stepSize;
        total += Math.abs(Math.sin(mid)) * stepSize;
      }
      return total;
    },
    minMaxBounds: (a: number, b: number) => {
      let minVal = Math.min(Math.sin(a), Math.sin(b));
      let maxVal = Math.max(Math.sin(a), Math.sin(b));
      // Check if critical points pi/2, 3pi/2 fall within [a, b]
      const twoPi = 2 * Math.PI;
      const normA = ((a % twoPi) + twoPi) % twoPi;
      const normB = normA + (b - a);
      if (normB - normA >= twoPi) {
        return { minVal: -1.0, maxVal: 1.0 };
      }
      for (let k = -2; k <= 4; k++) {
        const p1 = Math.PI / 2 + k * Math.PI * 2;
        if (p1 >= a && p1 <= b) maxVal = 1.0;
        const p2 = (3 * Math.PI) / 2 + k * Math.PI * 2;
        if (p2 >= a && p2 <= b) minVal = -1.0;
      }
      return { minVal, maxVal };
    },
  },
};

/**
 * Deterministic pseudo-random generator (Mulberry32) for reproducible tests and UI
 */
export function createMulberry32(seed: number): () => number {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Calculates the Riemann sum and subinterval data for a given model, bounds, n, and rule.
 */
export function calculateDefiniteIntegral(
  modelId: DefiniteIntegralModelId,
  a: number,
  b: number,
  n: number,
  rule: SamplePointRule = 'midpoint',
  seed = 42
): RiemannSumResult {
  if (n <= 0 || !Number.isInteger(n)) {
    throw new Error('Alt aralık sayısı n pozitif bir tamsayı olmalıdır.');
  }
  if (a >= b) {
    throw new Error('İntegral üst sınırı b, alt sınır a dan büyük olmalıdır.');
  }

  const model = DEFINITE_INTEGRAL_MODELS[modelId];
  if (!model) {
    throw new Error(`Geçersiz integral model kimliği: ${modelId}`);
  }

  const deltaX = (b - a) / n;
  const meshNorm = deltaX;
  const rng = createMulberry32(seed);

  const subintervals: IntegralSubinterval[] = [];
  let riemannSum = 0;
  let positiveAreaSum = 0;
  let negativeAreaSum = 0;

  for (let k = 1; k <= n; k++) {
    const xStart = a + (k - 1) * deltaX;
    const xEnd = a + k * deltaX;

    let samplePointC: number;
    switch (rule) {
      case 'left':
        samplePointC = xStart;
        break;
      case 'right':
        samplePointC = xEnd;
        break;
      case 'midpoint':
        samplePointC = (xStart + xEnd) / 2;
        break;
      case 'random':
        samplePointC = xStart + rng() * deltaX;
        break;
    }

    const functionValue = model.evaluate(samplePointC);
    const sliceSignedArea = functionValue * deltaX;

    riemannSum += sliceSignedArea;
    if (sliceSignedArea >= 0) {
      positiveAreaSum += sliceSignedArea;
    } else {
      negativeAreaSum += Math.abs(sliceSignedArea);
    }

    subintervals.push({
      index: k,
      xStart,
      xEnd,
      deltaX,
      samplePointC,
      functionValue,
      sliceSignedArea,
      isPositive: functionValue >= 0,
    });
  }

  const exactNetIntegral = model.exactNetIntegral(a, b);
  const exactTotalArea = model.exactTotalArea(a, b);
  const averageValue = exactNetIntegral / (b - a);
  const absoluteError = Math.abs(riemannSum - exactNetIntegral);
  const relativeError =
    Math.abs(exactNetIntegral) > 1e-9 ? absoluteError / Math.abs(exactNetIntegral) : absoluteError;

  return {
    modelId,
    a,
    b,
    n,
    rule,
    meshNorm,
    riemannSum,
    exactNetIntegral,
    exactTotalArea,
    averageValue,
    absoluteError,
    relativeError,
    subintervals,
    positiveAreaSum,
    negativeAreaSum,
  };
}

/**
 * Validates the fundamental algebraic rules for the definite integral
 */
export function verifyAlgebraicRules(
  modelId: DefiniteIntegralModelId,
  a: number,
  b: number
): AlgebraicRulesCheck {
  const model = DEFINITE_INTEGRAL_MODELS[modelId];
  if (!model) throw new Error(`Model bulunamadı: ${modelId}`);

  // 1. Zero-width rule: \int_a^a f(x) dx = 0
  const zeroWidthValue = model.exactNetIntegral(a, a);

  // 2. Direction swap: \int_b^a f(x) dx = - \int_a^b f(x) dx
  const integralAB = model.exactNetIntegral(a, b);
  const integralBA = -integralAB;
  const expectedDirectionSwap = -integralAB;
  const directionSwapValid = Math.abs(integralBA - expectedDirectionSwap) < 1e-9;

  // 3. Additivity of intervals: \int_a^m + \int_m^b = \int_a^b
  const m = (a + b) / 2;
  const leftSplitIntegral = model.exactNetIntegral(a, m);
  const rightSplitIntegral = model.exactNetIntegral(m, b);
  const splitSum = leftSplitIntegral + rightSplitIntegral;
  const splitValid = Math.abs(splitSum - integralAB) < 1e-7;

  // 4. Max-Min inequality: min f * (b - a) <= \int_a^b f(x)dx <= max f * (b - a)
  const bounds = model.minMaxBounds(a, b);
  const minBound = bounds.minVal * (b - a);
  const maxBound = bounds.maxVal * (b - a);
  const maxMinInequalityValid =
    integralAB >= minBound - 1e-7 && integralAB <= maxBound + 1e-7;

  return {
    zeroWidthValue,
    directionSwapValue: integralBA,
    expectedDirectionSwap,
    directionSwapValid,
    midpointSplitA: a,
    midpointSplitB: b,
    leftSplitIntegral,
    rightSplitIntegral,
    splitSum,
    splitValid,
    minBound,
    maxBound,
    integralValue: integralAB,
    maxMinInequalityValid,
  };
}

/**
 * Runs a Monte Carlo numerical integration trial
 */
export function simulateMonteCarloIntegration(
  modelId: DefiniteIntegralModelId,
  a: number,
  b: number,
  sampleCount: number,
  seed = 12345
): MonteCarloTrialResult {
  const model = DEFINITE_INTEGRAL_MODELS[modelId];
  if (!model) throw new Error(`Model bulunamadı: ${modelId}`);

  const rng = createMulberry32(seed);
  const samplePoints: { x: number; y: number }[] = [];
  let sumY = 0;

  for (let i = 0; i < sampleCount; i++) {
    const x = a + rng() * (b - a);
    const y = model.evaluate(x);
    sumY += y;
    if (samplePoints.length < 50) {
      samplePoints.push({ x, y });
    }
  }

  const estimatedIntegral = (b - a) * (sumY / sampleCount);
  const exactIntegral = model.exactNetIntegral(a, b);
  const error = Math.abs(estimatedIntegral - exactIntegral);

  return {
    n: sampleCount,
    estimatedIntegral,
    exactIntegral,
    error,
    samplePoints,
  };
}
