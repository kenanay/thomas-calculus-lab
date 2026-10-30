import type {MathIssue, MathResult, Point2D} from './index';

export type FunctionId =
  | 'square'
  | 'square-root'
  | 'reciprocal'
  | 'semi-circle'
  | 'relu'
  | 'sigmoid';

export type RelationId = FunctionId | 'circle';

export type DomainInterval = Readonly<{
  min: number;
  max: number;
  minInclusive: boolean;
  maxInclusive: boolean;
  isDiscontinuousAtZero?: boolean;
}>;

export type FunctionMeta = Readonly<{
  id: RelationId;
  formulaLatex: string;
  isFunction: boolean;
  domainInterval: DomainInterval;
  rangeDescription: Readonly<{tr: string; en: string}>;
  domainDescription: Readonly<{tr: string; en: string}>;
  sourceSection: string;
  sourceType: 'thomas' | 'ai-bridge';
}>;

export type EvaluationOutput = Readonly<{
  id: RelationId;
  inputX: number;
  isInsideDomain: boolean;
  outputsY: readonly number[];
  isFunction: boolean;
  intersections: readonly Point2D[];
  noteKey?: string;
}>;

export type PlotPoint = Readonly<{x: number; y: number}>;
export type PlotSegment = readonly PlotPoint[];

export const FUNCTION_CATALOG: Readonly<Record<RelationId, FunctionMeta>> = {
  square: {
    id: 'square',
    formulaLatex: 'f(x) = x^2',
    isFunction: true,
    domainInterval: {min: -Infinity, max: Infinity, minInclusive: false, maxInclusive: false},
    domainDescription: {tr: '(-∞, ∞)', en: '(-∞, ∞)'},
    rangeDescription: {tr: '[0, ∞)', en: '[0, ∞)'},
    sourceSection: 'Thomas §1.1',
    sourceType: 'thomas'
  },
  'square-root': {
    id: 'square-root',
    formulaLatex: 'f(x) = \\sqrt{x}',
    isFunction: true,
    domainInterval: {min: 0, max: Infinity, minInclusive: true, maxInclusive: false},
    domainDescription: {tr: '[0, ∞)', en: '[0, ∞)'},
    rangeDescription: {tr: '[0, ∞)', en: '[0, ∞)'},
    sourceSection: 'Thomas §1.1',
    sourceType: 'thomas'
  },
  reciprocal: {
    id: 'reciprocal',
    formulaLatex: 'f(x) = \\frac{1}{x}',
    isFunction: true,
    domainInterval: {
      min: -Infinity,
      max: Infinity,
      minInclusive: false,
      maxInclusive: false,
      isDiscontinuousAtZero: true
    },
    domainDescription: {tr: '(-∞, 0) ∪ (0, ∞)', en: '(-∞, 0) ∪ (0, ∞)'},
    rangeDescription: {tr: '(-∞, 0) ∪ (0, ∞)', en: '(-∞, 0) ∪ (0, ∞)'},
    sourceSection: 'Thomas §1.1',
    sourceType: 'thomas'
  },
  'semi-circle': {
    id: 'semi-circle',
    formulaLatex: 'f(x) = \\sqrt{4 - x^2}',
    isFunction: true,
    domainInterval: {min: -2, max: 2, minInclusive: true, maxInclusive: true},
    domainDescription: {tr: '[-2, 2]', en: '[-2, 2]'},
    rangeDescription: {tr: '[0, 2]', en: '[0, 2]'},
    sourceSection: 'Thomas §1.1',
    sourceType: 'thomas'
  },
  circle: {
    id: 'circle',
    formulaLatex: 'x^2 + y^2 = 4 \\implies y = \\pm\\sqrt{4 - x^2}',
    isFunction: false,
    domainInterval: {min: -2, max: 2, minInclusive: true, maxInclusive: true},
    domainDescription: {tr: '[-2, 2]', en: '[-2, 2]'},
    rangeDescription: {tr: '[-2, 2]', en: '[-2, 2]'},
    sourceSection: 'Thomas §1.1 (Düşey Doğru Testi Karşı Örneği)',
    sourceType: 'thomas'
  },
  relu: {
    id: 'relu',
    formulaLatex: '\\text{ReLU}(x) = \\max(0, x)',
    isFunction: true,
    domainInterval: {min: -Infinity, max: Infinity, minInclusive: false, maxInclusive: false},
    domainDescription: {tr: '(-∞, ∞)', en: '(-∞, ∞)'},
    rangeDescription: {tr: '[0, ∞)', en: '[0, ∞)'},
    sourceSection: 'KÖPRÜ — AI Aktivasyon Fonksiyonu',
    sourceType: 'ai-bridge'
  },
  sigmoid: {
    id: 'sigmoid',
    formulaLatex: '\\sigma(x) = \\frac{1}{1 + e^{-x}}',
    isFunction: true,
    domainInterval: {min: -Infinity, max: Infinity, minInclusive: false, maxInclusive: false},
    domainDescription: {tr: '(-∞, ∞)', en: '(-∞, ∞)'},
    rangeDescription: {tr: '(0, 1)', en: '(0, 1)'},
    sourceSection: 'KÖPRÜ — AI Lojistik Aktivasyon',
    sourceType: 'ai-bridge'
  }
};

