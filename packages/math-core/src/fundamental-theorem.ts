/**
 * @file fundamental-theorem.ts
 * @description Pure TypeScript math engine for Thomas' Calculus 13e Chapter 5.4:
 * "The Fundamental Theorem of Calculus" (Kalkülüsün Temel Teoremi).
 * 
 * Implements:
 * 1. Accumulation function F(x) = \int_a^x f(t) dt
 * 2. FTC Part 1: \frac{d}{dx} \int_a^x f(t) dt = f(x)
 * 3. Leibniz Chain Rule generalization: \frac{d}{dx} \int_a^{u(x)} f(t) dt = f(u(x)) \cdot u'(x)
 * 4. FTC Part 2: \int_a^b f(x) dx = F(b) - F(a)
 * 5. Net Change Theorem (Kinematics: displacement vs total distance traveled)
 * 6. Neural ODE continuous aggregation simulator (AI / deep learning bridge)
 */

export type FTCModelId =
  | 'ftc-parabola-accum'
  | 'ftc-trig-sine'
  | 'ftc-chain-rule-upper'
  | 'ftc-velocity-displacement';

export interface FTCModelConfig {
  id: FTCModelId;
  nameTr: string;
  nameEn: string;
  formulaLatex: string;
  accumulationLatex: string;
  derivativeLatex: string;
  defaultA: number;
  defaultB: number;
  defaultX: number;
  hasChainRule: boolean;
  descriptionTr: string;
  descriptionEn: string;
  evaluateF: (t: number) => number;
  evaluateAccumulation: (x: number, a?: number) => number;
  evaluateDerivative: (x: number) => number;
  evaluateUpperU?: (x: number) => { u: number; uPrime: number };
  netChangeAnalysis?: (a: number, b: number) => {
    netChange: number;
    totalDistance: number;
    turningPoints: number[];
  };
}

export interface FTCTangentLineData {
  x: number;
  y: number;
  slope: number;
  xStart: number;
  yStart: number;
  xEnd: number;
  yEnd: number;
}

export interface FTCStateResult {
  modelId: FTCModelId;
  a: number;
  b: number;
  x: number;
  currentIntegrandValue: number;
  accumulationValue: number;
  analyticalDerivative: number;
  numericalDerivative: number;
  derivativeError: number;
  hasChainRule: boolean;
  chainRuleComponents?: {
    uVal: number;
    uPrimeVal: number;
    fAtUVal: number;
  };
  tangentLine: FTCTangentLineData;
  ftc2Integral: number;
}

export interface NeuralODEResult {
  tSpan: [number, number];
  initialZ: number;
  trajectory: { t: number; z: number; derivative: number }[];
  finalZ: number;
  accumulatedFlow: number;
}

/**
 * 4 Canonical Models for Thomas 5.4
 */
