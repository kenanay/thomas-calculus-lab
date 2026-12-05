export type ParametricCurveModelId =
  | 'circle-counterclockwise'
  | 'parabola-trajectory'
  | 'cycloid-wheel'
  | 'lissajous-figure-eight';

export interface ParametricCurveModelSpec {
  readonly id: ParametricCurveModelId;
  readonly xFormulaLatex: string;
  readonly yFormulaLatex: string;
  readonly cartesianEliminationLatex: string;
  readonly domainLatex: string;
  readonly orientationKey:
    | 'counterclockwise'
    | 'upward-right'
    | 'rolling-right'
    | 'figure-eight';
  readonly isClosedCurve: boolean;
  readonly failsVerticalLineTest: boolean;
  readonly minT: number;
  readonly maxT: number;
  readonly stepT: number;
  readonly defaultT: number;
  readonly plotBounds: {
    readonly xMin: number;
    readonly xMax: number;
    readonly yMin: number;
    readonly yMax: number;
  };
}

export interface ParametricCurveInput {
  readonly modelId: ParametricCurveModelId;
  readonly t: number;
}

export interface ParametricCurveSamplePoint {
  readonly t: number;
  readonly x: number;
  readonly y: number;
  readonly dxDt: number;
  readonly dyDt: number;
  readonly speed: number;
  readonly unitDirX: number;
  readonly unitDirY: number;
}

export interface ParametricCurveResult {
  readonly spec: ParametricCurveModelSpec;
  readonly t: number;
  readonly position: {
    readonly x: number;
    readonly y: number;
  };
  readonly velocity: {
    readonly dxDt: number;
    readonly dyDt: number;
  };
  readonly speed: number;
  readonly unitDirection: {
    readonly ux: number;
    readonly uy: number;
  };
  readonly headingDegrees: number;
  readonly initialPoint: {
    readonly t: number;
    readonly x: number;
    readonly y: number;
  };
  readonly terminalPoint: {
    readonly t: number;
    readonly x: number;
    readonly y: number;
  };
  readonly fullCurveSamples: readonly ParametricCurveSamplePoint[];
  readonly tracedCurveSamples: readonly ParametricCurveSamplePoint[];
  readonly orientationMarkers: readonly ParametricCurveSamplePoint[];
  readonly tableRows: readonly ParametricCurveSamplePoint[];
}

const PARAMETRIC_CURVE_SPECS: Record<
  ParametricCurveModelId,
  ParametricCurveModelSpec
> = {
  'circle-counterclockwise': {
    id: 'circle-counterclockwise',
    xFormulaLatex: 'x(t) = 2\\cos t',
    yFormulaLatex: 'y(t) = 2\\sin t',
    cartesianEliminationLatex: 'x^2 + y^2 = 4 \\quad (r = 2)',
    domainLatex: '0 \\le t \\le 2\\pi \\approx 6.28',
    orientationKey: 'counterclockwise',
    isClosedCurve: true,
    failsVerticalLineTest: true,
    minT: 0,
    maxT: 6.28,
    stepT: 0.05,
    defaultT: 1.0,
    plotBounds: {
      xMin: -2.6,
      xMax: 2.6,
      yMin: -2.4,
      yMax: 2.4
    }
  },
  'parabola-trajectory': {
    id: 'parabola-trajectory',
    xFormulaLatex: 'x(t) = t^2 - 2t',
    yFormulaLatex: 'y(t) = t + 1',
    cartesianEliminationLatex: 'x = (y - 1)^2 - 2(y - 1) = y^2 - 4y + 3',
    domainLatex: '-1 \\le t \\le 3',
    orientationKey: 'upward-right',
    isClosedCurve: false,
    failsVerticalLineTest: true,
    minT: -1.0,
    maxT: 3.0,
    stepT: 0.05,
    defaultT: 1.0,
    plotBounds: {
      xMin: -1.6,
      xMax: 3.6,
      yMin: -0.4,
      yMax: 4.4
    }
  },
  'cycloid-wheel': {
    id: 'cycloid-wheel',
    xFormulaLatex: 'x(t) = t - \\sin t',
    yFormulaLatex: 'y(t) = 1 - \\cos t',
    cartesianEliminationLatex: 'x = \\arccos(1 - y) \\mp \\sqrt{2y - y^2} \\quad (a = 1)',
    domainLatex: '0 \\le t \\le 2\\pi \\approx 6.28',
    orientationKey: 'rolling-right',
    isClosedCurve: false,
    failsVerticalLineTest: false,
    minT: 0,
    maxT: 6.28,
    stepT: 0.05,
    defaultT: 1.0,
    plotBounds: {
      xMin: -0.4,
      xMax: 6.7,
      yMin: -0.3,
      yMax: 2.4
    }
  },
  'lissajous-figure-eight': {
    id: 'lissajous-figure-eight',
    xFormulaLatex: 'x(t) = 2\\sin t',
    yFormulaLatex: 'y(t) = \\sin(2t) = 2\\sin t\\cos t',
    cartesianEliminationLatex: 'y^2 = x^2\\left(1 - \\frac{x^2}{4}\\right)',
    domainLatex: '0 \\le t \\le 2\\pi \\approx 6.28',
    orientationKey: 'figure-eight',
    isClosedCurve: true,
    failsVerticalLineTest: true,
    minT: 0,
    maxT: 6.28,
    stepT: 0.05,
    defaultT: 1.0,
    plotBounds: {
      xMin: -2.5,
      xMax: 2.5,
      yMin: -1.5,
      yMax: 1.5
    }
  }
};

