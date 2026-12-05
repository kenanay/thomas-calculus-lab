/**
 * Pure TypeScript Math Engine for Thomas' Calculus 13e Chapter 4.8
 * Antiderivatives (Ters Türevler / Belirsiz İntegral, s. 281–294)
 *
 * Core Principles:
 * 1. Definition of Antiderivative:
 *    A function F is an antiderivative of f on an interval I if F'(x) = f(x) for all x in I.
 *
 * 2. Theorem 8 (Representation of Antiderivatives):
 *    If F is an antiderivative of f on an interval I, then the most general antiderivative
 *    of f on I is F(x) + C, where C is an arbitrary constant.
 *    Geometrically: F(x) + C represents a family of parallel curves with identical slopes f(x).
 *
 * 3. Initial Value Problem (IVP):
 *    dy/dx = f(x),  y(x0) = y0
 *    => C = y0 - F(x0)
 *    => Unique particular solution: y(x) = F(x) + [y0 - F(x0)].
 *
 * 4. Slope / Direction Field:
 *    At each grid point (x, y), a line segment of slope m = f(x) guides the integral curves.
 *
 * 5. Kinematics (Kinematik):
 *    a(t) = -g  =>  v(t) = -g*t + v0  =>  s(t) = -0.5*g*t^2 + v0*t + s0
 */

export type AntiderivativeResult<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: string };

export type AntiderivativeModelId =
  | 'polynomial-family'
  | 'trig-oscillator'
  | 'exponential-growth'
  | 'kinematics-gravity';

export interface AntiderivativeModelMeta {
  readonly id: AntiderivativeModelId;
  readonly nameTr: string;
  readonly nameEn: string;
  readonly derivativeLatex: string;
  readonly antiderivativeLatex: string;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
  readonly defaultX0: number;
  readonly defaultY0: number;
  readonly domainMin: number;
  readonly domainMax: number;
  readonly yMin: number;
  readonly yMax: number;
  readonly familyCValues: readonly number[];
}

export const ANTIDERIVATIVE_MODELS: readonly AntiderivativeModelMeta[] = [
  {
    id: 'polynomial-family',
    nameTr: 'Polinom Eğri Ailesi: f(x) = 3x² - 4x + 1',
    nameEn: 'Polynomial Family: f(x) = 3x² - 4x + 1',
    derivativeLatex: 'f(x) = 3x^2 - 4x + 1',
    antiderivativeLatex: 'F(x) = x^3 - 2x^2 + x + C',
    descriptionTr: 'Kuvvet kuralı: Her x apsisinde türev teğetleri paralel kalır; IVP başlangıç noktası y(1)=3 seçildiğinde tekil çözüm C=3 olur.',
    descriptionEn: 'Power rule: Slopes are parallel at all x; specifying IVP condition y(1)=3 uniquely determines C=3.',
    defaultX0: 1.0,
    defaultY0: 3.0,
    domainMin: -1.0,
    domainMax: 2.5,
    yMin: -4.0,
    yMax: 8.0,
    familyCValues: [-4, -2, 0, 2, 4],
  },
  {
    id: 'trig-oscillator',
    nameTr: 'Trigonometrik Dalga: f(x) = cos(2x)',
    nameEn: 'Trigonometric Wave: f(x) = cos(2x)',
    derivativeLatex: 'f(x) = \\cos(2x)',
    antiderivativeLatex: 'F(x) = \\frac{1}{2}\\sin(2x) + C',
    descriptionTr: 'Trigonometrik ters türev: cos(kx) integralinden (1/k)sin(kx) doğar. Sabit C dalgayı düşey eksende öteler.',
    descriptionEn: 'Trigonometric antiderivative: cos(kx) integrates to (1/k)sin(kx). Constant C shifts the oscillation vertically.',
    defaultX0: 0.0,
    defaultY0: 1.5,
    domainMin: -3.2,
    domainMax: 3.2,
    yMin: -3.0,
    yMax: 3.0,
    familyCValues: [-1.5, -0.75, 0, 0.75, 1.5],
  },
  {
    id: 'exponential-growth',
    nameTr: 'Üstel Artış: f(x) = e^(0.5x)',
    nameEn: 'Exponential Growth: f(x) = e^(0.5x)',
    derivativeLatex: 'f(x) = e^{0.5x}',
    antiderivativeLatex: 'F(x) = 2e^{0.5x} + C',
    descriptionTr: 'Üstel kural: e^(kx) integralinden (1/k)e^(kx) doğar. Eğimler x büyüdükçe dikleşir.',
    descriptionEn: 'Exponential rule: e^(kx) integrates to (1/k)e^(kx). Slope field steepens exponentially.',
    defaultX0: 0.0,
    defaultY0: 3.0,
    domainMin: -2.0,
    domainMax: 3.0,
    yMin: -2.0,
    yMax: 12.0,
    familyCValues: [-2, 0, 1, 3, 5],
  },
  {
    id: 'kinematics-gravity',
    nameTr: 'Kinematik Serbest Düşme: a(t) = -9.8 m/s²',
    nameEn: 'Kinematics Under Gravity: a(t) = -9.8 m/s²',
    derivativeLatex: 'a(t) = -9.8',
    antiderivativeLatex: 's(t) = -4.9t^2 + v_0 t + s_0',
    descriptionTr: 'Yerçekimi ivmesinden hız v(t) = -9.8t + v₀ ve konum s(t) = -4.9t² + v₀t + s₀ ardışık iki ters türevle elde edilir.',
    descriptionEn: 'Integrating constant acceleration a(t)=-9.8 twice yields velocity v(t)=-9.8t+v0 and position s(t)=-4.9t^2+v0t+s0.',
    defaultX0: 0.0,
    defaultY0: 5.0,
    domainMin: 0.0,
    domainMax: 4.5,
    yMin: 0.0,
    yMax: 30.0,
    familyCValues: [0, 5, 10, 15, 20],
  },
];

