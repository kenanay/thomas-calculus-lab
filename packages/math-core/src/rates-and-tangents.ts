/**
 * Thomas' Calculus 13e Chapter 2.1
 * Rates of Change and Tangents to Curves (Değişim Oranları ve Eğrilere Teğetler)
 *
 * Core mathematical engine for:
 * - Average rate of change (fark bölümü) & Secant line slope
 * - Limit process as h -> 0 towards the tangent line slope
 * - Free fall Galileo model s(t) = 4.9 t^2 (instantaneous velocity at t=2 is 19.6 m/s)
 * - Finite differences (Forward vs Central Difference) and floating-point cancellation limits
 */

export type RatesCurveId =
  | 'parabola'
  | 'free-fall'
  | 'cubic'
  | 'sine'
  | 'reciprocal';

import type {Point2D} from './index';

export type LineEquation = Readonly<{
  m: number;
  b: number; // y = mx + b
}>;

export type RatesCurveInfo = Readonly<{
  id: RatesCurveId;
  nameTr: string;
  nameEn: string;
  formulaLatex: string;
  derivativeLatex: string;
  defaultX0: number;
  defaultH: number;
  xRange: readonly [number, number];
  yRange: readonly [number, number];
  unitTr?: string;
  unitEn?: string;
  fn: (x: number) => number | null;
  derivative: (x: number) => number | null;
}>;

export const RATES_CATALOG: Readonly<Record<RatesCurveId, RatesCurveInfo>> = {
  parabola: {
    id: 'parabola',
    nameTr: 'Parabol: f(x) = x²',
    nameEn: 'Parabola: f(x) = x²',
    formulaLatex: 'f(x) = x^2',
    derivativeLatex: "f'(x) = 2x",
    defaultX0: 1.0,
    defaultH: 1.0,
    xRange: [-3.0, 3.0],
    yRange: [-1.0, 9.0],
    fn: (x: number) => x * x,
    derivative: (x: number) => 2 * x
  },
  'free-fall': {
    id: 'free-fall',
    nameTr: 'Serbest Düşme: s(t) = 4.9t² (m)',
    nameEn: 'Free Fall: s(t) = 4.9t² (m)',
    formulaLatex: 's(t) = 4.9t^2',
    derivativeLatex: 'v(t) = 9.8t \\text{ m/s}',
    defaultX0: 2.0,
    defaultH: 1.0,
    xRange: [0.0, 4.0],
    yRange: [0.0, 50.0],
    unitTr: 'm/s',
    unitEn: 'm/s',
    fn: (t: number) => (t < 0 ? null : 4.9 * t * t),
    derivative: (t: number) => (t < 0 ? null : 9.8 * t)
  },
  cubic: {
    id: 'cubic',
    nameTr: 'Kübik Polinom: f(x) = x³ - x',
    nameEn: 'Cubic Polynomial: f(x) = x³ - x',
    formulaLatex: 'f(x) = x^3 - x',
    derivativeLatex: "f'(x) = 3x^2 - 1",
    defaultX0: 1.0,
    defaultH: 0.8,
    xRange: [-2.5, 2.5],
    yRange: [-4.0, 6.0],
    fn: (x: number) => x * x * x - x,
    derivative: (x: number) => 3 * x * x - 1
  },
  sine: {
    id: 'sine',
    nameTr: 'Sinüs Dalgası: f(x) = sin(x)',
    nameEn: 'Sine Wave: f(x) = sin(x)',
    formulaLatex: 'f(x) = \\sin(x)',
    derivativeLatex: "f'(x) = \\cos(x)",
    defaultX0: 0.0,
    defaultH: 1.0,
    xRange: [-3.5, 3.5],
    yRange: [-1.5, 1.5],
    fn: (x: number) => Math.sin(x),
    derivative: (x: number) => Math.cos(x)
  },
  reciprocal: {
    id: 'reciprocal',
    nameTr: 'Ters Fonksiyon: f(x) = 1/x',
    nameEn: 'Reciprocal Function: f(x) = 1/x',
    formulaLatex: 'f(x) = \\frac{1}{x}',
    derivativeLatex: "f'(x) = -\\frac{1}{x^2}",
    defaultX0: 1.0,
    defaultH: 0.5,
    xRange: [-3.0, 3.0],
    yRange: [-4.0, 4.0],
    fn: (x: number) => (Math.abs(x) < 1e-9 ? null : 1 / x),
    derivative: (x: number) => (Math.abs(x) < 1e-9 ? null : -1 / (x * x))
  }
};

export type SecantTangentState = Readonly<{
  curveId: RatesCurveId;
  x0: number;
  h: number;
  p: Point2D;
  q: Point2D | null;
  secantSlope: number | null;
  tangentSlope: number;
  secantLine: LineEquation | null;
  tangentLine: LineEquation;
  error: number | null;
  deltaX: number;
  deltaY: number | null;
  isSingular: boolean; // h == 0
  explanationTr: string;
  explanationEn: string;
}>;

/**
 * Calculates secant slope and analytical tangent slope for a given function, pivot x0, and step h.
 */
