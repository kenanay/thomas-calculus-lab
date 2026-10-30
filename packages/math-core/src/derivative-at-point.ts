/** Thomas' Calculus 13e Section 3.1: Tangents and the Derivative at a Point. */

import type {Point2D} from './index';
import type {LineEquation} from './rates-and-tangents';

export type DerivativeModelId =
  | 'quadratic'
  | 'absolute-value'
  | 'cube-root'
  | 'square-root-boundary';

export type InfiniteSlope = 'positive-infinity' | 'negative-infinity';
export type SlopeLimit = number | InfiniteSlope | null;
export type DerivativeClassification =
  | 'finite'
  | 'corner'
  | 'vertical-tangent'
  | 'domain-boundary'
  | 'undefined-domain';

type DerivativeProfile = Readonly<{
  classification: DerivativeClassification;
  leftSlope: SlopeLimit;
  rightSlope: SlopeLimit;
  derivative: number | null;
}>;

export type DerivativeModelInfo = Readonly<{
  id: DerivativeModelId;
  nameTr: string;
  nameEn: string;
  formulaLatex: string;
  defaultA: number;
  defaultH: number;
  aRange: readonly [number, number];
  xRange: readonly [number, number];
  yRange: readonly [number, number];
  fn: (x: number) => number | null;
  profile: (a: number) => DerivativeProfile;
}>;

const ZERO_TOLERANCE = 1e-12;

export const DERIVATIVE_AT_POINT_CATALOG: Readonly<
  Record<DerivativeModelId, DerivativeModelInfo>
> = {
  quadratic: {
    id: 'quadratic',
    nameTr: 'Düzgün Parabol: f(x)=x²',
    nameEn: 'Smooth Parabola: f(x)=x²',
    formulaLatex: 'f(x)=x^2',
    defaultA: 1,
    defaultH: 0.5,
    aRange: [-2, 2],
    xRange: [-3, 3],
    yRange: [-1, 9],
    fn: (x) => x * x,
    profile: (a) => ({
      classification: 'finite',
      leftSlope: 2 * a,
      rightSlope: 2 * a,
      derivative: 2 * a
    })
  },
  'absolute-value': {
    id: 'absolute-value',
    nameTr: 'Köşe: f(x)=|x|',
    nameEn: 'Corner: f(x)=|x|',
    formulaLatex: 'f(x)=|x|',
    defaultA: 0,
    defaultH: 0.5,
    aRange: [-1.5, 1.5],
    xRange: [-3, 3],
    yRange: [-1, 3.5],
    fn: (x) => Math.abs(x),
    profile: (a) => Math.abs(a) <= ZERO_TOLERANCE
      ? {classification: 'corner', leftSlope: -1, rightSlope: 1, derivative: null}
      : {
          classification: 'finite',
          leftSlope: a < 0 ? -1 : 1,
          rightSlope: a < 0 ? -1 : 1,
          derivative: a < 0 ? -1 : 1
        }
  },
  'cube-root': {
    id: 'cube-root',
    nameTr: 'Dik Teğet: f(x)=∛x',
    nameEn: 'Vertical Tangent: f(x)=∛x',
    formulaLatex: 'f(x)=\\sqrt[3]{x}',
    defaultA: 0,
    defaultH: 0.25,
    aRange: [-1, 1],
    xRange: [-3, 3],
    yRange: [-2, 2],
    fn: (x) => Math.cbrt(x),
    profile: (a) => Math.abs(a) <= ZERO_TOLERANCE
      ? {
          classification: 'vertical-tangent',
          leftSlope: 'positive-infinity',
          rightSlope: 'positive-infinity',
          derivative: null
        }
      : {
          classification: 'finite',
          leftSlope: 1 / (3 * Math.cbrt(a) ** 2),
          rightSlope: 1 / (3 * Math.cbrt(a) ** 2),
          derivative: 1 / (3 * Math.cbrt(a) ** 2)
        }
  },
  'square-root-boundary': {
    id: 'square-root-boundary',
    nameTr: 'Tanım Kümesi Sınırı: f(x)=√x',
    nameEn: 'Domain Boundary: f(x)=√x',
    formulaLatex: 'f(x)=\\sqrt{x},\\;x\\ge 0',
    defaultA: 0,
    defaultH: 0.25,
    aRange: [0, 2],
    xRange: [-1, 4],
    yRange: [-0.5, 2.5],
    fn: (x) => x < 0 ? null : Math.sqrt(x),
    profile: (a) => {
      if (a < 0) {
        return {classification: 'undefined-domain', leftSlope: null, rightSlope: null, derivative: null};
      }
      if (Math.abs(a) <= ZERO_TOLERANCE) {
        return {
          classification: 'domain-boundary',
          leftSlope: null,
          rightSlope: 'positive-infinity',
          derivative: null
        };
      }
      const derivative = 1 / (2 * Math.sqrt(a));
      return {classification: 'finite', leftSlope: derivative, rightSlope: derivative, derivative};
    }
  }
};

export type DifferenceQuotientStatus = 'finite' | 'outside-domain' | 'singular';

