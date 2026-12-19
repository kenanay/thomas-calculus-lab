export type MultivariableLimitModelId =
  | 'two-path-rational-saddle'
  | 'parabolic-path-trap'
  | 'polar-squeeze-cubic'
  | 'radial-sinc-removable';

export type ApproachPathId =
  | 'x-axis'
  | 'y-axis'
  | 'line-y-eq-mx'
  | 'parabola-y-eq-x2';

export type LimitExistenceStatus =
  | 'does-not-exist-linear'
  | 'does-not-exist-parabolic'
  | 'exists-continuous-extension';

export interface MultivariableLimitModelSpec {
  readonly id: MultivariableLimitModelId;
  readonly formulaLatex: string;
  readonly diagnosticLatex: string;
  readonly existenceStatus: LimitExistenceStatus;
  readonly limitExists: boolean;
  readonly limitValue: number | null;
  readonly defaultStepT: number;
  readonly defaultSlopeM: number;
  readonly minStepT: number;
  readonly maxStepT: number;
  readonly minSlopeM: number;
  readonly maxSlopeM: number;
}

export interface PathApproachComparison {
  readonly pathId: ApproachPathId;
  readonly x: number;
  readonly y: number;
  readonly radius: number;
  readonly valueAtStep: number;
  readonly pathLimitAtOrigin: number;
}

export interface MultivariableLimitSampleRow {
  readonly stepT: number;
  readonly xAxisVal: number;
  readonly yAxisVal: number;
  readonly lineVal: number;
  readonly parabolaVal: number;
  readonly spread: number;
}

export interface MultivariableLimitEvaluationInput {
  readonly modelId: MultivariableLimitModelId;
  readonly stepT: number;
  readonly slopeM: number;
  readonly activePath: ApproachPathId;
}

export interface MultivariableLimitEvaluationResult {
  readonly modelId: MultivariableLimitModelId;
  readonly formulaLatex: string;
  readonly diagnosticLatex: string;
  readonly existenceStatus: LimitExistenceStatus;
  readonly limitExists: boolean;
  readonly limitValue: number | null;
  readonly stepT: number;
  readonly slopeM: number;
  readonly activePath: ApproachPathId;
  readonly activePoint: { readonly x: number; readonly y: number; readonly radius: number };
  readonly activeValue: number;
  readonly activePathLimit: number;
  readonly maxPathLimitSpread: number;
  readonly polarSqueezeBoundAtActive: number | null;
  readonly paths: readonly PathApproachComparison[];
  readonly samples: readonly MultivariableLimitSampleRow[];
}

const MULTIVARIABLE_LIMIT_MODELS: Record<
  MultivariableLimitModelId,
  MultivariableLimitModelSpec
