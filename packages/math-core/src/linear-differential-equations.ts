/**
 * @file linear-differential-equations.ts
 * @description Pure TypeScript math engine for Thomas' Calculus 13e Section 9.2:
 * First-Order Linear Equations (Birinci Derece Lineer Diferansiyel Denklemler).
 * Covers:
 *  - Standard form dy/dx + P(x)y = Q(x)
 *  - Integrating factor v(x) = exp(\int P(x)dx)
 *  - Exact product rule collapse d/dx [v(x)y] = v(x)Q(x)
 *  - General solution y(x) = (1 / v(x)) * (\int v(x)Q(x)dx + C)
 *  - Initial value problem (IVP) constant determination: C = y0 * v(x0) - I(x0)
 *  - Transient vs Steady-State decomposition y(x) = y_transient(x) + y_steady(x)
 *  - Family of solution curves for varied C values
 *  - Synchronized SVG geometry projection
 *  - AI / ML Bridge metrics: State-Space Models (SSM / Mamba / S4),
 *    Continuous Recurrent Units, parallel associative scan.
 *
 * Developer: Kenan AY
 */

export type LinearOdeModelId =
  | 'constant-cooling'
  | 'variable-rational'
  | 'harmonic-forcing'
  | 'gaussian-decay';

export interface LinearOdeModelDefinition {
  id: LinearOdeModelId;
  titleTr: string;
  titleEn: string;
  originalFormLatex: string;
  standardFormLatex: string;
  pLatex: string;
  qLatex: string;
  vLatex: string;
  vQLatex: string;
  generalSolutionLatex: string;
  defaultX0: number;
  defaultY0: number;
  xDomain: [number, number];
  yDomain: [number, number];
  evalP: (x: number) => number;
  evalQ: (x: number) => number;
  evalV: (x: number) => number;
  evalIntegralVQ: (x: number) => number;
  computeC: (x0: number, y0: number) => number;
  evalSolution: (x: number, c: number) => number;
  evalTransient: (x: number, c: number) => number;
  evalSteadyState: (x: number) => number;
  descriptionTr: string;
  descriptionEn: string;
}

