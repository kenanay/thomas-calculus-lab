/**
 * Thomas' Calculus 13e Chapter 8.3 - Trigonometric Integrals
 *
 * Mathematical Foundations:
 * 1. Integrals of the form \int \sin^m(x) \cos^n(x) dx:
 *    - Case 1 (m odd): Save \sin(x) dx, convert remaining \sin^{m-1}(x) via \sin^2(x) = 1 - \cos^2(x),
 *      substitute u = \cos(x), du = -\sin(x) dx.
 *      Example: \int_0^{\pi/2} \sin^3(x) \cos^2(x) dx = 2/15 \approx 0.133333.
 *    - Case 2 (n odd): Save \cos(x) dx, convert remaining \cos^{n-1}(x) via \cos^2(x) = 1 - \sin^2(x),
 *      substitute u = \sin(x), du = \cos(x) dx.
 *      Example: \int_0^{\pi/2} \cos^3(x) dx = 2/3 \approx 0.666667.
 *    - Case 3 (both m, n even): Use half-angle formulas:
 *      \sin^2(x) = (1 - \cos(2x))/2, \cos^2(x) = (1 + \cos(2x))/2.
 *      Example: \int_0^{\pi/2} \sin^2(x) \cos^2(x) dx = \pi/16 \approx 0.196350.
 * 2. Integrals of the form \int \sec^m(x) \tan^n(x) dx:
 *    - Case A (m even): Save \sec^2(x) dx, convert remaining \sec^{m-2}(x) via \sec^2(x) = 1 + \tan^2(x),
 *      substitute u = \tan(x), du = \sec^2(x) dx.
 *      Example: \int_0^{\pi/4} \sec^4(x) dx = 4/3 \approx 1.333333.
 *    - Case B (n odd): Save \sec(x)\tan(x) dx, convert remaining \tan^{n-1}(x) via \tan^2(x) = \sec^2(x) - 1,
 *      substitute u = \sec(x), du = \sec(x)\tan(x) dx.
 * 3. Products of Sines and Cosines (Frequency mixing & Orthogonality):
 *    - Product-to-sum identities:
 *      \sin(Ax)\cos(Bx) = 1/2 [\sin((A-B)x) + \sin((A+B)x)]
 *      \sin(Ax)\sin(Bx) = 1/2 [\cos((A-B)x) - \cos((A+B)x)]
 *      \cos(Ax)\cos(Bx) = 1/2 [\cos((A-B)x) + \cos((A+B)x)]
 *    - Fourier orthogonality on [-\pi, \pi] or [0, \pi].
 *      Example: \int_0^{\pi/2} \sin(3x)\cos(2x) dx = 3/5 = 0.600000.
 * 4. AI & Signal Processing Bridge:
 *    - Fourier Neural Operators (FNO) & Spectral filtering rely on projecting PDE solutions
 *      onto trigonometric basis functions. Trigonometric integration orthogonality guarantees
 *      decoupling of frequency modes.
 *
 * Developer: Kenan AY
 */

export type TrigIntegralModelId =
  | 'sin-odd-power'
  | 'cos-odd-power'
  | 'both-even-half-angle'
  | 'product-to-sum-orthogonality'
  | 'secant-even-power';

export interface TrigIntegralModelMeta {
  readonly id: TrigIntegralModelId;
  readonly nameTr: string;
  readonly nameEn: string;
  readonly shortLabelTr: string;
  readonly shortLabelEn: string;
  readonly integrandLatex: string;
  readonly antiderivativeLatex: string;
  readonly identityUsedLatex: string;
  readonly substitutionLatex: string;
  readonly strategyTr: string;
  readonly strategyEn: string;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
  readonly defaultM: number;
  readonly defaultN: number;
  readonly defaultLower: number;
  readonly defaultUpper: number;
  readonly xMin: number;
  readonly xMax: number;
}

