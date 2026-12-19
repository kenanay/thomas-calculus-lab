export type MultivariableExtremaModelId =
  | 'thomas-cubic-min-and-saddle'
  | 'thomas-ex3-elliptic-max'
  | 'ai-double-well-saddle'
  | 'quartic-inconclusive-bowl';

export type MultivariableCriticalClassification =
  | 'local-min'
  | 'local-max'
  | 'saddle'
  | 'inconclusive'
  | 'not-critical';

export interface MultivariableCriticalPointRecord {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly fxx: number;
  readonly fxy: number;
  readonly fyy: number;
  readonly discriminantD: number;
  readonly lambdaMax: number;
  readonly lambdaMin: number;
  readonly classification: MultivariableCriticalClassification;
}

export interface MultivariableExtremaModelSpec {
  readonly id: MultivariableExtremaModelId;
  readonly formulaTex: string;
  readonly gradientTex: string;
  readonly defaultX: number;
  readonly defaultY: number;
  readonly minCoord: number;
  readonly maxCoord: number;
  readonly zDisplayMin: number;
  readonly zDisplayMax: number;
  readonly surfaceLabel: string;
  readonly criticalPoints: readonly {
    readonly id: string;
    readonly x: number;
    readonly y: number;
  }[];
}

export interface MultivariableExtremaInput {
  readonly modelId: MultivariableExtremaModelId;
  readonly x: number;
  readonly y: number;
}

export interface MultivariableExtremaResult {
  readonly modelId: MultivariableExtremaModelId;
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly fx: number;
  readonly fy: number;
  readonly gradNorm: number;
  readonly isCriticalPoint: boolean;
  readonly fxx: number;
  readonly fxy: number;
  readonly fyy: number;
  readonly discriminantD: number;
  readonly traceH: number;
  readonly lambdaMax: number;
  readonly lambdaMin: number;
  readonly principalAngleDeg: number;
  readonly classification: MultivariableCriticalClassification;
  readonly finiteDiffHessianError: number;
  readonly criticalPointTable: readonly MultivariableCriticalPointRecord[];
}

const MULTIVARIABLE_EXTREMA_MODELS: readonly MultivariableExtremaModelSpec[] = [
  {
    id: 'thomas-cubic-min-and-saddle',
    formulaTex: 'f(x, y) = x^3 + y^3 - 3xy',
    gradientTex: 'f_x = 3x^2 - 3y, \\quad f_y = 3y^2 - 3x',
    defaultX: 1.0,
    defaultY: 1.0,
    minCoord: -1.5,
    maxCoord: 2.0,
    zDisplayMin: -3.5,
    zDisplayMax: 5.5,
    surfaceLabel: 'x³ + y³ - 3xy',
    criticalPoints: [
      { id: 'cp-min', x: 1.0, y: 1.0 },
      { id: 'cp-saddle', x: 0.0, y: 0.0 }
    ]
  },
  {
    id: 'thomas-ex3-elliptic-max',
    formulaTex: 'f(x, y) = xy - x^2 - y^2 - 2x - 2y + 4',
    gradientTex: 'f_x = y - 2x - 2, \\quad f_y = x - 2y - 2',
    defaultX: -2.0,
    defaultY: -2.0,
    minCoord: -4.0,
    maxCoord: 1.0,
    zDisplayMin: -4.0,
    zDisplayMax: 9.0,
    surfaceLabel: 'xy - x² - y² - 2x - 2y + 4',
    criticalPoints: [{ id: 'cp-max', x: -2.0, y: -2.0 }]
  },
  {
    id: 'ai-double-well-saddle',
    formulaTex: 'f(x, y) = \\tfrac{1}{4}x^4 - \\tfrac{1}{2}x^2 + \\tfrac{1}{2}y^2',
    gradientTex: 'f_x = x^3 - x, \\quad f_y = y',
    defaultX: 0.0,
    defaultY: 0.0,
    minCoord: -1.8,
    maxCoord: 1.8,
    zDisplayMin: -0.6,
    zDisplayMax: 2.2,
    surfaceLabel: '¼x⁴ - ½x² + ½y²',
    criticalPoints: [
      { id: 'cp-saddle', x: 0.0, y: 0.0 },
      { id: 'cp-min-left', x: -1.0, y: 0.0 },
      { id: 'cp-min-right', x: 1.0, y: 0.0 }
    ]
  },
  {
    id: 'quartic-inconclusive-bowl',
    formulaTex: 'f(x, y) = x^4 + y^4',
    gradientTex: 'f_x = 4x^3, \\quad f_y = 4y^3',
    defaultX: 0.0,
    defaultY: 0.0,
    minCoord: -1.5,
    maxCoord: 1.5,
    zDisplayMin: 0.0,
    zDisplayMax: 6.0,
    surfaceLabel: 'x⁴ + y⁴',
    criticalPoints: [{ id: 'cp-deg', x: 0.0, y: 0.0 }]
  }
];

