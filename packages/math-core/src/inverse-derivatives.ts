/**
 * @file inverse-derivatives.ts
 * Pure TypeScript mathematics engine for Thomas' Calculus 13e Section 3.8:
 * "Derivatives of Inverse Functions and Logarithms" (Ters Fonksiyonlar ve Logaritma Türevleri, s. 177–187).
 *
 * Covers:
 * - Theorem 1: Derivative Rule for Inverses (df^-1/dx at b = 1 / (df/dx at a))
 * - Geometric reflection across diagonal line y = x and reciprocal tangent slopes (m * m_inv = 1)
 * - Derivative of natural logarithm d/dx[ln(x)] = 1/x and chain rule d/dx[ln(u)] = (1/u) * du/dx
 * - General exponential and logarithmic bases: d/dx[a^x] = a^x ln(a), d/dx[log_a(x)] = 1 / (x ln(a))
 * - Logarithmic differentiation (y = x^x)
 * - Power Rule for arbitrary real exponent r: d/dx[x^r] = r * x^(r-1)
 * - AI Bridge: Log Loss / Cross-Entropy gradient linearisation (dL/dz = p - y)
 */

import type { MathResult, Point2D } from './index';

export type InverseDerivativeModelId =
  | 'cubic-cbrt'
  | 'exp-ln'
  | 'square-sqrt'
  | 'log-diff-power'
  | 'general-log-base';

export type TangentLineData = Readonly<{
  slope: number;
  intercept: number;
  point: Point2D;
  equationLatex: string;
}>;

export type InverseDerivativeResult = Readonly<{
  modelId: InverseDerivativeModelId;
  a: number;
  fa: number;
  dfda: number;
  b: number;
  finvB: number;
  dfinvDb: number;
  slopesProduct: number;
  isReciprocalValid: boolean;
  tangentF: TangentLineData;
  tangentFinv: TangentLineData;
  reflectionMidpoint: Point2D;
  explanationTr: string;
  explanationEn: string;
}>;

export type LogarithmicDiffStep = Readonly<{
  stepNumber: number;
  titleTr: string;
  titleEn: string;
  latex: string;
  descriptionTr: string;
  descriptionEn: string;
}>;

export type LogLossGradientResult = Readonly<{
  logit: number;
  probability: number;
  yTrue: number;
  loss: number;
  gradient: number;
  activationDerivative: number;
  lossWrtProb: number;
  explanationTr: string;
  explanationEn: string;
}>;

export type InverseDerivativeModelMeta = Readonly<{
  id: InverseDerivativeModelId;
  nameTr: string;
  nameEn: string;
  fLatex: string;
  fPrimeLatex: string;
  fInvLatex: string;
  fInvPrimeLatex: string;
  reciprocalFormulaLatex: string;
  descriptionTr: string;
  descriptionEn: string;
  domainF: readonly [number, number];
  defaultA: number;
  minA: number;
  maxA: number;
  stepA: number;
  hasStandardInverse: boolean;
}>;