export const LINEAR_ODE_MODELS: Record<LinearOdeModelId, LinearOdeModelDefinition> = {
  'constant-cooling': {
    id: 'constant-cooling',
    titleTr: 'Sabit Katsayılı Doygunluk (Newton Soğuma / RL Devresi)',
    titleEn: 'Constant Coefficients & Saturation (Newton Cooling / RL Circuit)',
    originalFormLatex: '\\frac{dy}{dx} + 2y = 4',
    standardFormLatex: '\\frac{dy}{dx} + 2y = 4',
    pLatex: 'P(x) = 2',
    qLatex: 'Q(x) = 4',
    vLatex: 'v(x) = e^{\\int 2 dx} = e^{2x}',
    vQLatex: '\\int 4e^{2x}dx = 2e^{2x}',
    generalSolutionLatex: 'y(x) = 2 + C e^{-2x}',
    defaultX0: 0,
    defaultY0: 0,
    xDomain: [0, 4],
    yDomain: [-1, 5],
    evalP: () => 2,
    evalQ: () => 4,
    evalV: (x: number) => Math.exp(2 * x),
    evalIntegralVQ: (x: number) => 2 * Math.exp(2 * x),
    computeC: (x0: number, y0: number) => (y0 - 2) * Math.exp(2 * x0),
    evalSolution: (x: number, c: number) => 2 + c * Math.exp(-2 * x),
    evalTransient: (x: number, c: number) => c * Math.exp(-2 * x),
    evalSteadyState: () => 2,
    descriptionTr:
      'Sabit katsayılı lineer sistemlerde integral çarpanı üstel fonksiyondur (v(x)=e^{2x}). Sistem zamanla dış girişin belirlediği kararlı duruma (y=2) yakınsar; başlangıç koşulunu temsil eden geçici bileşen (C*e^{-2x}) hızla sıfıra söner.',
    descriptionEn:
      'In constant-coefficient linear systems, the integrating factor is purely exponential (v(x)=e^{2x}). The solution relaxes to steady-state y=2, while the transient memory C*e^{-2x} decays exponentially to zero.',
  },

  'variable-rational': {
    id: 'variable-rational',
    titleTr: 'Değişken Katsayılı Rasyonel Denklem (Thomas 9.2 Örnek 2)',
    titleEn: 'Variable Coefficient Rational ODE (Thomas 9.2 Example 2)',
    originalFormLatex: 'x \\frac{dy}{dx} - 3y = x^2 \\quad (x > 0)',
    standardFormLatex: '\\frac{dy}{dx} - \\frac{3}{x}y = x',
    pLatex: 'P(x) = -\\frac{3}{x}',
    qLatex: 'Q(x) = x',
    vLatex: 'v(x) = e^{\\int -\\frac{3}{x}dx} = e^{-3\\ln x} = x^{-3} = \\frac{1}{x^3}',
    vQLatex: '\\int x^{-3} \\cdot x dx = \\int x^{-2}dx = -\\frac{1}{x}',
    generalSolutionLatex: 'y(x) = -x^2 + C x^3',
    defaultX0: 1,
    defaultY0: 1,
    xDomain: [0.5, 3.5],
    yDomain: [-5, 25],
    evalP: (x: number) => -3 / x,
    evalQ: (x: number) => x,
    evalV: (x: number) => Math.pow(x, -3),
    evalIntegralVQ: (x: number) => -1 / x,
    computeC: (x0: number, y0: number) => y0 / Math.pow(x0, 3) + 1 / x0,
    evalSolution: (x: number, c: number) => -Math.pow(x, 2) + c * Math.pow(x, 3),
    evalTransient: (x: number, c: number) => c * Math.pow(x, 3),
    evalSteadyState: (x: number) => -Math.pow(x, 2),
    descriptionTr:
      'Denklem önce standart forma getirilmek için x ile bölünmelidir: dy/dx - (3/x)y = x. İntegral çarpanı x^(-3) logaritmik integralden doğar. Çözüm -x^2 özel çözümü ile C*x^3 homojen bileşeninin toplamıdır.',
    descriptionEn:
      'The equation must first be divided by x to reach standard form: dy/dx - (3/x)y = x. The integrating factor x^(-3) arises from logarithm integration, yielding general solution y(x) = -x^2 + C*x^3.',
  },

  'harmonic-forcing': {
    id: 'harmonic-forcing',
    titleTr: 'Harmonik Sürüşlü Sistem (Alternatif Akım / Salınım Yanıtı)',
    titleEn: 'Harmonically Driven System (AC Circuit / Resonance Response)',
    originalFormLatex: '\\frac{dy}{dx} + y = 2\\cos(x)',
    standardFormLatex: '\\frac{dy}{dx} + y = 2\\cos(x)',
    pLatex: 'P(x) = 1',
    qLatex: 'Q(x) = 2\\cos(x)',
    vLatex: 'v(x) = e^{\\int 1 dx} = e^x',
    vQLatex: '\\int 2e^x \\cos(x)dx = e^x(\\sin x + \\cos x)',
    generalSolutionLatex: 'y(x) = \\sin(x) + \\cos(x) + C e^{-x}',
    defaultX0: 0,
    defaultY0: 3,
    xDomain: [0, 8],
    yDomain: [-3, 4],
    evalP: () => 1,
    evalQ: (x: number) => 2 * Math.cos(x),
    evalV: (x: number) => Math.exp(x),
    evalIntegralVQ: (x: number) => Math.exp(x) * (Math.sin(x) + Math.cos(x)),
    computeC: (x0: number, y0: number) =>
      y0 * Math.exp(x0) - Math.exp(x0) * (Math.sin(x0) + Math.cos(x0)),
    evalSolution: (x: number, c: number) =>
      Math.sin(x) + Math.cos(x) + c * Math.exp(-x),
    evalTransient: (x: number, c: number) => c * Math.exp(-x),
    evalSteadyState: (x: number) => Math.sin(x) + Math.cos(x),
    descriptionTr:
      'Dış girdi harmonik olduğunda (2*cos(x)), sistemin yanıtı sönümlü geçici rejim (C*e^{-x}) ile kalıcı sinüzoit salınımın (sin x + cos x = √2*cos(x - π/4)) süperpozisyonudur.',
    descriptionEn:
      'With a harmonic external driving force 2*cos(x), the general solution decomposes into an exponentially decaying transient C*e^{-x} and an undamped steady-state sinusoid sin(x) + cos(x).',
  },

  'gaussian-decay': {
    id: 'gaussian-decay',
    titleTr: 'Gauss Sönümlü Katsayı (Thomas 9.2 Örnek 3)',
    titleEn: 'Gaussian Rate & Fast Relaxation (Thomas 9.2 Example 3)',
    originalFormLatex: '\\frac{dy}{dx} + 2x y = 4x',
    standardFormLatex: '\\frac{dy}{dx} + 2x y = 4x',
    pLatex: 'P(x) = 2x',
    qLatex: 'Q(x) = 4x',
    vLatex: 'v(x) = e^{\\int 2x dx} = e^{x^2}',
    vQLatex: '\\int 4x e^{x^2}dx = 2e^{x^2}',
    generalSolutionLatex: 'y(x) = 2 + C e^{-x^2}',
    defaultX0: 0,
    defaultY0: 0,
    xDomain: [0, 3],
    yDomain: [-1, 4],
    evalP: (x: number) => 2 * x,
    evalQ: (x: number) => 4 * x,
    evalV: (x: number) => Math.exp(x * x),
    evalIntegralVQ: (x: number) => 2 * Math.exp(x * x),
    computeC: (x0: number, y0: number) => (y0 - 2) * Math.exp(x0 * x0),
    evalSolution: (x: number, c: number) => 2 + c * Math.exp(-x * x),
    evalTransient: (x: number, c: number) => c * Math.exp(-x * x),
    evalSteadyState: () => 2,
    descriptionTr:
      'Katsayı x ile orantılı olduğunda (P(x)=2x), integral çarpanı Gauss çanı formundadır (v(x)=e^{x^2}). Geçici sapmalar e^{-x^2} hızıyla inanılmaz hızlı söner ve y=2 asimptotuna oturur.',
    descriptionEn:
      'When the decay coefficient grows linearly P(x)=2x, the integrating factor follows e^{x^2}, causing transient fluctuations to quench quadratically fast towards the steady state y=2.',
  },
};

