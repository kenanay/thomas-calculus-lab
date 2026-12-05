/**
 * @file slope-fields-euler.ts
 * @description Pure TypeScript math engine for Thomas' Calculus 13e Section 9.1:
 * Solutions, Slope Fields, and Euler's Method (s. 536–543).
 *
 * Provides:
 * - 4 canonical ODE models (dy/dx = f(x, y)) with analytic exact solutions:
 *   1. Exponential Growth: dy/dx = y, y(x0) = y0 -> y(x) = y0 * e^(x - x0)
 *   2. Linear Varying Field: dy/dx = x + y -> y(x) = (y0 + x0 + 1) * e^(x - x0) - x - 1
 *   3. Logistic Saturation: dy/dx = y(1 - y) -> y(x) = 1 / (1 + (1/y0 - 1) * e^-(x - x0))
 *   4. Oscillatory Wave: dy/dx = cos(x) - y -> y(x) = 0.5*(sin(x) + cos(x)) + C * e^-(x - x0)
 * - Slope field grid vector computation (normalized tick segments)
 * - Step-by-step numerical Euler integrator with local O(h^2) and global O(h) truncation error tracking
 * - High-resolution smooth analytic curve projection
 * - Neural ODE & ResNet discrete-to-continuous bridge analysis
 * - Synchronized SVG coordinate projections with safe coordinate rounding
 *
 * Developer: Kenan AY
 */

export type SlopeFieldModelId = 'exponential' | 'linear' | 'logistic' | 'wave';

export interface SlopeFieldModelConfig {
  readonly id: SlopeFieldModelId;
  readonly nameTr: string;
  readonly nameEn: string;
  readonly odeLatex: string;
  readonly exactSolutionLatex: string;
  readonly defaultX0: number;
  readonly defaultY0: number;
  readonly defaultXEnd: number;
  readonly defaultH: number;
  readonly xDomain: readonly [number, number];
  readonly yDomain: readonly [number, number];
  readonly f: (x: number, y: number) => number;
  readonly exact: (x: number, x0: number, y0: number) => number;
}

export const SLOPE_FIELD_MODELS: Record<SlopeFieldModelId, SlopeFieldModelConfig> = {
  exponential: {
    id: 'exponential',
    nameTr: 'Üstel Büyüme (dy/dx = y)',
    nameEn: 'Exponential Growth (dy/dx = y)',
    odeLatex: '\\frac{dy}{dx} = y',
    exactSolutionLatex: 'y(x) = y_0 e^{x - x_0}',
    defaultX0: 0,
    defaultY0: 1,
    defaultXEnd: 2,
    defaultH: 0.2,
    xDomain: [-0.5, 2.5],
    yDomain: [0, 8],
    f: (_x: number, y: number): number => y,
    exact: (x: number, x0: number, y0: number): number => y0 * Math.exp(x - x0)
  },
  linear: {
    id: 'linear',
    nameTr: 'Değişken Eğim (dy/dx = x + y)',
    nameEn: 'Linear Varying (dy/dx = x + y)',
    odeLatex: '\\frac{dy}{dx} = x + y',
    exactSolutionLatex: 'y(x) = (y_0 + x_0 + 1) e^{x - x_0} - x - 1',
    defaultX0: 0,
    defaultY0: 1,
    defaultXEnd: 2,
    defaultH: 0.2,
    xDomain: [-0.5, 2.5],
    yDomain: [-1, 12],
    f: (x: number, y: number): number => x + y,
    exact: (x: number, x0: number, y0: number): number => {
      const c = y0 + x0 + 1;
      return c * Math.exp(x - x0) - x - 1;
    }
  },
  logistic: {
    id: 'logistic',
    nameTr: 'Lojistik Doygunluk (dy/dx = y(1 - y))',
    nameEn: 'Logistic Saturation (dy/dx = y(1 - y))',
    odeLatex: '\\frac{dy}{dx} = y(1 - y)',
    exactSolutionLatex: 'y(x) = \\frac{1}{1 + (\\frac{1}{y_0} - 1) e^{-(x - x_0)}}',
    defaultX0: 0,
    defaultY0: 0.2,
    defaultXEnd: 4,
    defaultH: 0.25,
    xDomain: [-0.5, 4.5],
    yDomain: [0, 1.2],
    f: (_x: number, y: number): number => y * (1 - y),
    exact: (x: number, x0: number, y0: number): number => {
      if (y0 <= 0) return 0;
      if (y0 === 1) return 1;
      const c = (1 / y0) - 1;
      return 1 / (1 + c * Math.exp(-(x - x0)));
    }
  },
  wave: {
    id: 'wave',
    nameTr: 'Salınımlı Sönümlü Dalga (dy/dx = cos(x) - y)',
    nameEn: 'Oscillatory Wave (dy/dx = cos(x) - y)',
    odeLatex: '\\frac{dy}{dx} = \\cos(x) - y',
    exactSolutionLatex: 'y(x) = \\frac{1}{2}(\\sin x + \\cos x) + C e^{-(x - x_0)}',
    defaultX0: 0,
    defaultY0: 0,
    defaultXEnd: 6.28,
    defaultH: 0.2,
    xDomain: [-0.5, 6.8],
    yDomain: [-1.2, 1.2],
    f: (x: number, y: number): number => Math.cos(x) - y,
    exact: (x: number, x0: number, y0: number): number => {
      const base0 = 0.5 * (Math.sin(x0) + Math.cos(x0));
      const c = y0 - base0;
      return 0.5 * (Math.sin(x) + Math.cos(x)) + c * Math.exp(-(x - x0));
    }
  }
};