export const TRIG_INTEGRAL_MODELS: Record<TrigIntegralModelId, TrigIntegralModelMeta> = {
  'sin-odd-power': {
    id: 'sin-odd-power',
    nameTr: 'Model 1: Tek Sinüs Kuvveti (∫ sin³(x) cos²(x) dx)',
    nameEn: 'Model 1: Odd Sine Power (∫ sin³(x) cos²(x) dx)',
    shortLabelTr: 'Tek Sinüs',
    shortLabelEn: 'Odd Sine',
    integrandLatex: 'f(x) = \\sin^3(x) \\cos^2(x)',
    antiderivativeLatex: 'F(x) = -\\frac{\\cos^3(x)}{3} + \\frac{\\cos^5(x)}{5}',
    identityUsedLatex: '\\sin^2(x) = 1 - \\cos^2(x)',
    substitutionLatex: 'u = \\cos(x), \\quad du = -\\sin(x)\\,dx',
    strategyTr: 'm tek olduğundan sin(x) dx çarpanı ayrılır, kalan sin²(x) yerine 1 - cos²(x) yazılarak u = cos(x) dönüşümü yapılır.',
    strategyEn: 'Since m is odd, factor out sin(x) dx, replace remaining sin²(x) with 1 - cos²(x), and substitute u = cos(x).',
    descriptionTr: 'Thomas 8.3 Örnek 1: [0, π/2] aralığında kesin değer 2/15 ≈ 0.133333.',
    descriptionEn: 'Thomas 8.3 Example 1: Exact value on [0, π/2] is 2/15 ≈ 0.133333.',
    defaultM: 3,
    defaultN: 2,
    defaultLower: 0,
    defaultUpper: Math.PI / 2,
    xMin: -0.2,
    xMax: Math.PI / 2 + 0.3
  },
  'cos-odd-power': {
    id: 'cos-odd-power',
    nameTr: 'Model 2: Tek Kosinüs Kuvveti (∫ cos³(x) dx)',
    nameEn: 'Model 2: Odd Cosine Power (∫ cos³(x) dx)',
    shortLabelTr: 'Tek Kosinüs',
    shortLabelEn: 'Odd Cosine',
    integrandLatex: 'f(x) = \\cos^3(x)',
    antiderivativeLatex: 'F(x) = \\sin(x) - \\frac{\\sin^3(x)}{3}',
    identityUsedLatex: '\\cos^2(x) = 1 - \\sin^2(x)',
    substitutionLatex: 'u = \\sin(x), \\quad du = \\cos(x)\\,dx',
    strategyTr: 'n tek olduğundan cos(x) dx ayrılır, cos²(x) yerine 1 - sin²(x) yazılarak u = sin(x) dönüşümü yapılır.',
    strategyEn: 'Since n is odd, factor out cos(x) dx, replace cos²(x) with 1 - sin²(x), and substitute u = sin(x).',
    descriptionTr: 'Thomas 8.3 Örnek 2: [0, π/2] aralığında kesin değer 2/3 ≈ 0.666667.',
    descriptionEn: 'Thomas 8.3 Example 2: Exact value on [0, π/2] is 2/3 ≈ 0.666667.',
    defaultM: 0,
    defaultN: 3,
    defaultLower: 0,
    defaultUpper: Math.PI / 2,
    xMin: -0.2,
    xMax: Math.PI / 2 + 0.3
  },
  'both-even-half-angle': {
    id: 'both-even-half-angle',
    nameTr: 'Model 3: Her İkisi Çift - Yarım Açı (∫ sin²(x) cos²(x) dx)',
    nameEn: 'Model 3: Both Even - Half-Angle (∫ sin²(x) cos²(x) dx)',
    shortLabelTr: 'Yarım Açı',
    shortLabelEn: 'Half-Angle',
    integrandLatex: 'f(x) = \\sin^2(x) \\cos^2(x) = \\frac{1 - \\cos(4x)}{8}',
    antiderivativeLatex: 'F(x) = \\frac{x}{8} - \\frac{\\sin(4x)}{32}',
    identityUsedLatex: '\\sin(x)\\cos(x) = \\frac{\\sin(2x)}{2}, \\quad \\sin^2(2x) = \\frac{1 - \\cos(4x)}{2}',
    substitutionLatex: 'Direct trigonometric reduction (Doğrudan trigonometrik indirgeme)',
    strategyTr: 'Hem m hem n çift olduğundan yarım açı formülleri ardışık uygulanarak integral derecesi düşürülür.',
    strategyEn: 'Since both m and n are even, repeated application of half-angle identities reduces the power to first degree.',
    descriptionTr: 'Thomas 8.3 Örnek 3: [0, π/2] aralığında kesin değer π/16 ≈ 0.196350.',
    descriptionEn: 'Thomas 8.3 Example 3: Exact value on [0, π/2] is π/16 ≈ 0.196350.',
    defaultM: 2,
    defaultN: 2,
    defaultLower: 0,
    defaultUpper: Math.PI / 2,
    xMin: -0.2,
    xMax: Math.PI / 2 + 0.3
  },
  'product-to-sum-orthogonality': {
    id: 'product-to-sum-orthogonality',
    nameTr: 'Model 4: Farklı Frekanslar & Ortogonallik (∫ sin(3x) cos(2x) dx)',
    nameEn: 'Model 4: Product-to-Sum & Orthogonality (∫ sin(3x) cos(2x) dx)',
    shortLabelTr: 'Frekans Çarpımı',
    shortLabelEn: 'Product to Sum',
    integrandLatex: 'f(x) = \\sin(3x) \\cos(2x)',
    antiderivativeLatex: 'F(x) = -\\frac{\\cos(x)}{2} - \\frac{\\cos(5x)}{10}',
    identityUsedLatex: '\\sin(Ax)\\cos(Bx) = \\frac{1}{2}\\left[\\sin((A-B)x) + \\sin((A+B)x)\\right]',
    substitutionLatex: 'A = 3, B = 2 \\implies \\frac{1}{2}\\left[\\sin(x) + \\sin(5x)\\right]',
    strategyTr: 'Farklı açılara sahip sinüs ve kosinüs çarpımları, çarpımı toplama dönüştürme özdeşlikleriyle temel sinüslere açılır.',
    strategyEn: 'Products of sines and cosines with differing frequencies are converted into sums of simple sine/cosine terms.',
    descriptionTr: 'Thomas 8.3 Örnek 5 & Fourier köprüsü: [0, π/2] aralığında kesin değer 3/5 = 0.600000.',
    descriptionEn: 'Thomas 8.3 Example 5 & Fourier bridge: Exact value on [0, π/2] is 3/5 = 0.600000.',
    defaultM: 3, // Frequency A
    defaultN: 2, // Frequency B
    defaultLower: 0,
    defaultUpper: Math.PI / 2,
    xMin: -0.2,
    xMax: Math.PI / 2 + 0.3
  },
  'secant-even-power': {
    id: 'secant-even-power',
    nameTr: 'Model 5: Çift Sekant Kuvveti (∫ sec⁴(x) dx)',
    nameEn: 'Model 5: Even Secant Power (∫ sec⁴(x) dx)',
    shortLabelTr: 'Çift Sekant',
    shortLabelEn: 'Even Secant',
    integrandLatex: 'f(x) = \\sec^4(x) = (1 + \\tan^2(x))\\sec^2(x)',
    antiderivativeLatex: 'F(x) = \\tan(x) + \\frac{\\tan^3(x)}{3}',
    identityUsedLatex: '\\sec^2(x) = 1 + \\tan^2(x)',
    substitutionLatex: 'u = \\tan(x), \\quad du = \\sec^2(x)\\,dx',
    strategyTr: 'Sekant kuvveti çift olduğundan sec²(x) dx çarpanı ayrılır, kalan sec²(x) yerine 1 + tan²(x) yazılıp u = tan(x) dönüşümü yapılır.',
    strategyEn: 'Since secant power is even, factor out sec²(x) dx, replace sec²(x) with 1 + tan²(x), and substitute u = tan(x).',
    descriptionTr: 'Thomas 8.3 Örnek 4: [0, π/4] aralığında kesin değer 4/3 ≈ 1.333333.',
    descriptionEn: 'Thomas 8.3 Example 4: Exact value on [0, π/4] is 4/3 ≈ 1.333333.',
    defaultM: 4, // Power of secant
    defaultN: 0,
    defaultLower: 0,
    defaultUpper: Math.PI / 4,
    xMin: -0.1,
    xMax: Math.PI / 4 + 0.2
  }
};

