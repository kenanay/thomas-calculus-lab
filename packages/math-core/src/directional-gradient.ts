export type DirectionalGradientModelId =
  | 'elliptic-bowl-345'
  | 'thomas-ex3-ellipse-normal'
  | 'saddle-gradient-field'
  | 'gaussian-peak-ascent';

export interface GradientVector2D {
  readonly x: number;
  readonly y: number;
}

export interface DirectionalGradientModelSpec {
  readonly id: DirectionalGradientModelId;
  readonly formulaLatex: string;
  readonly gradientLatex: string;
  readonly minCoord: number;
  readonly maxCoord: number;
  readonly defaultX: number;
  readonly defaultY: number;
  readonly defaultAngleDeg: number;
  readonly contourLevels: readonly number[];
}

export interface DirectionalAngleSampleRow {
  readonly angleDeg: number;
  readonly ux: number;
  readonly uy: number;
  readonly directionalDeriv: number;
  readonly angleBetweenDeg: number;
}

export interface DirectionalGradientInput {
  readonly modelId: DirectionalGradientModelId;
  readonly x: number;
  readonly y: number;
  readonly angleDeg: number;
}

export interface DirectionalGradientResult {
  readonly modelId: DirectionalGradientModelId;
  readonly formulaLatex: string;
  readonly gradientLatex: string;
  readonly x: number;
  readonly y: number;
  readonly zValue: number;
  readonly angleDeg: number;
  readonly unitDirU: GradientVector2D;
  readonly gradient: GradientVector2D;
  readonly gradientNorm: number;
  readonly steepestAscentAngleDeg: number;
  readonly steepestDescentAngleDeg: number;
  readonly tangentAngleDeg: number;
  readonly directionalDeriv: number;
  readonly directionalDerivNumeric: number;
  readonly maxAscentRate: number;
  readonly maxDescentRate: number;
  readonly anglePhiDeg: number;
  readonly levelTangentDotGrad: number;
  readonly samples: readonly DirectionalAngleSampleRow[];
}

const DIRECTIONAL_GRADIENT_MODELS: Record<
  DirectionalGradientModelId,
  DirectionalGradientModelSpec
> = {
  'elliptic-bowl-345': {
    id: 'elliptic-bowl-345',
    formulaLatex: 'f(x, y) = \\tfrac{1}{2}x^2 + y^2 \\qquad (\\text{3-4-5 Elliptic Bowl})',
    gradientLatex:
      '\\nabla f = \\langle x,\\; 2y \\rangle, \\qquad D_{\\mathbf{u}} f = \\nabla f \\cdot \\mathbf{u} = |\\nabla f|\\cos\\phi',
    minCoord: -4,
    maxCoord: 4,
    defaultX: 3.0,
    defaultY: 2.0,
    defaultAngleDeg: 0,
    contourLevels: [2, 4.5, 8.5, 13, 18]
  },
  'thomas-ex3-ellipse-normal': {
    id: 'thomas-ex3-ellipse-normal',
    formulaLatex: 'f(x, y) = x^2 + 4y^2 \\qquad (\\text{Thomas 14.5 Ex. 3–4})',
    gradientLatex:
      '\\nabla f = \\langle 2x,\\; 8y \\rangle \\perp \\text{Level Ellipse } x^2 + 4y^2 = c',
    minCoord: -4,
    maxCoord: 4,
    defaultX: 2.0,
    defaultY: 1.0,
    defaultAngleDeg: 0,
    contourLevels: [2, 5, 8, 14, 22]
  },
  'saddle-gradient-field': {
    id: 'saddle-gradient-field',
    formulaLatex: 'f(x, y) = x^2 - y^2 \\qquad (\\text{Hyperbolic Saddle Field})',
    gradientLatex:
      '\\nabla f = \\langle 2x,\\; -2y \\rangle, \\qquad \\nabla f(2, 1.5) = \\langle 4, -3 \\rangle,\\; |\\nabla f| = 5',
    minCoord: -4,
    maxCoord: 4,
    defaultX: 2.0,
    defaultY: 1.5,
    defaultAngleDeg: 0,
    contourLevels: [-6, -2, 0, 1.75, 6]
  },
  'gaussian-peak-ascent': {
    id: 'gaussian-peak-ascent',
    formulaLatex: 'f(x, y) = 4e^{-(x^2 + y^2)/4} \\qquad (\\text{Gaussian Peak})',
    gradientLatex:
      '\\nabla f = \\left\\langle -\\tfrac{x}{2}f,\\; -\\tfrac{y}{2}f \\right\\rangle \\; (\\text{points directly toward origin peak})',
    minCoord: -4,
    maxCoord: 4,
    defaultX: 2.0,
    defaultY: 0.0,
    defaultAngleDeg: 180,
    contourLevels: [0.6, 1.4715, 2.4, 3.2, 3.8]
  }
};

export function listDirectionalGradientModels(): readonly DirectionalGradientModelSpec[] {
  return [
    DIRECTIONAL_GRADIENT_MODELS['elliptic-bowl-345'],
    DIRECTIONAL_GRADIENT_MODELS['thomas-ex3-ellipse-normal'],
    DIRECTIONAL_GRADIENT_MODELS['saddle-gradient-field'],
    DIRECTIONAL_GRADIENT_MODELS['gaussian-peak-ascent']
  ];
}

export function getDirectionalGradientModel(
  modelId: DirectionalGradientModelId
): DirectionalGradientModelSpec {
  const spec = DIRECTIONAL_GRADIENT_MODELS[modelId];
  if (!spec) {
    throw new Error(`Unknown directional gradient model: ${String(modelId)}`);
  }
  return spec;
}