export function evaluateRelation(id: RelationId, x: number): MathResult<EvaluationOutput> {
  if (!Number.isFinite(x)) {
    return {
      ok: false,
      issues: [{code: 'NON_FINITE', messageKey: 'function.nonFiniteInput', details: {x}}]
    };
  }

  const meta = FUNCTION_CATALOG[id];
  if (!meta) {
    return {
      ok: false,
      issues: [{code: 'UNSUPPORTED', messageKey: 'function.unsupportedRelation', details: {id}}]
    };
  }

  // Check domain bounds
  const {min, max, minInclusive, maxInclusive, isDiscontinuousAtZero} = meta.domainInterval;
  const isTooSmall = minInclusive ? x < min : x <= min;
  const isTooLarge = maxInclusive ? x > max : x >= max;
  const isZeroDiscontinuity = Boolean(isDiscontinuousAtZero && Math.abs(x) < 1e-12);

  if (isTooSmall || isTooLarge || isZeroDiscontinuity) {
    const issue: MathIssue = {
      code: 'DOMAIN',
      messageKey: isZeroDiscontinuity ? 'function.divisionByZero' : 'function.outsideDomain',
      details: {id, x}
    };
    return {
      ok: true,
      value: {
        id,
        inputX: x,
        isInsideDomain: false,
        outputsY: [],
        isFunction: meta.isFunction,
        intersections: [],
        noteKey: issue.messageKey
      },
      issues: []
    };
  }

  let outputs: number[] = [];

  switch (id) {
    case 'square':
      outputs = [x * x];
      break;
    case 'square-root':
      outputs = [Math.sqrt(x)];
      break;
    case 'reciprocal':
      outputs = [1 / x];
      break;
    case 'semi-circle': {
      const underRoot = 4 - x * x;
      outputs = [Math.sqrt(Math.max(0, underRoot))];
      break;
    }
    case 'circle': {
      const underRoot = 4 - x * x;
      const positiveY = Math.sqrt(Math.max(0, underRoot));
      if (Math.abs(positiveY) < 1e-12) {
        outputs = [0];
      } else {
        outputs = [positiveY, -positiveY];
      }
      break;
    }
    case 'relu':
      outputs = [Math.max(0, x)];
      break;
    case 'sigmoid':
      outputs = [1 / (1 + Math.exp(-x))];
      break;
  }

  const intersections: Point2D[] = outputs.map((y) => ({x, y}));

  return {
    ok: true,
    value: {
      id,
      inputX: x,
      isInsideDomain: true,
      outputsY: outputs,
      isFunction: meta.isFunction,
      intersections
    },
    issues: []
  };
}

export function generatePlotSegments(
  id: RelationId,
  xMin = -4,
  xMax = 4,
  samples = 200
): readonly PlotSegment[] {
  const meta = FUNCTION_CATALOG[id];
  if (!meta) return [];

  const step = (xMax - xMin) / samples;

  if (id === 'circle') {
    // Circle has upper and lower arcs: x in [-2, 2]
    const clampedMin = Math.max(xMin, -2);
    const clampedMax = Math.min(xMax, 2);
    if (clampedMin > clampedMax) return [];

    const topPoints: PlotPoint[] = [];
    const bottomPoints: PlotPoint[] = [];
    const count = 100;
    const arcStep = (clampedMax - clampedMin) / count;

    for (let i = 0; i <= count; i += 1) {
      const x = clampedMin + i * arcStep;
      const under = Math.max(0, 4 - x * x);
      const y = Math.sqrt(under);
      topPoints.push({x, y});
      bottomPoints.push({x, y: -y});
    }

    return [topPoints, bottomPoints];
  }

  if (id === 'reciprocal') {
    // Two disconnected segments: left of zero, right of zero
    const leftPoints: PlotPoint[] = [];
    const rightPoints: PlotPoint[] = [];

    for (let i = 0; i <= samples; i += 1) {
      const x = xMin + i * step;
      if (x < -0.05) {
        leftPoints.push({x, y: 1 / x});
      } else if (x > 0.05) {
        rightPoints.push({x, y: 1 / x});
      }
    }

    return [leftPoints, rightPoints];
  }

  const points: PlotPoint[] = [];
  const {min, max, minInclusive, maxInclusive} = meta.domainInterval;

  for (let i = 0; i <= samples; i += 1) {
    const x = xMin + i * step;
    const isTooSmall = minInclusive ? x < min : x <= min;
    const isTooLarge = maxInclusive ? x > max : x >= max;

    if (!isTooSmall && !isTooLarge) {
      const result = evaluateRelation(id, x);
      if (result.ok && result.value.isInsideDomain && result.value.outputsY.length > 0) {
        points.push({x, y: result.value.outputsY[0]!});
      }
    }
  }

  return points.length > 0 ? [points] : [];
}