export interface TrigIntegralCurvePoint {
  readonly x: number;
  readonly f: number;
  readonly F: number;
}

export interface TrigIdentityStep {
  readonly stepNumber: number;
  readonly titleTr: string;
  readonly titleEn: string;
  readonly latex: string;
  readonly explanationTr: string;
  readonly explanationEn: string;
}

export interface TrigIntegralState {
  readonly modelId: TrigIntegralModelId;
  readonly m: number;
  readonly n: number;
  readonly lowerBound: number;
  readonly upperBound: number;
  readonly definiteIntegral: number;
  readonly ftcDerivativeError: number;
  readonly isFtcVerified: boolean;
  readonly curvePoints: readonly TrigIntegralCurvePoint[];
  readonly identitySteps: readonly TrigIdentityStep[];
  readonly fAtLower: number;
  readonly fAtUpper: number;
  readonly FAtLower: number;
  readonly FAtUpper: number;
}

/**
 * Evaluates the integrand f(x) for the given model and parameters.
 */
export function evaluateTrigIntegrand(
  modelId: TrigIntegralModelId,
  x: number,
  m: number = 3,
  n: number = 2
): number {
  switch (modelId) {
    case 'sin-odd-power': {
      // f(x) = sin^m(x) * cos^n(x)
      const s = Math.sin(x);
      const c = Math.cos(x);
      return Math.pow(s, m) * Math.pow(c, n);
    }
    case 'cos-odd-power': {
      // f(x) = cos^n(x) (or sin^m(x)*cos^n(x) if m > 0)
      const s = Math.sin(x);
      const c = Math.cos(x);
      return m > 0 ? Math.pow(s, m) * Math.pow(c, n) : Math.pow(c, n);
    }
    case 'both-even-half-angle': {
      // f(x) = sin^2(x) * cos^2(x) = (1 - cos(4x))/8
      const s = Math.sin(x);
      const c = Math.cos(x);
      return Math.pow(s, m) * Math.pow(c, n);
    }
    case 'product-to-sum-orthogonality': {
      // f(x) = sin(A*x) * cos(B*x) where A = m, B = n
      return Math.sin(m * x) * Math.cos(n * x);
    }
    case 'secant-even-power': {
      // f(x) = sec^m(x)
      const c = Math.cos(x);
      if (Math.abs(c) < 1e-12) return 1e6;
      const sec = 1 / c;
      return Math.pow(sec, m);
    }
    default:
      return 0;
  }
}