export interface SlopeSegment {
  readonly x: number;
  readonly y: number;
  readonly slope: number;
  readonly x1: number;
  readonly y1: number;
  readonly x2: number;
  readonly y2: number;
}

export interface EulerStep {
  readonly step: number;
  readonly x: number;
  readonly yNum: number;
  readonly slope: number;
  readonly yExact: number;
  readonly absError: number;
  readonly relErrorPercent: number;
}

export interface EulerSimulationResult {
  readonly modelId: SlopeFieldModelId;
  readonly x0: number;
  readonly y0: number;
  readonly xEnd: number;
  readonly h: number;
  readonly steps: readonly EulerStep[];
  readonly finalNum: number;
  readonly finalExact: number;
  readonly globalAbsError: number;
  readonly globalRelErrorPercent: number;
  readonly maxAbsError: number;
  readonly isStiffOrDiverging: boolean;
}

export interface SvgCoordinate {
  readonly cx: number;
  readonly cy: number;
}

export interface SvgSlopeSegment {
  readonly x1: number;
  readonly y1: number;
  readonly x2: number;
  readonly y2: number;
  readonly slope: number;
}

export interface SlopeFieldVisualGeometry {
  readonly width: number;
  readonly height: number;
  readonly viewBox: string;
  readonly segments: readonly SvgSlopeSegment[];
  readonly eulerPoints: readonly SvgCoordinate[];
  readonly eulerPolylinePoints: string;
  readonly exactPathData: string;
  readonly xMin: number;
  readonly xMax: number;
  readonly yMin: number;
  readonly yMax: number;
  readonly originSvg: SvgCoordinate;
}

export interface NeuralOdeBridgeMetrics {
  readonly discreteSteps: number;
  readonly equivalentResNetLayers: number;
  readonly residualStepSize: number;
  readonly localTaylorResidualBound: number;
  readonly stabilityRegionFactor: number;
  readonly isStable: boolean;
}

/**
 * Computes slope field line segments on a uniform 2D grid.
 */
export function generateSlopeFieldGrid(
  modelId: SlopeFieldModelId,
  xDomain?: readonly [number, number],
  yDomain?: readonly [number, number],
  nx = 16,
  ny = 14
): readonly SlopeSegment[] {
  const model = SLOPE_FIELD_MODELS[modelId];
  const [xMin, xMax] = xDomain ?? model.xDomain;
  const [yMin, yMax] = yDomain ?? model.yDomain;

  const dx = (xMax - xMin) / (nx - 1);
  const dy = (yMax - yMin) / (ny - 1);

  // Target segment visual length in data space
  const segLengthX = dx * 0.45;

  const segments: SlopeSegment[] = [];

  for (let i = 0; i < nx; i++) {
    const x = xMin + i * dx;
    for (let j = 0; j < ny; j++) {
      const y = yMin + j * dy;
      const slope = model.f(x, y);

      if (!Number.isFinite(slope) || Number.isNaN(slope)) {
        continue;
      }

      // Normalization of angle in data coordinates
      const angle = Math.atan(slope);
      const halfDx = (segLengthX * Math.cos(angle)) / 2;
      const halfDy = (segLengthX * Math.sin(angle)) / 2;

      segments.push({
        x,
        y,
        slope,
        x1: x - halfDx,
        y1: y - halfDy,
        x2: x + halfDx,
        y2: y + halfDy
      });
    }
  }

  return segments;
}

