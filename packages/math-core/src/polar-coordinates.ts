export type PolarCoordinatesModelId =
  | 'polar-circle-cos'
  | 'polar-circle-sin'
  | 'cartesian-line-polar'
  | 'cardioid-radial';

export interface PolarCoordinatesModelSpec {
  readonly id: PolarCoordinatesModelId;
  readonly polarEquationLatex: string;
  readonly cartesianEquationLatex: string;
  readonly conversionIdentityLatex: string;
  readonly minR: number;
  readonly maxR: number;
  readonly stepR: number;
  readonly defaultR: number;
  readonly minTheta: number;
  readonly maxTheta: number;
  readonly stepTheta: number;
  readonly defaultTheta: number;
  readonly plotRadius: number;
}

export interface PolarCoordinatesInput {
  readonly modelId: PolarCoordinatesModelId;
  readonly r: number;
  readonly theta: number;
}

export interface PolarEquivalentPair {
  readonly label: string;
  readonly r: number;
  readonly theta: number;
}

export interface PolarCurveSamplePoint {
  readonly theta: number;
  readonly r: number;
  readonly x: number;
  readonly y: number;
}

export interface PolarCoordinatesResult {
  readonly spec: PolarCoordinatesModelSpec;
  readonly r: number;
  readonly theta: number;
  readonly thetaDegrees: number;
  readonly cartesian: {
    readonly x: number;
    readonly y: number;
  };
  readonly principalPolar: {
    readonly r: number;
    readonly theta: number;
  };
  readonly equivalentPairs: {
    readonly oppositeSignPlusPi: PolarEquivalentPair;
    readonly sameSignPlus2Pi: PolarEquivalentPair;
    readonly oppositeSignMinusPi: PolarEquivalentPair;
  };
  readonly curveAtTheta: {
    readonly r: number;
    readonly x: number;
    readonly y: number;
  };
  readonly curveSamples: readonly PolarCurveSamplePoint[];
  readonly tableRows: readonly PolarCurveSamplePoint[];
}

const POLAR_COORDINATES_SPECS: Record<
  PolarCoordinatesModelId,
  PolarCoordinatesModelSpec
> = {
  'polar-circle-cos': {
    id: 'polar-circle-cos',
    polarEquationLatex: 'r = 4\\cos\\theta',
    cartesianEquationLatex: '(x - 2)^2 + y^2 = 4',
    conversionIdentityLatex: 'r = 4\\cos\\theta \\iff r^2 = 4r\\cos\\theta \\iff x^2 + y^2 = 4x',
    minR: -4.0,
    maxR: 4.0,
    stepR: 0.05,
    defaultR: 2.0,
    minTheta: -3.14,
    maxTheta: 3.14,
    stepTheta: 0.05,
    defaultTheta: 1.0,
    plotRadius: 4.5
  },
  'polar-circle-sin': {
    id: 'polar-circle-sin',
    polarEquationLatex: 'r = 4\\sin\\theta',
    cartesianEquationLatex: 'x^2 + (y - 2)^2 = 4',
    conversionIdentityLatex: 'r = 4\\sin\\theta \\iff r^2 = 4r\\sin\\theta \\iff x^2 + y^2 = 4y',
    minR: -4.0,
    maxR: 4.0,
    stepR: 0.05,
    defaultR: 2.0,
    minTheta: -3.14,
    maxTheta: 3.14,
    stepTheta: 0.05,
    defaultTheta: 1.0,
    plotRadius: 4.5
  },
  'cartesian-line-polar': {
    id: 'cartesian-line-polar',
    polarEquationLatex: 'r = \\frac{2}{\\cos\\theta + \\sin\\theta}',
    cartesianEquationLatex: 'x + y = 2',
    conversionIdentityLatex: 'r(\\cos\\theta + \\sin\\theta) = 2 \\iff r\\cos(\\theta - \\pi/4) = \\sqrt{2}',
    minR: -4.0,
    maxR: 4.0,
    stepR: 0.05,
    defaultR: 2.0,
    minTheta: -3.14,
    maxTheta: 3.14,
    stepTheta: 0.05,
    defaultTheta: 1.0,
    plotRadius: 4.5
  },
  'cardioid-radial': {
    id: 'cardioid-radial',
    polarEquationLatex: 'r = 2(1 - \\cos\\theta)',
    cartesianEquationLatex: '(x^2 + y^2 + 2x)^2 = 4(x^2 + y^2)',
    conversionIdentityLatex: 'r^2 = 2r - 2r\\cos\\theta \\iff x^2 + y^2 + 2x = 2\\sqrt{x^2 + y^2}',
    minR: -4.0,
    maxR: 4.0,
    stepR: 0.05,
    defaultR: 2.0,
    minTheta: -3.14,
    maxTheta: 3.14,
    stepTheta: 0.05,
    defaultTheta: 1.0,
    plotRadius: 4.5
  }
};

