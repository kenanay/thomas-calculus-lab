export type MultivariableModelId =
  | 'thomas-paraboloid-dome'
  | 'hemisphere-domain-disk'
  | 'hyperbolic-saddle-loss'
  | 'logarithmic-open-halfplane';

export type DomainPointStatus = 'interior' | 'boundary' | 'outside';
export type DomainTopologyKind =
  | 'open-unbounded'
  | 'closed-bounded'
  | 'open-exterior-unbounded';

export interface MultivariableModelSpec {
  readonly id: MultivariableModelId;
  readonly formulaLatex: string;
  readonly domainRangeLatex: string;
  readonly topologyKind: DomainTopologyKind;
  readonly minCoord: number;
  readonly maxCoord: number;
  readonly stepCoord: number;
  readonly defaultX: number;
  readonly defaultY: number;
  readonly contourLevels: readonly number[];
  readonly zDisplayMin: number;
  readonly zDisplayMax: number;
}

export interface MultivariableSampleRow {
  readonly x: number;
  readonly y: number;
  readonly radius: number;
  readonly zValue: number | null;
  readonly inDomain: boolean;
  readonly pointStatus: DomainPointStatus;
  readonly boundaryMargin: number | null;
}

export interface MultivariableEvaluationInput {
  readonly modelId: MultivariableModelId;
  readonly x: number;
  readonly y: number;
}

export interface MultivariableEvaluationResult {
  readonly modelId: MultivariableModelId;
  readonly formulaLatex: string;
  readonly domainRangeLatex: string;
  readonly topologyKind: DomainTopologyKind;
  readonly x: number;
  readonly y: number;
  readonly radius: number;
  readonly zValue: number | null;
  readonly inDomain: boolean;
  readonly pointStatus: DomainPointStatus;
  readonly boundaryMargin: number | null;
  readonly levelCurveRadius: number | null;
  readonly activeContourLevel: number | null;
  readonly samples: readonly MultivariableSampleRow[];
}

const MULTIVARIABLE_MODELS: Record<
  MultivariableModelId,
  MultivariableModelSpec
> = {
  'thomas-paraboloid-dome': {
    id: 'thomas-paraboloid-dome',
    formulaLatex:
      'z = f(x, y) = 100 - x^2 - y^2 \\qquad (\\text{Thomas 14.1 Ex. 4})',
    domainRangeLatex:
      '\\text{Dom}(f) = \\mathbb{R}^2 \\text{ (open, unbounded)}, \\quad \\text{Range}(f) = (-\\infty, 100]',
    topologyKind: 'open-unbounded',
    minCoord: -8,
    maxCoord: 8,
    stepCoord: 0.5,
    defaultX: 3.0,
    defaultY: 4.0,
    contourLevels: [0, 25, 50, 75, 91],
    zDisplayMin: -28,
    zDisplayMax: 100
  },
  'hemisphere-domain-disk': {
    id: 'hemisphere-domain-disk',
    formulaLatex: 'z = f(x, y) = \\sqrt{25 - x^2 - y^2}',
    domainRangeLatex:
      '\\text{Dom}(f) = \\{(x,y): x^2 + y^2 \\le 25\\} \\text{ (closed, bounded)}, \\quad \\text{Range}(f) = [0, 5]',
    topologyKind: 'closed-bounded',
    minCoord: -6,
    maxCoord: 6,
    stepCoord: 0.5,
    defaultX: 3.0,
    defaultY: 0.0,
    contourLevels: [0, 2, 3, 4, 4.75],
    zDisplayMin: 0,
    zDisplayMax: 5
  },
  'hyperbolic-saddle-loss': {
    id: 'hyperbolic-saddle-loss',
    formulaLatex: 'z = f(x, y) = x^2 - y^2 \\qquad (\\text{Saddle Surface})',
    domainRangeLatex:
      '\\text{Dom}(f) = \\mathbb{R}^2 \\text{ (open, unbounded)}, \\quad \\text{Range}(f) = (-\\infty, \\infty)',
    topologyKind: 'open-unbounded',
    minCoord: -4,
    maxCoord: 4,
    stepCoord: 0.5,
    defaultX: 2.0,
    defaultY: 1.0,
    contourLevels: [-6, -3, 0, 3, 6],
    zDisplayMin: -16,
    zDisplayMax: 16
  },
  'logarithmic-open-halfplane': {
    id: 'logarithmic-open-halfplane',
    formulaLatex: 'z = f(x, y) = \\ln(x^2 + y^2 - 4)',
    domainRangeLatex:
      '\\text{Dom}(f) = \\{(x,y): x^2 + y^2 > 4\\} \\text{ (open, unbounded)}, \\quad \\text{Range}(f) = (-\\infty, \\infty)',
    topologyKind: 'open-exterior-unbounded',
    minCoord: -5,
    maxCoord: 5,
    stepCoord: 0.5,
    defaultX: 3.0,
    defaultY: 0.0,
    contourLevels: [0, 1, 1.6094, 2.5, 3.2],
    zDisplayMin: -1.5,
    zDisplayMax: 4.0
  }
};

export function listMultivariableModels(): readonly MultivariableModelSpec[] {
  return [
    MULTIVARIABLE_MODELS['thomas-paraboloid-dome'],
    MULTIVARIABLE_MODELS['hemisphere-domain-disk'],
    MULTIVARIABLE_MODELS['hyperbolic-saddle-loss'],
    MULTIVARIABLE_MODELS['logarithmic-open-halfplane']
  ];
}

export function getMultivariableModel(
  modelId: MultivariableModelId
): MultivariableModelSpec {
  const spec = MULTIVARIABLE_MODELS[modelId];
  if (!spec) {
    throw new Error(`Unknown multivariable model: ${String(modelId)}`);
  }
  return spec;
}