/**
 * Runs Euler's numerical method step-by-step and compares with analytic solution.
 */
export function runEulerSimulation(
  modelId: SlopeFieldModelId,
  x0: number,
  y0: number,
  xEnd: number,
  h: number
): EulerSimulationResult {
  const model = SLOPE_FIELD_MODELS[modelId];

  const safeH = Math.max(0.001, Math.min(2.0, Math.abs(h)));
  const totalDelta = xEnd - x0;
  const numSteps = Math.max(1, Math.min(500, Math.round(Math.abs(totalDelta) / safeH)));
  const stepDirection = totalDelta >= 0 ? 1 : -1;
  const effectiveH = stepDirection * safeH;

  const steps: EulerStep[] = [];
  let currentX = x0;
  let currentY = y0;
  let maxAbsError = 0;
  let isStiffOrDiverging = false;

  for (let step = 0; step <= numSteps; step++) {
    const yExact = model.exact(currentX, x0, y0);
    const absError = Math.abs(currentY - yExact);
    const relErrorPercent =
      Math.abs(yExact) > 1e-6 ? (absError / Math.abs(yExact)) * 100 : absError * 100;

    if (absError > maxAbsError) {
      maxAbsError = absError;
    }

    if (Math.abs(currentY) > 1e6 || !Number.isFinite(currentY)) {
      isStiffOrDiverging = true;
    }

    const slope = model.f(currentX, currentY);

    steps.push({
      step,
      x: currentX,
      yNum: currentY,
      slope,
      yExact,
      absError,
      relErrorPercent
    });

    if (step < numSteps) {
      currentY = currentY + effectiveH * slope;
      currentX = currentX + effectiveH;
    }
  }

  const finalStep = steps[steps.length - 1] ?? steps[0]!;

  return {
    modelId,
    x0,
    y0,
    xEnd,
    h: safeH,
    steps,
    finalNum: finalStep.yNum,
    finalExact: finalStep.yExact,
    globalAbsError: finalStep.absError,
    globalRelErrorPercent: finalStep.relErrorPercent,
    maxAbsError,
    isStiffOrDiverging
  };
}

/**
 * Computes Neural ODEs and ResNet residual metrics for the current parameter configuration.
 */
export function computeNeuralOdeMetrics(
  simResult: EulerSimulationResult
): NeuralOdeBridgeMetrics {
  const stepsCount = simResult.steps.length - 1;
  const h = simResult.h;

  // Local truncation error estimate: Taylor residual ~ 0.5 * y''(xi) * h^2
  // We approximate y'' numerically from steps
  let maxSecondDeriv = 0;
  for (let i = 0; i < simResult.steps.length - 1; i++) {
    const step0 = simResult.steps[i];
    const step1 = simResult.steps[i + 1];
    if (step0 && step1) {
      const s0 = step0.slope;
      const s1 = step1.slope;
      const dSlope = Math.abs(s1 - s0) / h;
      if (dSlope > maxSecondDeriv) {
        maxSecondDeriv = dSlope;
      }
    }
  }

  const localTaylorResidualBound = 0.5 * maxSecondDeriv * h * h;

  // Linearized stability region for y' = lambda * y: |1 + h * lambda| <= 1
  // For exponential: lambda = 1 -> |1 + h| > 1 (Euler expands, unconditionally stiff for large h)
  const stabilityRegionFactor = Math.abs(1 + h);
  const isStable = !simResult.isStiffOrDiverging && simResult.globalRelErrorPercent < 250;

  return {
    discreteSteps: stepsCount,
    equivalentResNetLayers: stepsCount,
    residualStepSize: h,
    localTaylorResidualBound,
    stabilityRegionFactor,
    isStable
  };
}