export const INVERSE_DERIVATIVE_MODELS: Record<InverseDerivativeModelId, InverseDerivativeModelMeta> = {
  'cubic-cbrt': {
    id: 'cubic-cbrt',
    nameTr: 'Küp ve Küpkök (Thomas Örnek 1)',
    nameEn: 'Cubic and Cube Root (Thomas Ex. 1)',
    fLatex: 'f(x) = x^3',
    fPrimeLatex: "f'(x) = 3x^2",
    fInvLatex: 'f^{-1}(y) = y^{1/3}',
    fInvPrimeLatex: "(f^{-1})'(y) = \\frac{1}{3y^{2/3}}",
    reciprocalFormulaLatex: "(f^{-1})'(b) = \\frac{1}{f'(a)} = \\frac{1}{3a^2}",
    descriptionTr: "Thomas s. 178 Örnek 1: a=2 noktasında f(2)=8, f'(2)=12. Ters fonksiyon b=8 noktasında (f⁻¹)'(8) = 1/12 eğimine sahiptir.",
    descriptionEn: "Thomas p. 178 Example 1: At a=2, f(2)=8 and f'(2)=12. The inverse at b=8 has slope (f⁻¹)'(8) = 1/12.",
    domainF: [-2.5, 2.5],
    defaultA: 2.0,
    minA: 0.5,
    maxA: 2.3,
    stepA: 0.1,
    hasStandardInverse: true,
  },
  'exp-ln': {
    id: 'exp-ln',
    nameTr: 'Doğal Üstel ve Doğal Logaritma',
    nameEn: 'Natural Exponential and Natural Logarithm',
    fLatex: 'f(x) = e^x',
    fPrimeLatex: "f'(x) = e^x",
    fInvLatex: 'f^{-1}(y) = \\ln(y)',
    fInvPrimeLatex: "(f^{-1})'(y) = \\frac{1}{y}",
    reciprocalFormulaLatex: "(f^{-1})'(b) = \\frac{1}{f'(a)} = \\frac{1}{e^a} = \\frac{1}{b}",
    descriptionTr: "eˣ fonksiyonunun tersi ln(x)'tir. Her b > 0 için ln'(b) = 1/b kuralı doğrudan ters fonksiyon türevi kuralından doğar.",
    descriptionEn: "The inverse of eˣ is ln(x). For any b > 0, the rule ln'(b) = 1/b directly follows from the inverse derivative theorem.",
    domainF: [-2.0, 2.2],
    defaultA: 1.0,
    minA: -1.5,
    maxA: 2.0,
    stepA: 0.1,
    hasStandardInverse: true,
  },
  'square-sqrt': {
    id: 'square-sqrt',
    nameTr: 'Kare (x > 0) ve Karekök',
    nameEn: 'Square (x > 0) and Square Root',
    fLatex: 'f(x) = x^2 \\quad (x > 0)',
    fPrimeLatex: "f'(x) = 2x",
    fInvLatex: 'f^{-1}(y) = \\sqrt{y}',
    fInvPrimeLatex: "(f^{-1})'(y) = \\frac{1}{2\\sqrt{y}}",
    reciprocalFormulaLatex: "(f^{-1})'(b) = \\frac{1}{f'(a)} = \\frac{1}{2a} = \\frac{1}{2\\sqrt{b}}",
    descriptionTr: "x > 0 kısıtlı tanım kümesinde f(x)=x² birebirdir. a=2 için f(2)=4, f'(2)=4 iken b=4 için (f⁻¹)'(4) = 1/4 = 0.25'tir.",
    descriptionEn: "Restricted to x > 0, f(x)=x² is one-to-one. For a=2, f(2)=4, f'(2)=4, while at b=4, (f⁻¹)'(4) = 1/4 = 0.25.",
    domainF: [0.2, 3.5],
    defaultA: 2.0,
    minA: 0.3,
    maxA: 3.2,
    stepA: 0.1,
    hasStandardInverse: true,
  },
  'log-diff-power': {
    id: 'log-diff-power',
    nameTr: 'Logaritmik Türetme: x^x',
    nameEn: 'Logarithmic Differentiation: x^x',
    fLatex: 'f(x) = x^x \\quad (x > 0)',
    fPrimeLatex: "f'(x) = x^x (\\ln x + 1)",
    fInvLatex: '\\text{Kapalı / Özel Ters (Lambert W)}',
    fInvPrimeLatex: '\\frac{dy}{dx} = y (\\ln x + 1)',
    reciprocalFormulaLatex: '\\ln y = x \\ln x \\implies \\frac{1}{y} \\frac{dy}{dx} = \\ln x + 1',
    descriptionTr: "Hem taban hem üs x değişkenine bağlı olduğunda doğrudan kuvvet veya üstel kural yetersizdir. Doğal logaritma alınarak türev çözülür.",
    descriptionEn: "When both base and exponent depend on x, neither power nor exponential rule applies directly. Taking natural log solves the derivative.",
    domainF: [0.2, 2.5],
    defaultA: 1.5,
    minA: 0.3,
    maxA: 2.3,
    stepA: 0.1,
    hasStandardInverse: false,
  },
  'general-log-base': {
    id: 'general-log-base',
    nameTr: 'Genel Taban: 2^x ve log₂(x)',
    nameEn: 'General Base: 2^x and log₂(x)',
    fLatex: 'f(x) = 2^x',
    fPrimeLatex: "f'(x) = 2^x \\ln 2",
    fInvLatex: 'f^{-1}(y) = \\log_2(y)',
    fInvPrimeLatex: "(f^{-1})'(y) = \\frac{1}{y \\ln 2}",
    reciprocalFormulaLatex: "(f^{-1})'(b) = \\frac{1}{f'(a)} = \\frac{1}{2^a \\ln 2} = \\frac{1}{b \\ln 2}",
    descriptionTr: "Genel a tabanında logaritma türevi: d/dx[log_a(x)] = 1 / (x ln a). Taban değişim kuralının doğal bir türevidir.",
    descriptionEn: "General base-a logarithm derivative: d/dx[log_a(x)] = 1 / (x ln a). It is a direct derivative of the change-of-base formula.",
    domainF: [-1.5, 3.0],
    defaultA: 1.0,
    minA: -1.0,
    maxA: 2.8,
    stepA: 0.1,
    hasStandardInverse: true,
  },
};

