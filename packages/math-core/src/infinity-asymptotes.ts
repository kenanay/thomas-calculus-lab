/**
 * Thomas' Calculus 13e Section 2.6
 * Limits Involving Infinity; Asymptotes of Graphs.
 */

import type {Point2D} from './index';

export type InfinityAsymptoteModelId =
  | 'shifted-reciprocal'
  | 'equal-degree-rational'
  | 'lower-degree-rational'
  | 'slant-rational';

export type InfiniteDirection = 'positive-infinity' | 'negative-infinity';

export type EndAsymptote =
  | Readonly<{kind: 'horizontal'; value: number}>
  | Readonly<{kind: 'oblique'; slope: number; intercept: number}>;

export type InfinityAsymptoteModel = Readonly<{
  id: InfinityAsymptoteModelId;
  nameTr: string;
  nameEn: string;
  formulaLatex: string;
  xRange: readonly [number, number];
  yRange: readonly [number, number];
  verticalAsymptote: number | null;
  verticalLeftDirection: InfiniteDirection | null;
  verticalRightDirection: InfiniteDirection | null;
  endAsymptote: EndAsymptote;
  fn: (x: number) => number | null;
}>;

export const INFINITY_ASYMPTOTE_CATALOG: Readonly<
  Record<InfinityAsymptoteModelId, InfinityAsymptoteModel>
> = {
  'shifted-reciprocal': {
    id: 'shifted-reciprocal',
    nameTr: 'Kaydırılmış Karşıt: y = 1 + 1/(x - 2)',
    nameEn: 'Shifted Reciprocal: y = 1 + 1/(x - 2)',
    formulaLatex: 'f(x)=1+\\frac{1}{x-2}',
    xRange: [-8, 8],
    yRange: [-6, 8],
    verticalAsymptote: 2,
    verticalLeftDirection: 'negative-infinity',
    verticalRightDirection: 'positive-infinity',
    endAsymptote: {kind: 'horizontal', value: 1},
    fn: (x) => (Math.abs(x - 2) < 1e-12 ? null : 1 + 1 / (x - 2))
  },
  'equal-degree-rational': {
    id: 'equal-degree-rational',
    nameTr: 'Eşit Dereceler: (3x² + 2x - 1)/(x² + 1)',
    nameEn: 'Equal Degrees: (3x² + 2x - 1)/(x² + 1)',
    formulaLatex: 'f(x)=\\frac{3x^2+2x-1}{x^2+1}',
    xRange: [-8, 8],
    yRange: [-2, 5],
    verticalAsymptote: null,
    verticalLeftDirection: null,
    verticalRightDirection: null,
    endAsymptote: {kind: 'horizontal', value: 3},
    fn: (x) => (3 * x * x + 2 * x - 1) / (x * x + 1)
  },
  'lower-degree-rational': {
    id: 'lower-degree-rational',
    nameTr: 'Pay Derecesi Küçük: (2x + 1)/(x² + 1)',
    nameEn: 'Lower Numerator Degree: (2x + 1)/(x² + 1)',
    formulaLatex: 'f(x)=\\frac{2x+1}{x^2+1}',
    xRange: [-8, 8],
    yRange: [-2, 2],
    verticalAsymptote: null,
    verticalLeftDirection: null,
    verticalRightDirection: null,
    endAsymptote: {kind: 'horizontal', value: 0},
    fn: (x) => (2 * x + 1) / (x * x + 1)
  },
  'slant-rational': {
    id: 'slant-rational',
    nameTr: 'Eğik Asimptot: (x² - 3)/(2x - 4)',
    nameEn: 'Slant Asymptote: (x² - 3)/(2x - 4)',
    formulaLatex: 'f(x)=\\frac{x^2-3}{2x-4}=\\frac{x}{2}+1+\\frac{1}{2x-4}',
    xRange: [-8, 8],
    yRange: [-6, 8],
    verticalAsymptote: 2,
    verticalLeftDirection: 'negative-infinity',
    verticalRightDirection: 'positive-infinity',
    endAsymptote: {kind: 'oblique', slope: 0.5, intercept: 1},
    fn: (x) => (Math.abs(x - 2) < 1e-12 ? null : (x * x - 3) / (2 * x - 4))
  }
};

export type EndBehaviorSample = Readonly<{
  x: number;
  functionValue: number;
  asymptoteValue: number;
  absoluteError: number;
}>;

export type InfinityAsymptoteEvaluation = Readonly<{
  modelId: InfinityAsymptoteModelId;
  magnitude: number;
  negative: EndBehaviorSample;
  positive: EndBehaviorSample;
  endAsymptote: EndAsymptote;
}>;

function asymptoteValueAt(asymptote: EndAsymptote, x: number): number {
  return asymptote.kind === 'horizontal'
    ? asymptote.value
    : asymptote.slope * x + asymptote.intercept;
}

