/**
 * Thomas' Calculus 13e Chapter 8.4 - Trigonometric Substitutions
 *
 * Mathematical Foundations:
 * 1. Form \sqrt{a^2 - x^2}:
 *    - Substitution: x = a \sin(\theta), -\pi/2 \le \theta \le \pi/2
 *    - Differential: dx = a \cos(\theta) d\theta
 *    - Identity: \sqrt{a^2 - x^2} = a \cos(\theta)
 *    - Reference Right Triangle: Opposite = x, Hypotenuse = a, Adjacent = \sqrt{a^2 - x^2}
 *    - Canonical integral: \int_0^2 \sqrt{4 - x^2} dx = \pi \approx 3.141593
 *
 * 2. Form \sqrt{a^2 + x^2}:
 *    - Substitution: x = a \tan(\theta), -\pi/2 < \theta < \pi/2
 *    - Differential: dx = a \sec^2(\theta) d\theta
 *    - Identity: \sqrt{a^2 + x^2} = a \sec(\theta)
 *    - Reference Right Triangle: Opposite = x, Adjacent = a, Hypotenuse = \sqrt{a^2 + x^2}
 *    - Canonical integral: \int_0^1 \frac{dx}{(1 + x^2)^{3/2}} = 1/\sqrt{2} \approx 0.707107
 *
 * 3. Form \sqrt{x^2 - a^2}:
 *    - Substitution: x = a \sec(\theta), 0 \le \theta < \pi/2 (for x \ge a)
 *    - Differential: dx = a \sec(\theta)\tan(\theta) d\theta
 *    - Identity: \sqrt{x^2 - a^2} = a \tan(\theta)
 *    - Reference Right Triangle: Hypotenuse = x, Adjacent = a, Opposite = \sqrt{x^2 - a^2}
 *    - Canonical integral: \int_2^4 \frac{dx}{x\sqrt{x^2 - 4}} = \pi/6 \approx 0.523599
 *
 * 4. Completing the Square Inside Radicals:
 *    - \sqrt{x^2 - 2x + 5} = \sqrt{(x - 1)^2 + 4} \implies u = x - 1, u = 2\tan(\theta)
 *    - Canonical integral: \int_1^3 \frac{dx}{\sqrt{(x - 1)^2 + 4}} = \ln(1 + \sqrt{2}) \approx 0.881374
 *
 * 5. AI & Scientific Computing Bridge:
 *    - Normalizing Flows & Diffeomorphic Coordinate Transforms:
 *      Transforming non-smooth variables through invertible trigonometric maps mirrors
 *      Jacobian determinant scaling |\det J| in continuous probabilistic generative models.
 *
 * Developer: Kenan AY
 */

export type TrigSubModelId =
  | 'sine-substitution'
  | 'tangent-substitution'
  | 'secant-substitution'
  | 'completing-square-substitution';

export interface ReferenceTriangle {
  readonly opposite: number;
  readonly adjacent: number;
  readonly hypotenuse: number;
  readonly thetaRad: number;
  readonly oppositeLabel: string;
  readonly adjacentLabel: string;
  readonly hypotenuseLabel: string;
}

export interface TrigSubModelMeta {
  readonly id: TrigSubModelId;
  readonly nameTr: string;
  readonly nameEn: string;
  readonly shortLabelTr: string;
  readonly shortLabelEn: string;
  readonly radicalFormLatex: string;
  readonly substitutionLatex: string;
  readonly differentialLatex: string;
  readonly identityLatex: string;
  readonly integrandLatex: string;
  readonly antiderivativeLatex: string;
  readonly strategyTr: string;
  readonly strategyEn: string;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
  readonly defaultA: number;
  readonly defaultH: number; // horizontal shift for completing square
  readonly defaultLower: number;
  readonly defaultUpper: number;
  readonly xMin: number;
  readonly xMax: number;
}