/**
 * Evaluates f(x) for the given model
 */
export function evaluateF(modelId: InverseDerivativeModelId, x: number): number {
  switch (modelId) {
    case 'cubic-cbrt':
      return x * x * x;
    case 'exp-ln':
      return Math.exp(x);
    case 'square-sqrt':
      return x * x;
    case 'log-diff-power':
      return Math.pow(x, x);
    case 'general-log-base':
      return Math.pow(2, x);
  }
}

/**
 * Evaluates f'(x) for the given model
 */
export function evaluateFPrime(modelId: InverseDerivativeModelId, x: number): number {
  switch (modelId) {
    case 'cubic-cbrt':
      return 3 * x * x;
    case 'exp-ln':
      return Math.exp(x);
    case 'square-sqrt':
      return 2 * x;
    case 'log-diff-power':
      return Math.pow(x, x) * (Math.log(x) + 1);
    case 'general-log-base':
      return Math.pow(2, x) * Math.LN2;
  }
}

/**
 * Evaluates f^-1(y) for models with standard inverse
 */
export function evaluateFInverse(modelId: InverseDerivativeModelId, y: number): number {
  switch (modelId) {
    case 'cubic-cbrt':
      return Math.cbrt(y);
    case 'exp-ln':
      return Math.log(y);
    case 'square-sqrt':
      return Math.sqrt(Math.max(0, y));
    case 'log-diff-power':
      // For x^x, inverted numerically for positive values
      return Math.cbrt(Math.max(0.1, y)); // Fallback placeholder
    case 'general-log-base':
      return Math.log2(y);
  }
}

/**
 * Evaluates (f^-1)'(y) for models with standard inverse
 */
export function evaluateFInversePrime(modelId: InverseDerivativeModelId, y: number): number {
  switch (modelId) {
    case 'cubic-cbrt': {
      if (Math.abs(y) < 1e-12) return Infinity;
      const cbrtY = Math.cbrt(y);
      return 1 / (3 * cbrtY * cbrtY);
    }
    case 'exp-ln':
      if (y <= 0) return NaN;
      return 1 / y;
    case 'square-sqrt': {
      if (y <= 0) return Infinity;
      return 1 / (2 * Math.sqrt(y));
    }
    case 'log-diff-power':
      return NaN;
    case 'general-log-base':
      if (y <= 0) return NaN;
      return 1 / (y * Math.LN2);
  }
}

