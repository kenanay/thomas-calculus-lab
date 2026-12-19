export type TangentPlaneModelId =
  | 'thomas-paraboloid-linearization'
  | 'thomas-ex3-quadratic-surface'
  | 'saddle-tangent-plane'
  | 'softplus-loss-linearization';

export interface TangentPlaneModelSpec {
  readonly id: TangentPlaneModelId;
  readonly formulaTex: string;
  readonly partialsTex: string;
  readonly defaultX0: number;
  readonly defaultY0: number;
  readonly defaultDx: number;
  readonly defaultDy: number;
  readonly minCoord: number;
  readonly maxCoord: number;
  readonly maxDelta: number;
  readonly zDisplayMin: number;
  readonly zDisplayMax: number;
  readonly secondPartialBoundM: number;
  readonly surfaceLabel: string;
}

export interface TangentPlaneStepRow {
  readonly scale: number;
  readonly dx: number;
  readonly dy: number;
  readonly stepNorm: number;
  readonly trueDeltaZ: number;
  readonly differentialDz: number;
  readonly approxError: number;
  readonly errorOverStep: number;
  readonly thomasErrorBound: number;
}

export interface TangentPlaneInput {
  readonly modelId: TangentPlaneModelId;
  readonly x0: number;
  readonly y0: number;
  readonly dx: number;
  readonly dy: number;
}

export interface TangentPlaneResult {
  readonly modelId: TangentPlaneModelId;
  readonly x0: number;
  readonly y0: number;
  readonly z0: number;
  readonly dx: number;
  readonly dy: number;
  readonly x1: number;
  readonly y1: number;
  readonly fx: number;
  readonly fy: number;
  readonly normalUp: readonly [number, number, number];
  readonly normalMagnitude: number;
  readonly planeConstantD: number;
  readonly planeEquationText: string;
  readonly differentialDz: number;
  readonly linearApproxZ: number;
  readonly trueZ: number;
  readonly trueDeltaZ: number;
  readonly approxError: number;
  readonly absError: number;
  readonly thomasErrorBound: number;
  readonly relativeErrorPct: number | null;
  readonly stepNorm: number;
  readonly errorOverStep: number;
  readonly finiteDiffFxError: number;
  readonly finiteDiffFyError: number;
  readonly stepRows: readonly TangentPlaneStepRow[];
}

const TANGENT_PLANE_MODELS: readonly TangentPlaneModelSpec[] = [
  {
    id: 'thomas-paraboloid-linearization',
    formulaTex: 'z = f(x, y) = x^2 + y^2',
    partialsTex: 'f_x = 2x, \\quad f_y = 2y, \\quad M = 2',
    defaultX0: 1.0,
    defaultY0: 2.0,
    defaultDx: 0.2,
    defaultDy: 0.1,
    minCoord: -2.5,
    maxCoord: 2.5,
    maxDelta: 0.8,
    zDisplayMin: 0,
    zDisplayMax: 14,
    secondPartialBoundM: 2.0,
    surfaceLabel: 'x² + y²'
  },
  {
    id: 'thomas-ex3-quadratic-surface',
    formulaTex: 'z = f(x, y) = x^2 - xy + \\tfrac{1}{2}y^2 + 3',
    partialsTex: 'f_x = 2x - y, \\quad f_y = -x + y, \\quad M = 2',
    defaultX0: 3.0,
    defaultY0: 2.0,
    defaultDx: 0.1,
    defaultDy: -0.2,
    minCoord: -3.5,
    maxCoord: 3.5,
    maxDelta: 0.8,
    zDisplayMin: 0,
    zDisplayMax: 24,
    secondPartialBoundM: 2.0,
    surfaceLabel: 'x² - xy + 0.5y² + 3'
  },
  {
    id: 'saddle-tangent-plane',
    formulaTex: 'z = f(x, y) = x^2 - y^2',
    partialsTex: 'f_x = 2x, \\quad f_y = -2y, \\quad M = 2',
    defaultX0: 1.5,
    defaultY0: 1.0,
    defaultDx: 0.3,
    defaultDy: 0.1,
    minCoord: -2.5,
    maxCoord: 2.5,
    maxDelta: 0.8,
    zDisplayMin: -7,
    zDisplayMax: 7,
    secondPartialBoundM: 2.0,
    surfaceLabel: 'x² - y²'
  },
  {
    id: 'softplus-loss-linearization',
    formulaTex: 'z = f(x, y) = \\ln(1 + e^{x - y}) + 0.25(x^2 + y^2)',
    partialsTex: 'f_x = \\sigma(x - y) + 0.5x, \\quad f_y = -\\sigma(x - y) + 0.5y, \\quad M = 0.75',
    defaultX0: 1.0,
    defaultY0: 0.0,
    defaultDx: 0.2,
    defaultDy: -0.2,
    minCoord: -2.5,
    maxCoord: 2.5,
    maxDelta: 0.8,
    zDisplayMin: 0,
    zDisplayMax: 8,
    secondPartialBoundM: 0.75,
    surfaceLabel: 'ln(1 + e^(x-y)) + 0.25(x² + y²)'
  }
];

