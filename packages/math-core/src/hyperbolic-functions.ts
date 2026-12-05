/**
 * Thomas' Calculus 13e Chapter 7.3
 * Hyperbolic Functions (Hiperbolik Fonksiyonlar)
 *
 * Mathematical definitions, catenary curves, unit hyperbola geometry,
 * inverse hyperbolic logarithmic expressions, and AI Tanh activation dynamics.
 *
 * Developer: Kenan AY
 */

export type HyperbolicModelId =
  | 'hyp-catenary-cable'
  | 'hyp-unit-hyperbola'
  | 'hyp-inverse-log'
  | 'hyp-tanh-activation';

export interface HyperbolicPoint {
  readonly t: number;
  readonly sinhVal: number;
  readonly coshVal: number;
  readonly tanhVal: number;
  readonly sechVal: number;
}

export interface CatenaryPoint {
  readonly x: number;
  readonly y: number;
  readonly slope: number;
}

export interface HyperbolicComparisonPoint {
  readonly z: number;
  readonly tanhVal: number;
  readonly tanhDeriv: number;
  readonly sigmoidVal: number;
  readonly sigmoidDeriv: number;
}

export interface HyperbolicModelDefinition {
  readonly id: HyperbolicModelId;
  readonly nameTr: string;
  readonly nameEn: string;
  readonly shortLabelTr: string;
  readonly shortLabelEn: string;
  readonly formulaLatex: string;
  readonly identityLatex: string;
  readonly defaultParam: number; // e.g., parameter a for catenary
  readonly defaultT: number;
  readonly tMin: number;
  readonly tMax: number;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
}

export const GOLDEN_LN2 = Math.LN2; // ln(2) ~ 0.69314718056

