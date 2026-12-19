export type LagrangeModelId =
  | 'thomas-ex1-hyperbola-ellipse'
  | 'thomas-ex2-circle-linear'
  | 'thomas-quadratic-circle'
  | 'ai-ridge-l2-constraint';

export type LagrangeOptimumKind = 'constrained-max' | 'constrained-min';

export interface LagrangeOptimumRecord {
  readonly id: string;
  readonly angleDeg: number;
  readonly x: number;
  readonly y: number;
  readonly fVal: number;
  readonly lambda: number;
  readonly kind: LagrangeOptimumKind;
}

export interface LagrangeModelSpec {
  readonly id: LagrangeModelId;
  readonly objectiveTex: string;
  readonly constraintTex: string;
  readonly defaultAngleDeg: number;
  readonly plotBound: number;
  readonly semiAxisX: number;
  readonly semiAxisY: number;
  readonly shortLabel: string;
  readonly optima: readonly LagrangeOptimumRecord[];
}

export interface LagrangeInput {
  readonly modelId: LagrangeModelId;
  readonly angleDeg: number;
}

export interface LagrangeResult {
  readonly modelId: LagrangeModelId;
  readonly angleDeg: number;
  readonly x: number;
  readonly y: number;
  readonly fVal: number;
  readonly gResidual: number;
  readonly fx: number;
  readonly fy: number;
  readonly gx: number;
  readonly gy: number;
  readonly gradFNorm: number;
  readonly gradGNorm: number;
  readonly collinearityCross: number;
  readonly alignmentSinAbs: number;
  readonly angleBetweenGradsDeg: number;
  readonly effectiveLambda: number;
  readonly isStationary: boolean;
  readonly optima: readonly LagrangeOptimumRecord[];
}

function cleanZero(val: number): number {
  return Math.abs(val) < 1e-12 ? 0 : val;
}

function normalizeDeg(deg: number): number {
  if (!Number.isFinite(deg)) return 0;
  const mod = ((deg % 360) + 360) % 360;
  return cleanZero(mod);
}

function solveRidgeRoot(lo: number, hi: number, decreasing: boolean): number {
  let a = lo;
  let b = hi;
  for (let i = 0; i < 80; i++) {
    const mid = 0.5 * (a + b);
    const val = 9 / Math.pow(1 - mid, 2) + 16 / Math.pow(2 - mid, 2) - 4;
    if (decreasing ? val > 0 : val < 0) {
      a = mid;
    } else {
      b = mid;
    }
  }
  return 0.5 * (a + b);
}

function buildRidgeOptima(): readonly LagrangeOptimumRecord[] {
  // Minimum: lambda in (-5, 0) where h(lambda) increases with lambda
  const lamMin = solveRidgeRoot(-5, 0, false);
  const xMin = 3 / (1 - lamMin);
  const yMin = 4 / (2 - lamMin);
  const angMin = normalizeDeg((Math.atan2(yMin, xMin) * 180) / Math.PI);
  const fMin = Math.pow(xMin - 3, 2) + 2 * Math.pow(yMin - 2, 2);

  // Maximum: lambda in (2.05, 10) where h(lambda) decreases with lambda
  const lamMax = solveRidgeRoot(2.05, 10, true);
  const xMax = 3 / (1 - lamMax);
  const yMax = 4 / (2 - lamMax);
  const angMax = normalizeDeg((Math.atan2(yMax, xMax) * 180) / Math.PI);
  const fMax = Math.pow(xMax - 3, 2) + 2 * Math.pow(yMax - 2, 2);

  return [
    {
      id: 'opt-min',
      angleDeg: angMin,
      x: xMin,
      y: yMin,
      fVal: fMin,
      lambda: lamMin,
      kind: 'constrained-min'
    },
    {
      id: 'opt-max',
      angleDeg: angMax,
      x: xMax,
      y: yMax,
      fVal: fMax,
      lambda: lamMax,
      kind: 'constrained-max'
    }
  ];
}

const RIDGE_OPTIMA = buildRidgeOptima();
const CIRCLE_LINEAR_MAX_DEG = (Math.atan2(4, 3) * 180) / Math.PI;
const CIRCLE_LINEAR_MIN_DEG = CIRCLE_LINEAR_MAX_DEG + 180;