export const TRIG_SUB_MODELS: Record<TrigSubModelId, TrigSubModelMeta> = {
  'sine-substitution': {
    id: 'sine-substitution',
    nameTr: 'Model 1: Sinüs Dönüşümü (√(a² - x²))',
    nameEn: 'Model 1: Sine Substitution (√(a² - x²))',
    shortLabelTr: 'Sinüs (a² - x²)',
    shortLabelEn: 'Sine (a² - x²)',
    radicalFormLatex: '\\sqrt{a^2 - x^2}',
    substitutionLatex: 'x = a\\sin(\\theta), \\quad -\\frac{\\pi}{2} \\le \\theta \\le \\frac{\\pi}{2}',
    differentialLatex: 'dx = a\\cos(\\theta)\\,d\\theta',
    identityLatex: '\\sqrt{a^2 - a^2\\sin^2(\\theta)} = a\\cos(\\theta)',
    integrandLatex: 'f(x) = \\sqrt{4 - x^2}',
    antiderivativeLatex: 'F(x) = \\frac{a^2}{2}\\arcsin\\left(\\frac{x}{a}\\right) + \\frac{x}{2}\\sqrt{a^2 - x^2}',
    strategyTr: '√(a² - x²) terimi için x = a sin(θ) seçilerek 1 - sin²(θ) = cos²(θ) özdeşliğiyle karekök kaldırılır.',
    strategyEn: 'For √(a² - x²), substitute x = a sin(θ) to eliminate the radical via 1 - sin²(θ) = cos²(θ).',
    descriptionTr: 'Thomas 8.4 Örnek 1 & Çeyrek Daire Alanı: [0, 2] aralığında kesin değer π ≈ 3.141593.',
    descriptionEn: 'Thomas 8.4 Example 1 & Quarter-Circle Area: Exact value on [0, 2] is π ≈ 3.141593.',
    defaultA: 2,
    defaultH: 0,
    defaultLower: 0,
    defaultUpper: 2,
    xMin: -0.2,
    xMax: 2.2
  },
  'tangent-substitution': {
    id: 'tangent-substitution',
    nameTr: 'Model 2: Tanjant Dönüşümü (√(a² + x²))',
    nameEn: 'Model 2: Tangent Substitution (√(a² + x²))',
    shortLabelTr: 'Tanjant (a² + x²)',
    shortLabelEn: 'Tangent (a² + x²)',
    radicalFormLatex: '\\sqrt{a^2 + x^2}',
    substitutionLatex: 'x = a\\tan(\\theta), \\quad -\\frac{\\pi}{2} < \\theta < \\frac{\\pi}{2}',
    differentialLatex: 'dx = a\\sec^2(\\theta)\\,d\\theta',
    identityLatex: '\\sqrt{a^2 + a^2\\tan^2(\\theta)} = a\\sec(\\theta)',
    integrandLatex: 'f(x) = \\frac{1}{(1 + x^2)^{3/2}}',
    antiderivativeLatex: 'F(x) = \\frac{x}{a^2\\sqrt{a^2 + x^2}}',
    strategyTr: '√(a² + x²) terimi için x = a tan(θ) seçilerek 1 + tan²(θ) = sec²(θ) özdeşliğiyle payda sadeleştirilir.',
    strategyEn: 'For √(a² + x²), substitute x = a tan(θ) to eliminate the radical via 1 + tan²(θ) = sec²(θ).',
    descriptionTr: 'Thomas 8.4 Örnek 2: [0, 1] aralığında a=1 için kesin değer 1/√2 ≈ 0.707107.',
    descriptionEn: 'Thomas 8.4 Example 2: Exact value on [0, 1] for a=1 is 1/√2 ≈ 0.707107.',
    defaultA: 1,
    defaultH: 0,
    defaultLower: 0,
    defaultUpper: 1,
    xMin: -0.2,
    xMax: 2.0
  },
  'secant-substitution': {
    id: 'secant-substitution',
    nameTr: 'Model 3: Sekant Dönüşümü (√(x² - a²))',
    nameEn: 'Model 3: Secant Substitution (√(x² - a²))',
    shortLabelTr: 'Sekant (x² - a²)',
    shortLabelEn: 'Secant (x² - a²)',
    radicalFormLatex: '\\sqrt{x^2 - a^2}',
    substitutionLatex: 'x = a\\sec(\\theta), \\quad 0 \\le \\theta < \\frac{\\pi}{2} \\quad (x \\ge a)',
    differentialLatex: 'dx = a\\sec(\\theta)\\tan(\\theta)\\,d\\theta',
    identityLatex: '\\sqrt{a^2\\sec^2(\\theta) - a^2} = a\\tan(\\theta)',
    integrandLatex: 'f(x) = \\frac{1}{x\\sqrt{x^2 - 4}}',
    antiderivativeLatex: 'F(x) = \\frac{1}{a}\\operatorname{arcsec}\\left(\\frac{x}{a}\\right) = \\frac{1}{a}\\arccos\\left(\\frac{a}{x}\\right)',
    strategyTr: '√(x² - a²) terimi için x = a sec(θ) seçilerek sec²(θ) - 1 = tan²(θ) özdeşliğiyle karekök basitleştirilir.',
    strategyEn: 'For √(x² - a²), substitute x = a sec(θ) to eliminate the radical via sec²(θ) - 1 = tan²(θ).',
    descriptionTr: 'Thomas 8.4 Örnek 3: [2, 4] aralığında a=2 için kesin değer π/6 ≈ 0.523599.',
    descriptionEn: 'Thomas 8.4 Example 3: Exact value on [2, 4] for a=2 is π/6 ≈ 0.523599.',
    defaultA: 2,
    defaultH: 0,
    defaultLower: 2,
    defaultUpper: 4,
    xMin: 1.8,
    xMax: 4.5
  },
  'completing-square-substitution': {
    id: 'completing-square-substitution',
    nameTr: 'Model 4: Tam Kare + Tanjant (√(x² - 2x + 5))',
    nameEn: 'Model 4: Completing Square + Tangent (√(x² - 2x + 5))',
    shortLabelTr: 'Tam Kare + Tanjant',
    shortLabelEn: 'Square + Tangent',
    radicalFormLatex: '\\sqrt{(x - h)^2 + a^2}',
    substitutionLatex: 'u = x - 1, \\quad u = 2\\tan(\\theta)',
    differentialLatex: 'dx = 2\\sec^2(\\theta)\\,d\\theta',
    identityLatex: '\\sqrt{u^2 + 4} = 2\\sec(\\theta)',
    integrandLatex: 'f(x) = \\frac{1}{\\sqrt{(x - 1)^2 + 4}}',
    antiderivativeLatex: 'F(x) = \\ln\\left((x - 1) + \\sqrt{(x - 1)^2 + 4}\\right)',
    strategyTr: 'Kök içi tam kareye tamamlanarak (x - 1)² + 4 biçimine getirilir, ardından u = x - 1 değişkenine tanjant dönüşümü uygulanır.',
    strategyEn: 'Complete the square inside the radical to form (x - 1)² + 4, then apply tangent substitution to u = x - 1.',
    descriptionTr: 'Thomas 8.4 Örnek 4: [1, 3] aralığında kesin değer ln(1 + √2) ≈ 0.881374.',
    descriptionEn: 'Thomas 8.4 Example 4: Exact value on [1, 3] is ln(1 + √2) ≈ 0.881374.',
    defaultA: 2,
    defaultH: 1,
    defaultLower: 1,
    defaultUpper: 3,
    xMin: 0.5,
    xMax: 3.5
  }
};