function cleanZero(value: number): number {
  return Math.abs(value) < 1e-12 ? 0 : value;
}

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(max, Math.max(min, value));
}

function stableSoftplus(u: number): number {
  if (u > 30) return u;
  if (u < -30) return Math.exp(u);
  return Math.log1p(Math.exp(u));
}

function sigmoid(u: number): number {
  if (u >= 0) {
    const z = Math.exp(-u);
    return 1 / (1 + z);
  }
  const z = Math.exp(u);
  return z / (1 + z);
}

export function listTangentPlaneModels(): readonly TangentPlaneModelSpec[] {
  return TANGENT_PLANE_MODELS;
}

export function getTangentPlaneModel(
  modelId: TangentPlaneModelId
): TangentPlaneModelSpec {
  const found = TANGENT_PLANE_MODELS.find((m) => m.id === modelId);
  return found ?? TANGENT_PLANE_MODELS[0]!;
}

export function evaluateTangentPlaneSurfaceZ(
  modelId: TangentPlaneModelId,
  x: number,
  y: number
): number {
  switch (modelId) {
    case 'thomas-paraboloid-linearization':
      return x * x + y * y;
    case 'thomas-ex3-quadratic-surface':
      return x * x - x * y + 0.5 * y * y + 3;
    case 'saddle-tangent-plane':
      return x * x - y * y;
    case 'softplus-loss-linearization':
      return stableSoftplus(x - y) + 0.25 * (x * x + y * y);
  }
}

function evaluateAnalyticPartials(
  modelId: TangentPlaneModelId,
  x: number,
  y: number
): { fx: number; fy: number } {
  switch (modelId) {
    case 'thomas-paraboloid-linearization':
      return { fx: 2 * x, fy: 2 * y };
    case 'thomas-ex3-quadratic-surface':
      return { fx: 2 * x - y, fy: -x + y };
    case 'saddle-tangent-plane':
      return { fx: 2 * x, fy: -2 * y };
    case 'softplus-loss-linearization': {
      const s = sigmoid(x - y);
      return { fx: s + 0.5 * x, fy: -s + 0.5 * y };
    }
  }
}

function formatSignedTerm(coeff: number, variable: string): string {
  const sign = coeff >= 0 ? '+' : '-';
  return `${sign} ${Math.abs(coeff).toFixed(2)}${variable}`;
}

