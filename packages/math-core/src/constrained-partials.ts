export type ConstrainedPartialModelId =
  | 'thomas-ex1-paraboloid-constraint'
  | 'thomas-ex2-sphere-constraint'
  | 'ideal-gas-thermodynamics'
  | 'ai-implicit-hyperparam-sensitivity';

export type ConstrainedFixedVar = 'y-fixed' | 'z-fixed';

export interface ConstrainedPartialModelSpec {
  readonly id: ConstrainedPartialModelId;
  readonly objectiveTex: string;
  readonly constraintTex: string;
  readonly defaultX: number;
  readonly defaultY: number;
  readonly minX: number;
  readonly maxX: number;
  readonly minY: number;
  readonly maxY: number;
  readonly zDisplayMin: number;
  readonly zDisplayMax: number;
  readonly shortLabel: string;
}

export interface ConstrainedPartialComparisonRow {
  readonly mode: 'unconstrained' | 'y-fixed' | 'z-fixed';
  readonly directPart: number;
  readonly indirectPart: number;
  readonly totalDerivative: number;
}

export interface ConstrainedPartialInput {
  readonly modelId: ConstrainedPartialModelId;
  readonly x: number;
  readonly y: number;
}

export interface ConstrainedPartialResult {
  readonly modelId: ConstrainedPartialModelId;
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly w: number;
  readonly gResidual: number;
  readonly fx: number;
  readonly fy: number;
  readonly fz: number;
  readonly gx: number;
  readonly gy: number;
  readonly gz: number;
  readonly dzDxYFixed: number;
  readonly dyDxZFixed: number;
  readonly dwDxYFixed: number;
  readonly dwDxZFixed: number;
  readonly dxDyZFixed: number;
  readonly dyDzXFixed: number;
  readonly cyclicProduct: number;
  readonly finiteDiffYFixedError: number;
  readonly finiteDiffZFixedError: number;
  readonly comparisonRows: readonly ConstrainedPartialComparisonRow[];
}

const CONSTRAINED_PARTIAL_MODELS: readonly ConstrainedPartialModelSpec[] = [
  {
    id: 'thomas-ex1-paraboloid-constraint',
    objectiveTex: 'w = f(x, y, z) = x^2 + y^2 + z^2',
    constraintTex: 'g(x, y, z) = x^2 + y^2 - z = 0',
    defaultX: 2.0,
    defaultY: 1.0,
    minX: 0.5,
    maxX: 2.5,
    minY: 0.5,
    maxY: 2.5,
    zDisplayMin: 0.0,
    zDisplayMax: 13.0,
    shortLabel: 'w = x²+y²+z²  |  z = x²+y²'
  },
  {
    id: 'thomas-ex2-sphere-constraint',
    objectiveTex: 'w = f(x, y, z) = x + 2y + 3z',
    constraintTex: 'g(x, y, z) = x^2 + y^2 + z^2 - 14 = 0',
    defaultX: 2.0,
    defaultY: 1.0,
    minX: 0.5,
    maxX: 2.5,
    minY: 0.5,
    maxY: 2.5,
    zDisplayMin: 0.0,
    zDisplayMax: 4.0,
    shortLabel: 'w = x+2y+3z  |  x²+y²+z² = 14'
  },
  {
    id: 'ideal-gas-thermodynamics',
    objectiveTex: 'w = f(x, y, z) = 2x + 3y + z',
    constraintTex: 'g(x, y, z) = xy - z = 0 \\;\\; (PV = T)',
    defaultX: 2.0,
    defaultY: 3.0,
    minX: 0.8,
    maxX: 3.5,
    minY: 0.8,
    maxY: 3.5,
    zDisplayMin: 0.0,
    zDisplayMax: 13.0,
    shortLabel: 'w = 2P+3V+T  |  PV = T'
  },
  {
    id: 'ai-implicit-hyperparam-sensitivity',
    objectiveTex: 'w = (z - 1)^2 + 0.1x^2 + 0.2y^2',
    constraintTex: 'g(x, y, z) = (1 + x)z - y = 0',
    defaultX: 1.0,
    defaultY: 3.0,
    minX: 0.2,
    maxX: 3.0,
    minY: 1.0,
    maxY: 4.0,
    zDisplayMin: 0.0,
    zDisplayMax: 4.0,
    shortLabel: 'Loss(λ,y,z*)  |  (1+λ)z* = y'
  }
];

function cleanZero(val: number): number {
  return Math.abs(val) < 1e-12 ? 0 : val;
}

function clamp(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.min(max, Math.max(min, val));
}

export function listConstrainedPartialModels(): readonly ConstrainedPartialModelSpec[] {
  return CONSTRAINED_PARTIAL_MODELS;
}

export function getConstrainedPartialModel(
  modelId: ConstrainedPartialModelId
): ConstrainedPartialModelSpec {
  const found = CONSTRAINED_PARTIAL_MODELS.find((m) => m.id === modelId);
  return found ?? CONSTRAINED_PARTIAL_MODELS[0]!;
}

export function evaluateConstrainedSurfaceZ(
  modelId: ConstrainedPartialModelId,
  x: number,
  y: number
): number {
  switch (modelId) {
    case 'thomas-ex1-paraboloid-constraint':
      return x * x + y * y;
    case 'thomas-ex2-sphere-constraint':
      return Math.sqrt(Math.max(0.25, 14 - x * x - y * y));
    case 'ideal-gas-thermodynamics':
      return x * y;
    case 'ai-implicit-hyperparam-sensitivity':
      return y / (1 + x);
  }
}