function endBehaviorSample(model: InfinityAsymptoteModel, x: number): EndBehaviorSample {
  const functionValue = model.fn(x);
  if (functionValue === null || !Number.isFinite(functionValue)) {
    throw new RangeError('Selected magnitude lands outside the finite domain.');
  }
  const asymptoteValue = asymptoteValueAt(model.endAsymptote, x);
  return {
    x,
    functionValue,
    asymptoteValue,
    absoluteError: Math.abs(functionValue - asymptoteValue)
  };
}

export function evaluateInfinityAsymptotes(
  modelId: InfinityAsymptoteModelId,
  magnitude: number
): InfinityAsymptoteEvaluation {
  if (!Number.isFinite(magnitude) || magnitude <= 0) {
    throw new RangeError('Magnitude must be a positive finite number.');
  }
  const model = INFINITY_ASYMPTOTE_CATALOG[modelId];
  return {
    modelId,
    magnitude,
    negative: endBehaviorSample(model, -magnitude),
    positive: endBehaviorSample(model, magnitude),
    endAsymptote: model.endAsymptote
  };
}

export type VerticalAsymptoteEvaluation = Readonly<{
  asymptoteX: number;
  distance: number;
  leftX: number;
  leftValue: number;
  leftDirection: InfiniteDirection;
  rightX: number;
  rightValue: number;
  rightDirection: InfiniteDirection;
}>;

export function evaluateVerticalAsymptote(
  modelId: InfinityAsymptoteModelId,
  distance: number
): VerticalAsymptoteEvaluation | null {
  if (!Number.isFinite(distance) || distance <= 0) {
    throw new RangeError('Distance must be a positive finite number.');
  }
  const model = INFINITY_ASYMPTOTE_CATALOG[modelId];
  const c = model.verticalAsymptote;
  if (
    c === null ||
    model.verticalLeftDirection === null ||
    model.verticalRightDirection === null
  ) {
    return null;
  }
  const leftX = c - distance;
  const rightX = c + distance;
  const leftValue = model.fn(leftX);
  const rightValue = model.fn(rightX);
  if (leftValue === null || rightValue === null) {
    throw new RangeError('Distance is too small for a finite probe.');
  }
  return {
    asymptoteX: c,
    distance,
    leftX,
    leftValue,
    leftDirection: model.verticalLeftDirection,
    rightX,
    rightValue,
    rightDirection: model.verticalRightDirection
  };
}

export function sampleInfinityAsymptoteCurve(
  modelId: InfinityAsymptoteModelId,
  xMin: number,
  xMax: number,
  sampleCount = 240,
  yClip = 12
): readonly (Point2D | null)[] {
  if (
    !Number.isFinite(xMin) ||
    !Number.isFinite(xMax) ||
    xMax <= xMin ||
    !Number.isInteger(sampleCount) ||
    sampleCount < 2 ||
    !Number.isFinite(yClip) ||
    yClip <= 0
  ) {
    throw new RangeError('Invalid curve sampling parameters.');
  }
  const model = INFINITY_ASYMPTOTE_CATALOG[modelId];
  const step = (xMax - xMin) / (sampleCount - 1);
  return Array.from({length: sampleCount}, (_, index) => {
    const x = xMin + index * step;
    if (model.verticalAsymptote !== null && Math.abs(x - model.verticalAsymptote) <= step * 0.75) {
      return null;
    }
    const y = model.fn(x);
    return y === null || !Number.isFinite(y) || Math.abs(y) > yClip ? null : {x, y};
  });
}

export type StableNormalizationResult = Readonly<{
  logits: readonly number[];
  maxLogit: number;
  shiftedLogits: readonly number[];
  shiftedExponentials: readonly number[];
  denominator: number;
  probabilities: readonly number[];
  probabilitySum: number;
  naiveCalculationIsFinite: boolean;
}>;

/** Max-shifted Softmax: exp(z_i - max(z)) / sum_j exp(z_j - max(z)). */
export function evaluateStableNormalization(logits: readonly number[]): StableNormalizationResult {
  if (logits.length === 0 || logits.some((value) => !Number.isFinite(value))) {
    throw new RangeError('Logits must be a non-empty list of finite numbers.');
  }
  const maxLogit = Math.max(...logits);
  const shiftedLogits = logits.map((value) => value - maxLogit);
  const shiftedExponentials = shiftedLogits.map((value) => Math.exp(value));
  const denominator = shiftedExponentials.reduce((sum, value) => sum + value, 0);
  const probabilities = shiftedExponentials.map((value) => value / denominator);
  const probabilitySum = probabilities.reduce((sum, value) => sum + value, 0);

  const naiveExponentials = logits.map((value) => Math.exp(value));
  const naiveDenominator = naiveExponentials.reduce((sum, value) => sum + value, 0);
  const naiveCalculationIsFinite =
    Number.isFinite(naiveDenominator) && naiveExponentials.every(Number.isFinite);

  return {
    logits: [...logits],
    maxLogit,
    shiftedLogits,
    shiftedExponentials,
    denominator,
    probabilities,
    probabilitySum,
    naiveCalculationIsFinite
  };
}
