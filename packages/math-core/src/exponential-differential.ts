/**
 * Thomas' Calculus 13e Chapter 7.2 - Exponential Change and Separable Differential Equations
 *
 * Implements:
 * 1. Law of Exponential Change:
 *    - \frac{dy}{dt} = k y \implies y(t) = y_0 e^{kt}
 *    - Growth rate k > 0, Decay rate k < 0
 *    - Doubling time: T_2 = \frac{\ln 2}{k}
 *    - Half-life: t_{1/2} = \frac{\ln 2}{|k|} \implies k = -\frac{\ln 2}{t_{1/2}}
 *
 * 2. Newton's Law of Cooling:
 *    - \frac{dT}{dt} = -k(T - T_s) \implies T(t) = T_s + (T_0 - T_s) e^{-kt}
 *
 * 3. Separable Differential Equations:
 *    - \frac{dy}{dx} = g(x) h(y) \implies \int \frac{1}{h(y)}\,dy = \int g(x)\,dx
 *    - Canonical example: \frac{dy}{dx} = x y \implies y = y_0 e^{x^2 / 2}
 *
 * 4. Slope Field (Direction Field) & Euler's Method:
 *    - Grid slopes s = f(t_i, y_j)
 *    - Numerical Euler step: y_{n+1} = y_n + h \cdot f(t_n, y_n)
 *
 * 5. Four Canonical Models:
 *    - Model 1: Carbon-14 Radioactive Dating (Golden Case: t_{1/2} = 5730 yrs, k \approx -0.000120968)
 *    - Model 2: Newton's Law of Cooling (T_0 = 90°C, T_s = 20°C, k = 0.05 min⁻¹)
 *    - Model 3: Exponential Population Growth (y_0 = 100, T_2 = 10 days, k = \ln 2 / 10 \approx 0.069315)
 *    - Model 4: Separable Nonlinear ODE dy/dx = x y (y(0) = 1, y(x) = e^{x^2/2})
 *
 * 6. AI Bridge (Deep Learning Continuous Dynamics):
 *    - Learning Rate Exponential Decay: \eta_t = \eta_0 e^{-\lambda t}
 *    - Weight Decay continuous gradient flow: \frac{dw}{dt} = -\nabla L(w) - \lambda w
 *
 * Developer: Kenan AY
 */

export type DifferentialModelId =
  | 'diff-carbon-dating'
  | 'diff-newtons-cooling'
  | 'diff-population-growth'
  | 'diff-separable-ode';

export interface SlopeVector {
  readonly t: number;
  readonly y: number;
  readonly slope: number;
  readonly angle: number;
  readonly length: number;
}

export interface EulerStepPoint {
  readonly step: number;
  readonly t: number;
  readonly yEuler: number;
  readonly yExact: number;
  readonly error: number;
}

export interface DifferentialModelDefinition {
  readonly id: DifferentialModelId;
  readonly nameTr: string;
  readonly nameEn: string;
  readonly shortLabelTr: string;
  readonly shortLabelEn: string;
  readonly odeLatex: string;
  readonly solutionLatex: string;
  readonly tLabelTr: string;
  readonly tLabelEn: string;
  readonly yLabelTr: string;
  readonly yLabelEn: string;
  readonly defaultY0: number;
  readonly defaultParam: number; // k, halfLife, or Ts depending on model
  readonly defaultTMax: number;
  readonly tMin: number;
  readonly tMax: number;
  readonly yMin: number;
  readonly yMax: number;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
  readonly derivativeFn: (t: number, y: number, param: number) => number;
  readonly exactSolutionFn: (t: number, y0: number, param: number) => number;
}

export interface LearningRateSchedulePoint {
  readonly step: number;
  readonly time: number;
  readonly lrExp: number;
  readonly lrStep: number;
  readonly weightNormWithDecay: number;
  readonly weightNormNoDecay: number;
}