const LAGRANGE_MODELS: readonly LagrangeModelSpec[] = [
  {
    id: 'thomas-ex1-hyperbola-ellipse',
    objectiveTex: 'f(x, y) = xy',
    constraintTex: 'g(x, y) = \\tfrac{x^2}{8} + \\tfrac{y^2}{2} - 1 = 0',
    defaultAngleDeg: 45,
    plotBound: 3.6,
    semiAxisX: Math.SQRT2 * 2,
    semiAxisY: Math.SQRT2,
    shortLabel: 'xy  |  x²/8 + y²/2 = 1',
    optima: [
      {
        id: 'opt-max-1',
        angleDeg: 45,
        x: 2,
        y: 1,
        fVal: 2,
        lambda: 2,
        kind: 'constrained-max'
      },
      {
        id: 'opt-min-1',
        angleDeg: 135,
        x: -2,
        y: 1,
        fVal: -2,
        lambda: -2,
        kind: 'constrained-min'
      },
      {
        id: 'opt-max-2',
        angleDeg: 225,
        x: -2,
        y: -1,
        fVal: 2,
        lambda: 2,
        kind: 'constrained-max'
      },
      {
        id: 'opt-min-2',
        angleDeg: 315,
        x: 2,
        y: -1,
        fVal: -2,
        lambda: -2,
        kind: 'constrained-min'
      }
    ]
  },
  {
    id: 'thomas-ex2-circle-linear',
    objectiveTex: 'f(x, y) = 3x + 4y',
    constraintTex: 'g(x, y) = x^2 + y^2 - 25 = 0',
    defaultAngleDeg: CIRCLE_LINEAR_MAX_DEG,
    plotBound: 6.2,
    semiAxisX: 5,
    semiAxisY: 5,
    shortLabel: '3x + 4y  |  x² + y² = 25',
    optima: [
      {
        id: 'opt-max',
        angleDeg: CIRCLE_LINEAR_MAX_DEG,
        x: 3,
        y: 4,
        fVal: 25,
        lambda: 0.5,
        kind: 'constrained-max'
      },
      {
        id: 'opt-min',
        angleDeg: CIRCLE_LINEAR_MIN_DEG,
        x: -3,
        y: -4,
        fVal: -25,
        lambda: -0.5,
        kind: 'constrained-min'
      }
    ]
  },
  {
    id: 'thomas-quadratic-circle',
    objectiveTex: 'f(x, y) = x^2 + 2y^2',
    constraintTex: 'g(x, y) = x^2 + y^2 - 4 = 0',
    defaultAngleDeg: 90,
    plotBound: 2.8,
    semiAxisX: 2,
    semiAxisY: 2,
    shortLabel: 'x² + 2y²  |  x² + y² = 4',
    optima: [
      {
        id: 'opt-max-top',
        angleDeg: 90,
        x: 0,
        y: 2,
        fVal: 8,
        lambda: 2,
        kind: 'constrained-max'
      },
      {
        id: 'opt-min-right',
        angleDeg: 0,
        x: 2,
        y: 0,
        fVal: 4,
        lambda: 1,
        kind: 'constrained-min'
      },
      {
        id: 'opt-max-bot',
        angleDeg: 270,
        x: 0,
        y: -2,
        fVal: 8,
        lambda: 2,
        kind: 'constrained-max'
      },
      {
        id: 'opt-min-left',
        angleDeg: 180,
        x: -2,
        y: 0,
        fVal: 4,
        lambda: 1,
        kind: 'constrained-min'
      }
    ]
  },
  {
    id: 'ai-ridge-l2-constraint',
    objectiveTex: 'f(x, y) = (x - 3)^2 + 2(y - 2)^2',
    constraintTex: 'g(x, y) = x^2 + y^2 - 4 = 0',
    defaultAngleDeg: RIDGE_OPTIMA[0]!.angleDeg,
    plotBound: 4.2,
    semiAxisX: 2,
    semiAxisY: 2,
    shortLabel: '(x-3)² + 2(y-2)²  |  ‖w‖₂² = 4',
    optima: RIDGE_OPTIMA
  }
];