/**
 * Formats a tangent line equation string in y = mx + c notation
 */
function formatTangentEquation(slope: number, point: Point2D): string {
  const c = point.y - slope * point.x;
  const mStr = Math.abs(slope - Math.round(slope)) < 1e-4 ? Math.round(slope).toString() : slope.toFixed(3);
  const sign = c >= 0 ? '+' : '-';
  const cStr = Math.abs(c - Math.round(c)) < 1e-4 ? Math.abs(Math.round(c)).toString() : Math.abs(c).toFixed(3);
  return `y = ${mStr}x ${sign} ${cStr}`;
}

/**
 * Evaluates the full inverse derivative properties for a chosen model and probe point a
 */
export function evaluateInverseDerivative(
  modelId: InverseDerivativeModelId,
  a: number
): MathResult<InverseDerivativeResult> {
  const meta = INVERSE_DERIVATIVE_MODELS[modelId];
  if (!meta) {
    return {
      ok: false,
      issues: [{ code: 'UNSUPPORTED', messageKey: 'model.unknown', details: { modelId } }],
    };
  }

  // Domain checks
  if (modelId === 'square-sqrt' && a <= 0) {
    return {
      ok: false,
      issues: [{ code: 'DOMAIN', messageKey: 'domain.squareRestricted', details: { a } }],
    };
  }
  if (modelId === 'log-diff-power' && a <= 0) {
    return {
      ok: false,
      issues: [{ code: 'DOMAIN', messageKey: 'domain.logDiffPositiveOnly', details: { a } }],
    };
  }

  const fa = evaluateF(modelId, a);
  const dfda = evaluateFPrime(modelId, a);

  if (!Number.isFinite(fa) || !Number.isFinite(dfda)) {
    return {
      ok: false,
      issues: [{ code: 'NON_FINITE', messageKey: 'calc.nonFinite', details: { a, fa, dfda } }],
    };
  }

  const b = fa;
  const finvB = evaluateFInverse(modelId, b);
  const dfinvDb = evaluateFInversePrime(modelId, b);

  const isReciprocalValid = meta.hasStandardInverse && Math.abs(dfda) > 1e-12 && Number.isFinite(dfinvDb);
  const slopesProduct = isReciprocalValid ? dfda * dfinvDb : 0;

  const tangentF: TangentLineData = {
    slope: dfda,
    intercept: fa - dfda * a,
    point: { x: a, y: fa },
    equationLatex: formatTangentEquation(dfda, { x: a, y: fa }),
  };

  const tangentFinv: TangentLineData = {
    slope: Number.isFinite(dfinvDb) ? dfinvDb : 0,
    intercept: Number.isFinite(dfinvDb) ? finvB - dfinvDb * b : 0,
    point: { x: b, y: finvB },
    equationLatex: Number.isFinite(dfinvDb) ? formatTangentEquation(dfinvDb, { x: b, y: finvB }) : 'düşey teğet',
  };

  const reflectionMidpoint: Point2D = {
    x: (a + b) / 2,
    y: (fa + finvB) / 2,
  };

  const explanationTr = meta.hasStandardInverse
    ? `f(${a.toFixed(2)}) = ${fa.toFixed(2)} noktasında eğim f'(${a.toFixed(2)}) = ${dfda.toFixed(3)}. Ters fonksiyon ise (${fa.toFixed(2)}, ${a.toFixed(2)}) noktasında (f⁻¹)'(${fa.toFixed(2)}) = ${dfinvDb.toFixed(3)} eğimine sahiptir. Eğimlerin çarpımı: ${dfda.toFixed(3)} × ${dfinvDb.toFixed(3)} = ${slopesProduct.toFixed(3)}.`
    : `x = ${a.toFixed(2)} noktasında f(x) = x^x için f(${a.toFixed(2)}) = ${fa.toFixed(3)} ve logaritmik türevle f'(${a.toFixed(2)}) = ${dfda.toFixed(3)} elde edilir.`;

  const explanationEn = meta.hasStandardInverse
    ? `At f(${a.toFixed(2)}) = ${fa.toFixed(2)}, the slope is f'(${a.toFixed(2)}) = ${dfda.toFixed(3)}. The inverse function at (${fa.toFixed(2)}, ${a.toFixed(2)}) has slope (f⁻¹)'(${fa.toFixed(2)}) = ${dfinvDb.toFixed(3)}. Product of slopes: ${dfda.toFixed(3)} × ${dfinvDb.toFixed(3)} = ${slopesProduct.toFixed(3)}.`
    : `At x = ${a.toFixed(2)}, for f(x) = x^x, f(${a.toFixed(2)}) = ${fa.toFixed(3)} and logarithmic differentiation yields f'(${a.toFixed(2)}) = ${dfda.toFixed(3)}.`;

  return {
    ok: true,
    value: {
      modelId,
      a,
      fa,
      dfda,
      b,
      finvB,
      dfinvDb,
      slopesProduct,
      isReciprocalValid,
      tangentF,
      tangentFinv,
      reflectionMidpoint,
      explanationTr,
      explanationEn,
    },
    issues: [],
  };
}

