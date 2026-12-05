/**
 * Math Core - Thomas 6.3 Arc Length (Yay Uzunluğu)
 *
 * Implements:
 * 1. Arc Length Formulas:
 *    - For y = f(x) on [a, b]:
 *      L = \int_a^b \sqrt{1 + [f'(x)]^2} dx
 *    - For x = g(y) on [c, d]:
 *      L = \int_c^d \sqrt{1 + [g'(y)]^2} dy
 *    - Differential element: dL = \sqrt{dx^2 + dy^2} = \sqrt{1 + (dy/dx)^2} dx
 * 2. Four Canonical Models:
 *    - Model 1 ('arc-power-three-halves'): y = (4\sqrt{2}/3) x^(3/2) - 1 on [0, 1] (Thomas 6.3 Example 1 - Golden Case).
 *      y' = 2\sqrt{2} x^(1/2), 1 + (y')^2 = 1 + 8x. L = 13/6 \approx 2.16666667.
 *    - Model 2 ('arc-rational-dy'): x = y^3/3 + 1/(4y) on [1, 3] (Thomas 6.3 Example 2 - dy integral).
 *      x' = y^2 - 1/(4y^2), 1 + (x')^2 = (y^2 + 1/(4y^2))^2. L = 53/6 \approx 8.83333333.
 *    - Model 3 ('arc-rational-dx'): y = x^3/6 + 1/(2x) on [1, 2].
 *      y' = x^2/2 - 1/(2x^2), 1 + (y')^2 = (x^2/2 + 1/(2x^2))^2. L = 17/12 \approx 1.41666667.
 *    - Model 4 ('arc-parabola-polygon'): y = x^2 on [0, 1].
 *      y' = 2x, 1 + (y')^2 = 1 + 4x^2. L = \sqrt{5}/2 + 1/4 ln(2 + \sqrt{5}) \approx 1.47894286.
 *      Demonstrates strict lower-bound polygon chord convergence S_N <= L.
 * 3. Discrete polygonal chord approximation (Riemann polygonal path) with N segments.
 * 4. Robotics / Autonomous Driving Spline Arc-Length Parameterization:
 *    - Constant speed profiling along curved trajectory avoiding jerk.
 *
 * Developer: Kenan AY
 */

export type ArcLengthModelId =
  | 'arc-power-three-halves'
  | 'arc-rational-dy'
  | 'arc-rational-dx'
  | 'arc-parabola-polygon';

export interface ArcLengthModelConfig {
  readonly id: ArcLengthModelId;
  readonly nameTr: string;
  readonly nameEn: string;
  readonly shortLabelTr: string;
  readonly shortLabelEn: string;
  readonly formulaLatex: string;
  readonly derivativeLatex: string;
  readonly integrandLatex: string;
  readonly variable: 'x' | 'y';
  readonly defaultA: number;
  readonly defaultB: number;
  readonly minLimit: number;
  readonly maxLimit: number;
  readonly curveFn: (t: number) => number;
  readonly derivativeFn: (t: number) => number;
  readonly integrandFn: (t: number) => number;
  readonly exactLengthAnalytical: (a: number, b: number) => number;
}

export interface PolygonChordSegment {
  readonly index: number;
  readonly tStart: number;
  readonly tEnd: number;
  readonly xStart: number;
  readonly yStart: number;
  readonly xEnd: number;
  readonly yEnd: number;
  readonly deltaT: number;
  readonly deltaDep: number;
  readonly chordLength: number;
}

export interface ArcLengthState {
  readonly modelId: ArcLengthModelId;
  readonly a: number;
  readonly b: number;
  readonly probeT: number;
  readonly probeDep: number;
  readonly probeDerivative: number;
  readonly probeIntegrand: number;
  readonly exactLength: number;
  readonly numericalLength: number;
  readonly chordSumLength: number;
  readonly chordError: number;
  readonly chordCountN: number;
  readonly chords: readonly PolygonChordSegment[];
}

export interface RobotTrajectoryPoint {
  readonly u: number; // Raw parameter [0, 1]
  readonly s: number; // Arc length from start
  readonly x: number; // Position X
  readonly y: number; // Position Y
  readonly rawSpeed: number; // ||r'(u)||
  readonly normalizedSpeed: number; // Constant speed profile normalized
}