export function evaluateConstrainedW(
  modelId: ConstrainedPartialModelId,
  x: number,
  y: number,
  z: number
): number {
  switch (modelId) {
    case 'thomas-ex1-paraboloid-constraint':
      return x * x + y * y + z * z;
    case 'thomas-ex2-sphere-constraint':
      return x + 2 * y + 3 * z;
    case 'ideal-gas-thermodynamics':
      return 2 * x + 3 * y + z;
    case 'ai-implicit-hyperparam-sensitivity':
      return Math.pow(z - 1, 2) + 0.1 * x * x + 0.2 * y * y;
  }
}

export function evaluateYForFixedZ(
  modelId: ConstrainedPartialModelId,
  x: number,
  z: number
): number {
  switch (modelId) {
    case 'thomas-ex1-paraboloid-constraint':
      return Math.sqrt(Math.max(1e-6, z - x * x));
    case 'thomas-ex2-sphere-constraint':
      return Math.sqrt(Math.max(1e-6, 14 - x * x - z * z));
    case 'ideal-gas-thermodynamics':
      return z / Math.max(1e-6, x);
    case 'ai-implicit-hyperparam-sensitivity':
      return (1 + x) * z;
  }
}

export function evaluateConstrainedPartials(
  input: ConstrainedPartialInput
): ConstrainedPartialResult {
  const spec = getConstrainedPartialModel(input.modelId);
  const x = clamp(input.x, spec.minX, spec.maxX);
  const y = clamp(input.y, spec.minY, spec.maxY);
  const z = cleanZero(evaluateConstrainedSurfaceZ(spec.id, x, y));
  const w = cleanZero(evaluateConstrainedW(spec.id, x, y, z));

  let fx = 0;
  let fy = 0;
  let fz = 0;
  let gx = 0;
  let gy = 0;
  let gz = 0;
  let gResidual = 0;

  switch (spec.id) {
    case 'thomas-ex1-paraboloid-constraint':
      fx = 2 * x;
      fy = 2 * y;
      fz = 2 * z;
      gx = 2 * x;
      gy = 2 * y;
      gz = -1;
      gResidual = x * x + y * y - z;
      break;
    case 'thomas-ex2-sphere-constraint':
      fx = 1;
      fy = 2;
      fz = 3;
      gx = 2 * x;
      gy = 2 * y;
      gz = 2 * z;
      gResidual = x * x + y * y + z * z - 14;
      break;
    case 'ideal-gas-thermodynamics':
      fx = 2;
      fy = 3;
      fz = 1;
      gx = y;
      gy = x;
      gz = -1;
      gResidual = x * y - z;
      break;
    case 'ai-implicit-hyperparam-sensitivity':
      fx = 0.2 * x;
      fy = 0.4 * y;
      fz = 2 * (z - 1);
      gx = z;
      gy = -1;
      gz = 1 + x;
      gResidual = (1 + x) * z - y;
      break;
  }

  const dzDxYFixed = cleanZero(-gx / gz);
  const dyDxZFixed = cleanZero(-gx / gy);
  const dwDxYFixed = cleanZero(fx + fz * dzDxYFixed);
  const dwDxZFixed = cleanZero(fx + fy * dyDxZFixed);

  const dxDyZFixed = cleanZero(-gy / gx);
  const dyDzXFixed = cleanZero(-gz / gy);
  const cyclicProduct = cleanZero(dxDyZFixed * dyDzXFixed * dzDxYFixed);

  // Numerical central finite-difference verification along both constraint slices
  const h = 1e-5;
  const zPlus = evaluateConstrainedSurfaceZ(spec.id, x + h, y);
  const zMinus = evaluateConstrainedSurfaceZ(spec.id, x - h, y);
  const numYFixed =
    (evaluateConstrainedW(spec.id, x + h, y, zPlus) -
      evaluateConstrainedW(spec.id, x - h, y, zMinus)) /
    (2 * h);

  const yPlus = evaluateYForFixedZ(spec.id, x + h, z);
  const yMinus = evaluateYForFixedZ(spec.id, x - h, z);
  const numZFixed =
    (evaluateConstrainedW(spec.id, x + h, yPlus, z) -
      evaluateConstrainedW(spec.id, x - h, yMinus, z)) /
    (2 * h);

  const finiteDiffYFixedError = Math.abs(numYFixed - dwDxYFixed);
  const finiteDiffZFixedError = Math.abs(numZFixed - dwDxZFixed);

  const comparisonRows: readonly ConstrainedPartialComparisonRow[] = [
    {
      mode: 'unconstrained',
      directPart: cleanZero(fx),
      indirectPart: 0,
      totalDerivative: cleanZero(fx)
    },
    {
      mode: 'y-fixed',
      directPart: cleanZero(fx),
      indirectPart: cleanZero(fz * dzDxYFixed),
      totalDerivative: dwDxYFixed
    },
    {
      mode: 'z-fixed',
      directPart: cleanZero(fx),
      indirectPart: cleanZero(fy * dyDxZFixed),
      totalDerivative: dwDxZFixed
    }
  ];

  return {
    modelId: spec.id,
    x,
    y,
    z,
    w,
    gResidual: cleanZero(gResidual),
    fx: cleanZero(fx),
    fy: cleanZero(fy),
    fz: cleanZero(fz),
    gx: cleanZero(gx),
    gy: cleanZero(gy),
    gz: cleanZero(gz),
    dzDxYFixed,
    dyDxZFixed,
    dwDxYFixed,
    dwDxZFixed,
    dxDyZFixed,
    dyDzXFixed,
    cyclicProduct,
    finiteDiffYFixedError,
    finiteDiffZFixedError,
    comparisonRows
  };
}