export interface TrigSubCurvePoint {
  readonly x: number;
  readonly f: number;
  readonly F: number;
}

export interface TrigSubStep {
  readonly stepNumber: number;
  readonly titleTr: string;
  readonly titleEn: string;
  readonly latex: string;
  readonly explanationTr: string;
  readonly explanationEn: string;
}

export interface TrigSubState {
  readonly modelId: TrigSubModelId;
  readonly a: number;
  readonly h: number;
  readonly lowerBound: number;
  readonly upperBound: number;
  readonly definiteIntegral: number;
  readonly ftcDerivativeError: number;
  readonly isFtcVerified: boolean;
  readonly curvePoints: readonly TrigSubCurvePoint[];
  readonly referenceTriangle: ReferenceTriangle;
  readonly steps: readonly TrigSubStep[];
  readonly fAtLower: number;
  readonly fAtUpper: number;
  readonly FAtLower: number;
  readonly FAtUpper: number;
}

/**
 * Evaluates the integrand f(x).
 */
export function evaluateTrigSubIntegrand(
  modelId: TrigSubModelId,
  x: number,
  a: number = 2,
  h: number = 0
): number {
  switch (modelId) {
    case 'sine-substitution': {
      // f(x) = \sqrt{a^2 - x^2}
      const diff = a * a - x * x;
      if (diff < 0) return 0;
      return Math.sqrt(diff);
    }
    case 'tangent-substitution': {
      // f(x) = 1 / (a^2 + x^2)^{3/2}
      const sum = a * a + x * x;
      return 1 / Math.pow(sum, 1.5);
    }
    case 'secant-substitution': {
      // f(x) = 1 / (x * \sqrt{x^2 - a^2})
      const diff = x * x - a * a;
      if (diff <= 1e-12 || x <= 0) return 0;
      return 1 / (x * Math.sqrt(diff));
    }
    case 'completing-square-substitution': {
      // f(x) = 1 / \sqrt{(x - h)^2 + a^2}
      const u = x - h;
      const sum = u * u + a * a;
      return 1 / Math.sqrt(sum);
    }
    default:
      return 0;
  }
}