export type DifferenceQuotientSample = Readonly<{
  direction: 'left' | 'right';
  h: number;
  x: number;
  y: number | null;
  deltaY: number | null;
  slope: number | null;
  status: DifferenceQuotientStatus;
}>;

export type DerivativeApproachRow = Readonly<{
  h: number;
  left: DifferenceQuotientSample;
  right: DifferenceQuotientSample;
}>;

export type DerivativeAtPointResult = Readonly<{
  modelId: DerivativeModelId;
  a: number;
  h: number;
  point: Point2D | null;
  left: DifferenceQuotientSample;
  right: DifferenceQuotientSample;
  approachRows: readonly DerivativeApproachRow[];
  classification: DerivativeClassification;
  analyticLeftSlope: SlopeLimit;
  analyticRightSlope: SlopeLimit;
  derivative: number | null;
  tangentLine: LineEquation | null;
  verticalTangentX: number | null;
}>;

function quotientSample(
  info: DerivativeModelInfo,
  a: number,
  yA: number | null,
  hMagnitude: number,
  direction: 'left' | 'right'
): DifferenceQuotientSample {
  const signedH = direction === 'left' ? -hMagnitude : hMagnitude;
  if (hMagnitude <= ZERO_TOLERANCE) {
    return {direction, h: signedH, x: a, y: yA, deltaY: 0, slope: null, status: 'singular'};
  }
  if (yA === null) {
    return {direction, h: signedH, x: a + signedH, y: null, deltaY: null, slope: null, status: 'outside-domain'};
  }
  const x = a + signedH;
  const y = info.fn(x);
  if (y === null || !Number.isFinite(y)) {
    return {direction, h: signedH, x, y: null, deltaY: null, slope: null, status: 'outside-domain'};
  }
  const deltaY = y - yA;
  return {direction, h: signedH, x, y, deltaY, slope: deltaY / signedH, status: 'finite'};
}

export function evaluateDerivativeAtPoint(
  modelId: DerivativeModelId,
  a: number,
  h: number
): DerivativeAtPointResult {
  if (!Number.isFinite(a) || !Number.isFinite(h)) {
    throw new RangeError('Point and step must be finite numbers.');
  }
  if (h < 0) {
    throw new RangeError('Step magnitude h must be non-negative.');
  }
  const info = DERIVATIVE_AT_POINT_CATALOG[modelId];
  const yA = info.fn(a);
  const profile = info.profile(a);
  const point = yA === null || !Number.isFinite(yA) ? null : {x: a, y: yA};
  const left = quotientSample(info, a, yA, h, 'left');
  const right = quotientSample(info, a, yA, h, 'right');
  const rowSteps = [...new Set([h, 1, 0.5, 0.1, 0.01, 0.001])].sort((x, y) => y - x);
  const approachRows = rowSteps.map((step) => ({
    h: step,
    left: quotientSample(info, a, yA, step, 'left'),
    right: quotientSample(info, a, yA, step, 'right')
  }));

  const tangentLine = point !== null && profile.derivative !== null
    ? {m: profile.derivative, b: point.y - profile.derivative * a}
    : null;

  return {
    modelId,
    a,
    h,
    point,
    left,
    right,
    approachRows,
    classification: profile.classification,
    analyticLeftSlope: profile.leftSlope,
    analyticRightSlope: profile.rightSlope,
    derivative: profile.derivative,
    tangentLine,
    verticalTangentX: profile.classification === 'vertical-tangent' ? a : null
  };
}

export function sampleDerivativeCurve(
  modelId: DerivativeModelId,
  sampleCount = 180
): readonly (Point2D | null)[] {
  if (!Number.isInteger(sampleCount) || sampleCount < 2) {
    throw new RangeError('Sample count must be an integer of at least 2.');
  }
  const info = DERIVATIVE_AT_POINT_CATALOG[modelId];
  const [xMin, xMax] = info.xRange;
  const step = (xMax - xMin) / (sampleCount - 1);
  return Array.from({length: sampleCount}, (_, index) => {
    const x = xMin + index * step;
    const y = info.fn(x);
    return y === null || !Number.isFinite(y) ? null : {x, y};
  });
}

export type LossGradientResult = Readonly<{
  weight: number;
  learningRate: number;
  loss: number;
  gradient: number;
  nextWeight: number;
  nextLoss: number;
  decreasesLoss: boolean;
}>;

/** KÖPRÜ: L(w)=(w-3)^2+1 and one gradient-descent step. */
export function evaluateSingleParameterLoss(weight: number, learningRate: number): LossGradientResult {
  if (!Number.isFinite(weight) || !Number.isFinite(learningRate) || learningRate < 0) {
    throw new RangeError('Weight must be finite and learning rate must be finite and non-negative.');
  }
  const loss = (weight - 3) ** 2 + 1;
  const gradient = 2 * (weight - 3);
  const nextWeight = weight - learningRate * gradient;
  const nextLoss = (nextWeight - 3) ** 2 + 1;
  return {weight, learningRate, loss, gradient, nextWeight, nextLoss, decreasesLoss: nextLoss <= loss};
}