export interface LinearOdeSimulationStep {
  stepIndex: number;
  x: number;
  v: number;
  y: number;
  yTransient: number;
  ySteady: number;
  dy_dx: number;
}

export interface LinearOdeFamilyCurve {
  c: number;
  points: { x: number; y: number }[];
}

export interface LinearOdeSimulationResult {
  model: LinearOdeModelDefinition;
  x0: number;
  y0: number;
  cConstant: number;
  steps: LinearOdeSimulationStep[];
  familyCurves: LinearOdeFamilyCurve[];
}

export interface LinearOdeAiBridgeMetrics {
  continuousForm: string;
  discretizedForm: string;
  integratingFactorName: string;
  associativeScanComplexity: string;
  recurrentSequentialComplexity: string;
  theoreticalParallelSpeedup: string;
  stabilityCondition: string;
  effectiveMemoryHalfLife: number;
}

export interface LinearOdeVisualGeometry {
  viewBox: string;
  width: number;
  height: number;
  axes: {
    xAxisY: number;
    yAxisX: number;
    xTicks: { value: number; x: number; label: string }[];
    yTicks: { value: number; y: number; label: string }[];
  };
  solutionPath: string;
  transientPath: string;
  steadyStatePath: string;
  integratingFactorPath: string;
  familyPaths: { c: number; path: string }[];
  initialPoint: { cx: number; cy: number; xVal: number; yVal: number };
}

/**
 * Computes the exact analytical steps, evaluation table, and solution family.
 */
