/**
 * @file inverse-logarithm.ts
 * Pure TypeScript mathematics engine for Thomas' Calculus 13e Section 1.6:
 * "Inverse Functions and Logarithms" (Ters Fonksiyonlar ve Logaritma, s. 41).
 *
 * Covers:
 * - One-to-one (birebir) verification & Horizontal Line Test (Yatay Doğru Testi)
 * - Geometric reflection across diagonal axis y = x
 * - Inverse function pair evaluation (f and f^-1)
 * - Natural logarithm ln(x) & base-a logarithm rules
 * - AI Bridge: Binary Cross-Entropy (Log Loss) and numerical likelihood stability
 */

export type InversePairId =
  | 'exp-ln'
  | 'cube-cbrt'
  | 'square-restricted'
  | 'square-unrestricted'
  | 'exp2-log2';

export type Point2D = Readonly<{
  x: number;
  y: number;
}>;

export type ReflectionPair = Readonly<{
  original: Point2D;
  reflected: Point2D;
  midpointOnDiagonal: Point2D;
}>;

export type HorizontalLineTestResult = Readonly<{
  yLevel: number;
  intersections: readonly Point2D[];
  passesTest: boolean;
  explanationTr: string;
  explanationEn: string;
}>;

export type InversePairInfo = Readonly<{
  id: InversePairId;
  nameTr: string;
  nameEn: string;
  fLatex: string;
  fInvLatex: string;
  isOneToOne: boolean;
  domainFTr: string;
  domainFEn: string;
  rangeFTr: string;
  rangeFEn: string;
  domainFInvTr: string;
  domainFInvEn: string;
  defaultProbeX: number;
  defaultHorizontalLineY: number;
  hasInverse: boolean;
}>;

export const INVERSE_CATALOG: Readonly<Record<InversePairId, InversePairInfo>> = {
  'exp-ln': {
    id: 'exp-ln',
    nameTr: 'Doğal Üstel ve Doğal Logaritma',
    nameEn: 'Natural Exponential & Natural Logarithm',
    fLatex: 'f(x) = e^x',
    fInvLatex: 'f^{-1}(x) = \\ln(x)',
    isOneToOne: true,
    hasInverse: true,
    domainFTr: '(-∞, ∞)',
    domainFEn: '(-∞, ∞)',
    rangeFTr: '(0, ∞)',
    rangeFEn: '(0, ∞)',
    domainFInvTr: '(0, ∞)',
    domainFInvEn: '(0, ∞)',
    defaultProbeX: 1.0,
    defaultHorizontalLineY: 2.0
  },
  'cube-cbrt': {
    id: 'cube-cbrt',
    nameTr: 'Küp ve Küpkök Fonksiyonu',
    nameEn: 'Cubic & Cube Root Function',
    fLatex: 'f(x) = x^3',
    fInvLatex: 'f^{-1}(x) = \\sqrt[3]{x}',
    isOneToOne: true,
    hasInverse: true,
    domainFTr: '(-∞, ∞)',
    domainFEn: '(-∞, ∞)',
    rangeFTr: '(-∞, ∞)',
    rangeFEn: '(-∞, ∞)',
    domainFInvTr: '(-∞, ∞)',
    domainFInvEn: '(-∞, ∞)',
    defaultProbeX: 1.5,
    defaultHorizontalLineY: 2.0
  },
  'square-restricted': {
    id: 'square-restricted',
    nameTr: 'Kare (Kısıtlı Tanım Kümesi x ≥ 0)',
    nameEn: 'Square (Restricted Domain x ≥ 0)',
    fLatex: 'f(x) = x^2 \\quad (x \\ge 0)',
    fInvLatex: 'f^{-1}(x) = \\sqrt{x}',
    isOneToOne: true,
    hasInverse: true,
    domainFTr: '[0, ∞)',
    domainFEn: '[0, ∞)',
    rangeFTr: '[0, ∞)',
    rangeFEn: '[0, ∞)',
    domainFInvTr: '[0, ∞)',
    domainFInvEn: '[0, ∞)',
    defaultProbeX: 1.5,
    defaultHorizontalLineY: 2.25
  },
  'square-unrestricted': {
    id: 'square-unrestricted',
    nameTr: 'Kare (Tüm Reel Sayılar - Birebir Değil)',
    nameEn: 'Square (All Real Numbers - Not One-to-One)',
    fLatex: 'f(x) = x^2 \\quad (x \\in \\mathbb{R})',
    fInvLatex: 'Yok / Does Not Exist',
    isOneToOne: false,
    hasInverse: false,
    domainFTr: '(-∞, ∞)',
    domainFEn: '(-∞, ∞)',
    rangeFTr: '[0, ∞)',
    rangeFEn: '[0, ∞)',
    domainFInvTr: 'Tanımsız / Undefined',
    domainFInvEn: 'Undefined',
    defaultProbeX: 1.5,
    defaultHorizontalLineY: 2.25
  },
  'exp2-log2': {
    id: 'exp2-log2',
    nameTr: 'İkili Taban Üstel ve Logaritma',
    nameEn: 'Base-2 Exponential & Binary Logarithm',
    fLatex: 'f(x) = 2^x',
    fInvLatex: 'f^{-1}(x) = \\log_2(x)',
    isOneToOne: true,
    hasInverse: true,
    domainFTr: '(-∞, ∞)',
    domainFEn: '(-∞, ∞)',
    rangeFTr: '(0, ∞)',
    rangeFEn: '(0, ∞)',
    domainFInvTr: '(0, ∞)',
    domainFInvEn: '(0, ∞)',
    defaultProbeX: 1.0,
    defaultHorizontalLineY: 2.0
  }
};

/**
 * Evaluates f(x) for the selected pair.
 */