/**
 * Evaluates the exact analytical antiderivative F(x) such that F'(x) = f(x).
 */
export function evaluateTrigAntiderivative(
  modelId: TrigIntegralModelId,
  x: number,
  m: number = 3,
  n: number = 2
): number {
  switch (modelId) {
    case 'sin-odd-power': {
      // For default m=3, n=2: f(x) = sin^3(x) cos^2(x)
      // F(x) = -cos^3(x)/3 + cos^5(x)/5
      const c = Math.cos(x);
      if (m === 3 && n === 2) {
        return -Math.pow(c, 3) / 3 + Math.pow(c, 5) / 5;
      }
      if (m === 1 && n === 2) {
        // \int sin(x) cos^2(x) dx = -cos^3(x)/3
        return -Math.pow(c, 3) / 3;
      }
      if (m === 3 && n === 0) {
        // \int sin^3(x) dx = -cos(x) + cos^3(x)/3
        return -c + Math.pow(c, 3) / 3;
      }
      // General m=3, n general fallback:
      return -Math.pow(c, n + 1) / (n + 1) + Math.pow(c, n + 3) / (n + 3);
    }
    case 'cos-odd-power': {
      // For default n=3, m=0: f(x) = cos^3(x)
      // F(x) = sin(x) - sin^3(x)/3
      const s = Math.sin(x);
      if (n === 3 && m === 0) {
        return s - Math.pow(s, 3) / 3;
      }
      if (n === 1 && m === 0) {
        return s;
      }
      if (n === 3 && m === 2) {
        // \int sin^2(x) cos^3(x) dx = sin^3(x)/3 - sin^5(x)/5
        return Math.pow(s, 3) / 3 - Math.pow(s, 5) / 5;
      }
      // General n=3 fallback:
      return Math.pow(s, m + 1) / (m + 1) - Math.pow(s, m + 3) / (m + 3);
    }
    case 'both-even-half-angle': {
      // For default m=2, n=2: f(x) = sin^2(x) cos^2(x) = (1 - cos(4x))/8
      // F(x) = x/8 - sin(4x)/32
      if (m === 2 && n === 2) {
        return x / 8 - Math.sin(4 * x) / 32;
      }
      if (m === 2 && n === 0) {
        // \int sin^2(x) dx = x/2 - sin(2x)/4
        return x / 2 - Math.sin(2 * x) / 4;
      }
      if (m === 0 && n === 2) {
        // \int cos^2(x) dx = x/2 + sin(2x)/4
        return x / 2 + Math.sin(2 * x) / 4;
      }
      return x / 8 - Math.sin(4 * x) / 32;
    }
    case 'product-to-sum-orthogonality': {
      // f(x) = sin(A*x) cos(B*x)
      // If A !== B: F(x) = -cos((A-B)x) / (2(A-B)) - cos((A+B)x) / (2(A+B))
      // If A === B: sin(Ax)cos(Ax) = sin(2Ax)/2 => F(x) = -cos(2Ax)/(4A)
      const A = m;
      const B = n;
      if (A === B) {
        return -Math.cos(2 * A * x) / (4 * A);
      }
      const diff = A - B;
      const sum = A + B;
      return -Math.cos(diff * x) / (2 * diff) - Math.cos(sum * x) / (2 * sum);
    }
    case 'secant-even-power': {
      // f(x) = sec^4(x)
      // F(x) = tan(x) + tan^3(x)/3
      const t = Math.tan(x);
      if (m === 4) {
        return t + Math.pow(t, 3) / 3;
      }
      if (m === 2) {
        return t;
      }
      return t + Math.pow(t, 3) / 3;
    }
    default:
      return 0;
  }
}

