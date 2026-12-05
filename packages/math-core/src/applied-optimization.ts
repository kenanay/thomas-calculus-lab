/**
 * Pure TypeScript Math Engine for Thomas' Calculus 13e Chapter 4.6
 * Applied Optimization (Uygulamalı Optimizasyon, s. 264–276)
 *
 * Core Principles:
 * 1. Thomas 6-Step Applied Optimization Procedure:
 *    Step 1: Read and understand the problem. Identify given quantities and the target quantity.
 *    Step 2: Draw a diagram and assign variable names.
 *    Step 3: Write a formula for the target quantity Q to be maximized or minimized.
 *    Step 4: Use constraint equations to eliminate extra variables, expressing Q = f(x) in a single variable.
 *    Step 5: Determine the physically realistic domain of f.
 *    Step 6: Find critical points (f'(x) = 0), test with 1st or 2nd derivative tests, and check endpoints.
 *
 * 2. Classical Canonical Models:
 *    - Model 1 (Box Folding): V(x) = x(L - 2x)(W - 2x), x in (0, min(L, W)/2).
 *      For square L: x* = L/6, V_max = 4(L/6)^3 - 4L(L/6)^2 + L^2(L/6) = 2 L^3 / 27.
 *      Golden Case (L=24): x* = 4 cm, V_max = 1024 cm^3.
 *
 *    - Model 2 (Cylindrical Can Cost): V = pi r^2 h => h = V / (pi r^2).
 *      Surface Area: A(r) = 2 pi r^2 + 2V / r.
 *      A'(r) = 4 pi r - 2V / r^2 = 0 => r* = (V / (2 pi))^(1/3).
 *      Invariant: h* = 2 r* (most economical can has height equal to diameter).
 *      Golden Case (V=1000): r* ≈ 5.419 cm, h* ≈ 10.839 cm, A_min ≈ 553.58 cm^2.
 *
 *    - Model 3 (Fermat's Principle / Lifeguard):
 *      T(x) = sqrt(x^2 + y1^2)/v1 + sqrt((d - x)^2 + y2^2)/v2.
 *      T'(x) = sin(theta1)/v1 - sin(theta2)/v2 = 0 => Snell's Law of Refraction.
 *
 *    - Model 4 (Riverbank Fencing):
 *      Perimeter constraint: 2x + y = L => y = L - 2x.
 *      A(x) = x(L - 2x) = Lx - 2x^2 => x* = L/4, y* = L/2, A_max = L^2 / 8.
 *      Golden Case (L=100): x* = 25 m, y* = 50 m, A_max = 1250 m^2.
 *
 * 3. AI & Numerical Bridge:
 *    - Gradient-Based Parameter Tuning vs Analytical Calculus:
 *      Projected Gradient Descent (PGD) with learning rate alpha and bounds clipping.
 */

import type { MathResult, Point2D } from './index';

export type OptimizationModelId =
  | 'box-folding'
  | 'cylindrical-can'
  | 'fermat-lifeguard'
  | 'river-fence';

export type OptimizationGoal = 'maximize' | 'minimize';

export type OptimizationModelMeta = Readonly<{
  id: OptimizationModelId;
  goal: OptimizationGoal;
  nameTr: string;
  nameEn: string;
  targetQuantityTr: string;
  targetQuantityEn: string;
  variableName: string;
  variableSymbol: string;
  unit: string;
  formulaLatex: string;
  derivativeLatex: string;
  defaultDomainMin: number;
  defaultDomainMax: number;
  defaultX: number;
  descriptionTr: string;
  descriptionEn: string;
}>;