export function listParametricCurveModels(): readonly ParametricCurveModelSpec[] {
  return [
    PARAMETRIC_CURVE_SPECS['circle-counterclockwise'],
    PARAMETRIC_CURVE_SPECS['parabola-trajectory'],
    PARAMETRIC_CURVE_SPECS['cycloid-wheel'],
    PARAMETRIC_CURVE_SPECS['lissajous-figure-eight']
  ];
}

export function getParametricCurveModelSpec(
  modelId: ParametricCurveModelId
): ParametricCurveModelSpec {
  return PARAMETRIC_CURVE_SPECS[modelId];
}

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return min;
  }
  return Math.min(Math.max(value, min), max);
}

export function evaluateParametricCurveAtT(
  modelId: ParametricCurveModelId,
  t: number
): ParametricCurveSamplePoint {
  let x = 0;
  let y = 0;
  let dxDt = 0;
  let dyDt = 0;

  switch (modelId) {
    case 'circle-counterclockwise':
      x = 2 * Math.cos(t);
      y = 2 * Math.sin(t);
      dxDt = -2 * Math.sin(t);
      dyDt = 2 * Math.cos(t);
      break;
    case 'parabola-trajectory':
      x = t * t - 2 * t;
      y = t + 1;
      dxDt = 2 * t - 2;
      dyDt = 1;
      break;
    case 'cycloid-wheel':
      x = t - Math.sin(t);
      y = 1 - Math.cos(t);
      dxDt = 1 - Math.cos(t);
      dyDt = Math.sin(t);
      break;
    case 'lissajous-figure-eight':
      x = 2 * Math.sin(t);
      y = Math.sin(2 * t);
      dxDt = 2 * Math.cos(t);
      dyDt = 2 * Math.cos(2 * t);
      break;
  }

  const speed = Math.hypot(dxDt, dyDt);
  const unitDirX = speed > 1e-9 ? dxDt / speed : 1;
  const unitDirY = speed > 1e-9 ? dyDt / speed : 0;

  return {
    t,
    x,
    y,
    dxDt,
    dyDt,
    speed,
    unitDirX,
    unitDirY
  };
}

export function evaluateParametricCurvesLab(
  input: ParametricCurveInput
): ParametricCurveResult {
  const spec = getParametricCurveModelSpec(input.modelId);
  const t = Number(clamp(input.t, spec.minT, spec.maxT).toFixed(4));

  const current = evaluateParametricCurveAtT(spec.id, t);
  const initial = evaluateParametricCurveAtT(spec.id, spec.minT);
  const terminal = evaluateParametricCurveAtT(spec.id, spec.maxT);

  const sampleCount = 96;
  const fullCurveSamples: ParametricCurveSamplePoint[] = [];
  const tracedCurveSamples: ParametricCurveSamplePoint[] = [];

  for (let i = 0; i <= sampleCount; i += 1) {
    const sampleT =
      spec.minT + ((spec.maxT - spec.minT) * i) / sampleCount;
    const pt = evaluateParametricCurveAtT(spec.id, sampleT);
    fullCurveSamples.push(pt);
    if (sampleT <= t + 1e-9) {
      tracedCurveSamples.push(pt);
    }
  }
  tracedCurveSamples.push(current);

  const markerFractions = [0.2, 0.45, 0.7, 0.9];
  const orientationMarkers = markerFractions.map((frac) => {
    const markerT = spec.minT + (spec.maxT - spec.minT) * frac;
    return evaluateParametricCurveAtT(spec.id, markerT);
  });

  const tableSteps = 8;
  const tableRows: ParametricCurveSamplePoint[] = [];
  for (let i = 0; i <= tableSteps; i += 1) {
    const rowT = Number(
      (spec.minT + ((spec.maxT - spec.minT) * i) / tableSteps).toFixed(2)
    );
    tableRows.push(evaluateParametricCurveAtT(spec.id, rowT));
  }

  const headingDegrees =
    (Math.atan2(current.dyDt, current.dxDt) * 180) / Math.PI;

  return {
    spec,
    t,
    position: {
      x: current.x,
      y: current.y
    },
    velocity: {
      dxDt: current.dxDt,
      dyDt: current.dyDt
    },
    speed: current.speed,
    unitDirection: {
      ux: current.unitDirX,
      uy: current.unitDirY
    },
    headingDegrees,
    initialPoint: {
      t: initial.t,
      x: initial.x,
      y: initial.y
    },
    terminalPoint: {
      t: terminal.t,
      x: terminal.x,
      y: terminal.y
    },
    fullCurveSamples,
    tracedCurveSamples,
    orientationMarkers,
    tableRows
  };
}