export function listPolarCoordinatesModels(): readonly PolarCoordinatesModelSpec[] {
  return [
    POLAR_COORDINATES_SPECS['polar-circle-cos'],
    POLAR_COORDINATES_SPECS['polar-circle-sin'],
    POLAR_COORDINATES_SPECS['cartesian-line-polar'],
    POLAR_COORDINATES_SPECS['cardioid-radial']
  ];
}

export function getPolarCoordinatesModelSpec(
  modelId: PolarCoordinatesModelId
): PolarCoordinatesModelSpec {
  return POLAR_COORDINATES_SPECS[modelId];
}

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return min;
  }
  return Math.min(Math.max(value, min), max);
}

export function polarToCartesian(
  r: number,
  theta: number
): { readonly x: number; readonly y: number } {
  const safeR = Number.isFinite(r) ? r : 0;
  const safeTheta = Number.isFinite(theta) ? theta : 0;
  return {
    x: safeR * Math.cos(safeTheta),
    y: safeR * Math.sin(safeTheta)
  };
}

export function cartesianToPolar(
  x: number,
  y: number
): { readonly r: number; readonly theta: number } {
  const safeX = Number.isFinite(x) ? x : 0;
  const safeY = Number.isFinite(y) ? y : 0;
  const r = Math.hypot(safeX, safeY);
  const theta = r > 1e-12 ? Math.atan2(safeY, safeX) : 0;
  return { r, theta };
}

export function evaluatePolarCurveRadius(
  modelId: PolarCoordinatesModelId,
  theta: number
): number {
  switch (modelId) {
    case 'polar-circle-cos':
      return 4 * Math.cos(theta);
    case 'polar-circle-sin':
      return 4 * Math.sin(theta);
    case 'cartesian-line-polar': {
      const denom = Math.cos(theta) + Math.sin(theta);
      if (Math.abs(denom) < 0.25) {
        return 2 / (denom >= 0 ? 0.25 : -0.25);
      }
      return 2 / denom;
    }
    case 'cardioid-radial':
      return 2 * (1 - Math.cos(theta));
  }
}

export function evaluatePolarCoordinatesLab(
  input: PolarCoordinatesInput
): PolarCoordinatesResult {
  const spec = getPolarCoordinatesModelSpec(input.modelId);
  const r = clamp(input.r, spec.minR, spec.maxR);
  const theta = clamp(input.theta, spec.minTheta, spec.maxTheta);
  const thetaDegrees = (theta * 180) / Math.PI;

  const cartesian = polarToCartesian(r, theta);
  const principalPolar = cartesianToPolar(cartesian.x, cartesian.y);

  const equivalentPairs = {
    oppositeSignPlusPi: {
      label: '(-r, θ + π)',
      r: -r,
      theta: theta + Math.PI
    },
    sameSignPlus2Pi: {
      label: '(r, θ + 2π)',
      r,
      theta: theta + 2 * Math.PI
    },
    oppositeSignMinusPi: {
      label: '(-r, θ - π)',
      r: -r,
      theta: theta - Math.PI
    }
  };

  const curveR = evaluatePolarCurveRadius(spec.id, theta);
  const curvePt = polarToCartesian(curveR, theta);

  const curveSamples: PolarCurveSamplePoint[] = [];
  if (spec.id === 'cartesian-line-polar') {
    for (let i = 0; i <= 80; i += 1) {
      const xVal = -2.2 + (6.4 * i) / 80;
      const yVal = 2 - xVal;
      const pol = cartesianToPolar(xVal, yVal);
      curveSamples.push({
        theta: pol.theta,
        r: pol.r,
        x: xVal,
        y: yVal
      });
    }
  } else {
    const sampleCount = 120;
    for (let i = 0; i <= sampleCount; i += 1) {
      const u = (2 * Math.PI * i) / sampleCount;
      const rVal = evaluatePolarCurveRadius(spec.id, u);
      const xy = polarToCartesian(rVal, u);
      curveSamples.push({
        theta: u,
        r: rVal,
        x: xy.x,
        y: xy.y
      });
    }
  }

  const canonicalThetas = [
    0,
    Math.PI / 6,
    Math.PI / 4,
    Math.PI / 3,
    1.0,
    Math.PI / 2,
    (2 * Math.PI) / 3,
    Math.PI
  ];

  const tableRows: PolarCurveSamplePoint[] = canonicalThetas.map((th) => {
    const rVal = evaluatePolarCurveRadius(spec.id, th);
    const xy = polarToCartesian(rVal, th);
    return {
      theta: th,
      r: rVal,
      x: xy.x,
      y: xy.y
    };
  });

  return {
    spec,
    r,
    theta,
    thetaDegrees,
    cartesian,
    principalPolar,
    equivalentPairs,
    curveAtTheta: {
      r: curveR,
      x: curvePt.x,
      y: curvePt.y
    },
    curveSamples,
    tableRows
  };
}