/**
 * Returns pedagogical step-by-step breakdown of logarithmic differentiation for f(x) = x^x
 */
export function getLogarithmicDiffSteps(a: number): readonly LogarithmicDiffStep[] {
  const fa = Math.pow(a, a);
  const lnA = Math.log(a);
  const dfda = fa * (lnA + 1);

  return [
    {
      stepNumber: 1,
      titleTr: 'Doğal Logaritma Alma',
      titleEn: 'Take Natural Logarithm',
      latex: 'y = x^x \\implies \\ln(y) = \\ln(x^x)',
      descriptionTr: 'Eşitliğin her iki tarafının doğal logaritması (ln) alınır. Bu sayede üs olan x çarpan olarak öne düşer.',
      descriptionEn: 'Take the natural logarithm of both sides. This brings the variable exponent down as a multiplier.',
    },
    {
      stepNumber: 2,
      titleTr: 'Logaritma Kuvvet Kuralı',
      titleEn: 'Logarithm Power Rule',
      latex: `\\ln(y) = x \\cdot \\ln(x) \\quad [\\text{Noktamızda: } \\ln(y) = ${a.toFixed(2)} \\cdot \\ln(${a.toFixed(2)}) = ${(a * lnA).toFixed(3)}]`,
      descriptionTr: 'ln(A^B) = B · ln(A) kuralı uygulanır. İfade artık çarpım türevi biçimine dönüşmüştür.',
      descriptionEn: 'Apply ln(A^B) = B · ln(A). The expression is now a standard product of two functions.',
    },
    {
      stepNumber: 3,
      titleTr: 'Kapalı Diferansiyel ve Çarpım Kuralı',
      titleEn: 'Implicit Differentiation & Product Rule',
      latex: '\\frac{d}{dx}[\\ln(y)] = \\frac{d}{dx}[x \\ln(x)] \\implies \\frac{1}{y} \\frac{dy}{dx} = 1 \\cdot \\ln(x) + x \\cdot \\frac{1}{x}',
      descriptionTr: "Sol tarafta zincir kuralıyla d/dx[ln(y)] = (1/y)(dy/dx), sağ tarafta çarpım kuralı (1 · ln x + x · 1/x = ln x + 1) uygulanır.",
      descriptionEn: 'Left side yields (1/y)(dy/dx) via chain rule; right side simplifies to ln(x) + 1 via product rule.',
    },
    {
      stepNumber: 4,
      titleTr: 'Türevi Yalnız Bırakma',
      titleEn: 'Solve for dy/dx',
      latex: `\\frac{dy}{dx} = y \\cdot (\\ln x + 1) = x^x (\\ln x + 1) \\quad [\\text{Noktamızda: } ${fa.toFixed(3)} \\cdot ${(lnA + 1).toFixed(3)} = ${dfda.toFixed(3)}]`,
      descriptionTr: "dy/dx yalnız bırakılır ve y yerine orijinal fonksiyon x^x yazılarak nihai analitik türev elde edilir.",
      descriptionEn: 'Multiply by y and substitute y = x^x to obtain the complete explicit derivative.',
    },
  ];
}