export const OPTIMIZATION_MODELS: readonly OptimizationModelMeta[] = [
  {
    id: 'box-folding',
    goal: 'maximize',
    nameTr: 'Açık Üstlü Kutu Hacim Maksimizasyonu',
    nameEn: 'Open-Top Box Volume Maximization',
    targetQuantityTr: 'Kutu Hacmi V(x)',
    targetQuantityEn: 'Box Volume V(x)',
    variableName: 'Kesilen Köşe Kenarı x',
    variableSymbol: 'x',
    unit: 'cm',
    formulaLatex: 'V(x) = x(L - 2x)^2 = 4x^3 - 4Lx^2 + L^2 x',
    derivativeLatex: "V'(x) = 12x^2 - 8Lx + L^2 = (6x - L)(2x - L)",
    defaultDomainMin: 0.1,
    defaultDomainMax: 11.9,
    defaultX: 4.0,
    descriptionTr: '24×24 cm levhanın köşelerinden x boyutunda kareler kesilip kenarları katlanarak maksimum hacimli açık kutu oluşturulur.',
    descriptionEn: 'Squares of side x are cut from corners of a 24x24 cm sheet and sides folded up to form an open box of maximum volume.',
  },
  {
    id: 'cylindrical-can',
    goal: 'minimize',
    nameTr: 'Silindirik Teneke Kutu Maliyet/Alan Minimizasyonu',
    nameEn: 'Cylindrical Can Surface Area Minimization',
    targetQuantityTr: 'Yüzey Alanı A(r)',
    targetQuantityEn: 'Surface Area A(r)',
    variableName: 'Taban Yarıçapı r',
    variableSymbol: 'r',
    unit: 'cm',
    formulaLatex: 'A(r) = 2\\pi r^2 + \\frac{2V}{r}',
    derivativeLatex: "A'(r) = 4\\pi r - \\frac{2V}{r^2}",
    defaultDomainMin: 1.5,
    defaultDomainMax: 15.0,
    defaultX: 5.42,
    descriptionTr: '1000 cm³ sabit hacimli silindirik kutunun en az malzeme ile üretilmesi için Thomas teoremi uyarınca h = 2r olmalıdır.',
    descriptionEn: 'To enclose fixed volume 1000 cm³ with minimum material, Thomas theorem dictates height equals diameter (h = 2r).',
  },
  {
    id: 'fermat-lifeguard',
    goal: 'minimize',
    nameTr: "Fermat En Kısa Süre / Cankurtaran Problemi (Snell Yasası)",
    nameEn: "Fermat's Principle of Least Time / Lifeguard Problem",
    targetQuantityTr: 'Toplam Varış Süresi T(x)',
    targetQuantityEn: 'Total Travel Time T(x)',
    variableName: 'Kıyı Giriş Noktası x',
    variableSymbol: 'x',
    unit: 'm',
    formulaLatex: 'T(x) = \\frac{\\sqrt{x^2 + y_1^2}}{v_1} + \\frac{\\sqrt{(d-x)^2 + y_2^2}}{v_2}',
    derivativeLatex: "T'(x) = \\frac{\\sin \\theta_1}{v_1} - \\frac{\\sin \\theta_2}{v_2} = 0",
    defaultDomainMin: 0.0,
    defaultDomainMax: 50.0,
    defaultX: 18.0,
    descriptionTr: 'Karada 5 m/s, denizde 2 m/s hızla koşan cankurtaranın boğulan kişiye en hızlı ulaşma noktası Snell kırılma yasasını üretir.',
    descriptionEn: 'A lifeguard running at 5 m/s on sand and swimming at 2 m/s enters water at optimal point x, obeying Snell’s Law.',
  },
  {
    id: 'river-fence',
    goal: 'maximize',
    nameTr: 'Nehir Kenarı Çit Alanı Maksimizasyonu',
    nameEn: 'Riverbank Fencing Area Maximization',
    targetQuantityTr: 'Çevrelenen Alan A(x)',
    targetQuantityEn: 'Enclosed Area A(x)',
    variableName: 'Dik Kenar Uzunluğu x',
    variableSymbol: 'x',
    unit: 'm',
    formulaLatex: 'A(x) = x(L - 2x) = 100x - 2x^2',
    derivativeLatex: "A'(x) = 100 - 4x",
    defaultDomainMin: 1.0,
    defaultDomainMax: 49.0,
    defaultX: 25.0,
    descriptionTr: '100 metre çit ile nehir kenarında 3 kenarlı dikdörtgen bir tarla çevrildiğinde maksimum alan x = 25m ve y = 50m ile elde edilir.',
    descriptionEn: 'Enclosing a 3-sided rectangle along a straight river using 100m of fencing yields maximum area when x = 25m and y = 50m.',
  },
];

export function getOptimizationModelMeta(id: OptimizationModelId): OptimizationModelMeta {
  const found = OPTIMIZATION_MODELS.find((m) => m.id === id);
  if (!found) {
    throw new Error(`Bilinmeyen optimizasyon modeli: ${id}`);
  }
  return found;
}

export type OptimizationEvaluation = Readonly<{
  x: number;
  fVal: number;
  fPrime: number;
  fDoublePrime: number;
  isLocalExtremum: boolean;
}>;

export type OptimizationOptimalState = Readonly<{
  optimalX: number;
  optimalValue: number;
  secondDerivativeAtOptimum: number;
  classification: 'local-maximum' | 'local-minimum';
  theoreticalRatioTextTr: string;
  theoreticalRatioTextEn: string;
  associatedVariables: Readonly<Record<string, number>>;
}>;