function cleanZero(val: number): number {
  return Math.abs(val) < 1e-12 ? 0 : val;
}

function normalizeDeg(deg: number): number {
  const m = ((deg % 360) + 360) % 360;
  return cleanZero(m);
}

export function evaluateScalarFieldXY(
  modelId: DirectionalGradientModelId,
  x: number,
  y: number
): number {
  if (modelId === 'elliptic-bowl-345') {
    return cleanZero(0.5 * x * x + y * y);
  }
  if (modelId === 'thomas-ex3-ellipse-normal') {
    return cleanZero(x * x + 4 * y * y);
  }
  if (modelId === 'saddle-gradient-field') {
    return cleanZero(x * x - y * y);
  }
  return cleanZero(4 * Math.exp(-0.25 * (x * x + y * y)));
}

function evaluateGradientXY(
  modelId: DirectionalGradientModelId,
  x: number,
  y: number
): GradientVector2D {
  if (modelId === 'elliptic-bowl-345') {
    return { x: cleanZero(x), y: cleanZero(2 * y) };
  }
  if (modelId === 'thomas-ex3-ellipse-normal') {
    return { x: cleanZero(2 * x), y: cleanZero(8 * y) };
  }
  if (modelId === 'saddle-gradient-field') {
    return { x: cleanZero(2 * x), y: cleanZero(-2 * y) };
  }
  const f = 4 * Math.exp(-0.25 * (x * x + y * y));
  return { x: cleanZero(-0.5 * x * f), y: cleanZero(-0.5 * y * f) };
}

export function evaluateDirectionalGradient(
  input: DirectionalGradientInput
): DirectionalGradientResult {
  const spec = getDirectionalGradientModel(input.modelId);
  if (
    !Number.isFinite(input.x) ||
    !Number.isFinite(input.y) ||
    !Number.isFinite(input.angleDeg)
  ) {
    throw new Error('Coordinates and direction angle must be finite numbers.');
  }

  const cx = cleanZero(
    Math.min(spec.maxCoord, Math.max(spec.minCoord, input.x))
  );
  const cy = cleanZero(
    Math.min(spec.maxCoord, Math.max(spec.minCoord, input.y))
  );
  const angleDeg = normalizeDeg(input.angleDeg);
  const rad = (angleDeg * Math.PI) / 180;

  const unitDirU: GradientVector2D = {
    x: cleanZero(Math.cos(rad)),
    y: cleanZero(Math.sin(rad))
  };

  const zValue = evaluateScalarFieldXY(spec.id, cx, cy);
  const gradient = evaluateGradientXY(spec.id, cx, cy);
  const gradientNorm = cleanZero(Math.hypot(gradient.x, gradient.y));

  const directionalDeriv = cleanZero(
    gradient.x * unitDirU.x + gradient.y * unitDirU.y
  );

  const h = 1e-5;
  const directionalDerivNumeric = cleanZero(
    (evaluateScalarFieldXY(spec.id, cx + h * unitDirU.x, cy + h * unitDirU.y) -
      evaluateScalarFieldXY(spec.id, cx - h * unitDirU.x, cy - h * unitDirU.y)) /
      (2 * h)
  );

  const steepestAscentAngleDeg =
    gradientNorm > 1e-12
      ? normalizeDeg((Math.atan2(gradient.y, gradient.x) * 180) / Math.PI)
      : 0;
  const steepestDescentAngleDeg = normalizeDeg(steepestAscentAngleDeg + 180);
  const tangentAngleDeg = normalizeDeg(steepestAscentAngleDeg + 90);

  const cosPhi =
    gradientNorm > 1e-12
      ? Math.max(-1, Math.min(1, directionalDeriv / gradientNorm))
      : 1;
  const anglePhiDeg = cleanZero((Math.acos(cosPhi) * 180) / Math.PI);

  // Tangent unit vector to level curve f(x,y) = c is (-fy, fx) / |grad|
  const levelTangentDotGrad =
    gradientNorm > 1e-12
      ? cleanZero(
          (gradient.x * -gradient.y + gradient.y * gradient.x) / gradientNorm
        )
      : 0;

  const sampleAngles = [0, 45, 90, 135, 180];
  const samples: DirectionalAngleSampleRow[] = sampleAngles.map((deg) => {
    const r = (deg * Math.PI) / 180;
    const ux = cleanZero(Math.cos(r));
    const uy = cleanZero(Math.sin(r));
    const du = cleanZero(gradient.x * ux + gradient.y * uy);
    const cp =
      gradientNorm > 1e-12
        ? Math.max(-1, Math.min(1, du / gradientNorm))
        : 1;
    return {
      angleDeg: deg,
      ux,
      uy,
      directionalDeriv: du,
      angleBetweenDeg: cleanZero((Math.acos(cp) * 180) / Math.PI)
    };
  });

  return {
    modelId: spec.id,
    formulaLatex: spec.formulaLatex,
    gradientLatex: spec.gradientLatex,
    x: cx,
    y: cy,
    zValue,
    angleDeg,
    unitDirU,
    gradient,
    gradientNorm,
    steepestAscentAngleDeg,
    steepestDescentAngleDeg,
    tangentAngleDeg,
    directionalDeriv,
    directionalDerivNumeric,
    maxAscentRate: gradientNorm,
    maxDescentRate: cleanZero(-gradientNorm),
    anglePhiDeg,
    levelTangentDotGrad,
    samples
  };
}
