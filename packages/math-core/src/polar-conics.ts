export type PolarConicModelId =
  | 'kepler-ellipse'
  | 'halley-orbit'
  | 'polar-parabola'
  | 'polar-hyperbola';

export type PolarConicOrbitKind = 'ellipse' | 'parabola' | 'hyperbola';

export interface PolarConicModelSpec {
  readonly id: PolarConicModelId;
  readonly orbitKind: PolarConicOrbitKind;
  readonly polarFormulaLatex: string;
  readonly orbitParametersLatex: string;
  readonly eccentricity: number;
  readonly directrixK: number;
  readonly semiLatusRectum: number;
  readonly perihelionRMin: number;
  readonly aphelionRMax: number | null;
  readonly semiMajorAxisA: number | null;
  readonly minTheta: number;
  readonly maxTheta: number;
  readonly stepTheta: number;
  readonly defaultTheta: number;
  readonly xDomain: readonly [number, number];
  readonly yDomain: readonly [number, number];
}

export interface PolarConicInput {
  readonly modelId: PolarConicModelId;
  readonly theta: number;
}

export interface PolarConicSamplePoint {
  readonly theta: number;
  readonly r: number;
  readonly x: number;
  readonly y: number;
  readonly pdDirectrix: number;
  readonly focusDirectrixRatio: number;
}

export interface PolarConicResult {
  readonly spec: PolarConicModelSpec;
  readonly theta: number;
  readonly r: number;
  readonly position: {
    readonly x: number;
    readonly y: number;
  };
  readonly eccentricity: number;
  readonly pdDirectrix: number;
  readonly focusDirectrixRatio: number;
  readonly perihelionRMin: number;
  readonly aphelionRMax: number | null;
  readonly orbitSamples: readonly PolarConicSamplePoint[];
  readonly tableRows: readonly PolarConicSamplePoint[];
}

const POLAR_CONIC_SPECS: Record<PolarConicModelId, PolarConicModelSpec> = {
  'kepler-ellipse': {
    id: 'kepler-ellipse',
    orbitKind: 'ellipse',
    polarFormulaLatex:
      'r(\\theta) = \\frac{6}{2 + \\cos\\theta} = \\frac{3}{1 + 0.5\\cos\\theta}',
    orbitParametersLatex:
      'e = 0.5, \\quad k = 6, \\quad r_{\\min} = a(1-e) = 2, \\quad r_{\\max} = a(1+e) = 6, \\quad a = 4',
    eccentricity: 0.5,
    directrixK: 6,
    semiLatusRectum: 3,
    perihelionRMin: 2,
    aphelionRMax: 6,
    semiMajorAxisA: 4,
    minTheta: 0,
    maxTheta: 6.25,
    stepTheta: 0.05,
    defaultTheta: 1.0,
    xDomain: [-7.2, 7.2],
    yDomain: [-4.8, 4.8]
  },
  'halley-orbit': {
    id: 'halley-orbit',
    orbitKind: 'ellipse',
    polarFormulaLatex: 'r(\\theta) = \\frac{1.6}{1 + 0.8\\cos\\theta}',
    orbitParametersLatex:
      'e = 0.8, \\quad k = 2, \\quad r_{\\min} = \\frac{8}{9} \\approx 0.8889, \\quad r_{\\max} = 8, \\quad a = \\frac{40}{9}',
    eccentricity: 0.8,
    directrixK: 2,
    semiLatusRectum: 1.6,
    perihelionRMin: 1.6 / 1.8,
    aphelionRMax: 8,
    semiMajorAxisA: 40 / 9,
    minTheta: 0,
    maxTheta: 6.25,
    stepTheta: 0.05,
    defaultTheta: 1.0,
    xDomain: [-8.8, 3.2],
    yDomain: [-4.2, 4.2]
  },
  'polar-parabola': {
    id: 'polar-parabola',
    orbitKind: 'parabola',
    polarFormulaLatex: 'r(\\theta) = \\frac{2}{1 + \\cos\\theta}',
    orbitParametersLatex:
      'e = 1.0, \\quad k = 2, \\quad r_{\\min} = \\frac{ke}{2} = 1 \\quad (\\text{Parabolic Escape})',
    eccentricity: 1.0,
    directrixK: 2,
    semiLatusRectum: 2,
    perihelionRMin: 1.0,
    aphelionRMax: null,
    semiMajorAxisA: null,
    minTheta: -2.2,
    maxTheta: 2.2,
    stepTheta: 0.05,
    defaultTheta: 1.0,
    xDomain: [-4.8, 3.2],
    yDomain: [-4.8, 4.8]
  },
  'polar-hyperbola': {
    id: 'polar-hyperbola',
    orbitKind: 'hyperbola',
    polarFormulaLatex: 'r(\\theta) = \\frac{3}{1 + 1.5\\cos\\theta}',
    orbitParametersLatex:
      'e = 1.5, \\quad k = 2, \\quad r_{\\min} = \\frac{3}{2.5} = 1.2 \\quad (\\text{Hyperbolic Flyby})',
    eccentricity: 1.5,
    directrixK: 2,
    semiLatusRectum: 3,
    perihelionRMin: 1.2,
    aphelionRMax: null,
    semiMajorAxisA: 2.4,
    minTheta: -1.8,
    maxTheta: 1.8,
    stepTheta: 0.05,
    defaultTheta: 1.0,
    xDomain: [-4.8, 3.2],
    yDomain: [-4.8, 4.8]
  }
};