export type OptimizationResult = Readonly<{
  modelId: OptimizationModelId;
  meta: OptimizationModelMeta;
  currentX: number;
  currentEval: OptimizationEvaluation;
  optimalState: OptimizationOptimalState;
  curve: readonly Point2D[];
  tangentSlope: number;
  domainMin: number;
  domainMax: number;
  endpointEvaluations: readonly [OptimizationEvaluation, OptimizationEvaluation];
}>;

/**
 * Model Evaluators: f(x), f'(x), f''(x)
 */
export function evaluateOptimizationFunction(
  modelId: OptimizationModelId,
  x: number
): { fVal: number; fPrime: number; fDoublePrime: number } {
  switch (modelId) {
    case 'box-folding': {
      // Sheet L = 24, W = 24
      const L = 24.0;
      // V(x) = x * (L - 2x)^2
      const inner = L - 2.0 * x;
      const fVal = x * inner * inner;
      // V'(x) = 12 x^2 - 8 L x + L^2
      const fPrime = 12.0 * x * x - 8.0 * L * x + L * L;
      // V''(x) = 24 x - 8 L
      const fDoublePrime = 24.0 * x - 8.0 * L;
      return { fVal, fPrime, fDoublePrime };
    }

    case 'cylindrical-can': {
      // Fixed V = 1000 cm^3
      const V = 1000.0;
      const r = Math.max(0.001, x);
      // A(r) = 2 pi r^2 + 2V / r
      const fVal = 2.0 * Math.PI * r * r + (2.0 * V) / r;
      // A'(r) = 4 pi r - 2V / r^2
      const fPrime = 4.0 * Math.PI * r - (2.0 * V) / (r * r);
      // A''(r) = 4 pi + 4V / r^3
      const fDoublePrime = 4.0 * Math.PI + (4.0 * V) / (r * r * r);
      return { fVal, fPrime, fDoublePrime };
    }

    case 'fermat-lifeguard': {
      // y1 = 20, y2 = 30, d = 50, v1 = 5, v2 = 2
      const y1 = 20.0;
      const y2 = 30.0;
      const d = 50.0;
      const v1 = 5.0;
      const v2 = 2.0;

      const d1 = Math.sqrt(x * x + y1 * y1);
      const d2 = Math.sqrt((d - x) * (d - x) + y2 * y2);
      const fVal = d1 / v1 + d2 / v2;

      // T'(x) = (x / (v1 * d1)) - ((d - x) / (v2 * d2))
      const fPrime = x / (v1 * d1) - (d - x) / (v2 * d2);

      // T''(x) = (y1^2 / (v1 * d1^3)) + (y2^2 / (v2 * d2^3))
      const fDoublePrime =
        (y1 * y1) / (v1 * d1 * d1 * d1) + (y2 * y2) / (v2 * d2 * d2 * d2);

      return { fVal, fPrime, fDoublePrime };
    }

    case 'river-fence': {
      // L = 100
      const L = 100.0;
      // A(x) = x * (L - 2x) = L x - 2 x^2
      const fVal = L * x - 2.0 * x * x;
      // A'(x) = L - 4x
      const fPrime = L - 4.0 * x;
      // A''(x) = -4
      const fDoublePrime = -4.0;
      return { fVal, fPrime, fDoublePrime };
    }
  }
}

/**
 * Analytical Exact Optimal Solution for each canonical model
 */