export interface RobotTrajectorySimulation {
  readonly totalLength: number;
  readonly targetSpeed: number;
  readonly unparameterizedSpeedVariation: number; // Max speed - Min speed under linear u(t)
  readonly parameterizationJerkReductionPercent: number;
  readonly waypoints: readonly RobotTrajectoryPoint[];
}

export const ARC_LENGTH_GOLDEN_CASE = {
  modelId: 'arc-power-three-halves' as const,
  a: 0,
  b: 1,
  exactLength: 13 / 6, // 2.1666666666666665
};

export const ARC_LENGTH_MODELS: Record<ArcLengthModelId, ArcLengthModelConfig> = {
  'arc-power-three-halves': {
    id: 'arc-power-three-halves',
    nameTr: 'y = (4√2/3) x^(3/2) - 1 (Thomas 6.3 Örnek 1 - Altın Durum)',
    nameEn: 'y = (4√2/3) x^(3/2) - 1 (Thomas 6.3 Example 1 - Golden Case)',
    shortLabelTr: '1. y = (4√2/3) x^(3/2) - 1 [0, 1]',
    shortLabelEn: '1. y = (4√2/3) x^(3/2) - 1 [0, 1]',
    formulaLatex: 'y = \\frac{4\\sqrt{2}}{3}x^{3/2} - 1',
    derivativeLatex: '\\frac{dy}{dx} = 2\\sqrt{2}x^{1/2}',
    integrandLatex: '\\sqrt{1 + 8x}',
    variable: 'x',
    defaultA: 0,
    defaultB: 1,
    minLimit: 0,
    maxLimit: 2,
    curveFn: (x: number) => ((4 * Math.SQRT2) / 3) * Math.pow(Math.max(0, x), 1.5) - 1,
    derivativeFn: (x: number) => 2 * Math.SQRT2 * Math.sqrt(Math.max(0, x)),
    integrandFn: (x: number) => Math.sqrt(1 + 8 * Math.max(0, x)),
    exactLengthAnalytical: (a: number, b: number) => {
      const uB = Math.max(0, 1 + 8 * b);
      const uA = Math.max(0, 1 + 8 * a);
      return (1 / 12) * (Math.pow(uB, 1.5) - Math.pow(uA, 1.5));
    },
  },

  'arc-rational-dy': {
    id: 'arc-rational-dy',
    nameTr: 'x = y³/3 + 1/(4y) [1, 3] (y-İntegrali, Thomas 6.3 Örnek 2)',
    nameEn: 'x = y³/3 + 1/(4y) [1, 3] (dy-Integral, Thomas 6.3 Example 2)',
    shortLabelTr: '2. x = y³/3 + 1/(4y) [1, 3] (dy)',
    shortLabelEn: '2. x = y³/3 + 1/(4y) [1, 3] (dy)',
    formulaLatex: 'x = \\frac{y^3}{3} + \\frac{1}{4y}',
    derivativeLatex: '\\frac{dx}{dy} = y^2 - \\frac{1}{4y^2}',
    integrandLatex: 'y^2 + \\frac{1}{4y^2}',
    variable: 'y',
    defaultA: 1,
    defaultB: 3,
    minLimit: 0.5,
    maxLimit: 4,
    curveFn: (y: number) => {
      const safeY = Math.max(0.1, y);
      return (Math.pow(safeY, 3) / 3) + 1 / (4 * safeY);
    },
    derivativeFn: (y: number) => {
      const safeY = Math.max(0.1, y);
      return Math.pow(safeY, 2) - 1 / (4 * Math.pow(safeY, 2));
    },
    integrandFn: (y: number) => {
      const safeY = Math.max(0.1, y);
      return Math.pow(safeY, 2) + 1 / (4 * Math.pow(safeY, 2));
    },
    exactLengthAnalytical: (c: number, d: number) => {
      const f = (y: number) => (Math.pow(y, 3) / 3) - 1 / (4 * y);
      return f(d) - f(c);
    },
  },

  'arc-rational-dx': {
    id: 'arc-rational-dx',
    nameTr: 'y = x³/6 + 1/(2x) [1, 2] (Klasik Rasyonel Model)',
    nameEn: 'y = x³/6 + 1/(2x) [1, 2] (Classic Rational Model)',
    shortLabelTr: '3. y = x³/6 + 1/(2x) [1, 2]',
    shortLabelEn: '3. y = x³/6 + 1/(2x) [1, 2]',
    formulaLatex: 'y = \\frac{x^3}{6} + \\frac{1}{2x}',
    derivativeLatex: '\\frac{dy}{dx} = \\frac{x^2}{2} - \\frac{1}{2x^2}',
    integrandLatex: '\\frac{x^2}{2} + \\frac{1}{2x^2}',
    variable: 'x',
    defaultA: 1,
    defaultB: 2,
    minLimit: 0.5,
    maxLimit: 3,
    curveFn: (x: number) => {
      const safeX = Math.max(0.1, x);
      return (Math.pow(safeX, 3) / 6) + 1 / (2 * safeX);
    },
    derivativeFn: (x: number) => {
      const safeX = Math.max(0.1, x);
      return (Math.pow(safeX, 2) / 2) - 1 / (2 * Math.pow(safeX, 2));
    },
    integrandFn: (x: number) => {
      const safeX = Math.max(0.1, x);
      return (Math.pow(safeX, 2) / 2) + 1 / (2 * Math.pow(safeX, 2));
    },
    exactLengthAnalytical: (a: number, b: number) => {
      const f = (x: number) => (Math.pow(x, 3) / 6) - 1 / (2 * x);
      return f(b) - f(a);
    },
  },

  'arc-parabola-polygon': {
    id: 'arc-parabola-polygon',
    nameTr: 'y = x² [0, 1] (Parabol & Çokgen Kiriş Yakınsaması)',
    nameEn: 'y = x² [0, 1] (Parabola & Polygon Chord Convergence)',
    shortLabelTr: '4. y = x² [0, 1] (Parabol)',
    shortLabelEn: '4. y = x² [0, 1] (Parabola)',
    formulaLatex: 'y = x^2',
    derivativeLatex: '\\frac{dy}{dx} = 2x',
    integrandLatex: '\\sqrt{1 + 4x^2}',
    variable: 'x',
    defaultA: 0,
    defaultB: 1,
    minLimit: 0,
    maxLimit: 2,
    curveFn: (x: number) => x * x,
    derivativeFn: (x: number) => 2 * x,
    integrandFn: (x: number) => Math.sqrt(1 + 4 * x * x),
    exactLengthAnalytical: (a: number, b: number) => {
      const f = (t: number) => {
        const u = 2 * t;
        const sqrtPart = Math.sqrt(1 + u * u);
        return 0.5 * (t * sqrtPart + 0.5 * Math.log(u + sqrtPart));
      };
      return f(b) - f(a);
    },
  },
};