export interface Point2D {
  readonly x: number;
  readonly y: number;
}

export interface SlopeFieldSegment {
  readonly x: number;
  readonly y: number;
  readonly slope: number;
  readonly dx: number;
  readonly dy: number;
  readonly x1: number;
  readonly y1: number;
  readonly x2: number;
  readonly y2: number;
}

export function getAntiderivativeModel(id: AntiderivativeModelId): AntiderivativeModelMeta {
  const meta = ANTIDERIVATIVE_MODELS.find((m) => m.id === id);
  if (!meta) {
    throw new Error(`Unknown antiderivative model ID: ${id}`);
  }
  return meta;
}

export interface FamilyCurve {
  readonly c: number;
  readonly points: readonly Point2D[];
  readonly isSelected: boolean;
}

export interface IVPSolution {
  readonly x0: number;
  readonly y0: number;
  readonly calculatedC: number;
  readonly formulaLatex: string;
  readonly points: readonly Point2D[];
}

export interface KinematicsProfile {
  readonly gravity: number;
  readonly v0: number;
  readonly s0: number;
  readonly tPeak: number;
  readonly sPeak: number;
  readonly tHitGround: number;
  readonly trajectoryPoints: readonly Point2D[];
  readonly velocityPoints: readonly Point2D[];
}

export interface AntiderivativeEvaluationResult {
  readonly meta: AntiderivativeModelMeta;
  readonly derivativeCurve: readonly Point2D[];
  readonly familyCurves: readonly FamilyCurve[];
  readonly ivpSolution: IVPSolution;
  readonly slopeField: readonly SlopeFieldSegment[];
  readonly kinematics?: KinematicsProfile;
}

export interface GradientAccumulationStep {
  readonly step: number;
  readonly time: number;
  readonly instantaneousGradient: number;
  readonly accumulatedState: number;
  readonly analyticalTrueState: number;
  readonly error: number;
}

export interface GradientAccumulationComparison {
  readonly steps: readonly GradientAccumulationStep[];
  readonly totalSteps: number;
  readonly finalAccumulatedState: number;
  readonly finalTrueState: number;
  readonly maxError: number;
}

/**
 * Pure calculation of f(x) (the derivative/rate of change)
 */
export function evaluateDerivative(modelId: AntiderivativeModelId, x: number): number {
  switch (modelId) {
    case 'polynomial-family':
      return 3 * x * x - 4 * x + 1;
    case 'trig-oscillator':
      return Math.cos(2 * x);
    case 'exponential-growth':
      return Math.exp(0.5 * x);
    case 'kinematics-gravity':
      // Here x represents time t, derivative of s(t) is velocity v(t) = -9.8t + v0
      return -9.8 * x + 20.0;
  }
}

/**
 * Pure calculation of F(x) without constant (F(x) with C = 0)
 */