export function solveLinearOde(
  modelId: LinearOdeModelId,
  x0: number,
  y0: number,
  numSteps: number = 40
): LinearOdeSimulationResult {
  const model = LINEAR_ODE_MODELS[modelId] ?? LINEAR_ODE_MODELS['constant-cooling'];
  const [xMin, xMax] = model.xDomain;

  const validX0 = Math.max(xMin, Math.min(xMax, x0));
  const cConstant = model.computeC(validX0, y0);

  const dx = (xMax - xMin) / (numSteps - 1);
  const steps: LinearOdeSimulationStep[] = [];

  for (let i = 0; i < numSteps; i++) {
    const x = xMin + i * dx;
    const v = model.evalV(x);
    const y = model.evalSolution(x, cConstant);
    const yTransient = model.evalTransient(x, cConstant);
    const ySteady = model.evalSteadyState(x);
    const dy_dx = model.evalQ(x) - model.evalP(x) * y;

    steps.push({
      stepIndex: i,
      x: Math.round(x * 1000) / 1000,
      v: Math.round(v * 1000) / 1000,
      y: Math.round(y * 1000) / 1000,
      yTransient: Math.round(yTransient * 1000) / 1000,
      ySteady: Math.round(ySteady * 1000) / 1000,
      dy_dx: Math.round(dy_dx * 1000) / 1000,
    });
  }

  // Generate a family of integral curves for C variations around cConstant
  const cVariations = [
    cConstant - 3,
    cConstant - 1.5,
    cConstant,
    cConstant + 1.5,
    cConstant + 3,
  ];

  const familyCurves: LinearOdeFamilyCurve[] = cVariations.map((cVal) => {
    const points: { x: number; y: number }[] = [];
    const curvePointsCount = 50;
    const curveDx = (xMax - xMin) / (curvePointsCount - 1);

    for (let j = 0; j < curvePointsCount; j++) {
      const x = xMin + j * curveDx;
      const y = model.evalSolution(x, cVal);
      // Clamp extreme y values for clean rendering
      const clampedY = Math.max(model.yDomain[0] - 10, Math.min(model.yDomain[1] + 10, y));
      points.push({
        x: Math.round(x * 1000) / 1000,
        y: Math.round(clampedY * 1000) / 1000,
      });
    }

    return {
      c: Math.round(cVal * 100) / 100,
      points,
    };
  });

  return {
    model,
    x0: validX0,
    y0,
    cConstant: Math.round(cConstant * 1000) / 1000,
    steps,
    familyCurves,
  };
}

/**
 * Computes AI and Modern Machine Learning bridge metrics.
 * Connects first-order linear differential equations to State-Space Models (SSM)
 * like Mamba, S4, and Linear Recurrent Units (LRU).
 */
export function computeLinearOdeAiMetrics(
  modelId: LinearOdeModelId
): LinearOdeAiBridgeMetrics {
  const model = LINEAR_ODE_MODELS[modelId] ?? LINEAR_ODE_MODELS['constant-cooling'];

  // Mean P(x) over domain to compute effective memory half-life
  const [xMin, xMax] = model.xDomain;
  const pMid = model.evalP((xMin + xMax) / 2);
  const effectiveHalfLife = pMid > 0.001 ? Math.LN2 / pMid : Infinity;

  return {
    continuousForm: "h'(t) = -A(t)h(t) + B(t)x(t)",
    discretizedForm: 'h_k = \\bar{A}_k h_{k-1} + \\bar{B}_k x_k',
    integratingFactorName: 'v(t) = \\exp\\left(\\int_0^t A(\\tau)d\\tau\\right)',
    associativeScanComplexity: 'O(\\log_2 L)',
    recurrentSequentialComplexity: 'O(L)',
    theoreticalParallelSpeedup: 'L / \\log_2 L (ör. L=2048 için ~186 kat hızlanma)',
    stabilityCondition:
      pMid > 0
        ? 'Kararlı (Eigenvalue A > 0, transient hafıza sönümlenir)'
        : 'Kararsız / Marjinal (A <= 0, bellek patlar veya korunur)',
    effectiveMemoryHalfLife:
      effectiveHalfLife !== Infinity ? Math.round(effectiveHalfLife * 100) / 100 : 999,
  };
}

/**
 * Generates SVG projection paths for visual rendering.
 */
