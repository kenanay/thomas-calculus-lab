export type PolarAreaLengthModelId =
  | 'cardioid'
  | 'logarithmic-spiral'
  | 'three-leaved-rose'
  | 'archimedean-spiral';

export interface PolarAreaLengthModelSpec {
  readonly id: PolarAreaLengthModelId;
  readonly polarFormulaLatex: string;
  readonly areaIntegralLatex: string;
  readonly lengthIntegralLatex: string;
  readonly minTheta: number;
  readonly maxTheta: number;
  readonly stepTheta: number;
  readonly defaultTheta: number;
  readonly plotRadius: number;
}

export interface PolarAreaLengthInput {
  readonly modelId: PolarAreaLengthModelId;
  readonly theta: number;
}

export interface PolarAreaLengthSamplePoint {
  readonly theta: number;
  readonly r: number;
  readonly drDtheta: number;
  readonly x: number;
  readonly y: number;
  readonly areaDensity: number;
  readonly arcSpeed: number;
  readonly cumulativeArea: number;
  readonly cumulativeLength: number;
}

export interface PolarSectorSlice {
  readonly index: number;
  readonly thetaStart: number;
  readonly thetaEnd: number;
  readonly thetaMid: number;
  readonly rMid: number;
  readonly x1: number;
  readonly y1: number;
  readonly x2: number;
  readonly y2: number;
  readonly sectorArea: number;
}

export interface PolarAreaLengthResult {
  readonly spec: PolarAreaLengthModelSpec;
  readonly theta: number;
  readonly r: number;
  readonly drDtheta: number;
  readonly position: {
    readonly x: number;
    readonly y: number;
  };
  readonly areaDensity: number;
  readonly arcSpeed: number;
  readonly cumulativeArea: number;
  readonly cumulativeLength: number;
  readonly riemannSectorSum: number;
  readonly sectors: readonly PolarSectorSlice[];
  readonly fullCurveSamples: readonly PolarAreaLengthSamplePoint[];
  readonly tracedCurveSamples: readonly PolarAreaLengthSamplePoint[];
  readonly tableRows: readonly PolarAreaLengthSamplePoint[];
}

const POLAR_AREA_LENGTH_SPECS: Record<
  PolarAreaLengthModelId,
  PolarAreaLengthModelSpec
> = {
  cardioid: {
    id: 'cardioid',
    polarFormulaLatex: 'r(\\theta) = 1 - \\cos\\theta',
    areaIntegralLatex:
      'A(\\theta) = \\int_0^{\\theta} \\frac{1}{2}(1-\\cos u)^2\\,du = \\frac{3}{4}\\theta - \\sin\\theta + \\frac{1}{8}\\sin(2\\theta)',
    lengthIntegralLatex:
      'L(\\theta) = \\int_0^{\\theta} 2\\sin(u/2)\\,du = 4\\left(1 - \\cos(\\theta/2)\\right)',
    minTheta: 0,
    maxTheta: 6.28,
    stepTheta: 0.05,
    defaultTheta: 1.5,
    plotRadius: 2.35
  },
  'logarithmic-spiral': {
    id: 'logarithmic-spiral',
    polarFormulaLatex: 'r(\\theta) = e^{0.2\\theta}',
    areaIntegralLatex:
      'A(\\theta) = \\int_0^{\\theta} \\frac{1}{2}e^{0.4u}\\,du = \\frac{5}{4}\\left(e^{0.4\\theta} - 1\\right)',
    lengthIntegralLatex:
      'L(\\theta) = \\int_0^{\\theta} \\sqrt{1.04}\\,e^{0.2u}\\,du = 5\\sqrt{1.04}\\left(e^{0.2\\theta} - 1\\right)',
    minTheta: 0,
    maxTheta: 6.28,
    stepTheta: 0.05,
    defaultTheta: 1.5,
    plotRadius: 3.7
  },
  'three-leaved-rose': {
    id: 'three-leaved-rose',
    polarFormulaLatex: 'r(\\theta) = 2\\cos(3\\theta)',
    areaIntegralLatex:
      'A(\\theta) = \\int_0^{\\theta} 2\\cos^2(3u)\\,du = \\theta + \\frac{1}{6}\\sin(6\\theta)',
    lengthIntegralLatex:
      'L(\\theta) = \\int_0^{\\theta} \\sqrt{4\\cos^2(3u) + 36\\sin^2(3u)}\\,du',
    minTheta: 0,
    maxTheta: 3.14,
    stepTheta: 0.05,
    defaultTheta: 1.5,
    plotRadius: 2.35
  },
  'archimedean-spiral': {
    id: 'archimedean-spiral',
    polarFormulaLatex: 'r(\\theta) = 0.5\\theta',
    areaIntegralLatex:
      'A(\\theta) = \\int_0^{\\theta} \\frac{1}{8}u^2\\,du = \\frac{\\theta^3}{24}',
    lengthIntegralLatex:
      'L(\\theta) = \\frac{1}{4}\\left(\\theta\\sqrt{1+\\theta^2} + \\ln\\left(\\theta + \\sqrt{1+\\theta^2}\\right)\\right)',
    minTheta: 0,
    maxTheta: 6.28,
    stepTheta: 0.05,
    defaultTheta: 1.5,
    plotRadius: 3.35
  }
};