function cleanZero(val: number): number {
  return Math.abs(val) < 1e-12 ? 0 : val;
}

function clamp(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return 0;
  return Math.min(max, Math.max(min, val));
}

export function listMultivariableExtremaModels(): readonly MultivariableExtremaModelSpec[] {
  return MULTIVARIABLE_EXTREMA_MODELS;
}

export function getMultivariableExtremaModel(
  modelId: MultivariableExtremaModelId
): MultivariableExtremaModelSpec {
  const found = MULTIVARIABLE_EXTREMA_MODELS.find((m) => m.id === modelId);
  return found ?? MULTIVARIABLE_EXTREMA_MODELS[0]!;
}

export function evaluateExtremaSurfaceZ(
  modelId: MultivariableExtremaModelId,
  x: number,
  y: number
): number {
  switch (modelId) {
    case 'thomas-cubic-min-and-saddle':
      return x * x * x + y * y * y - 3 * x * y;
    case 'thomas-ex3-elliptic-max':
      return x * y - x * x - y * y - 2 * x - 2 * y + 4;
    case 'ai-double-well-saddle':
      return 0.25 * Math.pow(x, 4) - 0.5 * x * x + 0.5 * y * y;
    case 'quartic-inconclusive-bowl':
      return Math.pow(x, 4) + Math.pow(y, 4);
  }
}

function evaluateDerivatives(
  modelId: MultivariableExtremaModelId,
  x: number,
  y: number
): { fx: number; fy: number; fxx: number; fxy: number; fyy: number } {
  switch (modelId) {
    case 'thomas-cubic-min-and-saddle':
      return {
        fx: 3 * x * x - 3 * y,
        fy: 3 * y * y - 3 * x,
        fxx: 6 * x,
        fxy: -3,
        fyy: 6 * y
      };
    case 'thomas-ex3-elliptic-max':
      return {
        fx: y - 2 * x - 2,
        fy: x - 2 * y - 2,
        fxx: -2,
        fxy: 1,
        fyy: -2
      };
    case 'ai-double-well-saddle':
      return {
        fx: x * x * x - x,
        fy: y,
        fxx: 3 * x * x - 1,
        fxy: 0,
        fyy: 1
      };
    case 'quartic-inconclusive-bowl':
      return {
        fx: 4 * x * x * x,
        fy: 4 * y * y * y,
        fxx: 12 * x * x,
        fxy: 0,
        fyy: 12 * y * y
      };
  }
}

function computeEigenvalues(
  fxx: number,
  fxy: number,
  fyy: number
): { lambdaMax: number; lambdaMin: number; angleDeg: number } {
  const trace = fxx + fyy;
  const diff = fxx - fyy;
  const rad = Math.hypot(diff, 2 * fxy);
  const lambdaMax = cleanZero(0.5 * (trace + rad));
  const lambdaMin = cleanZero(0.5 * (trace - rad));
  const angleRad = 0.5 * Math.atan2(2 * fxy, diff);
  const angleDeg = cleanZero((angleRad * 180) / Math.PI);
  return { lambdaMax, lambdaMin, angleDeg };
}