/**
 * Evaluates the analytical antiderivative F(x).
 */
export function evaluateTrigSubAntiderivative(
  modelId: TrigSubModelId,
  x: number,
  a: number = 2,
  h: number = 0
): number {
  switch (modelId) {
    case 'sine-substitution': {
      // F(x) = (a^2/2) * \arcsin(x/a) + (x/2) * \sqrt{a^2 - x^2}
      const ratio = Math.max(-1, Math.min(1, x / a));
      const radical = Math.sqrt(Math.max(0, a * a - x * x));
      return (a * a / 2) * Math.asin(ratio) + (x / 2) * radical;
    }
    case 'tangent-substitution': {
      // F(x) = x / (a^2 * \sqrt{a^2 + x^2})
      const radical = Math.sqrt(a * a + x * x);
      return x / (a * a * radical);
    }
    case 'secant-substitution': {
      // F(x) = (1/a) * \arccos(a / x)
      if (Math.abs(x) < a) return 0;
      const ratio = Math.max(-1, Math.min(1, a / x));
      return (1 / a) * Math.acos(ratio);
    }
    case 'completing-square-substitution': {
      // F(x) = \ln((x - h) + \sqrt{(x - h)^2 + a^2})
      const u = x - h;
      const radical = Math.sqrt(u * u + a * a);
      return Math.log(u + radical);
    }
    default:
      return 0;
  }
}

/**
 * Calculates the exact definite integral \int_a^b f(x) dx = F(b) - F(a).
 */
export function evaluateTrigSubDefiniteIntegral(
  modelId: TrigSubModelId,
  lower: number,
  upper: number,
  a: number = 2,
  h: number = 0
): number {
  const Fb = evaluateTrigSubAntiderivative(modelId, upper, a, h);
  const Fa = evaluateTrigSubAntiderivative(modelId, lower, a, h);
  return Fb - Fa;
}

/**
 * Verifies the Fundamental Theorem of Calculus:
 * max |F'(x) - f(x)| < 1e-4.
 */