export function listPolarAreaLengthModels(): readonly PolarAreaLengthModelSpec[] {
  return [
    POLAR_AREA_LENGTH_SPECS.cardioid,
    POLAR_AREA_LENGTH_SPECS['logarithmic-spiral'],
    POLAR_AREA_LENGTH_SPECS['three-leaved-rose'],
    POLAR_AREA_LENGTH_SPECS['archimedean-spiral']
  ];
}

export function getPolarAreaLengthModelSpec(
  modelId: PolarAreaLengthModelId
): PolarAreaLengthModelSpec {
  return POLAR_AREA_LENGTH_SPECS[modelId];
}

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return min;
  }
  return Math.min(Math.max(value, min), max);
}

function integrateRoseArcLengthSimpson(theta: number): number {
  if (theta <= 0) {
    return 0;
  }
  const n = 200;
  const h = theta / n;
  const speed = (u: number) => {
    const c = Math.cos(3 * u);
    const s = Math.sin(3 * u);
    return Math.sqrt(4 * c * c + 36 * s * s);
  };
  let sum = speed(0) + speed(theta);
  for (let i = 1; i < n; i += 1) {
    const u = i * h;
    sum += (i % 2 === 1 ? 4 : 2) * speed(u);
  }
  return (h / 3) * sum;
}

export function evaluatePolarAreaLengthPoint(
  modelId: PolarAreaLengthModelId,
  theta: number
): PolarAreaLengthSamplePoint {
  let r = 0;
  let drDtheta = 0;
  let cumulativeArea = 0;
  let cumulativeLength = 0;

  switch (modelId) {
    case 'cardioid':
      r = 1 - Math.cos(theta);
      drDtheta = Math.sin(theta);
      cumulativeArea =
        0.75 * theta - Math.sin(theta) + 0.125 * Math.sin(2 * theta);
      cumulativeLength = 4 * (1 - Math.cos(theta / 2));
      break;
    case 'logarithmic-spiral':
      r = Math.exp(0.2 * theta);
      drDtheta = 0.2 * r;
      cumulativeArea = 1.25 * (Math.exp(0.4 * theta) - 1);
      cumulativeLength = 5 * Math.sqrt(1.04) * (Math.exp(0.2 * theta) - 1);
      break;
    case 'three-leaved-rose':
      r = 2 * Math.cos(3 * theta);
      drDtheta = -6 * Math.sin(3 * theta);
      cumulativeArea = theta + Math.sin(6 * theta) / 6;
      cumulativeLength = integrateRoseArcLengthSimpson(theta);
      break;
    case 'archimedean-spiral': {
      r = 0.5 * theta;
      drDtheta = 0.5;
      cumulativeArea = (theta * theta * theta) / 24;
      const root = Math.sqrt(1 + theta * theta);
      cumulativeLength = 0.25 * (theta * root + Math.log(theta + root));
      break;
    }
  }

  const x = r * Math.cos(theta);
  const y = r * Math.sin(theta);
  const areaDensity = 0.5 * r * r;
  const arcSpeed = Math.hypot(r, drDtheta);

  return {
    theta,
    r,
    drDtheta,
    x,
    y,
    areaDensity,
    arcSpeed,
    cumulativeArea,
    cumulativeLength
  };
}