export function listLagrangeModels(): readonly LagrangeModelSpec[] {
  return LAGRANGE_MODELS;
}

export function getLagrangeModel(modelId: LagrangeModelId): LagrangeModelSpec {
  const found = LAGRANGE_MODELS.find((m) => m.id === modelId);
  return found ?? LAGRANGE_MODELS[0]!;
}

export function evaluateLagrangePointOnConstraint(
  modelId: LagrangeModelId,
  angleDeg: number
): { x: number; y: number; fVal: number } {
  const spec = getLagrangeModel(modelId);
  const rad = (angleDeg * Math.PI) / 180;
  const x = spec.semiAxisX * Math.cos(rad);
  const y = spec.semiAxisY * Math.sin(rad);
  let fVal = 0;
  switch (spec.id) {
    case 'thomas-ex1-hyperbola-ellipse':
      fVal = x * y;
      break;
    case 'thomas-ex2-circle-linear':
      fVal = 3 * x + 4 * y;
      break;
    case 'thomas-quadratic-circle':
      fVal = x * x + 2 * y * y;
      break;
    case 'ai-ridge-l2-constraint':
      fVal = Math.pow(x - 3, 2) + 2 * Math.pow(y - 2, 2);
      break;
  }
  return { x: cleanZero(x), y: cleanZero(y), fVal: cleanZero(fVal) };
}

export function evaluateLagrangeMultiplier(
  input: LagrangeInput
): LagrangeResult {
  const spec = getLagrangeModel(input.modelId);
  const angleDeg = normalizeDeg(input.angleDeg);
  const { x, y, fVal } = evaluateLagrangePointOnConstraint(spec.id, angleDeg);

  let fx = 0;
  let fy = 0;
  let gx = 0;
  let gy = 0;
  let gResidual = 0;

  switch (spec.id) {
    case 'thomas-ex1-hyperbola-ellipse':
      fx = y;
      fy = x;
      gx = x / 4;
      gy = y;
      gResidual = (x * x) / 8 + (y * y) / 2 - 1;
      break;
    case 'thomas-ex2-circle-linear':
      fx = 3;
      fy = 4;
      gx = 2 * x;
      gy = 2 * y;
      gResidual = x * x + y * y - 25;
      break;
    case 'thomas-quadratic-circle':
      fx = 2 * x;
      fy = 4 * y;
      gx = 2 * x;
      gy = 2 * y;
      gResidual = x * x + y * y - 4;
      break;
    case 'ai-ridge-l2-constraint':
      fx = 2 * (x - 3);
      fy = 4 * (y - 2);
      gx = 2 * x;
      gy = 2 * y;
      gResidual = x * x + y * y - 4;
      break;
  }

  fx = cleanZero(fx);
  fy = cleanZero(fy);
  gx = cleanZero(gx);
  gy = cleanZero(gy);
  gResidual = cleanZero(gResidual);

  const gradFNorm = Math.hypot(fx, fy);
  const gradGNorm = Math.hypot(gx, gy);
  const dotFG = fx * gx + fy * gy;
  const crossFG = cleanZero(fx * gy - fy * gx);
  const denom = Math.max(1e-12, gradFNorm * gradGNorm);
  const cosAngle = Math.max(-1, Math.min(1, dotFG / denom));
  const angleBetweenGradsDeg = cleanZero((Math.acos(cosAngle) * 180) / Math.PI);
  const alignmentSinAbs = cleanZero(Math.abs(crossFG) / denom);
  const effectiveLambda = cleanZero(dotFG / Math.max(1e-12, gradGNorm * gradGNorm));
  const isStationary = alignmentSinAbs < 0.015;

  return {
    modelId: spec.id,
    angleDeg,
    x,
    y,
    fVal,
    gResidual,
    fx,
    fy,
    gx,
    gy,
    gradFNorm,
    gradGNorm,
    collinearityCross: crossFG,
    alignmentSinAbs,
    angleBetweenGradsDeg,
    effectiveLambda,
    isStationary,
    optima: spec.optima
  };
}