export function evaluateBaseAntiderivative(modelId: AntiderivativeModelId, x: number): number {
  switch (modelId) {
    case 'polynomial-family':
      return x * x * x - 2 * x * x + x;
    case 'trig-oscillator':
      return 0.5 * Math.sin(2 * x);
    case 'exponential-growth':
      return 2.0 * Math.exp(0.5 * x);
    case 'kinematics-gravity':
      // s(t) with s0 = 0, v0 = 20: -4.9t^2 + 20t
      return -4.9 * x * x + 20.0 * x;
  }
}

/**
 * Solves the Initial Value Problem: dy/dx = f(x), y(x0) = y0
 * C = y0 - F(x0)
 */
export function solveInitialValueProblem(
  modelId: AntiderivativeModelId,
  x0: number,
  y0: number
): { calculatedC: number; formulaLatex: string } {
  const fAtX0 = evaluateBaseAntiderivative(modelId, x0);
  const c = y0 - fAtX0;

  let formulaLatex = '';
  const signC = c >= 0 ? `+ ${c.toFixed(2)}` : `- ${Math.abs(c).toFixed(2)}`;

  switch (modelId) {
    case 'polynomial-family':
      formulaLatex = `y(x) = x^3 - 2x^2 + x ${signC}`;
      break;
    case 'trig-oscillator':
      formulaLatex = `y(x) = \\frac{1}{2}\\sin(2x) ${signC}`;
      break;
    case 'exponential-growth':
      formulaLatex = `y(x) = 2e^{0.5x} ${signC}`;
      break;
    case 'kinematics-gravity':
      formulaLatex = `s(t) = -4.9t^2 + 20t ${signC}`;
      break;
  }

  return { calculatedC: c, formulaLatex };
}

/**
 * Generates regular grid slope field line segments: m = f(x)
 */
export function generateSlopeField(
  modelId: AntiderivativeModelId,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  numCols = 16,
  numRows = 12
): SlopeFieldSegment[] {
  const segments: SlopeFieldSegment[] = [];
  const dxStep = (xMax - xMin) / (numCols - 1);
  const dyStep = (yMax - yMin) / (numRows - 1);
  const segHalfLength = Math.min(dxStep, dyStep) * 0.38;

  for (let c = 0; c < numCols; c++) {
    const x = xMin + c * dxStep;
    const slope = evaluateDerivative(modelId, x);
    const angle = Math.atan(slope);
    const dx = Math.cos(angle) * segHalfLength;
    const dy = Math.sin(angle) * segHalfLength;

    for (let r = 0; r < numRows; r++) {
      const y = yMin + r * dyStep;
      segments.push({
        x,
        y,
        slope,
        dx,
        dy,
        x1: x - dx,
        y1: y - dy,
        x2: x + dx,
        y2: y + dy,
      });
    }
  }

  return segments;
}

/**
 * Evaluates full antiderivatives laboratory state
 */
