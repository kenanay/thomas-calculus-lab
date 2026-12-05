export type PolarGraphingModelId =
  | 'four-leaved-rose'
  | 'cardioid-cos'
  | 'limacon-inner-loop'
  | 'archimedean-spiral';

export type PolarSymmetryKey = 'all-three' | 'x-axis' | 'y-axis' | 'none';

export interface PolarGraphingModelSpec {
  readonly id: PolarGraphingModelId;
  readonly polarFormulaLatex: string;
  readonly drDthetaFormulaLatex: string;
  readonly slopeFormulaLatex: string;
  readonly symmetryKey: PolarSymmetryKey;
  readonly minTheta: number;
  readonly maxTheta: number;
  readonly stepTheta: number;
  readonly defaultTheta: number;
  readonly plotRadius: number;
}

export interface PolarGraphingInput {
  readonly modelId: PolarGraphingModelId;
  readonly theta: number;
}

export interface PolarGraphingSamplePoint {
  readonly theta: number;
  readonly r: number;
  readonly drDtheta: number;
  readonly x: number;
  readonly y: number;
  readonly dxDtheta: number;
  readonly dyDtheta: number;
  readonly dyDx: number | null;
}

export interface PolarGraphingResult {
  readonly spec: PolarGraphingModelSpec;
  readonly theta: number;
  readonly r: number;
  readonly drDtheta: number;
  readonly position: {
    readonly x: number;
    readonly y: number;
  };
  readonly dxDtheta: number;
  readonly dyDtheta: number;
  readonly dyDx: number | null;
  readonly fullCurveSamples: readonly PolarGraphingSamplePoint[];
  readonly tracedCurveSamples: readonly PolarGraphingSamplePoint[];
  readonly tableRows: readonly PolarGraphingSamplePoint[];
}

const POLAR_GRAPHING_SPECS: Record<
  PolarGraphingModelId,
  PolarGraphingModelSpec
> = {
  'four-leaved-rose': {
    id: 'four-leaved-rose',
    polarFormulaLatex: 'r(\\theta) = 2\\cos(2\\theta)',
    drDthetaFormulaLatex: '\\frac{dr}{d\\theta} = -4\\sin(2\\theta)',
    slopeFormulaLatex:
      '\\frac{dy}{dx} = \\frac{-4\\sin(2\\theta)\\sin\\theta + 2\\cos(2\\theta)\\cos\\theta}{-4\\sin(2\\theta)\\cos\\theta - 2\\cos(2\\theta)\\sin\\theta}',
    symmetryKey: 'all-three',
    minTheta: 0,
    maxTheta: 6.28,
    stepTheta: 0.05,
    defaultTheta: 0.5,
    plotRadius: 2.4
  },
  'cardioid-cos': {
    id: 'cardioid-cos',
    polarFormulaLatex: 'r(\\theta) = 1 - \\cos\\theta',
    drDthetaFormulaLatex: '\\frac{dr}{d\\theta} = \\sin\\theta',
    slopeFormulaLatex:
      '\\frac{dy}{dx} = \\frac{\\sin^2\\theta + (1 - \\cos\\theta)\\cos\\theta}{\\sin\\theta\\cos\\theta - (1 - \\cos\\theta)\\sin\\theta}',
    symmetryKey: 'x-axis',
    minTheta: 0,
    maxTheta: 6.28,
    stepTheta: 0.05,
    defaultTheta: 0.5,
    plotRadius: 2.4
  },
  'limacon-inner-loop': {
    id: 'limacon-inner-loop',
    polarFormulaLatex: 'r(\\theta) = 1 + 2\\cos\\theta',
    drDthetaFormulaLatex: '\\frac{dr}{d\\theta} = -2\\sin\\theta',
    slopeFormulaLatex:
      '\\frac{dy}{dx} = \\frac{-2\\sin^2\\theta + (1 + 2\\cos\\theta)\\cos\\theta}{-2\\sin\\theta\\cos\\theta - (1 + 2\\cos\\theta)\\sin\\theta}',
    symmetryKey: 'x-axis',
    minTheta: 0,
    maxTheta: 6.28,
    stepTheta: 0.05,
    defaultTheta: 0.5,
    plotRadius: 3.3
  },
  'archimedean-spiral': {
    id: 'archimedean-spiral',
    polarFormulaLatex: 'r(\\theta) = 0.5\\theta',
    drDthetaFormulaLatex: '\\frac{dr}{d\\theta} = 0.5',
    slopeFormulaLatex:
      '\\frac{dy}{dx} = \\frac{0.5\\sin\\theta + 0.5\\theta\\cos\\theta}{0.5\\cos\\theta - 0.5\\theta\\sin\\theta}',
    symmetryKey: 'none',
    minTheta: 0,
    maxTheta: 6.28,
    stepTheta: 0.05,
    defaultTheta: 0.5,
    plotRadius: 3.4
  }
};

