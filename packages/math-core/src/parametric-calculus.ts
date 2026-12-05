export type ParametricCalculusModelId =
  | 'cycloid-arch-calculus'
  | 'astroid-hypocycloid'
  | 'cubic-loop-tangents'
  | 'circle-arc-surface';

export interface ParametricCalculusModelSpec {
  readonly id: ParametricCalculusModelId;
  readonly xFormulaLatex: string;
  readonly yFormulaLatex: string;
  readonly dyDxFormulaLatex: string;
  readonly d2yDx2FormulaLatex: string;
  readonly arcLengthIntegralLatex: string;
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

export interface ParametricCalculusInput {
  readonly modelId: ParametricCalculusModelId;
  readonly t: number;
}

export interface ParametricCalculusSamplePoint {
  readonly t: number;
  readonly x: number;
  readonly y: number;
  readonly dxDt: number;
  readonly dyDt: number;
  readonly dyDx: number | null;
  readonly d2yDx2: number | null;
  readonly dsDt: number;
  readonly arcLengthFromStart: number;
}

export interface ParametricCalculusResult {
  readonly spec: ParametricCalculusModelSpec;
  readonly t: number;
  readonly position: {
    readonly x: number;
    readonly y: number;
  };
  readonly dxDt: number;
  readonly dyDt: number;
  readonly dyDx: number | null;
  readonly d2yDx2: number | null;
  readonly dsDt: number;
  readonly arcLength: number;
  readonly totalCurveArcLength: number;
  readonly concavityKey: 'concave-up' | 'concave-down' | 'inflection-or-singular';
  readonly tangentTypeKey: 'regular' | 'horizontal' | 'vertical' | 'singular';
  readonly fullCurveSamples: readonly ParametricCalculusSamplePoint[];
  readonly tracedCurveSamples: readonly ParametricCalculusSamplePoint[];
  readonly tableRows: readonly ParametricCalculusSamplePoint[];
}

const PARAMETRIC_CALCULUS_SPECS: Record<
  ParametricCalculusModelId,
  ParametricCalculusModelSpec
> = {
  'cycloid-arch-calculus': {
    id: 'cycloid-arch-calculus',
    xFormulaLatex: 'x(t) = t - \\sin t',
    yFormulaLatex: 'y(t) = 1 - \\cos t',
    dyDxFormulaLatex: '\\frac{dy}{dx} = \\frac{\\sin t}{1 - \\cos t}',
    d2yDx2FormulaLatex: '\\frac{d^2y}{dx^2} = \\frac{-1}{(1 - \\cos t)^2}',
    arcLengthIntegralLatex:
      'L(t) = \\int_0^t \\sqrt{(1 - \\cos u)^2 + \\sin^2 u}\\,du = 4(1 - \\cos(t/2))',
    minT: 0.1,
    maxT: 6.2,
    stepT: 0.05,
    defaultT: 1.0,
    plotBounds: {
      xMin: -0.4,
      xMax: 6.7,
      yMin: -0.3,
      yMax: 2.5
    }
  },
  'astroid-hypocycloid': {
    id: 'astroid-hypocycloid',
    xFormulaLatex: 'x(t) = \\cos^3 t',
    yFormulaLatex: 'y(t) = \\sin^3 t',
    dyDxFormulaLatex: '\\frac{dy}{dx} = -\\tan t',
    d2yDx2FormulaLatex: '\\frac{d^2y}{dx^2} = \\frac{1}{3\\cos^4 t \\sin t}',
    arcLengthIntegralLatex:
      'L(t) = \\int_0^t 3|\\sin u \\cos u|\\,du = \\frac{3}{2}\\sin^2 t \\quad (0 \\le t \\le \\pi/2)',
    minT: 0.1,
    maxT: 1.5,
    stepT: 0.05,
    defaultT: 1.0,
    plotBounds: {
      xMin: -0.2,
      xMax: 1.25,
      yMin: -0.2,
      yMax: 1.25
    }
  },
  'cubic-loop-tangents': {
    id: 'cubic-loop-tangents',
    xFormulaLatex: 'x(t) = t^2',
    yFormulaLatex: 'y(t) = t^3 - 3t',
    dyDxFormulaLatex: '\\frac{dy}{dx} = \\frac{3t^2 - 3}{2t}',
    d2yDx2FormulaLatex: '\\frac{d^2y}{dx^2} = \\frac{3(t^2 + 1)}{4t^3}',
    arcLengthIntegralLatex:
      'L(t) = \\int_{-2}^t \\sqrt{4u^2 + (3u^2 - 3)^2}\\,du',
    minT: -2.0,
    maxT: 2.0,
    stepT: 0.05,
    defaultT: 1.0,
    plotBounds: {
      xMin: -0.5,
      xMax: 4.5,
      yMin: -2.6,
      yMax: 2.6
    }
  },
  'circle-arc-surface': {
    id: 'circle-arc-surface',
    xFormulaLatex: 'x(t) = 2\\cos t',
    yFormulaLatex: 'y(t) = 2\\sin t',
    dyDxFormulaLatex: '\\frac{dy}{dx} = -\\cot t',
    d2yDx2FormulaLatex: '\\frac{d^2y}{dx^2} = -\\frac{1}{2\\sin^3 t}',
    arcLengthIntegralLatex: 'L(t) = \\int_0^t 2\\,du = 2t',
    minT: 0.1,
    maxT: 3.1,
    stepT: 0.05,
    defaultT: 1.0,
    plotBounds: {
      xMin: -2.5,
      xMax: 2.5,
      yMin: -0.4,
      yMax: 2.5
    }
  }
};

export function listParametricCalculusModels(): readonly ParametricCalculusModelSpec[] {
  return [
    PARAMETRIC_CALCULUS_SPECS['cycloid-arch-calculus'],
    PARAMETRIC_CALCULUS_SPECS['astroid-hypocycloid'],
    PARAMETRIC_CALCULUS_SPECS['cubic-loop-tangents'],
    PARAMETRIC_CALCULUS_SPECS['circle-arc-surface']
  ];
}

export function getParametricCalculusModelSpec(
  modelId: ParametricCalculusModelId
): ParametricCalculusModelSpec {
  return PARAMETRIC_CALCULUS_SPECS[modelId];
}

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return min;
  }
  return Math.min(Math.max(value, min), max);
}