function classifyPoint(
  isCritical: boolean,
  fxx: number,
  discriminantD: number
): MultivariableCriticalClassification {
  if (!isCritical) return 'not-critical';
  const eps = 1e-7;
  if (discriminantD > eps) {
    return fxx > 0 ? 'local-min' : 'local-max';
  }
  if (discriminantD < -eps) {
    return 'saddle';
  }
  return 'inconclusive';
}

export function evaluateMultivariableExtrema(
  input: MultivariableExtremaInput
): MultivariableExtremaResult {
  const spec = getMultivariableExtremaModel(input.modelId);
  const x = clamp(input.x, spec.minCoord, spec.maxCoord);
  const y = clamp(input.y, spec.minCoord, spec.maxCoord);

  const z = cleanZero(evaluateExtremaSurfaceZ(spec.id, x, y));
  const d = evaluateDerivatives(spec.id, x, y);
  const fx = cleanZero(d.fx);
  const fy = cleanZero(d.fy);
  const fxx = cleanZero(d.fxx);
  const fxy = cleanZero(d.fxy);
  const fyy = cleanZero(d.fyy);
  const gradNorm = cleanZero(Math.hypot(fx, fy));
  const isCriticalPoint = gradNorm < 1e-4;

  const discriminantD = cleanZero(fxx * fyy - fxy * fxy);
  const traceH = cleanZero(fxx + fyy);
  const eig = computeEigenvalues(fxx, fxy, fyy);
  const classification = classifyPoint(isCriticalPoint, fxx, discriminantD);

  // Finite-difference Hessian sanity check
  const h = 1e-4;
  const f00 = evaluateExtremaSurfaceZ(spec.id, x, y);
  const numFxx =
    (evaluateExtremaSurfaceZ(spec.id, x + h, y) -
      2 * f00 +
      evaluateExtremaSurfaceZ(spec.id, x - h, y)) /
    (h * h);
  const numFyy =
    (evaluateExtremaSurfaceZ(spec.id, x, y + h) -
      2 * f00 +
      evaluateExtremaSurfaceZ(spec.id, x, y - h)) /
    (h * h);
  const numFxy =
    (evaluateExtremaSurfaceZ(spec.id, x + h, y + h) -
      evaluateExtremaSurfaceZ(spec.id, x + h, y - h) -
      evaluateExtremaSurfaceZ(spec.id, x - h, y + h) +
      evaluateExtremaSurfaceZ(spec.id, x - h, y - h)) /
    (4 * h * h);

  const finiteDiffHessianError = Math.max(
    Math.abs(numFxx - fxx),
    Math.abs(numFyy - fyy),
    Math.abs(numFxy - fxy)
  );

  const criticalPointTable: MultivariableCriticalPointRecord[] = spec.criticalPoints.map(
    (cp) => {
      const cz = cleanZero(evaluateExtremaSurfaceZ(spec.id, cp.x, cp.y));
      const cd = evaluateDerivatives(spec.id, cp.x, cp.y);
      const cD = cleanZero(cd.fxx * cd.fyy - cd.fxy * cd.fxy);
      const cEig = computeEigenvalues(cd.fxx, cd.fxy, cd.fyy);
      return {
        id: cp.id,
        x: cp.x,
        y: cp.y,
        z: cz,
        fxx: cleanZero(cd.fxx),
        fxy: cleanZero(cd.fxy),
        fyy: cleanZero(cd.fyy),
        discriminantD: cD,
        lambdaMax: cEig.lambdaMax,
        lambdaMin: cEig.lambdaMin,
        classification: classifyPoint(true, cd.fxx, cD)
      };
    }
  );

  return {
    modelId: spec.id,
    x,
    y,
    z,
    fx,
    fy,
    gradNorm,
    isCriticalPoint,
    fxx,
    fxy,
    fyy,
    discriminantD,
    traceH,
    lambdaMax: eig.lambdaMax,
    lambdaMin: eig.lambdaMin,
    principalAngleDeg: eig.angleDeg,
    classification,
    finiteDiffHessianError,
    criticalPointTable
  };
}