export const FTC_MODELS: Record<FTCModelId, FTCModelConfig> = {
  'ftc-parabola-accum': {
    id: 'ftc-parabola-accum',
    nameTr: 'Kanonik Parabol Birikimi f(t) = t²',
    nameEn: 'Canonical Parabola Accumulation f(t) = t²',
    formulaLatex: 'f(t) = t^2',
    accumulationLatex: 'F(x) = \\int_0^x t^2 dt = \\frac{x^3}{3}',
    derivativeLatex: "F'(x) = \\frac{d}{dx}\\left(\\frac{x^3}{3}\\right) = x^2 = f(x)",
    defaultA: 0,
    defaultB: 3,
    defaultX: 2,
    hasChainRule: false,
    descriptionTr: 'x ilerledikçe biriken alan F(x) = x³/3 olur. x=2 anında biriken alan 8/3 ≈ 2.667, teğet eğimi ise f(2) = 4.0 değerine tam eşittir.',
    descriptionEn: 'As x advances, accumulated area is F(x) = x³/3. At x=2, area is 8/3 ≈ 2.667 and tangent slope is exactly f(2) = 4.0.',
    evaluateF: (t: number) => t * t,
    evaluateAccumulation: (x: number, a = 0) => (x * x * x) / 3 - (a * a * a) / 3,
    evaluateDerivative: (x: number) => x * x,
  },

  'ftc-trig-sine': {
    id: 'ftc-trig-sine',
    nameTr: 'Trigonometrik Dalga f(t) = cos(t)',
    nameEn: 'Trigonometric Wave f(t) = cos(t)',
    formulaLatex: 'f(t) = \\cos(t)',
    accumulationLatex: 'F(x) = \\int_0^x \\cos(t) dt = \\sin(x)',
    derivativeLatex: "F'(x) = \\frac{d}{dx}(\\sin x) = \\cos(x) = f(x)",
    defaultA: 0,
    defaultB: 2 * Math.PI,
    defaultX: Math.PI / 2,
    hasChainRule: false,
    descriptionTr: 'Kosinüsün altında biriken alan F(x) = sin(x) fonksiyonunu çizer. x=π/2 anında alan maksimum 1.0 olur ve teğet eğimi cos(π/2) = 0.0 olur.',
    descriptionEn: 'Area accumulated under cosine traces F(x) = sin(x). At x=π/2, area peaks at 1.0 with zero derivative cos(π/2) = 0.0.',
    evaluateF: (t: number) => Math.cos(t),
    evaluateAccumulation: (x: number, a = 0) => Math.sin(x) - Math.sin(a),
    evaluateDerivative: (x: number) => Math.cos(x),
  },

  'ftc-chain-rule-upper': {
    id: 'ftc-chain-rule-upper',
    nameTr: 'Leibniz Zincir Kuralı F(x) = ∫₁^(x²) √(t + 3) dt',
    nameEn: 'Leibniz Chain Rule F(x) = ∫₁^(x²) √(t + 3) dt',
    formulaLatex: 'f(t) = \\sqrt{t + 3},\\quad u(x) = x^2',
    accumulationLatex: 'F(x) = \\int_1^{x^2} \\sqrt{t + 3} dt = \\frac{2}{3}(x^2+3)^{3/2} - \\frac{16}{3}',
    derivativeLatex: "F'(x) = \\sqrt{x^2 + 3} \\cdot \\frac{d}{dx}(x^2) = 2x\\sqrt{x^2 + 3}",
    defaultA: 1,
    defaultB: 2.2,
    defaultX: 1,
    hasChainRule: true,
    descriptionTr: 'Thomas 5.4 Örnek 4: Üst sınır x değil u(x) = x² olduğunda türev f(u(x)) · u\'(x) zincir kuralıyla çarpılır. x=1 için F\'(1) = √(4) · 2 = 4.0.',
    descriptionEn: 'Thomas 5.4 Example 4: When the upper limit is u(x) = x², the derivative scales by u\'(x) = 2x. At x=1, F\'(1) = 4.0.',
    evaluateF: (t: number) => (t + 3 >= 0 ? Math.sqrt(t + 3) : 0),
    evaluateUpperU: (x: number) => ({
      u: x * x,
      uPrime: 2 * x,
    }),
    evaluateAccumulation: (x: number) => {
      const u = x * x;
      const anti = (t: number) => (2 / 3) * Math.pow(Math.max(0, t + 3), 1.5);
      return anti(u) - anti(1); // anti(1) = 2/3 * 4^(1.5) = 16/3
    },
    evaluateDerivative: (x: number) => {
      const u = x * x;
      const uPrime = 2 * x;
      return Math.sqrt(u + 3) * uPrime;
    },
  },

  'ftc-velocity-displacement': {
    id: 'ftc-velocity-displacement',
    nameTr: 'Kinematik ve Toplam Değişim v(t) = 3t² - 12',
    nameEn: 'Kinematics & Net Change v(t) = 3t² - 12',
    formulaLatex: 'v(t) = 3t^2 - 12',
    accumulationLatex: 's(t) = \\int_0^t (3\\tau^2 - 12) d\\tau = t^3 - 12t',
    derivativeLatex: "s'(t) = 3t^2 - 12 = v(t)",
    defaultA: 0,
    defaultB: 4,
    defaultX: 2,
    hasChainRule: false,
    descriptionTr: 'Hızın integrali konumu (s(t) = t³ - 12t) verir. [0, 4] aralığında net yer değiştirme +16, t=2 kökünde yön değişimi nedeniyle toplam katedilen yol 48 birimdir.',
    descriptionEn: 'Integrating velocity gives position s(t) = t³ - 12t. On [0, 4], net displacement is +16 while total distance is 48 due to turning at t=2.',
    evaluateF: (t: number) => 3 * t * t - 12,
    evaluateAccumulation: (x: number, a = 0) => {
      const s = (t: number) => t * t * t - 12 * t;
      return s(x) - s(a);
    },
    evaluateDerivative: (x: number) => 3 * x * x - 12,
    netChangeAnalysis: (a: number, b: number) => {
      const s = (t: number) => t * t * t - 12 * t;
      const netChange = s(b) - s(a);
      // Root of 3t^2 - 12 = 0 is t = 2
      let totalDistance = 0;
      if (a <= 2 && b >= 2) {
        totalDistance = Math.abs(s(2) - s(a)) + Math.abs(s(b) - s(2));
      } else {
        totalDistance = Math.abs(s(b) - s(a));
      }
      return {
        netChange,
        totalDistance,
        turningPoints: a <= 2 && b >= 2 ? [2.0] : [],
      };
    },
  },
};