function integrateCompositeSimpson(
  fn: (u: number) => number,
  a: number,
  b: number,
  subintervals = 64
): number {
  if (Math.abs(b - a) < 1e-12) {
    return 0;
  }
  const n = subintervals % 2 === 0 ? subintervals : subintervals + 1;
  const h = (b - a) / n;
  let sum = fn(a) + fn(b);
  for (let i = 1; i < n; i += 1) {
    const u = a + i * h;
    sum += (i % 2 === 0 ? 2 : 4) * fn(u);
  }
  return (h / 3) * sum;
}

export function evaluateParametricCalculusPoint(
  modelId: ParametricCalculusModelId,
  t: number
): ParametricCalculusSamplePoint {
  let x = 0;
  let y = 0;
  let dxDt = 0;
  let dyDt = 0;
  let d2xDt2 = 0;
  let d2yDt2 = 0;
  let arcLengthFromStart = 0;

  switch (modelId) {
    case 'cycloid-arch-calculus': {
      x = t - Math.sin(t);
      y = 1 - Math.cos(t);
      dxDt = 1 - Math.cos(t);
      dyDt = Math.sin(t);
      d2xDt2 = Math.sin(t);
      d2yDt2 = Math.cos(t);
      arcLengthFromStart = 4 * (1 - Math.cos(t / 2));
      break;
    }
    case 'astroid-hypocycloid': {
      const c = Math.cos(t);
      const s = Math.sin(t);
      x = c * c * c;
      y = s * s * s;
      dxDt = -3 * c * c * s;
      dyDt = 3 * s * s * c;
      d2xDt2 = 6 * c * s * s - 3 * c * c * c;
      d2yDt2 = 6 * s * c * c - 3 * s * s * s;
      arcLengthFromStart = 1.5 * s * s;
      break;
    }
    case 'cubic-loop-tangents': {
      x = t * t;
      y = t * t * t - 3 * t;
      dxDt = 2 * t;
      dyDt = 3 * t * t - 3;
      d2xDt2 = 2;
      d2yDt2 = 6 * t;
      arcLengthFromStart = integrateCompositeSimpson(
        (u) => Math.hypot(2 * u, 3 * u * u - 3),
        -2.0,
        t,
        80
      );
      break;
    }
    case 'circle-arc-surface': {
      x = 2 * Math.cos(t);
      y = 2 * Math.sin(t);
      dxDt = -2 * Math.sin(t);
      dyDt = 2 * Math.cos(t);
      d2xDt2 = -2 * Math.cos(t);
      d2yDt2 = -2 * Math.sin(t);
      arcLengthFromStart = 2 * t;
      break;
    }
  }

  const dsDt = Math.hypot(dxDt, dyDt);
  const dyDx = Math.abs(dxDt) > 1e-8 ? dyDt / dxDt : null;
  const d2yDx2 =
    Math.abs(dxDt) > 1e-8
      ? (dxDt * d2yDt2 - dyDt * d2xDt2) / (dxDt * dxDt * dxDt)
      : null;

  return {
    t,
    x,
    y,
    dxDt,
    dyDt,
    dyDx,
    d2yDx2,
    dsDt,
    arcLengthFromStart
  };
}