export interface DifferentialAiBridgeResult {
  readonly initialLr: number;
  readonly decayRate: number;
  readonly weightDecayLambda: number;
  readonly steps: readonly LearningRateSchedulePoint[];
  readonly finalLrExp: number;
  readonly finalWeightNormWithDecay: number;
  readonly finalWeightNormNoDecay: number;
  readonly normReductionPercent: number;
}

export interface DifferentialStateResult {
  readonly modelId: DifferentialModelId;
  readonly y0: number;
  readonly param: number;
  readonly tMax: number;
  readonly stepSizeH: number;
  readonly probeT: number;
  readonly exactAtProbe: number;
  readonly eulerAtProbe: number;
  readonly errorAtProbe: number;
  readonly slopeVectors: readonly SlopeVector[];
  readonly trajectory: readonly { t: number; y: number }[];
  readonly eulerSteps: readonly EulerStepPoint[];
  readonly halfLifeOrDoublingTime: number;
}

export const CARBON_HALF_LIFE = 5730; // years
export const CARBON_K = -Math.LN2 / CARBON_HALF_LIFE; // ~ -0.000120968

export const DIFFERENTIAL_MODELS: Record<DifferentialModelId, DifferentialModelDefinition> = {
  'diff-carbon-dating': {
    id: 'diff-carbon-dating',
    nameTr: 'Model 1: Karbon-14 Radyoaktif Yarılanma (Altın Durum)',
    nameEn: 'Model 1: Carbon-14 Radioactive Decay (Golden Case)',
    shortLabelTr: 'Karbon-14 Yarılanma',
    shortLabelEn: 'Carbon-14 Decay',
    odeLatex: '\\frac{dy}{dt} = -k y, \\quad k = \\frac{\\ln 2}{5730} \\approx 0.000121',
    solutionLatex: 'y(t) = y_0 e^{-kt} = y_0 \\left(\\frac{1}{2}\\right)^{t / 5730}',
    tLabelTr: 'Zaman t (Yıl)',
    tLabelEn: 'Time t (Years)',
    yLabelTr: 'Kalan Karbon-14 Oranı (%)',
    yLabelEn: 'Remaining Carbon-14 (%)',
    defaultY0: 100, // 100%
    defaultParam: CARBON_HALF_LIFE,
    defaultTMax: 22920, // 4 half-lives (4 * 5730)
    tMin: 0,
    tMax: 30000,
    yMin: 0,
    yMax: 105,
    descriptionTr: "Karbon-14 yarılanma ömrü 5730 yıldır. t = 5730 yılda %50, 11460 yılda %25, 17190 yılda %12.5 kalır.",
    descriptionEn: 'Carbon-14 has a half-life of 5730 years. At t = 5730 years 50% remains; at 17190 years 12.5% remains.',
    derivativeFn: (_t: number, y: number, halfLife: number) => {
      const k = -Math.LN2 / Math.max(1, halfLife);
      return k * y;
    },
    exactSolutionFn: (t: number, y0: number, halfLife: number) => {
      const k = -Math.LN2 / Math.max(1, halfLife);
      return y0 * Math.exp(k * t);
    }
  },
  'diff-newtons-cooling': {
    id: 'diff-newtons-cooling',
    nameTr: "Model 2: Newton'un Soğuma Yasası (Sıcaklık Değişimi)",
    nameEn: "Model 2: Newton's Law of Cooling (Thermal Decay)",
    shortLabelTr: 'Newton Soğuma Yasası',
    shortLabelEn: "Newton's Cooling",
    odeLatex: '\\frac{dT}{dt} = -k (T - T_s)',
    solutionLatex: 'T(t) = T_s + (T_0 - T_s) e^{-kt}',
    tLabelTr: 'Zaman t (Dakika)',
    tLabelEn: 'Time t (Minutes)',
    yLabelTr: 'Sıcaklık T (°C)',
    yLabelEn: 'Temperature T (°C)',
    defaultY0: 90, // Coffee at 90°C
    defaultParam: 20, // Ambient room temperature 20°C
    defaultTMax: 60, // 60 minutes
    tMin: 0,
    tMax: 90,
    yMin: 15,
    yMax: 100,
    descriptionTr: "Sıcak bir nesnenin soğuma hızı çevreyle sıcaklık farkıyla orantılıdır (T₀ = 90°C, Ortam Tₛ = 20°C, k = 0.05).",
    descriptionEn: "The rate of heat loss is proportional to temperature difference from ambient (T₀ = 90°C, Ambient Tₛ = 20°C, k = 0.05).",
    derivativeFn: (_t: number, y: number, ts: number) => {
      const k = 0.05;
      return -k * (y - ts);
    },
    exactSolutionFn: (t: number, y0: number, ts: number) => {
      const k = 0.05;
      return ts + (y0 - ts) * Math.exp(-k * t);
    }
  },
  'diff-population-growth': {
    id: 'diff-population-growth',
    nameTr: 'Model 3: Üstel Nüfus Artışı (İkiye Katlanma Süresi)',
    nameEn: 'Model 3: Exponential Population Growth (Doubling Time)',
    shortLabelTr: 'Nüfus Artışı',
    shortLabelEn: 'Population Growth',
    odeLatex: '\\frac{dy}{dt} = k y, \\quad k = \\frac{\\ln 2}{T_2}',
    solutionLatex: 'y(t) = y_0 e^{kt} = y_0 \\cdot 2^{t / T_2}',
    tLabelTr: 'Zaman t (Gün)',
    tLabelEn: 'Time t (Days)',
    yLabelTr: 'Popülasyon y(t)',
    yLabelEn: 'Population y(t)',
    defaultY0: 100,
    defaultParam: 10, // Doubling time T_2 = 10 days => k = ln(2)/10 ~ 0.069315
    defaultTMax: 40,
    tMin: 0,
    tMax: 50,
    yMin: 0,
    yMax: 1800,
    descriptionTr: "Kısıtlanmamış üremede nüfus artış hızı mevcut birey sayısıyla doğru orantılıdır (İkiye katlanma süresi T₂ = 10 gün).",
    descriptionEn: "In unconstrained reproduction, growth rate is proportional to current population (Doubling time T₂ = 10 days).",
    derivativeFn: (_t: number, y: number, doublingTime: number) => {
      const k = Math.LN2 / Math.max(0.1, doublingTime);
      return k * y;
    },
    exactSolutionFn: (t: number, y0: number, doublingTime: number) => {
      const k = Math.LN2 / Math.max(0.1, doublingTime);
      return y0 * Math.exp(k * t);
    }
  },
  'diff-separable-ode': {
    id: 'diff-separable-ode',
    nameTr: 'Model 4: Ayrılabilir ODE dy/dx = x · y (Doğrusal Olmayan)',
    nameEn: 'Model 4: Separable ODE dy/dx = x · y (Nonlinear)',
    shortLabelTr: 'Ayrılabilir dy/dx = xy',
    shortLabelEn: 'Separable dy/dx = xy',
    odeLatex: '\\frac{dy}{dx} = x y \\implies \\int \\frac{1}{y}\\,dy = \\int x\\,dx',
    solutionLatex: 'y(x) = y_0 e^{x^2 / 2}',
    tLabelTr: 'Değişken x',
    tLabelEn: 'Variable x',
    yLabelTr: 'Çözüm y(x)',
    yLabelEn: 'Solution y(x)',
    defaultY0: 1.0,
    defaultParam: 1.0, // scaling multiplier
    defaultTMax: 3.0,
    tMin: 0,
    tMax: 3.5,
    yMin: 0,
    yMax: 90,
    descriptionTr: "Değişkenlerine ayrılabilir diferansiyel denklem: dy/y = x dx integrali alınarak y(x) = y₀ e^{x²/2} bulunur.",
    descriptionEn: "Separable differential equation: integrating dy/y = x dx gives the analytical solution y(x) = y₀ e^{x²/2}.",
    derivativeFn: (x: number, y: number) => {
      return x * y;
    },
    exactSolutionFn: (x: number, y0: number) => {
      return y0 * Math.exp((x * x) / 2);
    }
  }
};