/**
 * Calculates the exact definite integral \int_a^b f(x) dx = F(b) - F(a).
 */
export function evaluateTrigDefiniteIntegral(
  modelId: TrigIntegralModelId,
  lower: number,
  upper: number,
  m: number = 3,
  n: number = 2
): number {
  const Fb = evaluateTrigAntiderivative(modelId, upper, m, n);
  const Fa = evaluateTrigAntiderivative(modelId, lower, m, n);
  return Fb - Fa;
}

/**
 * Verifies the Fundamental Theorem of Calculus by computing central numerical difference
 * of F(x) and comparing with f(x) across multiple interior points:
 * max |F'(x) - f(x)| < tolerance (default 1e-4).
 */
export function verifyTrigFTC(
  modelId: TrigIntegralModelId,
  lower: number,
  upper: number,
  m: number = 3,
  n: number = 2,
  steps: number = 10
): { readonly maxError: number; readonly isVerified: boolean } {
  const h = 1e-6;
  let maxError = 0;

  const dx = (upper - lower) / (steps + 1);
  for (let i = 1; i <= steps; i++) {
    const x = lower + i * dx;
    const numericalDerivative =
      (evaluateTrigAntiderivative(modelId, x + h, m, n) -
        evaluateTrigAntiderivative(modelId, x - h, m, n)) /
      (2 * h);
    const analyticalIntegrand = evaluateTrigIntegrand(modelId, x, m, n);
    const err = Math.abs(numericalDerivative - analyticalIntegrand);
    if (err > maxError) {
      maxError = err;
    }
  }

  return {
    maxError,
    isVerified: maxError < 1e-4
  };
}

/**
 * Generates discrete curve points for plotting f(x) and F(x).
 */
export function generateTrigCurvePoints(
  modelId: TrigIntegralModelId,
  xMin: number,
  xMax: number,
  m: number = 3,
  n: number = 2,
  sampleCount: number = 80
): readonly TrigIntegralCurvePoint[] {
  const points: TrigIntegralCurvePoint[] = [];
  const step = (xMax - xMin) / (sampleCount - 1);

  for (let i = 0; i < sampleCount; i++) {
    const x = xMin + i * step;
    const f = evaluateTrigIntegrand(modelId, x, m, n);
    const F = evaluateTrigAntiderivative(modelId, x, m, n);
    points.push({ x, f, F });
  }

  return points;
}

/**
 * Returns pedagogical step-by-step transformation rows for the selected model.
 */