export function getAnalyticalOptimum(modelId: OptimizationModelId): OptimizationOptimalState {
  switch (modelId) {
    case 'box-folding': {
      const L = 24.0;
      const optimalX = L / 6.0; // 4.0 cm
      const optimalValue = optimalX * Math.pow(L - 2.0 * optimalX, 2); // 4 * 16 * 16 = 1024 cm^3
      const secondDerivativeAtOptimum = 24.0 * optimalX - 8.0 * L; // -96 < 0
      const boxBase = L - 2.0 * optimalX; // 16 cm

      return {
        optimalX,
        optimalValue,
        secondDerivativeAtOptimum,
        classification: 'local-maximum',
        theoreticalRatioTextTr: 'x* = L / 6 = 4.0 cm; Taban Kenarı = 16.0 cm, Yükseklik = 4.0 cm',
        theoreticalRatioTextEn: 'x* = L / 6 = 4.0 cm; Base side = 16.0 cm, Height = 4.0 cm',
        associatedVariables: {
          x: optimalX,
          baseWidth: boxBase,
          baseLength: boxBase,
          height: optimalX,
          volume: optimalValue,
        },
      };
    }

    case 'cylindrical-can': {
      const V = 1000.0;
      const optimalX = Math.cbrt(V / (2.0 * Math.PI)); // r* ≈ 5.41926 cm
      const optimalHeight = V / (Math.PI * optimalX * optimalX); // h* ≈ 10.8385 cm = 2 r*
      const optimalValue =
        2.0 * Math.PI * optimalX * optimalX + (2.0 * V) / optimalX; // ≈ 553.58 cm^2
      const secondDerivativeAtOptimum =
        4.0 * Math.PI + (4.0 * V) / Math.pow(optimalX, 3); // > 0

      return {
        optimalX,
        optimalValue,
        secondDerivativeAtOptimum,
        classification: 'local-minimum',
        theoreticalRatioTextTr: `r* = ∛(V / 2π) ≈ ${optimalX.toFixed(3)} cm; h* = 2r* ≈ ${optimalHeight.toFixed(3)} cm (h / r = 2.0)`,
        theoreticalRatioTextEn: `r* = ∛(V / 2π) ≈ ${optimalX.toFixed(3)} cm; h* = 2r* ≈ ${optimalHeight.toFixed(3)} cm (h / r = 2.0)`,
        associatedVariables: {
          radius: optimalX,
          height: optimalHeight,
          ratio_h_over_r: optimalHeight / optimalX,
          surfaceArea: optimalValue,
        },
      };
    }

    case 'fermat-lifeguard': {
      // Find root of T'(x) in [0, 50] numerically via high-precision bisection
      let low = 0.0;
      let high = 50.0;
      for (let iter = 0; iter < 60; iter++) {
        const mid = (low + high) / 2.0;
        const { fPrime } = evaluateOptimizationFunction('fermat-lifeguard', mid);
        if (fPrime > 0) {
          high = mid;
        } else {
          low = mid;
        }
      }
      const optimalX = (low + high) / 2.0;
      const { fVal: optimalValue, fDoublePrime: secondDerivativeAtOptimum } =
        evaluateOptimizationFunction('fermat-lifeguard', optimalX);

      // Verify Snell's Law
      const y1 = 20.0;
      const y2 = 30.0;
      const d = 50.0;
      const v1 = 5.0;
      const v2 = 2.0;
      const sinTheta1 = optimalX / Math.sqrt(optimalX * optimalX + y1 * y1);
      const sinTheta2 = (d - optimalX) / Math.sqrt(Math.pow(d - optimalX, 2) + y2 * y2);
      const snellRatio = (sinTheta1 / v1) / (sinTheta2 / v2);

      return {
        optimalX,
        optimalValue,
        secondDerivativeAtOptimum,
        classification: 'local-minimum',
        theoreticalRatioTextTr: `x* ≈ ${optimalX.toFixed(2)} m; Snell Yasası: sin(θ₁)/v₁ = sin(θ₂)/v₂ (Oran = ${snellRatio.toFixed(4)})`,
        theoreticalRatioTextEn: `x* ≈ ${optimalX.toFixed(2)} m; Snell's Law: sin(θ₁)/v₁ = sin(θ₂)/v₂ (Ratio = ${snellRatio.toFixed(4)})`,
        associatedVariables: {
          optimalX,
          totalTime: optimalValue,
          sinTheta1,
          sinTheta2,
          snellRatio,
        },
      };
    }

    case 'river-fence': {
      const L = 100.0;
      const optimalX = L / 4.0; // 25.0 m
      const optimalY = L - 2.0 * optimalX; // 50.0 m
      const optimalValue = optimalX * optimalY; // 1250.0 m^2
      const secondDerivativeAtOptimum = -4.0;

      return {
        optimalX,
        optimalValue,
        secondDerivativeAtOptimum,
        classification: 'local-maximum',
        theoreticalRatioTextTr: `x* = L / 4 = 25.0 m; y* = 50.0 m; Alan = 1250 m² (y = 2x)`,
        theoreticalRatioTextEn: `x* = L / 4 = 25.0 m; y* = 50.0 m; Area = 1250 m² (y = 2x)`,
        associatedVariables: {
          x: optimalX,
          y: optimalY,
          ratio_y_over_x: optimalY / optimalX,
          area: optimalValue,
        },
      };
    }
  }
}

/**
 * Main Pure Evaluator
 */