function cleanZero(val: number): number {
  return Math.abs(val) < 1e-12 ? 0 : val;
}

export function evaluateMultivariablePoint(
  modelId: MultivariableModelId,
  x: number,
  y: number
): {
  readonly radius: number;
  readonly zValue: number | null;
  readonly inDomain: boolean;
  readonly pointStatus: DomainPointStatus;
  readonly boundaryMargin: number | null;
  readonly levelCurveRadius: number | null;
} {
  const rSq = x * x + y * y;
  const radius = Math.sqrt(rSq);
  const eps = 1e-9;

  if (modelId === 'thomas-paraboloid-dome') {
    const zVal = cleanZero(100 - rSq);
    const levelRadius = zVal <= 100 ? Math.sqrt(Math.max(0, 100 - zVal)) : null;
    return {
      radius: cleanZero(radius),
      zValue: zVal,
      inDomain: true,
      pointStatus: 'interior',
      boundaryMargin: null,
      levelCurveRadius: levelRadius !== null ? cleanZero(levelRadius) : null
    };
  }

  if (modelId === 'hemisphere-domain-disk') {
    const disc = 25 - rSq;
    const margin = cleanZero(5 - radius);
    if (disc > eps) {
      const zVal = cleanZero(Math.sqrt(disc));
      return {
        radius: cleanZero(radius),
        zValue: zVal,
        inDomain: true,
        pointStatus: 'interior',
        boundaryMargin: margin,
        levelCurveRadius: cleanZero(radius)
      };
    }
    if (Math.abs(disc) <= eps) {
      return {
        radius: cleanZero(radius),
        zValue: 0,
        inDomain: true,
        pointStatus: 'boundary',
        boundaryMargin: 0,
        levelCurveRadius: 5
      };
    }
    return {
      radius: cleanZero(radius),
      zValue: null,
      inDomain: false,
      pointStatus: 'outside',
      boundaryMargin: margin,
      levelCurveRadius: null
    };
  }

  if (modelId === 'hyperbolic-saddle-loss') {
    const zVal = cleanZero(x * x - y * y);
    return {
      radius: cleanZero(radius),
      zValue: zVal,
      inDomain: true,
      pointStatus: 'interior',
      boundaryMargin: null,
      levelCurveRadius: null
    };
  }

  // logarithmic-open-halfplane: ln(x^2 + y^2 - 4), open exterior domain r > 2
  const arg = rSq - 4;
  const margin = cleanZero(radius - 2);
  if (arg > eps) {
    return {
      radius: cleanZero(radius),
      zValue: cleanZero(Math.log(arg)),
      inDomain: true,
      pointStatus: 'interior',
      boundaryMargin: margin,
      levelCurveRadius: cleanZero(radius)
    };
  }
  if (Math.abs(arg) <= eps) {
    return {
      radius: cleanZero(radius),
      zValue: null,
      inDomain: false,
      pointStatus: 'boundary',
      boundaryMargin: 0,
      levelCurveRadius: null
    };
  }
  return {
    radius: cleanZero(radius),
    zValue: null,
    inDomain: false,
    pointStatus: 'outside',
    boundaryMargin: margin,
    levelCurveRadius: null
  };
}

export function evaluateMultivariableFunction(
  input: MultivariableEvaluationInput
): MultivariableEvaluationResult {
  const spec = getMultivariableModel(input.modelId);
  if (!Number.isFinite(input.x) || !Number.isFinite(input.y)) {
    throw new Error('Coordinates x and y must be finite numbers.');
  }

  const clampedX = cleanZero(
    Math.min(spec.maxCoord, Math.max(spec.minCoord, input.x))
  );
  const clampedY = cleanZero(
    Math.min(spec.maxCoord, Math.max(spec.minCoord, input.y))
  );

  const current = evaluateMultivariablePoint(spec.id, clampedX, clampedY);

  const probeCoords: readonly (readonly [number, number])[] =
    spec.id === 'thomas-paraboloid-dome'
      ? [
          [0, 0],
          [3, 4],
          [5, 0],
          [6, 6],
          [8, 6]
        ]
      : spec.id === 'hemisphere-domain-disk'
        ? [
            [0, 0],
            [3, 0],
            [2, 2],
            [3, 4],
            [4, 4]
          ]
        : spec.id === 'hyperbolic-saddle-loss'
          ? [
              [0, 0],
              [2, 0],
              [2, 1],
              [2, 2],
              [1, 3]
            ]
          : [
              [1, 1],
              [2, 0],
              [3, 0],
              [3, 4],
              [5, 0]
            ];

  const samples: MultivariableSampleRow[] = probeCoords.map(([sx, sy]) => {
    const ev = evaluateMultivariablePoint(spec.id, sx, sy);
    return {
      x: sx,
      y: sy,
      radius: ev.radius,
      zValue: ev.zValue,
      inDomain: ev.inDomain,
      pointStatus: ev.pointStatus,
      boundaryMargin: ev.boundaryMargin
    };
  });

  return {
    modelId: spec.id,
    formulaLatex: spec.formulaLatex,
    domainRangeLatex: spec.domainRangeLatex,
    topologyKind: spec.topologyKind,
    x: clampedX,
    y: clampedY,
    radius: current.radius,
    zValue: current.zValue,
    inDomain: current.inDomain,
    pointStatus: current.pointStatus,
    boundaryMargin: current.boundaryMargin,
    levelCurveRadius: current.levelCurveRadius,
    activeContourLevel: current.zValue,
    samples
  };
}