export function getTrigIdentitySteps(
  modelId: TrigIntegralModelId
): readonly TrigIdentityStep[] {
  switch (modelId) {
    case 'sin-odd-power':
      return [
        {
          stepNumber: 1,
          titleTr: 'Tek Kuvveti Ayırma',
          titleEn: 'Isolate the Odd Factor',
          latex: '\\int \\sin^3(x) \\cos^2(x)\\,dx = \\int \\sin^2(x) \\cos^2(x) \\cdot \\sin(x)\\,dx',
          explanationTr: 'Kuvveti tek olan sin(x) teriminden bir adet sin(x) dx diferansiyeli için ayrılır.',
          explanationEn: 'Separate one factor of sin(x) to form the differential element sin(x) dx.'
        },
        {
          stepNumber: 2,
          titleTr: 'Pisagor Özdeşliği ile Kosinüse Dönüştürme',
          titleEn: 'Convert to Cosine via Pythagorean Identity',
          latex: '\\sin^2(x) = 1 - \\cos^2(x) \\implies \\int (1 - \\cos^2(x)) \\cos^2(x) \\sin(x)\\,dx',
          explanationTr: 'Kalan çift kuvvetli sin²(x), 1 - cos²(x) ile değiştirilerek tüm gövde kosinüs cinsinden ifade edilir.',
          explanationEn: 'Replace the remaining sin²(x) with 1 - cos²(x) so the integrand is entirely in terms of cos(x).'
        },
        {
          stepNumber: 3,
          titleTr: 'Değişken Değiştirme (u-Dönüşümü)',
          titleEn: 'Substitution (u-Substitution)',
          latex: 'u = \\cos(x), \\quad du = -\\sin(x)\\,dx \\implies -\\int (1 - u^2) u^2\\,du = \\int (u^4 - u^2)\\,du',
          explanationTr: 'u = cos(x) dönüşümü integrali doğrudan bir polinom integrasyonuna indirger.',
          explanationEn: 'The substitution u = cos(x) transforms the expression into a standard polynomial integral.'
        },
        {
          stepNumber: 4,
          titleTr: 'İntegrasyon ve Geri Dönüşüm',
          titleEn: 'Integration and Back-Substitution',
          latex: '\\frac{u^5}{5} - \\frac{u^3}{3} + C = -\\frac{\\cos^3(x)}{3} + \\frac{\\cos^5(x)}{5} + C',
          explanationTr: 'u yerine cos(x) geri yazılarak analitik ters türev elde edilir.',
          explanationEn: 'Substitute cos(x) back for u to obtain the exact antiderivative.'
        }
      ];

    case 'cos-odd-power':
      return [
        {
          stepNumber: 1,
          titleTr: 'Tek Kosinüs Çarpanını Ayırma',
          titleEn: 'Isolate the Odd Cosine Factor',
          latex: '\\int \\cos^3(x)\\,dx = \\int \\cos^2(x) \\cdot \\cos(x)\\,dx',
          explanationTr: 'Kosinüsün tek kuvvetinden cos(x) dx diferansiyeli için bir çarpan ayrılır.',
          explanationEn: 'Isolate one cos(x) factor to partner with dx for substitution.'
        },
        {
          stepNumber: 2,
          titleTr: 'Sinüse Dönüştürme',
          titleEn: 'Convert to Sine',
          latex: '\\cos^2(x) = 1 - \\sin^2(x) \\implies \\int (1 - \\sin^2(x)) \\cos(x)\\,dx',
          explanationTr: 'cos²(x) yerine 1 - sin²(x) yazılarak ifade sinüs polinomuna dönüştürülür.',
          explanationEn: 'Substitute 1 - sin²(x) for cos²(x) to express in terms of sin(x).'
        },
        {
          stepNumber: 3,
          titleTr: 'u-Dönüşümü ve Polinom İntegrali',
          titleEn: 'u-Substitution & Polynomial Integration',
          latex: 'u = \\sin(x), \\quad du = \\cos(x)\\,dx \\implies \\int (1 - u^2)\\,du = u - \\frac{u^3}{3} + C',
          explanationTr: 'u = sin(x) seçildiğinde du = cos(x) dx olur ve integral u - u³/3 verir.',
          explanationEn: 'Setting u = sin(x) gives du = cos(x) dx, integrating immediately to u - u³/3.'
        },
        {
          stepNumber: 4,
          titleTr: 'Nihai Ters Türev',
          titleEn: 'Final Antiderivative',
          latex: 'F(x) = \\sin(x) - \\frac{\\sin^3(x)}{3} + C',
          explanationTr: '[0, π/2] üzerinde F(π/2) - F(0) = (1 - 1/3) - 0 = 2/3.',
          explanationEn: 'Over [0, π/2], F(π/2) - F(0) = (1 - 1/3) - 0 = 2/3.'
        }
      ];

    case 'both-even-half-angle':
      return [
        {
          stepNumber: 1,
          titleTr: 'Çift Açı Formülü ile Çarpımı Sadeleştirme',
          titleEn: 'Simplify Product via Double-Angle Formula',
          latex: '\\sin(x)\\cos(x) = \\frac{\\sin(2x)}{2} \\implies \\sin^2(x)\\cos^2(x) = \\frac{\\sin^2(2x)}{4}',
          explanationTr: 'Her iki kuvvet çift olduğunda tek çarpan ayrılamaz; yarım açı veya çift açı özdeşlikleri zorunludur.',
          explanationEn: 'Since both powers are even, no odd factor can be set aside; double-angle identity is required.'
        },
        {
          stepNumber: 2,
          titleTr: 'Yarım Açı ile Kuvveti Düşürme',
          titleEn: 'Power Reduction via Half-Angle Identity',
          latex: '\\sin^2(2x) = \\frac{1 - \\cos(4x)}{2} \\implies f(x) = \\frac{1}{4} \\cdot \\frac{1 - \\cos(4x)}{2} = \\frac{1 - \\cos(4x)}{8}',
          explanationTr: 'Kuvveti 2 olan sin²(2x), birinci dereceden kosinüs dalgasına indirgenir.',
          explanationEn: 'Reduces the second degree power to a first order harmonic cosine wave.'
        },
        {
          stepNumber: 3,
          titleTr: 'Doğrudan Terim Terim İntegrasyon',
          titleEn: 'Term-by-Term Integration',
          latex: '\\int \\frac{1 - \\cos(4x)}{8}\\,dx = \\frac{x}{8} - \\frac{\\sin(4x)}{32} + C',
          explanationTr: 'Sabit terim x/8, salınımlı terim ise -sin(4x)/32 olarak analitik entegre edilir.',
          explanationEn: 'The DC offset gives x/8, and the oscillatory term integrates to -sin(4x)/32.'
        },
        {
          stepNumber: 4,
          titleTr: 'Belirli İntegral Hesabı ([0, π/2])',
          titleEn: 'Definite Integral Evaluation ([0, π/2])',
          latex: '\\int_0^{\\pi/2} \\sin^2(x)\\cos^2(x)\\,dx = \\left[ \\frac{x}{8} - \\frac{\\sin(4x)}{32} \\right]_0^{\\pi/2} = \\frac{\\pi}{16} \\approx 0.196350',
          explanationTr: 'sin(2π) = sin(0) = 0 olduğundan salınım terimi sınırlarda sıfırlanır, yalnızca doğrusal terim kalır.',
          explanationEn: 'Because sin(2π) = sin(0) = 0, the oscillatory term vanishes at both bounds.'
        }
      ];

    case 'product-to-sum-orthogonality':
      return [
        {
          stepNumber: 1,
          titleTr: 'Çarpımı Toplama Dönüştürme Özdeşliği',
          titleEn: 'Product-to-Sum Identity Application',
          latex: '\\sin(Ax)\\cos(Bx) = \\frac{1}{2}\\left[\\sin((A-B)x) + \\sin((A+B)x)\\right]',
          explanationTr: 'Farklı modlardaki dalgaların çarpımı, fark frekansı (A-B) ve toplam frekansı (A+B) bileşenlerine ayrılır.',
          explanationEn: 'Decomposes the mixed-frequency wave into difference frequency (A-B) and sum frequency (A+B) components.'
        },
        {
          stepNumber: 2,
          titleTr: 'A=3, B=2 için Özelleştirme',
          titleEn: 'Specialization for A=3, B=2',
          latex: 'A=3, B=2 \\implies \\sin(3x)\\cos(2x) = \\frac{1}{2}\\left[\\sin(x) + \\sin(5x)\\right]',
          explanationTr: 'Temel mod (ω=1) ve beşinci harmonik (ω=5) elde edilir.',
          explanationEn: 'Produces the fundamental harmonic (ω=1) and fifth harmonic (ω=5).'
        },
        {
          stepNumber: 3,
          titleTr: 'Analitik İntegrasyon',
          titleEn: 'Analytical Integration',
          latex: 'F(x) = \\frac{1}{2}\\left[-\\cos(x) - \\frac{\\cos(5x)}{5}\\right] = -\\frac{\\cos(x)}{2} - \\frac{\\cos(5x)}{10}',
          explanationTr: 'Her harmonik terim kendi frekansına bölünerek entegre edilir.',
          explanationEn: 'Each harmonic term is integrated by dividing by its respective angular frequency.'
        },
        {
          stepNumber: 4,
          titleTr: 'Fourier Ortogonallik İlkesi',
          titleEn: 'Fourier Orthogonality Principle',
          latex: '\\int_{-\\pi}^\\pi \\sin(mx)\\cos(nx)\\,dx = 0, \\quad \\int_0^{\\pi/2} \\sin(3x)\\cos(2x)\\,dx = 0 - \\left(-\\frac{1}{2} - \\frac{1}{10}\\right) = \\frac{3}{5}',
          explanationTr: 'Tam periyot [-π, π] üzerinde integral daima 0 verir; [0, π/2] çeyrek periyodunda ise net kütle 3/5 = 0.600000 olur.',
          explanationEn: 'Over a full period [-π, π] the integral is zero (orthogonality); over [0, π/2] it yields exactly 3/5 = 0.6.'
        }
      ];

    case 'secant-even-power':
      return [
        {
          stepNumber: 1,
          titleTr: 'Çift Sekantı Ayırma',
          titleEn: 'Separate Secant Square Factor',
          latex: '\\int \\sec^4(x)\\,dx = \\int \\sec^2(x) \\cdot \\sec^2(x)\\,dx',
          explanationTr: 'd(tan x) = sec²(x) dx olduğundan bir adet sec²(x) dx diferansiyel için ayrılır.',
          explanationEn: 'Since d(tan x) = sec²(x) dx, reserve one sec²(x) dx for substitution.'
        },
        {
          stepNumber: 2,
          titleTr: 'Tanjanta Dönüştürme',
          titleEn: 'Convert to Tangent',
          latex: '\\sec^2(x) = 1 + \\tan^2(x) \\implies \\int (1 + \\tan^2(x)) \\sec^2(x)\\,dx',
          explanationTr: 'Pisagor özdeşliği sec²(x) = 1 + tan²(x) uygulanır.',
          explanationEn: 'Apply the Pythagorean identity sec²(x) = 1 + tan²(x).'
        },
        {
          stepNumber: 3,
          titleTr: 'u = tan(x) Dönüşümü',
          titleEn: 'Substitution u = tan(x)',
          latex: 'u = \\tan(x), \\quad du = \\sec^2(x)\\,dx \\implies \\int (1 + u^2)\\,du = u + \\frac{u^3}{3} + C',
          explanationTr: 'u = tan(x) dönüşümü integrali doğrudan 1 + u² polinomuna dönüştürür.',
          explanationEn: 'Setting u = tan(x) produces the simple polynomial 1 + u².'
        },
        {
          stepNumber: 4,
          titleTr: 'Geri Dönüşüm ve [0, π/4] Sınırları',
          titleEn: 'Back-Substitution and [0, π/4] Bounds',
          latex: 'F(x) = \\tan(x) + \\frac{\\tan^3(x)}{3} \\implies F(\\pi/4) - F(0) = \\left(1 + \\frac{1}{3}\\right) - 0 = \\frac{4}{3} \\approx 1.333333',
          explanationTr: 'tan(π/4) = 1 ve tan(0) = 0 olduğundan alan 4/3 olarak hesaplanır.',
          explanationEn: 'Since tan(π/4) = 1 and tan(0) = 0, the definite integral evaluates to 4/3.'
        }
      ];

    default:
      return [];
  }
}