/**
 * Generates grid vectors for rendering a 2D slope field (direction field).
 */
export function generateDifferentialSlopeField(
  derivativeFn: (t: number, y: number, param: number) => number,
  param: number,
  tMin: number,
  tMax: number,
  yMin: number,
  yMax: number,
  tSteps: number = 14,
  ySteps: number = 10
): readonly SlopeVector[] {
  const vectors: SlopeVector[] = [];
  const dt = (tMax - tMin) / Math.max(2, tSteps);
  const dy = (yMax - yMin) / Math.max(2, ySteps);

  for (let i = 0; i <= tSteps; i++) {
    const t = tMin + i * dt;
    for (let j = 0; j <= ySteps; j++) {
      const y = yMin + j * dy;
      const slope = derivativeFn(t, y, param);
      const angle = Math.atan(slope);

      vectors.push({
        t,
        y,
        slope,
        angle,
        length: 1.0
      });
    }
  }

  return vectors;
}

/**
 * Numerically solves the initial value problem dy/dt = f(t, y) using Euler's Method:
 * y_{n+1} = y_n + h * f(t_n, y_n)
 */
export function simulateEulerSteps(
  derivativeFn: (t: number, y: number, param: number) => number,
  exactSolutionFn: (t: number, y0: number, param: number) => number,
  y0: number,
  param: number,
  tMax: number,
  stepCount: number = 20
): readonly EulerStepPoint[] {
  const safeSteps = Math.max(2, Math.min(100, Math.floor(stepCount)));
  const h = tMax / safeSteps;
  const points: EulerStepPoint[] = [];

  let currentT = 0;
  let currentY = y0;

  for (let step = 0; step <= safeSteps; step++) {
    const yExact = exactSolutionFn(currentT, y0, param);
    const error = Math.abs(currentY - yExact);

    points.push({
      step,
      t: currentT,
      yEuler: currentY,
      yExact,
      error
    });

    if (step < safeSteps) {
      const slope = derivativeFn(currentT, currentY, param);
      currentY = currentY + h * slope;
      currentT = (step + 1) * h;
    }
  }

  return points;
}