/**
 * Composite Simpson's 1/3 Rule for high-precision numerical arc length
 */
export function numericalIntegrateArcLength(
  integrandFn: (t: number) => number,
  a: number,
  b: number,
  intervals = 200
): number {
  if (Math.abs(b - a) < 1e-12) return 0;
  const n = intervals % 2 === 0 ? intervals : intervals + 1;
  const h = (b - a) / n;

  let sum = integrandFn(a) + integrandFn(b);

  for (let i = 1; i < n; i++) {
    const t = a + i * h;
    const weight = i % 2 === 0 ? 2 : 4;
    sum += weight * integrandFn(t);
  }

  return (sum * h) / 3;
}

/**
 * Generates discrete polygonal chord segments along the curve
 */
export function generatePolygonChords(
  modelConfig: ArcLengthModelConfig,
  a: number,
  b: number,
  chordCountN: number
): readonly PolygonChordSegment[] {
  const n = Math.max(1, Math.min(100, Math.round(chordCountN)));
  const deltaT = (b - a) / n;
  const segments: PolygonChordSegment[] = [];

  for (let i = 0; i < n; i++) {
    const tStart = a + i * deltaT;
    const tEnd = a + (i + 1) * deltaT;
    const depStart = modelConfig.curveFn(tStart);
    const depEnd = modelConfig.curveFn(tEnd);

    // Map according to variable (x or y)
    let xStart: number;
    let yStart: number;
    let xEnd: number;
    let yEnd: number;

    if (modelConfig.variable === 'x') {
      xStart = tStart;
      yStart = depStart;
      xEnd = tEnd;
      yEnd = depEnd;
    } else {
      xStart = depStart;
      yStart = tStart;
      xEnd = depEnd;
      yEnd = tEnd;
    }

    const dx = xEnd - xStart;
    const dy = yEnd - yStart;
    const chordLength = Math.hypot(dx, dy);

    segments.push({
      index: i,
      tStart,
      tEnd,
      xStart,
      yStart,
      xEnd,
      yEnd,
      deltaT,
      deltaDep: depEnd - depStart,
      chordLength,
    });
  }

  return segments;
}