export const HYPERBOLIC_MODELS: Record<HyperbolicModelId, HyperbolicModelDefinition> = {
  'hyp-catenary-cable': {
    id: 'hyp-catenary-cable',
    nameTr: 'Model 1: Asılı Katenar Kablo Eğrisi (Asma Köprü & Elektrik Hatları)',
    nameEn: 'Model 1: Hanging Catenary Cable (Suspension Bridges & Power Lines)',
    shortLabelTr: 'Katenar Kablo',
    shortLabelEn: 'Catenary Cable',
    formulaLatex: 'y(x) = a \\cosh\\left(\\frac{x}{a}\\right), \\quad a = \\frac{T_0}{w}',
    identityLatex: 'ds = \\sqrt{1 + (y\')^2} dx = \\cosh\\left(\\frac{x}{a}\\right) dx',
    defaultParam: 10, // scaling parameter a
    defaultT: 0, // evaluation probe x
    tMin: -20,
    tMax: 20,
    descriptionTr: "Yerçekimi altındaki homojen asılı zincir veya kablolar parabol değil, y = a cosh(x/a) katenar eğrisi oluşturur.",
    descriptionEn: "A uniform flexible cable hanging under gravity assumes a catenary y = a cosh(x/a), not a parabola."
  },
  'hyp-unit-hyperbola': {
    id: 'hyp-unit-hyperbola',
    nameTr: 'Model 2: Birim Hiperbol Parametrizasyonu (x² - y² = 1)',
    nameEn: 'Model 2: Unit Hyperbola Parametrization (x² - y² = 1)',
    shortLabelTr: 'Birim Hiperbol',
    shortLabelEn: 'Unit Hyperbola',
    formulaLatex: 'x(t) = \\cosh t, \\quad y(t) = \\sinh t',
    identityLatex: '\\cosh^2 t - \\sinh^2 t = 1, \\quad t = 2 \\times \\text{Sektör Alanı}',
    defaultParam: 1,
    defaultT: GOLDEN_LN2,
    tMin: -2.5,
    tMax: 2.5,
    descriptionTr: "Trigonometrik fonksiyonların birim çemberi parametrelemesi gibi, (cosh t, sinh t) noktaları x² - y² = 1 hiperbolünün sağ dalını çizer.",
    descriptionEn: "Analogous to circle trigonometry, (cosh t, sinh t) traces the right branch of the unit hyperbola x² - y² = 1."
  },
  'hyp-inverse-log': {
    id: 'hyp-inverse-log',
    nameTr: 'Model 3: Ters Hiperbolik Fonksiyonlar ve Doğal Logaritma Eşdeğerleri',
    nameEn: 'Model 3: Inverse Hyperbolic Functions & Logarithmic Identities',
    shortLabelTr: 'Ters Hiperbolikler',
    shortLabelEn: 'Inverse Hyperbolics',
    formulaLatex: '\\sinh^{-1} x = \\ln(x + \\sqrt{x^2 + 1}), \\quad \\tanh^{-1} x = \\frac{1}{2}\\ln\\left(\\frac{1+x}{1-x}\\right)',
    identityLatex: '\\frac{d}{dx}\\sinh^{-1} x = \\frac{1}{\\sqrt{1 + x^2}}, \\quad \\frac{d}{dx}\\tanh^{-1} x = \\frac{1}{1 - x^2}',
    defaultParam: 1,
    defaultT: 0.75, // probe x where sinh^-1(0.75) = ln(2)
    tMin: -2.5,
    tMax: 2.5,
    descriptionTr: "Hiperbolik fonksiyonların tersleri, cebirsel kuadratik çözümlerle doğal logaritma fonksiyonuna tam eşdeğerdir.",
    descriptionEn: "Inverse hyperbolic functions are exactly expressed through natural logarithms via quadratic algebraic solutions."
  },
  'hyp-tanh-activation': {
    id: 'hyp-tanh-activation',
    nameTr: 'Model 4: Derin Öğrenmede Tanh Aktivasyonu ve Gradyan Doyumu',
    nameEn: 'Model 4: Deep Learning Tanh Activation & Gradient Saturation',
    shortLabelTr: 'Tanh Aktivasyonu',
    shortLabelEn: 'Tanh Activation',
    formulaLatex: '\\tanh(z) = \\frac{e^z - e^{-z}}{e^z + e^{-z}} \\in (-1, 1)',
    identityLatex: '\\tanh\'(z) = 1 - \\tanh^2(z), \\quad \\tanh(z) = 2\\sigma(2z) - 1',
    defaultParam: 1,
    defaultT: 1.0,
    tMin: -4.0,
    tMax: 4.0,
    descriptionTr: "Yapay sinir ağlarında sıfır-merkezli tanh çıktısı öğrenmeyi dengeler; ancak |z| > 2.5 bölgelerinde türevi 0'a yaklaşarak doyum yaşar.",
    descriptionEn: "Zero-centered tanh outputs stabilize neural training, but saturate with derivative approaching 0 for |z| > 2.5."
  }
};

/**
 * Pure evaluation of hyperbolic functions.
 */
export function calcSinh(t: number): number {
  return Math.sinh(t);
}

export function calcCosh(t: number): number {
  return Math.cosh(t);
}

export function calcTanh(t: number): number {
  return Math.tanh(t);
}

export function calcSech(t: number): number {
  const c = Math.cosh(t);
  return c !== 0 ? 1 / c : 0;
}

/**
 * Pure inverse hyperbolic functions with logarithmic formulas.
 */
export function calcAsinh(x: number): number {
  return Math.log(x + Math.sqrt(x * x + 1));
}

export function calcAcosh(x: number): number {
  if (x < 1) return NaN;
  return Math.log(x + Math.sqrt(x * x - 1));
}

export function calcAtanh(x: number): number {
  if (Math.abs(x) >= 1) return NaN;
  return 0.5 * Math.log((1 + x) / (1 - x));
}

/**
 * Calculates catenary cable curve profile, total arc length, and sag (dip).
 */
export function calculateCatenaryProfile(
  a: number,
  halfSpanL: number,
  numPoints: number = 50
): {
  readonly points: readonly CatenaryPoint[];
  readonly sag: number; // Cable dip: y(L) - y(0)
  readonly totalArcLength: number; // 2 * a * sinh(L/a)
  readonly lowestPointY: number; // y(0) = a
  readonly highestPointY: number; // y(L) = a * cosh(L/a)
} {
  const safeA = Math.max(0.1, a);
  const safeL = Math.max(0.1, halfSpanL);

  const points: CatenaryPoint[] = [];
  const step = (2 * safeL) / numPoints;

  for (let i = 0; i <= numPoints; i++) {
    const x = -safeL + i * step;
    const y = safeA * Math.cosh(x / safeA);
    const slope = Math.sinh(x / safeA);
    points.push({ x, y, slope });
  }

  const lowestPointY = safeA;
  const highestPointY = safeA * Math.cosh(safeL / safeA);
  const sag = highestPointY - lowestPointY;
  const totalArcLength = 2 * safeA * Math.sinh(safeL / safeA);

  return {
    points,
    sag,
    totalArcLength,
    lowestPointY,
    highestPointY
  };
}