/**
 * Calculates the complete FTC State at a given x
 */
export function calculateFTCState(
  modelId: FTCModelId,
  x: number,
  h = 1e-5
): FTCStateResult {
  const model = FTC_MODELS[modelId];
  if (!model) {
    throw new Error(`Geçersiz FTC model kimliği: ${modelId}`);
  }

  const a = model.defaultA;
  const b = model.defaultB;

  if (x < a - 1e-7 || x > b + 1e-7) {
    throw new Error(`x parametresi [${a}, ${b}] aralığında olmalıdır.`);
  }

  const currentIntegrandValue = model.evaluateF(x);
  const accumulationValue = model.evaluateAccumulation(x, a);
  const analyticalDerivative = model.evaluateDerivative(x);

  // Numerical central difference quotient: (F(x+h) - F(x-h)) / (2h)
  const fPlus = model.evaluateAccumulation(x + h, a);
  const fMinus = model.evaluateAccumulation(x - h, a);
  const numericalDerivative = (fPlus - fMinus) / (2 * h);

  const derivativeError = Math.abs(analyticalDerivative - numericalDerivative);

  // Chain rule components if applicable
  let chainRuleComponents: FTCStateResult['chainRuleComponents'] = undefined;
  if (model.hasChainRule && model.evaluateUpperU) {
    const { u, uPrime } = model.evaluateUpperU(x);
    const fAtU = model.evaluateF(u);
    chainRuleComponents = {
      uVal: u,
      uPrimeVal: uPrime,
      fAtUVal: fAtU,
    };
  }

  // Tangent line coordinates at (x, accumulationValue)
  const span = (b - a) * 0.15;
  const slope = analyticalDerivative;
  const xStart = Math.max(a, x - span);
  const xEnd = Math.min(b, x + span);
  const yStart = accumulationValue - (x - xStart) * slope;
  const yEnd = accumulationValue + (xEnd - x) * slope;

  const tangentLine: FTCTangentLineData = {
    x,
    y: accumulationValue,
    slope,
    xStart,
    yStart,
    xEnd,
    yEnd,
  };

  const ftc2Integral = model.evaluateAccumulation(b, a);

  return {
    modelId,
    a,
    b,
    x,
    currentIntegrandValue,
    accumulationValue,
    analyticalDerivative,
    numericalDerivative,
    derivativeError,
    hasChainRule: model.hasChainRule,
    chainRuleComponents,
    tangentLine,
    ftc2Integral,
  };
}

/**
 * Simulates continuous state flow in a 1D Neural ODE:
 * z(T) = z(0) + \int_0^T f(z(t), t) dt
 * Demonstrates the FTC continuous layer aggregation bridge.
 */
export function simulateNeuralODE(
  tSpan: [number, number] = [0, 2],
  initialZ = 1.0,
  steps = 50
): NeuralODEResult {
  const [t0, t1] = tSpan;
  const dt = (t1 - t0) / steps;

  // Non-linear autonomous vector field: f(z, t) = -0.5 * z + sin(t)
  const vectorField = (z: number, t: number) => -0.5 * z + Math.sin(t);

  const trajectory: { t: number; z: number; derivative: number }[] = [];
  let currentZ = initialZ;
  let accumulatedFlow = 0;

  for (let i = 0; i <= steps; i++) {
    const t = t0 + i * dt;
    const derivative = vectorField(currentZ, t);
    trajectory.push({ t, z: currentZ, derivative });

    if (i < steps) {
      // 4th Order Runge-Kutta (RK4) Step
      const k1 = vectorField(currentZ, t);
      const k2 = vectorField(currentZ + 0.5 * dt * k1, t + 0.5 * dt);
      const k3 = vectorField(currentZ + 0.5 * dt * k2, t + 0.5 * dt);
      const k4 = vectorField(currentZ + dt * k3, t + dt);

      const dZ = (dt / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
      currentZ += dZ;
      accumulatedFlow += dZ;
    }
  }

  return {
    tSpan,
    initialZ,
    trajectory,
    finalZ: currentZ,
    accumulatedFlow,
  };
}