export function evaluateAppliedOptimization(
  modelId: OptimizationModelId,
  currentX: number,
  domainMin?: number,
  domainMax?: number,
  pointCount = 120
): MathResult<OptimizationResult> {
  const meta = getOptimizationModelMeta(modelId);
  const dMin = domainMin ?? meta.defaultDomainMin;
  const dMax = domainMax ?? meta.defaultDomainMax;

  if (dMin >= dMax) {
    return {
      ok: false,
      issues: [
        {
          code: 'DOMAIN',
          messageKey: 'domainMinGteMax',
          details: { dMin, dMax },
        },
      ],
    };
  }

  // Clamped current x
  const clampedX = Math.max(dMin, Math.min(dMax, currentX));

  const { fVal, fPrime, fDoublePrime } = evaluateOptimizationFunction(modelId, clampedX);
  const optimalState = getAnalyticalOptimum(modelId);

  const isLocalExtremum = Math.abs(fPrime) < 1e-3;

  // Generate curve
  const curve: Point2D[] = [];
  const step = (dMax - dMin) / Math.max(10, pointCount);
  for (let i = 0; i <= pointCount; i++) {
    const xVal = dMin + i * step;
    const { fVal: yVal } = evaluateOptimizationFunction(modelId, xVal);
    if (Number.isFinite(yVal)) {
      curve.push({ x: xVal, y: yVal });
    }
  }

  // Endpoint evaluations
  const leftEnd = evaluateOptimizationFunction(modelId, dMin);
  const rightEnd = evaluateOptimizationFunction(modelId, dMax);

  const endpointEvaluations: readonly [OptimizationEvaluation, OptimizationEvaluation] = [
    {
      x: dMin,
      fVal: leftEnd.fVal,
      fPrime: leftEnd.fPrime,
      fDoublePrime: leftEnd.fDoublePrime,
      isLocalExtremum: false,
    },
    {
      x: dMax,
      fVal: rightEnd.fVal,
      fPrime: rightEnd.fPrime,
      fDoublePrime: rightEnd.fDoublePrime,
      isLocalExtremum: false,
    },
  ];

  return {
    ok: true,
    value: {
      modelId,
      meta,
      currentX: clampedX,
      currentEval: {
        x: clampedX,
        fVal,
        fPrime,
        fDoublePrime,
        isLocalExtremum,
      },
      optimalState,
      curve,
      tangentSlope: fPrime,
      domainMin: dMin,
      domainMax: dMax,
      endpointEvaluations,
    },
    issues: [],
  };
}

/**
 * AI & Numerical Optimization Bridge:
 * Projected Gradient Descent / Ascent Simulation
 */
export type GradientDescentStep = Readonly<{
  step: number;
  x: number;
  fVal: number;
  gradient: number;
  stepUpdate: number;
}>;

export type GradientOptimizationSimulation = Readonly<{
  modelId: OptimizationModelId;
  goal: OptimizationGoal;
  learningRate: number;
  initialX: number;
  optimalX: number;
  steps: readonly GradientDescentStep[];
  converged: boolean;
  finalError: number;
}>;

export function simulateGradientDescentOptimization(
  modelId: OptimizationModelId,
  initialX: number,
  learningRate: number,
  maxSteps = 15
): MathResult<GradientOptimizationSimulation> {
  const meta = getOptimizationModelMeta(modelId);
  const optimalState = getAnalyticalOptimum(modelId);

  let currentX = Math.max(meta.defaultDomainMin, Math.min(meta.defaultDomainMax, initialX));
  const steps: GradientDescentStep[] = [];

  const isMaximization = meta.goal === 'maximize';

  for (let s = 0; s <= maxSteps; s++) {
    const { fVal, fPrime } = evaluateOptimizationFunction(modelId, currentX);

    // Ascent direction for max, Descent for min
    const direction = isMaximization ? 1.0 : -1.0;
    const stepUpdate = direction * learningRate * fPrime;

    steps.push({
      step: s,
      x: currentX,
      fVal,
      gradient: fPrime,
      stepUpdate,
    });

    if (s === maxSteps) break;

    // Apply update and clamp to domain
    let nextX = currentX + stepUpdate;
    if (nextX < meta.defaultDomainMin) nextX = meta.defaultDomainMin;
    if (nextX > meta.defaultDomainMax) nextX = meta.defaultDomainMax;

    if (!Number.isFinite(nextX)) break;
    currentX = nextX;
  }

  const finalX = steps[steps.length - 1]?.x ?? currentX;
  const finalError = Math.abs(finalX - optimalState.optimalX);
  const converged = finalError < 0.1;

  return {
    ok: true,
    value: {
      modelId,
      goal: meta.goal,
      learningRate,
      initialX,
      optimalX: optimalState.optimalX,
      steps,
      converged,
      finalError,
    },
    issues: [],
  };
}