export interface HyperbolicState {
  readonly modelId: HyperbolicModelId;
  readonly tProbe: number;
  readonly paramA: number;
  readonly sinhAtProbe: number;
  readonly coshAtProbe: number;
  readonly tanhAtProbe: number;
  readonly sechAtProbe: number;
  readonly identityError: number; // |cosh^2 - sinh^2 - 1|
  readonly curvePoints: readonly HyperbolicPoint[];
  readonly catenary?: {
    readonly points: readonly CatenaryPoint[];
    readonly sag: number;
    readonly totalArcLength: number;
    readonly lowestPointY: number;
    readonly highestPointY: number;
  };
}

/**
 * Calculates full state for the Hyperbolic Studio.
 */
export function calculateHyperbolicState(
  modelId: HyperbolicModelId,
  tProbe: number,
  paramA: number = 10,
  numSamples: number = 60
): HyperbolicState {
  const model = HYPERBOLIC_MODELS[modelId];
  const safeParam = Math.max(0.1, paramA);

  const sinhVal = calcSinh(tProbe);
  const coshVal = calcCosh(tProbe);
  const tanhVal = calcTanh(tProbe);
  const sechVal = calcSech(tProbe);

  // Fundamental Identity check: cosh^2 - sinh^2 = 1
  const identityError = Math.abs(coshVal * coshVal - sinhVal * sinhVal - 1.0);

  // Generate curve samples
  const curvePoints: HyperbolicPoint[] = [];
  const tMin = model.tMin;
  const tMax = model.tMax;
  const dt = (tMax - tMin) / numSamples;

  for (let i = 0; i <= numSamples; i++) {
    const t = tMin + i * dt;
    curvePoints.push({
      t,
      sinhVal: calcSinh(t),
      coshVal: calcCosh(t),
      tanhVal: calcTanh(t),
      sechVal: calcSech(t)
    });
  }

  let catenaryData;
  if (modelId === 'hyp-catenary-cable') {
    catenaryData = calculateCatenaryProfile(safeParam, 15, numSamples);
  }

  return {
    modelId,
    tProbe,
    paramA: safeParam,
    sinhAtProbe: sinhVal,
    coshAtProbe: coshVal,
    tanhAtProbe: tanhVal,
    sechAtProbe: sechVal,
    identityError,
    curvePoints,
    catenary: catenaryData
  };
}

/**
 * AI Bridge: Generates comparison data between Tanh and Sigmoid
 * and computes vanishing gradient metrics.
 */
export function simulateTanhAiBridge(
  zMin: number = -4.0,
  zMax: number = 4.0,
  steps: number = 40
): {
  readonly points: readonly HyperbolicComparisonPoint[];
  readonly maxTanhDeriv: number; // 1.0 at z=0
  readonly maxSigmoidDeriv: number; // 0.25 at z=0
  readonly vanishingThresholdZ: number; // ~2.5 where tanh' < 0.07
} {
  const points: HyperbolicComparisonPoint[] = [];
  const dz = (zMax - zMin) / steps;

  for (let i = 0; i <= steps; i++) {
    const z = zMin + i * dz;
    const th = Math.tanh(z);
    const thDeriv = 1 - th * th;

    const sig = 1 / (1 + Math.exp(-z));
    const sigDeriv = sig * (1 - sig);

    points.push({
      z,
      tanhVal: th,
      tanhDeriv: thDeriv,
      sigmoidVal: sig,
      sigmoidDeriv: sigDeriv
    });
  }

  return {
    points,
    maxTanhDeriv: 1.0,
    maxSigmoidDeriv: 0.25,
    vanishingThresholdZ: 2.5
  };
}