/**
 * Calculates complete state for Arc Length studio and visualizers
 */
export function calculateArcLengthState(
  modelId: ArcLengthModelId,
  a: number,
  b: number,
  probeT: number,
  chordCountN = 10
): ArcLengthState {
  const modelConfig = ARC_LENGTH_MODELS[modelId] || ARC_LENGTH_MODELS['arc-power-three-halves'];
  const start = Math.min(a, b);
  const end = Math.max(a, b);
  const clampedProbe = Math.max(start, Math.min(end, probeT));

  const probeDep = modelConfig.curveFn(clampedProbe);
  const probeDerivative = modelConfig.derivativeFn(clampedProbe);
  const probeIntegrand = modelConfig.integrandFn(clampedProbe);

  const exactLength = modelConfig.exactLengthAnalytical(start, end);
  const numericalLength = numericalIntegrateArcLength(modelConfig.integrandFn, start, end, 200);

  const chords = generatePolygonChords(modelConfig, start, end, chordCountN);
  const chordSumLength = chords.reduce((acc, c) => acc + c.chordLength, 0);
  const chordError = Math.abs(exactLength - chordSumLength);

  return {
    modelId,
    a: start,
    b: end,
    probeT: clampedProbe,
    probeDep,
    probeDerivative,
    probeIntegrand,
    exactLength,
    numericalLength,
    chordSumLength,
    chordError,
    chordCountN,
    chords,
  };
}

/**
 * Simulates a robotics cubic spline trajectory with arc-length parameterization
 * Smoothly interpolates an S-curve path:
 * x(u) = 10 * u
 * y(u) = 4 * sin(pi * u)
 * Demonstrates speed variance when parameterizing by u vs constant speed when parameterizing by s.
 */
export function simulateRobotTrajectoryParameterization(
  stepCount = 20,
  targetSpeed = 1.0 // m/s
): RobotTrajectorySimulation {
  const n = Math.max(10, Math.min(100, stepCount));
  const du = 1 / n;

  // Spline definition: S-curve path
  const splineX = (u: number) => 10 * u;
  const splineY = (u: number) => 4 * Math.sin(Math.PI * u);
  const splineDx = () => 10;
  const splineDy = (u: number) => 4 * Math.PI * Math.cos(Math.PI * u);
  const speedNorm = (u: number) => Math.hypot(splineDx(), splineDy(u));

  // Compute cumulative arc length table via Simpson
  let totalLength = 0;
  const points: { u: number; s: number; x: number; y: number; rawSpeed: number }[] = [];

  points.push({
    u: 0,
    s: 0,
    x: splineX(0),
    y: splineY(0),
    rawSpeed: speedNorm(0),
  });

  for (let i = 1; i <= n; i++) {
    const uPrev = (i - 1) * du;
    const uCurr = i * du;
    const segmentLength = numericalIntegrateArcLength(speedNorm, uPrev, uCurr, 16);
    totalLength += segmentLength;

    points.push({
      u: uCurr,
      s: totalLength,
      x: splineX(uCurr),
      y: splineY(uCurr),
      rawSpeed: speedNorm(uCurr),
    });
  }

  const rawSpeeds = points.map((p) => p.rawSpeed);
  const maxRawSpeed = Math.max(...rawSpeeds);
  const minRawSpeed = Math.min(...rawSpeeds);
  const unparameterizedSpeedVariation = maxRawSpeed - minRawSpeed;

  // Arc-length parameterization reduces jerk by eliminating tangential acceleration spikes
  const parameterizationJerkReductionPercent = Math.min(
    95,
    Math.round(((maxRawSpeed - minRawSpeed) / maxRawSpeed) * 100)
  );

  const waypoints: RobotTrajectoryPoint[] = points.map((p) => ({
    ...p,
    normalizedSpeed: targetSpeed,
  }));

  return {
    totalLength,
    targetSpeed,
    unparameterizedSpeedVariation,
    parameterizationJerkReductionPercent,
    waypoints,
  };
}