export function listPolarConicModels(): readonly PolarConicModelSpec[] {
  return [
    POLAR_CONIC_SPECS['kepler-ellipse'],
    POLAR_CONIC_SPECS['halley-orbit'],
    POLAR_CONIC_SPECS['polar-parabola'],
    POLAR_CONIC_SPECS['polar-hyperbola']
  ];
}

export function getPolarConicModelSpec(
  modelId: PolarConicModelId
): PolarConicModelSpec {
  return POLAR_CONIC_SPECS[modelId];
}

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return min;
  }
  return Math.min(Math.max(value, min), max);
}

export function evaluatePolarConicPoint(
  modelId: PolarConicModelId,
  theta: number
): PolarConicSamplePoint {
  const spec = getPolarConicModelSpec(modelId);
  const denom = 1 + spec.eccentricity * Math.cos(theta);
  const safeDenom = Math.abs(denom) > 1e-6 ? denom : 1e-6;
  const r = spec.semiLatusRectum / safeDenom;
  const x = r * Math.cos(theta);
  const y = r * Math.sin(theta);
  const pdDirectrix = Math.abs(spec.directrixK - x);
  const focusDirectrixRatio =
    pdDirectrix > 1e-8 ? Math.abs(r) / pdDirectrix : spec.eccentricity;

  return {
    theta,
    r,
    x,
    y,
    pdDirectrix,
    focusDirectrixRatio
  };
}

export function evaluatePolarConicLab(
  input: PolarConicInput
): PolarConicResult {
  const spec = getPolarConicModelSpec(input.modelId);
  const theta = clamp(input.theta, spec.minTheta, spec.maxTheta);
  const current = evaluatePolarConicPoint(spec.id, theta);

  const steps = 140;
  const orbitSamples: PolarConicSamplePoint[] = [];
  const sampleMax =
    spec.orbitKind === 'ellipse' ? 2 * Math.PI : spec.maxTheta;
  const sampleMin = spec.orbitKind === 'ellipse' ? 0 : spec.minTheta;

  for (let i = 0; i <= steps; i += 1) {
    const u = sampleMin + ((sampleMax - sampleMin) * i) / steps;
    orbitSamples.push(evaluatePolarConicPoint(spec.id, u));
  }

  const canonicalAngles =
    spec.orbitKind === 'ellipse'
      ? [0, 0.5, 1.0, Math.PI / 2, 2.0, Math.PI, (3 * Math.PI) / 2]
      : [-1.5, -1.0, -0.5, 0, 0.5, 1.0, 1.5];

  const tableRows = canonicalAngles.map((ang) =>
    evaluatePolarConicPoint(spec.id, ang)
  );

  return {
    spec,
    theta,
    r: current.r,
    position: {
      x: current.x,
      y: current.y
    },
    eccentricity: spec.eccentricity,
    pdDirectrix: current.pdDirectrix,
    focusDirectrixRatio: current.focusDirectrixRatio,
    perihelionRMin: spec.perihelionRMin,
    aphelionRMax: spec.aphelionRMax,
    orbitSamples,
    tableRows
  };
}