/**
 * AI Bridge: Simulates Continuous Gradient Flow, Exponential Learning Rate Decay,
 * and Weight Decay (L2 Regularization).
 *
 * ODE: \frac{dw}{dt} = - \lambda w \implies w(t) = w_0 e^{-\lambda t}
 * Learning Rate: \eta(t) = \eta_0 e^{-\gamma t}
 */
export function simulateDifferentialAiBridge(
  initialLr: number = 0.1,
  decayRate: number = 0.05,
  weightDecayLambda: number = 0.1,
  totalEpochs: number = 30
): DifferentialAiBridgeResult {
  const safeEpochs = Math.max(5, Math.min(100, totalEpochs));
  const steps: LearningRateSchedulePoint[] = [];
  const initialWeightNorm = 10.0;

  for (let epoch = 0; epoch <= safeEpochs; epoch++) {
    const t = epoch;
    // 1. Exponential learning rate decay: lr(t) = lr_0 * exp(-decayRate * t)
    const lrExp = initialLr * Math.exp(-decayRate * t);

    // Step decay comparison (drops by 50% every 10 epochs)
    const stepDrops = Math.floor(t / 10);
    const lrStep = initialLr * Math.pow(0.5, stepDrops);

    // 2. Weight norm with Weight Decay ODE: dw/dt = -lambda * w => w(t) = w0 * exp(-lambda * t)
    const weightNormWithDecay = initialWeightNorm * Math.exp(-weightDecayLambda * t);

    // Without weight decay, gradients might keep weight norm constant or slightly growing
    const weightNormNoDecay = initialWeightNorm * (1.0 + 0.02 * t);

    steps.push({
      step: epoch,
      time: t,
      lrExp,
      lrStep,
      weightNormWithDecay,
      weightNormNoDecay
    });
  }

  const lastStep = steps[steps.length - 1]!;
  const finalLrExp = lastStep.lrExp;
  const finalWeightNormWithDecay = lastStep.weightNormWithDecay;
  const finalWeightNormNoDecay = lastStep.weightNormNoDecay;
  const normReductionPercent =
    ((finalWeightNormNoDecay - finalWeightNormWithDecay) / finalWeightNormNoDecay) * 100;

  return {
    initialLr,
    decayRate,
    weightDecayLambda,
    steps,
    finalLrExp,
    finalWeightNormWithDecay,
    finalWeightNormNoDecay,
    normReductionPercent
  };
}