export function verifyTrigSubFTC(
  modelId: TrigSubModelId,
  lower: number,
  upper: number,
  a: number = 2,
  h: number = 0,
  steps: number = 10
): { readonly maxError: number; readonly isVerified: boolean } {
  const deltaH = 1e-6;
  let maxError = 0;

  const dx = (upper - lower) / (steps + 1);
  for (let i = 1; i <= steps; i++) {
    const x = lower + i * dx;
    const numDeriv =
      (evaluateTrigSubAntiderivative(modelId, x + deltaH, a, h) -
        evaluateTrigSubAntiderivative(modelId, x - deltaH, a, h)) /
      (2 * deltaH);
    const analyticalF = evaluateTrigSubIntegrand(modelId, x, a, h);
    const err = Math.abs(numDeriv - analyticalF);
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
 * Computes reference right triangle geometric measurements for the given model at point x.
 */
export function calculateReferenceTriangle(
  modelId: TrigSubModelId,
  x: number,
  a: number = 2,
  h: number = 0
): ReferenceTriangle {
  switch (modelId) {
    case 'sine-substitution': {
      // sin(θ) = x/a => Opp = x, Hyp = a, Adj = \sqrt{a^2 - x^2}
      const safeX = Math.min(a, Math.max(0, x));
      const opp = safeX;
      const hyp = a;
      const adj = Math.sqrt(Math.max(0, a * a - opp * opp));
      const thetaRad = Math.asin(Math.max(0, Math.min(1, safeX / a)));
      return {
        opposite: opp,
        adjacent: adj,
        hypotenuse: hyp,
        thetaRad,
        oppositeLabel: 'x',
        adjacentLabel: '√(a² - x²)',
        hypotenuseLabel: 'a'
      };
    }
    case 'tangent-substitution': {
      // tan(θ) = x/a => Opp = x, Adj = a, Hyp = \sqrt{a^2 + x^2}
      const opp = Math.max(0, x);
      const adj = a;
      const hyp = Math.sqrt(adj * adj + opp * opp);
      const thetaRad = Math.atan(opp / adj);
      return {
        opposite: opp,
        adjacent: adj,
        hypotenuse: hyp,
        thetaRad,
        oppositeLabel: 'x',
        adjacentLabel: 'a',
        hypotenuseLabel: '√(a² + x²)'
      };
    }
    case 'secant-substitution': {
      // sec(θ) = x/a => Hyp = x, Adj = a, Opp = \sqrt{x^2 - a^2}
      const safeX = Math.max(a, x);
      const hyp = safeX;
      const adj = a;
      const opp = Math.sqrt(Math.max(0, hyp * hyp - adj * adj));
      const thetaRad = Math.acos(Math.max(0, Math.min(1, adj / hyp)));
      return {
        opposite: opp,
        adjacent: adj,
        hypotenuse: hyp,
        thetaRad,
        oppositeLabel: '√(x² - a²)',
        adjacentLabel: 'a',
        hypotenuseLabel: 'x'
      };
    }
    case 'completing-square-substitution': {
      // tan(θ) = (x - h)/a => Opp = x - h, Adj = a, Hyp = \sqrt{(x - h)^2 + a^2}
      const opp = Math.max(0, x - h);
      const adj = a;
      const hyp = Math.sqrt(adj * adj + opp * opp);
      const thetaRad = Math.atan(opp / adj);
      return {
        opposite: opp,
        adjacent: adj,
        hypotenuse: hyp,
        thetaRad,
        oppositeLabel: 'x - h',
        adjacentLabel: 'a',
        hypotenuseLabel: '√((x - h)² + a²)'
      };
    }
    default:
      return {
        opposite: 1,
        adjacent: 1,
        hypotenuse: Math.SQRT2,
        thetaRad: Math.PI / 4,
        oppositeLabel: 'x',
        adjacentLabel: 'a',
        hypotenuseLabel: 'Hyp'
      };
  }
}

/**
 * Generates discrete curve points for plotting f(x) and F(x).
 */
export function generateTrigSubCurvePoints(
  modelId: TrigSubModelId,
  xMin: number,
  xMax: number,
  a: number = 2,
  h: number = 0,
  sampleCount: number = 80
): readonly TrigSubCurvePoint[] {
  const points: TrigSubCurvePoint[] = [];
  const step = (xMax - xMin) / (sampleCount - 1);

  for (let i = 0; i < sampleCount; i++) {
    const x = xMin + i * step;
    const f = evaluateTrigSubIntegrand(modelId, x, a, h);
    const F = evaluateTrigSubAntiderivative(modelId, x, a, h);
    points.push({ x, f, F });
  }

  return points;
}

/**
 * Returns pedagogical step-by-step transformation rows for the selected model.
 */
export function getTrigSubSteps(modelId: TrigSubModelId): readonly TrigSubStep[] {
  switch (modelId) {
    case 'sine-substitution':
      return [
        {
          stepNumber: 1,
          titleTr: 'Kalıp Teşhisi ve Sinüs Dönüşümü',
          titleEn: 'Form Identification & Sine Substitution',
          latex: 'x = a\\sin(\\theta), \\quad dx = a\\cos(\\theta)\\,d\\theta, \\quad -\\frac{\\pi}{2} \\le \\theta \\le \\frac{\\pi}{2}',
          explanationTr: '√(a² - x²) formu için x = a sin(θ) seçilir. Bu aralıkta cos(θ) ≥ 0 olduğundan mutlak değer gerekmez.',
          explanationEn: 'For √(a² - x²), substitute x = a sin(θ). On [-π/2, π/2], cos(θ) ≥ 0, removing the absolute value.'
        },
        {
          stepNumber: 2,
          titleTr: 'Pisagor Özdeşliği ile Kökü Kaldırma',
          titleEn: 'Eliminate Radical via Pythagorean Identity',
          latex: '\\sqrt{a^2 - a^2\\sin^2(\\theta)} = a\\sqrt{1 - \\sin^2(\\theta)} = a\\cos(\\theta)',
          explanationTr: 'Kök altındaki cebirsel ifade trigonometrik tek bir çarpana (a cos θ) indirgenir.',
          explanationEn: 'The algebraic radical simplifies into a single smooth trigonometric term a cos(θ).'
        },
        {
          stepNumber: 3,
          titleTr: 'Trigonometrik İntegrasyon',
          titleEn: 'Trigonometric Integration',
          latex: '\\int a\\cos(\\theta) \\cdot a\\cos(\\theta)\\,d\\theta = a^2 \\int \\frac{1 + \\cos(2\\theta)}{2}\\,d\\theta = \\frac{a^2}{2}\\theta + \\frac{a^2}{4}\\sin(2\\theta) + C',
          explanationTr: 'Yarım açı özdeşliği uygulanarak cos²(θ) entegre edilir.',
          explanationEn: 'Integrated via half-angle power reduction formula for cos²(θ).'
        },
        {
          stepNumber: 4,
          titleTr: 'Referans Dik Üçgeni ile Geri Dönüşüm',
          titleEn: 'Back-Substitution via Reference Triangle',
          latex: '\\theta = \\arcsin(x/a), \\quad \\sin(\\theta)\\cos(\\theta) = \\frac{x}{a} \\cdot \\frac{\\sqrt{a^2 - x^2}}{a} \\implies F(x) = \\frac{a^2}{2}\\arcsin\\left(\\frac{x}{a}\\right) + \\frac{x}{2}\\sqrt{a^2 - x^2}',
          explanationTr: 'Dik üçgende komşu/hipotenüs oranları kullanılarak θ yerine x değişkeni geri yazılır.',
          explanationEn: 'Geometric ratios from the reference right triangle map θ back into algebraic terms of x.'
        }
      ];

    case 'tangent-substitution':
      return [
        {
          stepNumber: 1,
          titleTr: 'Kalıp Teşhisi ve Tanjant Dönüşümü',
          titleEn: 'Form Identification & Tangent Substitution',
          latex: 'x = a\\tan(\\theta), \\quad dx = a\\sec^2(\\theta)\\,d\\theta, \\quad -\\frac{\\pi}{2} < \\theta < \\frac{\\pi}{2}',
          explanationTr: '√(a² + x²) formu için x = a tan(θ) seçilir. sec(θ) > 0 olduğundan kök daima pozitiftir.',
          explanationEn: 'For √(a² + x²), substitute x = a tan(θ). Since sec(θ) > 0 on (-π/2, π/2), radicals remain positive.'
        },
        {
          stepNumber: 2,
          titleTr: 'Paydayı Sekanta Dönüştürme',
          titleEn: 'Transform Denominator to Secant',
          latex: '(a^2 + x^2)^{3/2} = (a^2 + a^2\\tan^2(\\theta))^{3/2} = (a^2\\sec^2(\\theta))^{3/2} = a^3\\sec^3(\\theta)',
          explanationTr: '1 + tan²(θ) = sec²(θ) özdeşliği uygulanarak paydadaki kesirli kuvvet ortadan kaldırılır.',
          explanationEn: 'The identity 1 + tan²(θ) = sec²(θ) eliminates the fractional exponent from the denominator.'
        },
        {
          stepNumber: 3,
          titleTr: 'Kosinüs İntegrasyonu',
          titleEn: 'Cosine Integration',
          latex: '\\int \\frac{a\\sec^2(\\theta)}{a^3\\sec^3(\\theta)}\\,d\\theta = \\frac{1}{a^2} \\int \\frac{1}{\\sec(\\theta)}\\,d\\theta = \\frac{1}{a^2} \\int \\cos(\\theta)\\,d\\theta = \\frac{1}{a^2}\\sin(\\theta) + C',
          explanationTr: 'Sadeleşme sonucu temel sinüs integrali elde edilir.',
          explanationEn: 'Cancellation reduces the integrand to standard cosine, integrating to sine.'
        },
        {
          stepNumber: 4,
          titleTr: 'Dik Üçgenden Geri Dönüşüm',
          titleEn: 'Back-Substitution via Right Triangle',
          latex: '\\sin(\\theta) = \\frac{\\text{Karşı}}{\\text{Hipotenüs}} = \\frac{x}{\\sqrt{a^2 + x^2}} \\implies F(x) = \\frac{x}{a^2\\sqrt{a^2 + x^2}}',
          explanationTr: 'Tanjant üçgeninde karşı = x, komşu = a, hipotenüs = √(a² + x²) olduğundan sin(θ) doğrudan okunur.',
          explanationEn: 'Reading sin(θ) from the reference triangle yields the closed-form algebraic antiderivative.'
        }
      ];

    case 'secant-substitution':
      return [
        {
          stepNumber: 1,
          titleTr: 'Kalıp Teşhisi ve Sekant Dönüşümü',
          titleEn: 'Form Identification & Secant Substitution',
          latex: 'x = a\\sec(\\theta), \\quad dx = a\\sec(\\theta)\\tan(\\theta)\\,d\\theta, \\quad 0 \\le \\theta < \\frac{\\pi}{2} \\quad (x \\ge a)',
          explanationTr: '√(x² - a²) kalıbı için x = a sec(θ) seçilir. Bu bölgede tan(θ) ≥ 0 olur.',
          explanationEn: 'For √(x² - a²), choose x = a sec(θ). On [0, π/2), tan(θ) ≥ 0.'
        },
        {
          stepNumber: 2,
          titleTr: 'Pisagor Özdeşliği ile Tanjanta Dönüştürme',
          titleEn: 'Convert to Tangent via Pythagorean Identity',
          latex: '\\sqrt{x^2 - a^2} = \\sqrt{a^2\\sec^2(\\theta) - a^2} = a\\sqrt{\\tan^2(\\theta)} = a\\tan(\\theta)',
          explanationTr: 'sec²(θ) - 1 = tan²(θ) özdeşliğiyle karekök doğrudan kaldırılır.',
          explanationEn: 'The identity sec²(θ) - 1 = tan²(θ) directly clears the radical.'
        },
        {
          stepNumber: 3,
          titleTr: 'Sadeleşme ve Temel İntegral',
          titleEn: 'Cancellation & Trivial Integral',
          latex: '\\int \\frac{a\\sec(\\theta)\\tan(\\theta)}{a\\sec(\\theta) \\cdot a\\tan(\\theta)}\\,d\\theta = \\frac{1}{a} \\int 1\\,d\\theta = \\frac{1}{a}\\theta + C',
          explanationTr: 'Pay ve paydadaki sec(θ) tan(θ) terimleri birbirini götürür, geriye yalnızca 1 dθ kalır.',
          explanationEn: 'All sec(θ) and tan(θ) factors cancel completely, leaving a trivial constant integral.'
        },
        {
          stepNumber: 4,
          titleTr: 'Ters Sekant / Ark-kosinüs Geri Dönüşümü',
          titleEn: 'Inverse Secant / Arccosine Back-Substitution',
          latex: '\\theta = \\operatorname{arcsec}(x/a) = \\arccos(a/x) \\implies F(x) = \\frac{1}{a}\\arccos\\left(\\frac{a}{x}\\right)',
          explanationTr: 'Hipotenüs = x, komşu = a olduğundan θ = arccos(a/x) olarak geri yazılır.',
          explanationEn: 'With hypotenuse = x and adjacent = a, θ is expressed as arccos(a/x).'
        }
      ];

    case 'completing-square-substitution':
      return [
        {
          stepNumber: 1,
          titleTr: 'Tam Kareye Tamamlama',
          titleEn: 'Complete the Square',
          latex: 'x^2 - 2x + 5 = (x^2 - 2x + 1) + 4 = (x - 1)^2 + 2^2',
          explanationTr: 'Kök altındaki ikinci derece polinom tam kareye tamamlanarak standart u² + a² biçimine getirilir.',
          explanationEn: 'Transform the quadratic radicand into the standard sum of squares u² + a².'
        },
        {
          stepNumber: 2,
          titleTr: 'u Değişkeni ve Tanjant Dönüşümü',
          titleEn: 'u-Variable & Tangent Substitution',
          latex: 'u = x - 1, \\quad du = dx \\implies u = 2\\tan(\\theta), \\quad du = 2\\sec^2(\\theta)\\,d\\theta',
          explanationTr: 'Ötelenmiş u değişkenine standart tanjant dönüşümü uygulanır.',
          explanationEn: 'Apply standard tangent substitution to the shifted coordinate u.'
        },
        {
          stepNumber: 3,
          titleTr: 'Sekant İntegrali',
          titleEn: 'Secant Integration',
          latex: '\\int \\frac{2\\sec^2(\\theta)}{2\\sec(\\theta)}\\,d\\theta = \\int \\sec(\\theta)\\,d\\theta = \\ln|\\sec(\\theta) + \\tan(\\theta)| + C',
          explanationTr: 'Sadeleşme doğrudan standart sekant integralini verir.',
          explanationEn: 'Simplifies directly to the canonical integral of secant.'
        },
        {
          stepNumber: 4,
          titleTr: 'Doğal Logaritma Formunda Nihai Çözüm',
          titleEn: 'Final Solution in Natural Logarithm Form',
          latex: 'F(x) = \\ln\\left((x - 1) + \\sqrt{(x - 1)^2 + 4}\\right)',
          explanationTr: 'tan(θ) = (x-1)/2 ve sec(θ) = √((x-1)²+4)/2 değerleri yerine konur.',
          explanationEn: 'Substitute geometric triangle values back to produce the logarithmic closed form.'
        }
      ];

    default:
      return [];
  }
}

/**
 * Computes complete immutable state for trigonometric substitution.
 */
export function calculateTrigSubState(
  modelId: TrigSubModelId,
  lower?: number,
  upper?: number,
  a?: number,
  h?: number
): TrigSubState {
  const meta = TRIG_SUB_MODELS[modelId];
  const actualA = a !== undefined ? a : meta.defaultA;
  const actualH = h !== undefined ? h : meta.defaultH;
  const actualLower = lower !== undefined ? lower : meta.defaultLower;
  const actualUpper = upper !== undefined ? upper : meta.defaultUpper;

  const definiteIntegral = evaluateTrigSubDefiniteIntegral(
    modelId,
    actualLower,
    actualUpper,
    actualA,
    actualH
  );

  const { maxError, isVerified } = verifyTrigSubFTC(
    modelId,
    actualLower,
    actualUpper,
    actualA,
    actualH
  );

  const curvePoints = generateTrigSubCurvePoints(
    modelId,
    meta.xMin,
    meta.xMax,
    actualA,
    actualH
  );

  const referenceTriangle = calculateReferenceTriangle(
    modelId,
    actualUpper,
    actualA,
    actualH
  );

  const steps = getTrigSubSteps(modelId);

  const fAtLower = evaluateTrigSubIntegrand(modelId, actualLower, actualA, actualH);
  const fAtUpper = evaluateTrigSubIntegrand(modelId, actualUpper, actualA, actualH);
  const FAtLower = evaluateTrigSubAntiderivative(modelId, actualLower, actualA, actualH);
  const FAtUpper = evaluateTrigSubAntiderivative(modelId, actualUpper, actualA, actualH);

  return {
    modelId,
    a: actualA,
    h: actualH,
    lowerBound: actualLower,
    upperBound: actualUpper,
    definiteIntegral,
    ftcDerivativeError: maxError,
    isFtcVerified: isVerified,
    curvePoints,
    referenceTriangle,
    steps,
    fAtLower,
    fAtUpper,
    FAtLower,
    FAtUpper
  };
}