export function evaluateParametricCalculusLab(
  input: ParametricCalculusInput
): ParametricCalculusResult {
  const spec = getParametricCalculusModelSpec(input.modelId);
  const t = Number(clamp(input.t, spec.minT, spec.maxT).toFixed(4));

  const current = evaluateParametricCalculusPoint(spec.id, t);

  const totalCurveArcLength =
    spec.id === 'cycloid-arch-calculus'
      ? 8.0
      : spec.id === 'astroid-hypocycloid'
        ? 1.5
        : spec.id === 'circle-arc-surface'
          ? 2 * Math.PI
          : evaluateParametricCalculusPoint(spec.id, spec.maxT).arcLengthFromStart;

  let concavityKey: 'concave-up' | 'concave-down' | 'inflection-or-singular' =
    'inflection-or-singular';
  if (current.d2yDx2 !== null) {
    if (current.d2yDx2 > 1e-6) {
      concavityKey = 'concave-up';
    } else if (current.d2yDx2 < -1e-6) {
      concavityKey = 'concave-down';
    }
  }

  let tangentTypeKey: 'regular' | 'horizontal' | 'vertical' | 'singular' =
    'regular';
  if (Math.abs(current.dxDt) <= 1e-6 && Math.abs(current.dyDt) <= 1e-6) {
    tangentTypeKey = 'singular';
  } else if (Math.abs(current.dyDt) <= 1e-6) {
    tangentTypeKey = 'horizontal';
  } else if (Math.abs(current.dxDt) <= 1e-6) {
    tangentTypeKey = 'vertical';
  }

  const sampleCount = 80;
  const fullCurveSamples: ParametricCalculusSamplePoint[] = [];
  const tracedCurveSamples: ParametricCalculusSamplePoint[] = [];

  for (let i = 0; i <= sampleCount; i += 1) {
    const sampleT =
      spec.minT + ((spec.maxT - spec.minT) * i) / sampleCount;
    const pt = evaluateParametricCalculusPoint(spec.id, sampleT);
    fullCurveSamples.push(pt);
    if (sampleT <= t + 1e-9) {
      tracedCurveSamples.push(pt);
    }
  }
  tracedCurveSamples.push(current);

  const tableSteps = 8;
  const tableRows: ParametricCalculusSamplePoint[] = [];
  for (let i = 0; i <= tableSteps; i += 1) {
    const rowT = Number(
      (spec.minT + ((spec.maxT - spec.minT) * i) / tableSteps).toFixed(2)
    );
    tableRows.push(evaluateParametricCalculusPoint(spec.id, rowT));
  }

  return {
    spec,
    t,
    position: {
      x: current.x,
      y: current.y
    },
    dxDt: current.dxDt,
    dyDt: current.dyDt,
    dyDx: current.dyDx,
    d2yDx2: current.d2yDx2,
    dsDt: current.dsDt,
    arcLength: current.arcLengthFromStart,
    totalCurveArcLength,
    concavityKey,
    tangentTypeKey,
    fullCurveSamples,
    tracedCurveSamples,
    tableRows
  };
}