export function evaluateAntiderivatives(
  modelId: AntiderivativeModelId,
  x0: number,
  y0: number,
  samplePoints = 120
): AntiderivativeResult<AntiderivativeEvaluationResult> {
  const meta = ANTIDERIVATIVE_MODELS.find((m) => m.id === modelId);
  if (!meta) {
    return { ok: false, error: `Bilinmeyen ters türev modeli: ${modelId}` };
  }

  if (!Number.isFinite(x0) || !Number.isFinite(y0)) {
    return { ok: false, error: `Geçersiz IVP başlangıç noktası: (${x0}, ${y0})` };
  }

  const { calculatedC, formulaLatex } = solveInitialValueProblem(modelId, x0, y0);

  // Generate x-coordinates
  const xs: number[] = [];
  const xMin = meta.domainMin;
  const xMax = meta.domainMax;
  const step = (xMax - xMin) / (samplePoints - 1);
  for (let i = 0; i < samplePoints; i++) {
    xs.push(xMin + i * step);
  }

  // 1. Derivative curve: y = f(x)
  const derivativeCurve: Point2D[] = xs.map((x) => ({
    x,
    y: evaluateDerivative(modelId, x),
  }));

  // 2. Family curves: F(x) + C for C in familyCValues
  const familyCurves: FamilyCurve[] = meta.familyCValues.map((c) => {
    const isSelected = Math.abs(c - calculatedC) < 0.15;
    const points = xs.map((x) => ({
      x,
      y: evaluateBaseAntiderivative(modelId, x) + c,
    }));
    return { c, points, isSelected };
  });

  // 3. Unique IVP solution curve passing exactly through (x0, y0)
  const ivpPoints: Point2D[] = xs.map((x) => ({
    x,
    y: evaluateBaseAntiderivative(modelId, x) + calculatedC,
  }));

  const ivpSolution: IVPSolution = {
    x0,
    y0,
    calculatedC,
    formulaLatex,
    points: ivpPoints,
  };

  // 4. Slope Field
  const slopeField = generateSlopeField(
    modelId,
    meta.domainMin,
    meta.domainMax,
    meta.yMin,
    meta.yMax
  );

  // 5. Kinematics Profile if model is kinematics-gravity
  let kinematics: KinematicsProfile | undefined;
  if (modelId === 'kinematics-gravity') {
    const g = 9.8;
    const v0 = 20.0;
    const s0 = calculatedC; // C represents initial altitude s0 = y0
    const tPeak = v0 / g; // at peak v(t) = 0 => t = v0/g ≈ 2.0408 s
    const sPeak = -0.5 * g * tPeak * tPeak + v0 * tPeak + s0;

    // tHitGround: -4.9t^2 + 20t + s0 = 0
    // Quadratic formula: 4.9t^2 - 20t - s0 = 0 => t = (20 + sqrt(400 + 4*4.9*s0)) / 9.8
    const disc = 400 + 19.6 * s0;
    const tHitGround = disc >= 0 ? (20 + Math.sqrt(disc)) / 9.8 : 4.0;

    const trajPoints: Point2D[] = xs.map((t) => ({
      t,
      y: -4.9 * t * t + v0 * t + s0,
    })).map((p) => ({ x: p.t, y: p.y }));

    const velPoints: Point2D[] = xs.map((t) => ({
      x: t,
      y: -9.8 * t + v0,
    }));

    kinematics = {
      gravity: g,
      v0,
      s0,
      tPeak,
      sPeak,
      tHitGround,
      trajectoryPoints: trajPoints,
      velocityPoints: velPoints,
    };
  }

  return {
    ok: true,
    value: {
      meta,
      derivativeCurve,
      familyCurves,
      ivpSolution,
      slopeField,
      kinematics,
    },
  };
}

/**
 * AI Bridge: Gradient Accumulation & Continuous State Reconstruction
 * Simulates recovering state w(T) = w(0) + \int_0^T g(t) dt using discrete Riemann sum
 * vs the exact analytical antiderivative W(t).
 */
export function compareGradientAccumulation(
  totalTime = 2.0,
  numSteps = 10,
  initialState = 3.0
): AntiderivativeResult<GradientAccumulationComparison> {
  if (totalTime <= 0 || numSteps < 2) {
    return { ok: false, error: 'Geçersiz zaman veya adım sayısı' };
  }

  const dt = totalTime / numSteps;
  const steps: GradientAccumulationStep[] = [];
  let accumulated = initialState;
  let maxError = 0;

  // Let gradient function be g(t) = 3t^2 - 4t + 1
  // Exact antiderivative: W(t) = t^3 - 2t^2 + t + W(0)
  const trueAntiderivative = (t: number) => t * t * t - 2 * t * t + t + initialState;

  steps.push({
    step: 0,
    time: 0.0,
    instantaneousGradient: 3 * 0 - 4 * 0 + 1,
    accumulatedState: accumulated,
    analyticalTrueState: trueAntiderivative(0.0),
    error: 0.0,
  });

  for (let i = 1; i <= numSteps; i++) {
    const tPrev = (i - 1) * dt;
    const tCurr = i * dt;
    const grad = 3 * tPrev * tPrev - 4 * tPrev + 1; // Euler forward gradient step

    accumulated += grad * dt;
    const trueState = trueAntiderivative(tCurr);
    const err = Math.abs(accumulated - trueState);
    if (err > maxError) maxError = err;

    steps.push({
      step: i,
      time: tCurr,
      instantaneousGradient: 3 * tCurr * tCurr - 4 * tCurr + 1,
      accumulatedState: accumulated,
      analyticalTrueState: trueState,
      error: err,
    });
  }

  return {
    ok: true,
    value: {
      steps,
      totalSteps: numSteps,
      finalAccumulatedState: accumulated,
      finalTrueState: trueAntiderivative(totalTime),
      maxError,
    },
  };
}