/**
 * Computes the complete immutable state for the given trigonometric integration configuration.
 */
export function calculateTrigIntegralState(
  modelId: TrigIntegralModelId,
  lower?: number,
  upper?: number,
  m?: number,
  n?: number
): TrigIntegralState {
  const meta = TRIG_INTEGRAL_MODELS[modelId];
  const actualM = m !== undefined ? m : meta.defaultM;
  const actualN = n !== undefined ? n : meta.defaultN;
  const actualLower = lower !== undefined ? lower : meta.defaultLower;
  const actualUpper = upper !== undefined ? upper : meta.defaultUpper;

  const definiteIntegral = evaluateTrigDefiniteIntegral(
    modelId,
    actualLower,
    actualUpper,
    actualM,
    actualN
  );

  const { maxError, isVerified } = verifyTrigFTC(
    modelId,
    actualLower,
    actualUpper,
    actualM,
    actualN
  );

  const curvePoints = generateTrigCurvePoints(
    modelId,
    meta.xMin,
    meta.xMax,
    actualM,
    actualN
  );

  const identitySteps = getTrigIdentitySteps(modelId);

  const fAtLower = evaluateTrigIntegrand(modelId, actualLower, actualM, actualN);
  const fAtUpper = evaluateTrigIntegrand(modelId, actualUpper, actualM, actualN);
  const FAtLower = evaluateTrigAntiderivative(modelId, actualLower, actualM, actualN);
  const FAtUpper = evaluateTrigAntiderivative(modelId, actualUpper, actualM, actualN);

  return {
    modelId,
    m: actualM,
    n: actualN,
    lowerBound: actualLower,
    upperBound: actualUpper,
    definiteIntegral,
    ftcDerivativeError: maxError,
    isFtcVerified: isVerified,
    curvePoints,
    identitySteps,
    fAtLower,
    fAtUpper,
    FAtLower,
    FAtUpper
  };
}