/**
 * AI Bridge: Evaluates Cross-Entropy / Log Loss gradient with respect to logit z
 * L(z) = - [ y * ln(sigma(z)) + (1 - y) * ln(1 - sigma(z)) ]
 * dL/dz = sigma(z) - y = p - y
 */
export function evaluateLogLossGradient(yTrue: number, zLogit: number): LogLossGradientResult {
  // Sigmoid activation p = 1 / (1 + e^-z)
  const p = 1 / (1 + Math.exp(-zLogit));
  const eps = 1e-15;
  const safeP = Math.max(eps, Math.min(1 - eps, p));

  // Binary cross entropy loss
  const loss = -(yTrue * Math.log(safeP) + (1 - yTrue) * Math.log(1 - safeP));

  // Derivatives
  const activationDerivative = p * (1 - p); // dp/dz
  const lossWrtProb = yTrue === 1 ? -1 / safeP : 1 / (1 - safeP); // dL/dp
  const gradient = p - yTrue; // dL/dz = (dL/dp) * (dp/dz) = p - y

  const explanationTr =
    `Logit z = ${zLogit.toFixed(2)} için sigmoid olasılığı p = ${p.toFixed(4)}. Doğru etiket y = ${yTrue}. Logaritma türevi (1/p), sigmoid türevi p(1-p) ile çarpıldığında paydadaki p sadeleşir ve gradyan tam olarak p - y = ${gradient.toFixed(4)} olur. Bu sayede doyum (vanishing gradient) engellenir.`;

  const explanationEn =
    `For logit z = ${zLogit.toFixed(2)}, sigmoid probability is p = ${p.toFixed(4)}. Ground truth y = ${yTrue}. The log derivative (1/p) cancels out the p(1-p) denominator of the sigmoid derivative, resulting in an exact linear error gradient p - y = ${gradient.toFixed(4)}, avoiding gradient saturation.`;

  return {
    logit: zLogit,
    probability: p,
    yTrue,
    loss,
    gradient,
    activationDerivative,
    lossWrtProb,
    explanationTr,
    explanationEn,
  };
}

/**
 * Generates sample points for f(x)
 */
export function generateFPoints(
  modelId: InverseDerivativeModelId,
  xMin: number,
  xMax: number,
  steps = 80
): readonly Point2D[] {
  const points: Point2D[] = [];
  const dx = (xMax - xMin) / steps;
  for (let i = 0; i <= steps; i++) {
    const x = xMin + i * dx;
    const y = evaluateF(modelId, x);
    if (Number.isFinite(y)) {
      points.push({ x, y });
    }
  }
  return points;
}

/**
 * Generates sample points for f^-1(y)
 */
export function generateFInversePoints(
  modelId: InverseDerivativeModelId,
  yMin: number,
  yMax: number,
  steps = 80
): readonly Point2D[] {
  const points: Point2D[] = [];
  const dy = (yMax - yMin) / steps;
  for (let i = 0; i <= steps; i++) {
    const y = yMin + i * dy;
    const x = evaluateFInverse(modelId, y);
    if (Number.isFinite(x)) {
      // In graph coordinates, the inverse curve has input x-axis = y and output y-axis = x
      points.push({ x: y, y: x });
    }
  }
  return points;
}