/**
 * Generates synchronized SVG geometry for rendering the slope field, Euler polygon,
 * and exact solution curve.
 */
export function generateSlopeFieldVisualGeometry(
  simResult: EulerSimulationResult,
  svgWidth = 600,
  svgHeight = 380,
  padding = 40
): SlopeFieldVisualGeometry {
  const model = SLOPE_FIELD_MODELS[simResult.modelId];

  // Dynamic bounds that enclose both the default domain and the Euler path
  let xMin = model.xDomain[0];
  let xMax = model.xDomain[1];
  let yMin = model.yDomain[0];
  let yMax = model.yDomain[1];

  for (const step of simResult.steps) {
    if (Number.isFinite(step.x)) {
      xMin = Math.min(xMin, step.x);
      xMax = Math.max(xMax, step.x);
    }
    if (Number.isFinite(step.yNum) && Math.abs(step.yNum) < 100) {
      yMin = Math.min(yMin, step.yNum);
      yMax = Math.max(yMax, step.yNum);
    }
    if (Number.isFinite(step.yExact) && Math.abs(step.yExact) < 100) {
      yMin = Math.min(yMin, step.yExact);
      yMax = Math.max(yMax, step.yExact);
    }
  }

  // Margin buffer
  const xSpan = Math.max(1, xMax - xMin);
  const ySpan = Math.max(1, yMax - yMin);
  xMin -= xSpan * 0.05;
  xMax += xSpan * 0.05;
  yMin -= ySpan * 0.08;
  yMax += ySpan * 0.08;

  const plotW = svgWidth - 2 * padding;
  const plotH = svgHeight - 2 * padding;

  const toSvgX = (x: number): number => {
    const ratio = (x - xMin) / (xMax - xMin);
    return Math.round((padding + ratio * plotW) * 100) / 100;
  };

  const toSvgY = (y: number): number => {
    const ratio = (y - yMin) / (yMax - yMin);
    return Math.round((svgHeight - padding - ratio * plotH) * 100) / 100;
  };

  // 1. Grid Slope Segments
  const rawSegments = generateSlopeFieldGrid(simResult.modelId, [xMin, xMax], [yMin, yMax], 16, 12);
  const segments: SvgSlopeSegment[] = rawSegments.map((s) => ({
    x1: toSvgX(s.x1),
    y1: toSvgY(s.y1),
    x2: toSvgX(s.x2),
    y2: toSvgY(s.y2),
    slope: s.slope
  }));

  // 2. Euler Numerical Trajectory Points
  const eulerPoints: SvgCoordinate[] = simResult.steps.map((st) => ({
    cx: toSvgX(st.x),
    cy: toSvgY(Math.max(yMin - ySpan, Math.min(yMax + ySpan, st.yNum)))
  }));

  const eulerPolylinePoints = eulerPoints.map((p) => `${p.cx},${p.cy}`).join(' ');

  // 3. Smooth Exact Analytic Path
  const exactPointsCount = 80;
  const exactDx = (simResult.xEnd - simResult.x0) / exactPointsCount;
  let exactPathData = '';

  for (let i = 0; i <= exactPointsCount; i++) {
    const exX = simResult.x0 + i * exactDx;
    const exY = model.exact(exX, simResult.x0, simResult.y0);
    const clampedY = Math.max(yMin - ySpan, Math.min(yMax + ySpan, exY));
    const sx = toSvgX(exX);
    const sy = toSvgY(clampedY);

    if (i === 0) {
      exactPathData += `M ${sx} ${sy}`;
    } else {
      exactPathData += ` L ${sx} ${sy}`;
    }
  }

  const originSvg: SvgCoordinate = {
    cx: toSvgX(0),
    cy: toSvgY(0)
  };

  return {
    width: svgWidth,
    height: svgHeight,
    viewBox: `0 0 ${svgWidth} ${svgHeight}`,
    segments,
    eulerPoints,
    eulerPolylinePoints,
    exactPathData,
    xMin,
    xMax,
    yMin,
    yMax,
    originSvg
  };
}