export function listPolarGraphingModels(): readonly PolarGraphingModelSpec[] {
  return [
    POLAR_GRAPHING_SPECS['four-leaved-rose'],
    POLAR_GRAPHING_SPECS['cardioid-cos'],
    POLAR_GRAPHING_SPECS['limacon-inner-loop'],
    POLAR_GRAPHING_SPECS['archimedean-spiral']
  ];
}

export function getPolarGraphingModelSpec(
  modelId: PolarGraphingModelId
): PolarGraphingModelSpec {
  return POLAR_GRAPHING_SPECS[modelId];
}

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return min;
  }
  return Math.min(Math.max(value, min), max);
}

export function evaluatePolarGraphingPoint(
  modelId: PolarGraphingModelId,
  theta: number
): PolarGraphingSamplePoint {
  let r = 0;
  let drDtheta = 0;

  switch (modelId) {
    case 'four-leaved-rose':
      r = 2 * Math.cos(2 * theta);
      drDtheta = -4 * Math.sin(2 * theta);
      break;
    case 'cardioid-cos':
      r = 1 - Math.cos(theta);
      drDtheta = Math.sin(theta);
      break;
    case 'limacon-inner-loop':
      r = 1 + 2 * Math.cos(theta);
      drDtheta = -2 * Math.sin(theta);
      break;
    case 'archimedean-spiral':
      r = 0.5 * theta;
      drDtheta = 0.5;
      break;
  }

  const cosT = Math.cos(theta);
  const sinT = Math.sin(theta);
  const x = r * cosT;
  const y = r * sinT;

  const dxDtheta = drDtheta * cosT - r * sinT;
  const dyDtheta = drDtheta * sinT + r * cosT;
  const dyDx = Math.abs(dxDtheta) > 1e-8 ? dyDtheta / dxDtheta : null;

  return {
    theta,
    r,
    drDtheta,
    x,
    y,
    dxDtheta,
    dyDtheta,
    dyDx
  };
}

export function evaluatePolarGraphingLab(
  input: PolarGraphingInput
): PolarGraphingResult {
  const spec = getPolarGraphingModelSpec(input.modelId);
  const theta = clamp(input.theta, spec.minTheta, spec.maxTheta);
  const current = evaluatePolarGraphingPoint(spec.id, theta);

  const fullSteps = 160;
  const fullCurveSamples: PolarGraphingSamplePoint[] = [];
  for (let i = 0; i <= fullSteps; i += 1) {
    const u =
      spec.minTheta + ((spec.maxTheta - spec.minTheta) * i) / fullSteps;
    fullCurveSamples.push(evaluatePolarGraphingPoint(spec.id, u));
  }

  const tracedSteps = 90;
  const tracedCurveSamples: PolarGraphingSamplePoint[] = [];
  for (let i = 0; i <= tracedSteps; i += 1) {
    const u = spec.minTheta + ((theta - spec.minTheta) * i) / tracedSteps;
    tracedCurveSamples.push(evaluatePolarGraphingPoint(spec.id, u));
  }

  const canonicalAngles = [
    0,
    0.5,
    Math.PI / 4,
    Math.PI / 2,
    (3 * Math.PI) / 4,
    Math.PI,
    (3 * Math.PI) / 2,
    2 * Math.PI
  ];
  const tableRows = canonicalAngles.map((ang) =>
    evaluatePolarGraphingPoint(spec.id, ang)
  );

  return {
    spec,
    theta,
    r: current.r,
    drDtheta: current.drDtheta,
    position: {
      x: current.x,
      y: current.y
    },
    dxDtheta: current.dxDtheta,
    dyDtheta: current.dyDtheta,
    dyDx: current.dyDx,
    fullCurveSamples,
    tracedCurveSamples,
    tableRows
  };
}