export function evaluatePolarAreaLengthLab(
  input: PolarAreaLengthInput
): PolarAreaLengthResult {
  const spec = getPolarAreaLengthModelSpec(input.modelId);
  const theta = clamp(input.theta, spec.minTheta, spec.maxTheta);
  const current = evaluatePolarAreaLengthPoint(spec.id, theta);

  const sectorCount = 12;
  const sectors: PolarSectorSlice[] = [];
  let riemannSectorSum = 0;

  if (theta > 0) {
    const dTheta = theta / sectorCount;
    for (let i = 0; i < sectorCount; i += 1) {
      const thetaStart = i * dTheta;
      const thetaEnd = (i + 1) * dTheta;
      const thetaMid = 0.5 * (thetaStart + thetaEnd);
      const midPt = evaluatePolarAreaLengthPoint(spec.id, thetaMid);
      const rMid = midPt.r;
      const x1 = rMid * Math.cos(thetaStart);
      const y1 = rMid * Math.sin(thetaStart);
      const x2 = rMid * Math.cos(thetaEnd);
      const y2 = rMid * Math.sin(thetaEnd);
      const sectorArea = 0.5 * rMid * rMid * dTheta;
      riemannSectorSum += sectorArea;
      sectors.push({
        index: i + 1,
        thetaStart,
        thetaEnd,
        thetaMid,
        rMid,
        x1,
        y1,
        x2,
        y2,
        sectorArea
      });
    }
  }

  const fullSteps = 160;
  const fullCurveSamples: PolarAreaLengthSamplePoint[] = [];
  for (let i = 0; i <= fullSteps; i += 1) {
    const u =
      spec.minTheta + ((spec.maxTheta - spec.minTheta) * i) / fullSteps;
    fullCurveSamples.push(evaluatePolarAreaLengthPoint(spec.id, u));
  }

  const tracedSteps = 90;
  const tracedCurveSamples: PolarAreaLengthSamplePoint[] = [];
  for (let i = 0; i <= tracedSteps; i += 1) {
    const u = spec.minTheta + ((theta - spec.minTheta) * i) / tracedSteps;
    tracedCurveSamples.push(evaluatePolarAreaLengthPoint(spec.id, u));
  }

  const canonicalAngles =
    spec.id === 'three-leaved-rose'
      ? [
          0,
          Math.PI / 6,
          Math.PI / 3,
          1.5,
          Math.PI / 2,
          (2 * Math.PI) / 3,
          (5 * Math.PI) / 6,
          Math.PI
        ]
      : [
          0,
          Math.PI / 4,
          1.5,
          Math.PI / 2,
          Math.PI,
          (3 * Math.PI) / 2,
          5.0,
          2 * Math.PI
        ];

  const tableRows = canonicalAngles.map((ang) =>
    evaluatePolarAreaLengthPoint(spec.id, ang)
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
    areaDensity: current.areaDensity,
    arcSpeed: current.arcSpeed,
    cumulativeArea: current.cumulativeArea,
    cumulativeLength: current.cumulativeLength,
    riemannSectorSum,
    sectors,
    fullCurveSamples,
    tracedCurveSamples,
    tableRows
  };
}