export function evaluateTangentPlane(
  input: TangentPlaneInput
): TangentPlaneResult {
  const spec = getTangentPlaneModel(input.modelId);
  const x0 = clamp(input.x0, spec.minCoord, spec.maxCoord);
  const y0 = clamp(input.y0, spec.minCoord, spec.maxCoord);
  const dx = clamp(input.dx, -spec.maxDelta, spec.maxDelta);
  const dy = clamp(input.dy, -spec.maxDelta, spec.maxDelta);

  const z0 = cleanZero(evaluateTangentPlaneSurfaceZ(spec.id, x0, y0));
  const rawPartials = evaluateAnalyticPartials(spec.id, x0, y0);
  const fx = cleanZero(rawPartials.fx);
  const fy = cleanZero(rawPartials.fy);

  const x1 = x0 + dx;
  const y1 = y0 + dy;
  const trueZ = cleanZero(evaluateTangentPlaneSurfaceZ(spec.id, x1, y1));
  const differentialDz = cleanZero(fx * dx + fy * dy);
  const linearApproxZ = cleanZero(z0 + differentialDz);
  const trueDeltaZ = cleanZero(trueZ - z0);
  const approxError = cleanZero(trueDeltaZ - differentialDz);
  const absError = Math.abs(approxError);

  const thomasErrorBound =
    0.5 * spec.secondPartialBoundM * Math.pow(Math.abs(dx) + Math.abs(dy), 2);
  const relativeErrorPct =
    Math.abs(trueDeltaZ) > 1e-9
      ? (absError / Math.abs(trueDeltaZ)) * 100
      : null;

  const stepNorm = Math.hypot(dx, dy);
  const errorOverStep = stepNorm > 1e-12 ? absError / stepNorm : 0;

  const normalUp: readonly [number, number, number] = [
    cleanZero(-fx),
    cleanZero(-fy),
    1
  ];
  const normalMagnitude = Math.hypot(fx, fy, 1);
  const planeConstantD = cleanZero(z0 - fx * x0 - fy * y0);
  const planeEquationText = `L(x, y) = ${fx.toFixed(2)}x ${formatSignedTerm(fy, 'y')} ${formatSignedTerm(planeConstantD, '')}`.trim();

  const h = 1e-5;
  const numFx =
    (evaluateTangentPlaneSurfaceZ(spec.id, x0 + h, y0) -
      evaluateTangentPlaneSurfaceZ(spec.id, x0 - h, y0)) /
    (2 * h);
  const numFy =
    (evaluateTangentPlaneSurfaceZ(spec.id, x0, y0 + h) -
      evaluateTangentPlaneSurfaceZ(spec.id, x0, y0 - h)) /
    (2 * h);
  const finiteDiffFxError = Math.abs(numFx - fx);
  const finiteDiffFyError = Math.abs(numFy - fy);

  const scales = [1.0, 0.5, 0.25, 0.1] as const;
  const stepRows: TangentPlaneStepRow[] = scales.map((scale) => {
    const sdx = dx * scale;
    const sdy = dy * scale;
    const sNorm = Math.hypot(sdx, sdy);
    const sTrueDz = cleanZero(
      evaluateTangentPlaneSurfaceZ(spec.id, x0 + sdx, y0 + sdy) - z0
    );
    const sDiffDz = cleanZero(fx * sdx + fy * sdy);
    const sErr = cleanZero(sTrueDz - sDiffDz);
    const sBound =
      0.5 * spec.secondPartialBoundM * Math.pow(Math.abs(sdx) + Math.abs(sdy), 2);
    return {
      scale,
      dx: sdx,
      dy: sdy,
      stepNorm: sNorm,
      trueDeltaZ: sTrueDz,
      differentialDz: sDiffDz,
      approxError: sErr,
      errorOverStep: sNorm > 1e-12 ? Math.abs(sErr) / sNorm : 0,
      thomasErrorBound: sBound
    };
  });

  return {
    modelId: spec.id,
    x0,
    y0,
    z0,
    dx,
    dy,
    x1,
    y1,
    fx,
    fy,
    normalUp,
    normalMagnitude,
    planeConstantD,
    planeEquationText,
    differentialDz,
    linearApproxZ,
    trueZ,
    trueDeltaZ,
    approxError,
    absError,
    thomasErrorBound,
    relativeErrorPct,
    stepNorm,
    errorOverStep,
    finiteDiffFxError,
    finiteDiffFyError,
    stepRows
  };
}