/**
 * Computes complete state result for Section 7.2.
 */
export function calculateDifferentialState(
  modelId: DifferentialModelId,
  y0Input?: number,
  paramInput?: number,
  probeTInput?: number,
  eulerStepCount: number = 20
): DifferentialStateResult {
  const model = DIFFERENTIAL_MODELS[modelId];
  const y0 = y0Input ?? model.defaultY0;
  const param = paramInput ?? model.defaultParam;
  const tMax = model.defaultTMax;

  const safeProbeT = Math.max(
    model.tMin,
    Math.min(tMax, probeTInput ?? tMax / 2)
  );

  const stepSizeH = tMax / Math.max(2, eulerStepCount);

  // Exact value at probe point
  const exactAtProbe = model.exactSolutionFn(safeProbeT, y0, param);

  // Generate Euler points
  const eulerSteps = simulateEulerSteps(
    model.derivativeFn,
    model.exactSolutionFn,
    y0,
    param,
    tMax,
    eulerStepCount
  );

  // Find Euler value closest to probeT
  const closestStep = eulerSteps.reduce((prev, curr) =>
    Math.abs(curr.t - safeProbeT) < Math.abs(prev.t - safeProbeT) ? curr : prev
  );
  const eulerAtProbe = closestStep.yEuler;
  const errorAtProbe = Math.abs(eulerAtProbe - exactAtProbe);

  // Generate smooth trajectory
  const trajectoryPoints = 80;
  const trajectory: { t: number; y: number }[] = [];
  for (let i = 0; i <= trajectoryPoints; i++) {
    const t = (i / trajectoryPoints) * tMax;
    const y = model.exactSolutionFn(t, y0, param);
    trajectory.push({ t, y });
  }

  // Generate Slope Field
  const slopeVectors = generateDifferentialSlopeField(
    model.derivativeFn,
    param,
    model.tMin,
    tMax,
    model.yMin,
    model.yMax,
    12,
    8
  );

  // Half-life or doubling time
  let halfLifeOrDoublingTime = 0;
  if (modelId === 'diff-carbon-dating') {
    halfLifeOrDoublingTime = param; // 5730
  } else if (modelId === 'diff-population-growth') {
    halfLifeOrDoublingTime = param; // Doubling time
  } else if (modelId === 'diff-newtons-cooling') {
    halfLifeOrDoublingTime = Math.LN2 / 0.05; // Time to cool by half the delta
  } else {
    halfLifeOrDoublingTime = Math.sqrt(2 * Math.LN2); // for dy/dx = xy, y(x)=y0*exp(x^2/2)=2*y0 => x = sqrt(2*ln 2)
  }

  return {
    modelId,
    y0,
    param,
    tMax,
    stepSizeH,
    probeT: safeProbeT,
    exactAtProbe,
    eulerAtProbe,
    errorAtProbe,
    slopeVectors,
    trajectory,
    eulerSteps,
    halfLifeOrDoublingTime
  };
}