> = {
  'two-path-rational-saddle': {
    id: 'two-path-rational-saddle',
    formulaLatex: 'f(x, y) = \\frac{2xy}{x^2 + y^2}, \\qquad (x, y) \\to (0, 0)',
    diagnosticLatex:
      'y = 0 \\implies 0, \\quad y = mx \\implies \\frac{2m}{1+m^2} \\; (m=1 \\Rightarrow 1 \\neq 0) \\implies \\text{DNE}',
    existenceStatus: 'does-not-exist-linear',
    limitExists: false,
    limitValue: null,
    defaultStepT: 0.5,
    defaultSlopeM: 1.0,
    minStepT: 0.05,
    maxStepT: 1.5,
    minSlopeM: -3.0,
    maxSlopeM: 3.0
  },
  'parabolic-path-trap': {
    id: 'parabolic-path-trap',
    formulaLatex:
      'f(x, y) = \\frac{2x^2 y}{x^4 + y^2} \\qquad (\\text{Thomas 14.2 Ex. 4})',
    diagnosticLatex:
      '\\forall m,\\; y = mx \\implies 0, \\quad \\text{yet } y = x^2 \\implies \\frac{2t^4}{2t^4} = 1 \\neq 0 \\implies \\text{DNE}',
    existenceStatus: 'does-not-exist-parabolic',
    limitExists: false,
    limitValue: null,
    defaultStepT: 0.5,
    defaultSlopeM: 1.0,
    minStepT: 0.05,
    maxStepT: 1.5,
    minSlopeM: -3.0,
    maxSlopeM: 3.0
  },
  'polar-squeeze-cubic': {
    id: 'polar-squeeze-cubic',
    formulaLatex:
      'f(x, y) = \\frac{3x^2 y}{x^2 + y^2} = 3r\\cos^2\\theta\\sin\\theta',
    diagnosticLatex:
      '|f(x, y) - 0| \\le 3r \\to 0 \\quad (\\delta = \\varepsilon / 3) \\implies L = 0 \\; (\\text{Continuous at } f(0,0)=0)',
    existenceStatus: 'exists-continuous-extension',
    limitExists: true,
    limitValue: 0.0,
    defaultStepT: 0.5,
    defaultSlopeM: 1.0,
    minStepT: 0.05,
    maxStepT: 1.5,
    minSlopeM: -3.0,
    maxSlopeM: 3.0
  },
  'radial-sinc-removable': {
    id: 'radial-sinc-removable',
    formulaLatex:
      'f(x, y) = \\frac{\\sin(x^2 + y^2)}{x^2 + y^2} = \\frac{\\sin(r^2)}{r^2}',
    diagnosticLatex:
      '\\lim_{r \\to 0^+} \\frac{\\sin(r^2)}{r^2} = 1 \\implies L = 1 \\; (\\text{Removable hole repaired by } f(0,0)=1)',
    existenceStatus: 'exists-continuous-extension',
    limitExists: true,
    limitValue: 1.0,
    defaultStepT: 0.5,
    defaultSlopeM: 1.0,
    minStepT: 0.05,
    maxStepT: 1.5,
    minSlopeM: -3.0,
    maxSlopeM: 3.0
  }
};

export function listMultivariableLimitModels(): readonly MultivariableLimitModelSpec[] {
  return [
    MULTIVARIABLE_LIMIT_MODELS['two-path-rational-saddle'],
    MULTIVARIABLE_LIMIT_MODELS['parabolic-path-trap'],
    MULTIVARIABLE_LIMIT_MODELS['polar-squeeze-cubic'],
    MULTIVARIABLE_LIMIT_MODELS['radial-sinc-removable']
  ];
}

export function getMultivariableLimitModel(
  modelId: MultivariableLimitModelId
): MultivariableLimitModelSpec {
  const spec = MULTIVARIABLE_LIMIT_MODELS[modelId];
  if (!spec) {
    throw new Error(`Unknown multivariable limit model: ${String(modelId)}`);
  }
  return spec;
}

function cleanZero(val: number): number {
  return Math.abs(val) < 1e-12 ? 0 : val;
}

export function evaluateLimitFunctionXY(
  modelId: MultivariableLimitModelId,
  x: number,
  y: number
): number {
  const rSq = x * x + y * y;
  if (rSq < 1e-18) {
    if (modelId === 'radial-sinc-removable') return 1;
    return 0;
  }

  if (modelId === 'two-path-rational-saddle') {
    return cleanZero((2 * x * y) / rSq);
  }
  if (modelId === 'parabolic-path-trap') {
    const denom = x * x * x * x + y * y;
    return denom < 1e-18 ? 0 : cleanZero((2 * x * x * y) / denom);
  }
  if (modelId === 'polar-squeeze-cubic') {
    return cleanZero((3 * x * x * y) / rSq);
  }
  return cleanZero(Math.sin(rSq) / rSq);
}

export function pathPointAtStep(
  pathId: ApproachPathId,
  stepT: number,
  slopeM: number
): { readonly x: number; readonly y: number; readonly radius: number } {
  let x = stepT;
  let y = 0;
  if (pathId === 'y-axis') {
    x = 0;
    y = stepT;
  } else if (pathId === 'line-y-eq-mx') {
    x = stepT;
    y = slopeM * stepT;
  } else if (pathId === 'parabola-y-eq-x2') {
    x = stepT;
    y = stepT * stepT;
  }
  return {
    x: cleanZero(x),
    y: cleanZero(y),
    radius: cleanZero(Math.hypot(x, y))
  };
}