export function generateLinearOdeVisualGeometry(
  result: LinearOdeSimulationResult,
  svgWidth: number = 600,
  svgHeight: number = 360
): LinearOdeVisualGeometry {
  const { model, steps, familyCurves, x0, y0 } = result;
  const [xMin, xMax] = model.xDomain;
  const [yMin, yMax] = model.yDomain;

  const padding = { top: 20, right: 30, bottom: 35, left: 45 };
  const plotWidth = svgWidth - padding.left - padding.right;
  const plotHeight = svgHeight - padding.top - padding.bottom;

  function toSvgX(xVal: number): number {
    const clamped = Math.max(xMin, Math.min(xMax, xVal));
    return padding.left + ((clamped - xMin) / (xMax - xMin)) * plotWidth;
  }

  function toSvgY(yVal: number): number {
    const clamped = Math.max(yMin, Math.min(yMax, yVal));
    return padding.top + plotHeight - ((clamped - yMin) / (yMax - yMin)) * plotHeight;
  }

  // Axes coordinates
  const xAxisY = toSvgY(0);
  const yAxisX = toSvgX(0);

  // X ticks
  const xTicksCount = 5;
  const xTicks: { value: number; x: number; label: string }[] = [];
  for (let i = 0; i <= xTicksCount; i++) {
    const val = xMin + (i * (xMax - xMin)) / xTicksCount;
    xTicks.push({
      value: Math.round(val * 10) / 10,
      x: Math.round(toSvgX(val) * 10) / 10,
      label: (Math.round(val * 10) / 10).toString(),
    });
  }

  // Y ticks
  const yTicksCount = 5;
  const yTicks: { value: number; y: number; label: string }[] = [];
  for (let i = 0; i <= yTicksCount; i++) {
    const val = yMin + (i * (yMax - yMin)) / yTicksCount;
    yTicks.push({
      value: Math.round(val * 10) / 10,
      y: Math.round(toSvgY(val) * 10) / 10,
      label: (Math.round(val * 10) / 10).toString(),
    });
  }

  function pointsToSvgPath(pts: { x: number; y: number }[]): string {
    if (pts.length === 0) return '';
    const first = pts[0]!;
    let path = `M ${toSvgX(first.x).toFixed(1)} ${toSvgY(first.y).toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      const pt = pts[i]!;
      path += ` L ${toSvgX(pt.x).toFixed(1)} ${toSvgY(pt.y).toFixed(1)}`;
    }
    return path;
  }

  // Solution path (active y(x))
  const solutionPts = steps.map((s) => ({ x: s.x, y: s.y }));
  const solutionPath = pointsToSvgPath(solutionPts);

  // Transient path
  const transientPts = steps.map((s) => ({ x: s.x, y: s.yTransient }));
  const transientPath = pointsToSvgPath(transientPts);

  // Steady-state path
  const steadyPts = steps.map((s) => ({ x: s.x, y: s.ySteady }));
  const steadyStatePath = pointsToSvgPath(steadyPts);

  // Integrating factor scaled path (mapped into y-domain for visual reference)
  const maxV = Math.max(...steps.map((s) => s.v));
  const minV = Math.min(...steps.map((s) => s.v));
  const vRange = maxV - minV > 1e-6 ? maxV - minV : 1;
  const vPts = steps.map((s) => ({
    x: s.x,
    // Normalize v to span lower third of y domain
    y: yMin + ((s.v - minV) / vRange) * (0.35 * (yMax - yMin)),
  }));
  const integratingFactorPath = pointsToSvgPath(vPts);

  // Family of curves
  const familyPaths = familyCurves.map((curve) => ({
    c: curve.c,
    path: pointsToSvgPath(curve.points),
  }));

  // Initial condition point
  const initialPoint = {
    cx: Math.round(toSvgX(x0) * 10) / 10,
    cy: Math.round(toSvgY(y0) * 10) / 10,
    xVal: x0,
    yVal: y0,
  };

  return {
    viewBox: `0 0 ${svgWidth} ${svgHeight}`,
    width: svgWidth,
    height: svgHeight,
    axes: {
      xAxisY: Math.round(xAxisY * 10) / 10,
      yAxisX: Math.round(yAxisX * 10) / 10,
      xTicks,
      yTicks,
    },
    solutionPath,
    transientPath,
    steadyStatePath,
    integratingFactorPath,
    familyPaths,
    initialPoint,
  };
}