export function computeSecantTangentState(
  curveId: RatesCurveId,
  x0: number,
  h: number
): SecantTangentState {
  const info = RATES_CATALOG[curveId];
  const y0 = info.fn(x0);
  const mTan = info.derivative(x0);

  if (y0 === null || mTan === null || !Number.isFinite(y0) || !Number.isFinite(mTan)) {
    throw new Error(`x0 = ${x0} is outside the domain of ${curveId}`);
  }

  const p: Point2D = {x: x0, y: y0};
  const tangentLine: LineEquation = {
    m: mTan,
    b: y0 - mTan * x0
  };

  const isSingular = Math.abs(h) < 1e-12;

  if (isSingular) {
    return {
      curveId,
      x0,
      h: 0,
      p,
      q: null,
      secantSlope: null,
      tangentSlope: mTan,
      secantLine: null,
      tangentLine,
      error: null,
      deltaX: 0,
      deltaY: 0,
      isSingular: true,
      explanationTr:
        'h = 0 iken fark bölümü (0/0) belirsizliğidir. Sekant doğrusu tek bir noktada tanımsız kalır; ancak analitik limit tam olarak teğet doğrusudur.',
      explanationEn:
        'When h = 0, the difference quotient is undefined (0/0 indeterminate form). The secant line collapses; the analytical limit equals the tangent line.'
    };
  }

  const x1 = x0 + h;
  const y1 = info.fn(x1);

  if (y1 === null || !Number.isFinite(y1)) {
    return {
      curveId,
      x0,
      h,
      p,
      q: null,
      secantSlope: null,
      tangentSlope: mTan,
      secantLine: null,
      tangentLine,
      error: null,
      deltaX: h,
      deltaY: null,
      isSingular: false,
      explanationTr: `x₀ + h = ${x1.toFixed(3)} tanım kümesi dışındadır.`,
      explanationEn: `x₀ + h = ${x1.toFixed(3)} is outside the domain.`
    };
  }

  const q: Point2D = {x: x1, y: y1};
  const deltaY = y1 - y0;
  const mSec = deltaY / h;
  const error = Math.abs(mSec - mTan);

  const secantLine: LineEquation = {
    m: mSec,
    b: y0 - mSec * x0
  };

  const explanationTr = `Δx = ${h.toFixed(3)}, Δy = ${deltaY.toFixed(3)} → Sekant Eğimi m_sec = ${mSec.toFixed(4)}. Teğet eğimine (${mTan.toFixed(4)}) fark: ${error.toFixed(4)}.`;
  const explanationEn = `Δx = ${h.toFixed(3)}, Δy = ${deltaY.toFixed(3)} → Secant Slope m_sec = ${mSec.toFixed(4)}. Difference from tangent (${mTan.toFixed(4)}): ${error.toFixed(4)}.`;

  return {
    curveId,
    x0,
    h,
    p,
    q,
    secantSlope: mSec,
    tangentSlope: mTan,
    secantLine,
    tangentLine,
    error,
    deltaX: h,
    deltaY,
    isSingular: false,
    explanationTr,
    explanationEn
  };
}

export type FiniteDifferenceResult = Readonly<{
  h: number;
  forwardSlope: number;
  centralSlope: number;
  analyticSlope: number;
  forwardError: number;
  centralError: number;
  isCatastrophicCancellation: boolean;
  explanationTr: string;
  explanationEn: string;
}>;

/**
 * Compares forward difference (O(h)) with central difference (O(h^2))
 * and simulates float catastrophic cancellation when h < 1e-14.
 */
export function computeFiniteDifferences(
  curveId: RatesCurveId,
  x0: number,
  h: number
): FiniteDifferenceResult {
  const info = RATES_CATALOG[curveId];
  const y0 = info.fn(x0);
  const mTan = info.derivative(x0);

  if (y0 === null || mTan === null) {
    throw new Error(`x0 = ${x0} invalid for ${curveId}`);
  }

  const yForward = info.fn(x0 + h);
  const yBackward = info.fn(x0 - h);

  if (yForward === null || yBackward === null) {
    throw new Error(`Domain error around x0 = ${x0} with h = ${h}`);
  }

  const forwardSlope = (yForward - y0) / h;
  const centralSlope = (yForward - yBackward) / (2 * h);

  const forwardError = Math.abs(forwardSlope - mTan);
  const centralError = Math.abs(centralSlope - mTan);

  const isCatastrophicCancellation = Math.abs(h) < 1e-14;

  const explanationTr = isCatastrophicCancellation
    ? 'DİKKAT: h makine hassasiyetinin altına indiğinde (h < 10⁻¹⁴) 64-bit float çıkarma iptal hatası (catastrophic cancellation) oluşur ve sayısal türev çöker!'
    : `Merkezi fark formülü O(h²) hataya sahip olduğundan ileri farktan O(h) kat kat daha hızlı ve hassas biçimde teğete (${mTan.toFixed(4)}) yakınsar.`;

  const explanationEn = isCatastrophicCancellation
    ? 'WARNING: When h drops below machine precision (h < 10⁻¹⁴), floating-point catastrophic cancellation ruins the numerical gradient!'
    : `Central difference achieves O(h²) error convergence, significantly outperforming forward difference O(h) in approximating the tangent slope (${mTan.toFixed(4)}).`;

  return {
    h,
    forwardSlope,
    centralSlope,
    analyticSlope: mTan,
    forwardError,
    centralError,
    isCatastrophicCancellation,
    explanationTr,
    explanationEn
  };
}

/**
 * Samples smooth curve points for 2D graphing.
 */
export function sampleRatesCurvePoints(
  curveId: RatesCurveId,
  xMin: number,
  xMax: number,
  samples: number = 120
): readonly Point2D[] {
  const info = RATES_CATALOG[curveId];
  const step = (xMax - xMin) / (samples - 1);
  const points: Point2D[] = [];

  for (let i = 0; i < samples; i++) {
    const x = xMin + i * step;
    const y = info.fn(x);
    if (y !== null && Number.isFinite(y)) {
      points.push({x, y});
    }
  }

  return points;
}