function exactPathLimit(
  modelId: MultivariableLimitModelId,
  pathId: ApproachPathId,
  slopeM: number
): number {
  if (modelId === 'polar-squeeze-cubic') return 0;
  if (modelId === 'radial-sinc-removable') return 1;

  if (modelId === 'two-path-rational-saddle') {
    if (pathId === 'line-y-eq-mx') {
      return cleanZero((2 * slopeM) / (1 + slopeM * slopeM));
    }
    return 0;
  }

  // parabolic-path-trap: 2x^2 y / (x^4 + y^2)
  if (pathId === 'parabola-y-eq-x2') {
    return 1;
  }
  return 0;
}

const ALL_PATHS: readonly ApproachPathId[] = [
  'x-axis',
  'y-axis',
  'line-y-eq-mx',
  'parabola-y-eq-x2'
];

export function evaluateMultivariableLimit(
  input: MultivariableLimitEvaluationInput
): MultivariableLimitEvaluationResult {
  const spec = getMultivariableLimitModel(input.modelId);
  if (!Number.isFinite(input.stepT) || !Number.isFinite(input.slopeM)) {
    throw new Error('Step t and slope m must be finite numbers.');
  }

  const clampedT = cleanZero(
    Math.min(spec.maxStepT, Math.max(spec.minStepT, input.stepT))
  );
  const clampedM = cleanZero(
    Math.min(spec.maxSlopeM, Math.max(spec.minSlopeM, input.slopeM))
  );

  const paths: PathApproachComparison[] = ALL_PATHS.map((pathId) => {
    const pt = pathPointAtStep(pathId, clampedT, clampedM);
    return {
      pathId,
      x: pt.x,
      y: pt.y,
      radius: pt.radius,
      valueAtStep: evaluateLimitFunctionXY(spec.id, pt.x, pt.y),
      pathLimitAtOrigin: exactPathLimit(spec.id, pathId, clampedM)
    };
  });

  const active =
    paths.find((p) => p.pathId === input.activePath) ?? paths[0]!;

  const limitVals = paths.map((p) => p.pathLimitAtOrigin);
  const maxPathLimitSpread = cleanZero(
    Math.max(...limitVals) - Math.min(...limitVals)
  );

  let polarSqueezeBoundAtActive: number | null = null;
  if (spec.id === 'polar-squeeze-cubic') {
    polarSqueezeBoundAtActive = cleanZero(3 * active.radius);
  } else if (spec.id === 'radial-sinc-removable') {
    // |sin(r^2)/r^2 - 1| <= r^4 / 6
    const r4 = active.radius * active.radius * active.radius * active.radius;
    polarSqueezeBoundAtActive = cleanZero(r4 / 6);
  }

  const sampleSteps = [1.0, 0.5, 0.25, 0.1, 0.05];
  const samples: MultivariableLimitSampleRow[] = sampleSteps.map((s) => {
    const px = pathPointAtStep('x-axis', s, clampedM);
    const py = pathPointAtStep('y-axis', s, clampedM);
    const pl = pathPointAtStep('line-y-eq-mx', s, clampedM);
    const pp = pathPointAtStep('parabola-y-eq-x2', s, clampedM);
    const vx = evaluateLimitFunctionXY(spec.id, px.x, px.y);
    const vy = evaluateLimitFunctionXY(spec.id, py.x, py.y);
    const vl = evaluateLimitFunctionXY(spec.id, pl.x, pl.y);
    const vp = evaluateLimitFunctionXY(spec.id, pp.x, pp.y);
    const spread = cleanZero(
      Math.max(vx, vy, vl, vp) - Math.min(vx, vy, vl, vp)
    );
    return {
      stepT: s,
      xAxisVal: vx,
      yAxisVal: vy,
      lineVal: vl,
      parabolaVal: vp,
      spread
    };
  });

  return {
    modelId: spec.id,
    formulaLatex: spec.formulaLatex,
    diagnosticLatex: spec.diagnosticLatex,
    existenceStatus: spec.existenceStatus,
    limitExists: spec.limitExists,
    limitValue: spec.limitValue,
    stepT: clampedT,
    slopeM: clampedM,
    activePath: active.pathId,
    activePoint: { x: active.x, y: active.y, radius: active.radius },
    activeValue: active.valueAtStep,
    activePathLimit: active.pathLimitAtOrigin,
    maxPathLimitSpread,
    polarSqueezeBoundAtActive,
    paths,
    samples
  };
}