export function evaluateForwardFunction(id: InversePairId, x: number): number | null {
  switch (id) {
    case 'exp-ln':
      return Math.exp(x);
    case 'cube-cbrt':
      return x * x * x;
    case 'square-restricted':
      return x < 0 ? null : x * x;
    case 'square-unrestricted':
      return x * x;
    case 'exp2-log2':
      return Math.pow(2, x);
    default:
      return null;
  }
}

/**
 * Evaluates f^-1(x) for the selected pair (null if inverse does not exist or outside domain).
 */
export function evaluateInverseFunction(id: InversePairId, x: number): number | null {
  switch (id) {
    case 'exp-ln':
      return x <= 0 ? null : Math.log(x);
    case 'cube-cbrt':
      return Math.cbrt(x);
    case 'square-restricted':
      return x < 0 ? null : Math.sqrt(x);
    case 'square-unrestricted':
      return null; // Global inverse does not exist
    case 'exp2-log2':
      return x <= 0 ? null : Math.log2(x);
    default:
      return null;
  }
}

/**
 * Performs Horizontal Line Test at y = c:
 * Solves f(x) = c and counts real solutions.
 */
export function testHorizontalLine(id: InversePairId, yLevel: number): HorizontalLineTestResult {
  const intersections: Point2D[] = [];

  switch (id) {
    case 'exp-ln':
      if (yLevel > 0) {
        intersections.push({x: Math.log(yLevel), y: yLevel});
      }
      break;
    case 'cube-cbrt':
      intersections.push({x: Math.cbrt(yLevel), y: yLevel});
      break;
    case 'square-restricted':
      if (yLevel >= 0) {
        intersections.push({x: Math.sqrt(yLevel), y: yLevel});
      }
      break;
    case 'square-unrestricted':
      if (yLevel > 0) {
        const root = Math.sqrt(yLevel);
        intersections.push({x: -root, y: yLevel});
        intersections.push({x: root, y: yLevel});
      } else if (Math.abs(yLevel) < 1e-9) {
        intersections.push({x: 0, y: 0});
      }
      break;
    case 'exp2-log2':
      if (yLevel > 0) {
        intersections.push({x: Math.log2(yLevel), y: yLevel});
      }
      break;
  }

  const passesTest = intersections.length <= 1;

  return {
    yLevel,
    intersections,
    passesTest,
    explanationTr: passesTest
      ? `y = ${yLevel.toFixed(2)} yatay doğrusu grafiği en fazla 1 noktada (${intersections.length} kesişim) kestiğinden birebirlik korunur.`
      : `y = ${yLevel.toFixed(2)} yatay doğrusu grafiği ${intersections.length} farklı noktada kestiğinden fonksiyon birebir DEĞİLDİR ve tersi yoktur!`,
    explanationEn: passesTest
      ? `Horizontal line y = ${yLevel.toFixed(2)} intersects the graph at at most 1 point (${intersections.length} intersection), maintaining one-to-one behavior.`
      : `Horizontal line y = ${yLevel.toFixed(2)} intersects the graph at ${intersections.length} points, violating one-to-one status: inverse does NOT exist!`
  };
}

/**
 * Computes geometric reflection of point (a, b) across line y = x, which is (b, a).
 * Also returns the midpoint ((a+b)/2, (a+b)/2) that lies strictly on the diagonal.
 */
export function computePointReflection(a: number, b: number): ReflectionPair {
  const midpointCoord = (a + b) / 2;
  return {
    original: {x: a, y: b},
    reflected: {x: b, y: a},
    midpointOnDiagonal: {x: midpointCoord, y: midpointCoord}
  };
}

/**
 * Generates sample curve points for f(x) and f^-1(x).
 */
export function generatePairCurvePoints(
  id: InversePairId,
  xMin = -3,
  xMax = 3,
  numPoints = 120
): {
  fPoints: readonly Point2D[];
  fInvPoints: readonly Point2D[];
} {
  const fPoints: Point2D[] = [];
  const fInvPoints: Point2D[] = [];
  const step = (xMax - xMin) / (numPoints - 1);

  for (let i = 0; i < numPoints; i += 1) {
    const x = xMin + i * step;

    // f(x)
    const yF = evaluateForwardFunction(id, x);
    if (yF !== null && Number.isFinite(yF)) {
      fPoints.push({x, y: yF});
    }

    // f^-1(x)
    const yInv = evaluateInverseFunction(id, x);
    if (yInv !== null && Number.isFinite(yInv)) {
      fInvPoints.push({x, y: yInv});
    }
  }

  return {fPoints, fInvPoints};
}

/**
 * AI Bridge: Binary Cross-Entropy Loss computation with epsilon clipping.
 *
 * L(y, p) = - [y * ln(p) + (1 - y) * ln(1 - p)]
 *
 * Epsilon clip avoids log(0) = -Infinity.
 */
export function computeBinaryCrossEntropy(
  trueLabel: 0 | 1,
  predictedProb: number,
  eps = 1e-15
): {
  loss: number;
  clippedProb: number;
  penaltyBreakdown: string;
} {
  const clippedProb = Math.max(eps, Math.min(1 - eps, predictedProb));
  let loss = 0;
  if (trueLabel === 1) {
    loss = -Math.log(clippedProb);
  } else {
    loss = -Math.log(1 - clippedProb);
  }

  const penaltyBreakdown =
    trueLabel === 1
      ? `-ln(${clippedProb.toFixed(4)}) = ${loss.toFixed(4)}`
      : `-ln(1 - ${clippedProb.toFixed(4)}) = ${loss.toFixed(4)}`;

  return {
    loss,
    clippedProb,
    penaltyBreakdown
  };
}
