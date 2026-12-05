/**
 * Thomas' Calculus 13e Chapter 8.2 - Integration by Parts
 *
 * Mathematical Foundations:
 * 1. Product Rule & By-Parts Formula:
 *    - d(uv) = u dv + v du  =>  \int u dv = uv - \int v du
 *    - Definite integral: \int_a^b u dv = [uv]_a^b - \int_a^b v du
 * 2. LIATE Priority Rule for choosing u:
 *    - L: Logarithmic (\ln x)
 *    - I: Inverse trigonometric (\tan^{-1} x, \sin^{-1} x)
 *    - A: Algebraic (x, x^2, ...)
 *    - T: Trigonometric (\sin x, \cos x)
 *    - E: Exponential (e^x)
 * 3. Tabular Integration (Repeated by parts):
 *    - Used when differentiating u terminates to zero (e.g. polynomials x^n).
 * 4. Re-emerging / Looping Integrals:
 *    - For e^x \cos x or e^x \sin x, integrating twice reproduces the original integral
 *      with opposite sign, solved algebraically.
 * 5. Hidden Factor dv = dx:
 *    - For \int \ln x dx, set u = \ln x, dv = dx => F(x) = x \ln x - x.
 * 6. AI & Neural ODE Adjoint Sensitivity Bridge:
 *    - The adjoint sensitivity method in Neural ODEs uses integration by parts on the
 *      continuous Lagrangian to compute exact gradients backward in time with O(1) memory.
 *
 * Developer: Kenan AY
 */

export type ByPartsModelId =
  | 'linear-poly-exponential'
  | 'hidden-factor-logarithm'
  | 'tabular-quadratic-exponential'
  | 'looping-trig-exponential';

export interface ByPartsModelMeta {
  readonly id: ByPartsModelId;
  readonly nameTr: string;
  readonly nameEn: string;
  readonly shortLabelTr: string;
  readonly shortLabelEn: string;
  readonly integrandLatex: string;
  readonly antiderivativeLatex: string;
  readonly uChoiceLatex: string;
  readonly dvChoiceLatex: string;
  readonly techniqueTr: string;
  readonly techniqueEn: string;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
  readonly defaultA: number; // scale / coefficient
  readonly defaultLower: number;
  readonly defaultUpper: number;
  readonly xMin: number;
  readonly xMax: number;
}

export const BY_PARTS_MODELS: Record<ByPartsModelId, ByPartsModelMeta> = {
  'linear-poly-exponential': {
    id: 'linear-poly-exponential',
    nameTr: 'Model 1: Doğrusal Polinom × Üstel (∫ x eˣ dx)',
    nameEn: 'Model 1: Linear Polynomial × Exponential (∫ x eˣ dx)',
    shortLabelTr: 'Polinom × Üstel',
    shortLabelEn: 'Poly × Exponential',
    integrandLatex: 'f(x) = x e^x',
    antiderivativeLatex: 'F(x) = (x - 1)e^x + C',
    uChoiceLatex: 'u = x \\implies du = dx',
    dvChoiceLatex: 'dv = e^x dx \\implies v = e^x',
    techniqueTr: 'LIATE Kuralı: Cebirsel x terimi u olarak, üstel eˣ terimi dv olarak seçilir.',
    techniqueEn: 'LIATE Rule: Algebraic x is assigned to u, exponential eˣ to dv.',
    descriptionTr: 'Altın durum: ∫₀¹ x eˣ dx = [x eˣ - eˣ]₀¹ = (e - e) - (0 - 1) = 1.000000.',
    descriptionEn: 'Golden case: ∫₀¹ x eˣ dx = [x eˣ - eˣ]₀¹ = (e - e) - (0 - 1) = 1.000000.',
    defaultA: 1.0,
    defaultLower: 0.0,
    defaultUpper: 1.0,
    xMin: -1.0,
    xMax: 2.5
  },
  'hidden-factor-logarithm': {
    id: 'hidden-factor-logarithm',
    nameTr: 'Model 2: Gizli Çarpanla Logaritma (∫ ln x dx)',
    nameEn: 'Model 2: Hidden Factor with Logarithm (∫ ln x dx)',
    shortLabelTr: 'Gizli Çarpan (ln x)',
    shortLabelEn: 'Hidden Factor (ln x)',
    integrandLatex: 'f(x) = \\ln x',
    antiderivativeLatex: 'F(x) = x \\ln x - x + C',
    uChoiceLatex: 'u = \\ln x \\implies du = \\frac{1}{x} dx',
    dvChoiceLatex: 'dv = dx \\implies v = x',
    techniqueTr: 'Gizli Çarpan: dv = dx ve u = ln x seçilerek v du = x(1/x) dx = dx integrallenebilir hale gelir.',
    techniqueEn: 'Hidden Factor: Choosing dv = dx and u = ln x makes v du = x(1/x) dx = dx immediately integrable.',
    descriptionTr: 'Altın durum: ∫₁ᵉ ln x dx = [x ln x - x]₁ᵉ = (e - e) - (0 - 1) = 1.000000.',
    descriptionEn: 'Golden case: ∫₁ᵉ ln x dx = [x ln x - x]₁ᵉ = (e - e) - (0 - 1) = 1.000000.',
    defaultA: 1.0,
    defaultLower: 1.0,
    defaultUpper: Math.E, // ~2.7182818
    xMin: 0.2,
    xMax: 4.0
  },
  'tabular-quadratic-exponential': {
    id: 'tabular-quadratic-exponential',
    nameTr: 'Model 3: Tablo Yöntemi ile Kuadratik × Üstel (∫ x² eˣ dx)',
    nameEn: 'Model 3: Tabular Integration Quadratic × Exponential (∫ x² eˣ dx)',
    shortLabelTr: 'Tablo Yöntemi (x² eˣ)',
    shortLabelEn: 'Tabular (x² eˣ)',
    integrandLatex: 'f(x) = x^2 e^x',
    antiderivativeLatex: 'F(x) = (x^2 - 2x + 2)e^x + C',
    uChoiceLatex: 'u = x^2 \\to 2x \\to 2 \\to 0',
    dvChoiceLatex: 'dv = e^x \\to e^x \\to e^x \\to e^x',
    techniqueTr: 'Tablo İntegrasyonu: Ardışık türev sütunu sıfıra ulaşana kadar işaret değişimiyle (+, -, +) çarpılır.',
    techniqueEn: 'Tabular Method: Differentiating polynomial to zero while integrating exponential with alternating signs (+, -, +).',
    descriptionTr: 'Altın durum: ∫₀¹ x² eˣ dx = [(x² - 2x + 2)eˣ]₀¹ = e - 2 ≈ 0.718282.',
    descriptionEn: 'Golden case: ∫₀¹ x² eˣ dx = [(x² - 2x + 2)eˣ]₀¹ = e - 2 ≈ 0.718282.',
    defaultA: 1.0,
    defaultLower: 0.0,
    defaultUpper: 1.0,
    xMin: -0.5,
    xMax: 2.0
  },
  'looping-trig-exponential': {
    id: 'looping-trig-exponential',
    nameTr: 'Model 4: Döngüsel Üstel-Trigonometrik İntegral (∫ eˣ cos x dx)',
    nameEn: 'Model 4: Looping Exponential-Trig Integral (∫ eˣ cos x dx)',
    shortLabelTr: 'Döngüsel (eˣ cos x)',
    shortLabelEn: 'Looping (eˣ cos x)',
    integrandLatex: 'f(x) = e^x \\cos x',
    antiderivativeLatex: 'F(x) = \\frac{e^x}{2}(\\sin x + \\cos x) + C',
    uChoiceLatex: '1. Adım: u = e^x, dv = \\cos x \\implies 2. Adım: u = e^x, dv = \\sin x',
    dvChoiceLatex: '2I = e^x(\\sin x + \\cos x) \\implies I = \\frac{e^x}{2}(\\sin x + \\cos x)',
    techniqueTr: 'Döngüsel Çözüm: İki kez kısmi integrasyon uygulandığında orijinal integral -I olarak tekrar doğar ve cebirsel çözülür.',
    techniqueEn: 'Looping Method: Integrating by parts twice regenerates the original integral as -I, solved algebraically.',
    descriptionTr: 'Altın durum: ∫₀^{π/2} eˣ cos x dx = [(eˣ/2)(sin x + cos x)]₀^{π/2} = (e^{π/2} - 1)/2 ≈ 1.905239.',
    descriptionEn: 'Golden case: ∫₀^{π/2} eˣ cos x dx = [(eˣ/2)(sin x + cos x)]₀^{π/2} = (e^{π/2} - 1)/2 ≈ 1.905239.',
    defaultA: 1.0,
    defaultLower: 0.0,
    defaultUpper: Math.PI / 2, // ~1.570796
    xMin: -0.5,
    xMax: 2.5
  }
};

export interface ByPartsCurvePoint {
  readonly x: number;
  readonly y: number;
  readonly isInsideInterval: boolean;
}

export interface ByPartsIntegralResult {
  readonly lowerLimit: number;
  readonly upperLimit: number;
  readonly analyticalVal: number;
  readonly numericalRiemannVal: number;
  readonly absoluteError: number;
  readonly relativeErrorPercent: number;
}

export interface ByPartsFTCCheck {
  readonly testPoint: number;
  readonly integrandAtPoint: number;
  readonly numericDerivativeAtPoint: number;
  readonly delta: number;
}

export interface TabularStepRow {
  readonly stepIndex: number;
  readonly sign: '+' | '-';
  readonly uDerivLatex: string;
  readonly vIntegLatex: string;
  readonly termProductLatex: string;
}

export interface ByPartsState {
  readonly modelId: ByPartsModelId;
  readonly paramA: number;
  readonly lowerLimit: number;
  readonly upperLimit: number;
  readonly definiteResult: ByPartsIntegralResult;
  readonly ftcCheck: ByPartsFTCCheck;
  readonly points: readonly ByPartsCurvePoint[];
  readonly tabularRows: readonly TabularStepRow[];
  readonly stepByStepStepsTr: readonly string[];
  readonly stepByStepStepsEn: readonly string[];
}

export interface LiateRuleElement {
  readonly letter: 'L' | 'I' | 'A' | 'T' | 'E';
  readonly categoryTr: string;
  readonly categoryEn: string;
  readonly exampleLatex: string;
  readonly priority: number;
}

/**
 * Evaluates the integrand f(x).
 */
export function evaluateByPartsIntegrand(
  modelId: ByPartsModelId,
  x: number,
  paramA = 1.0
): number {
  switch (modelId) {
    case 'linear-poly-exponential':
      // f(x) = paramA * x * e^(paramA * x) or simple paramA * x * e^x
      return paramA * x * Math.exp(x);

    case 'hidden-factor-logarithm':
      // f(x) = paramA * ln(x) for x > 0
      return x > 1e-7 ? paramA * Math.log(x) : 0;

    case 'tabular-quadratic-exponential':
      // f(x) = paramA * x^2 * e^x
      return paramA * x * x * Math.exp(x);

    case 'looping-trig-exponential':
      // f(x) = paramA * e^x * cos(x)
      return paramA * Math.exp(x) * Math.cos(x);
  }
}

/**
 * Evaluates the analytical antiderivative F(x).
 */
export function evaluateByPartsAntiderivative(
  modelId: ByPartsModelId,
  x: number,
  paramA = 1.0
): number {
  switch (modelId) {
    case 'linear-poly-exponential':
      // F(x) = paramA * (x - 1) * e^x
      return paramA * (x - 1) * Math.exp(x);

    case 'hidden-factor-logarithm':
      // F(x) = paramA * (x * ln(x) - x) for x > 0
      return x > 1e-7 ? paramA * (x * Math.log(x) - x) : -paramA * x;

    case 'tabular-quadratic-exponential':
      // F(x) = paramA * (x^2 - 2x + 2) * e^x
      return paramA * (x * x - 2 * x + 2) * Math.exp(x);

    case 'looping-trig-exponential':
      // F(x) = paramA * (e^x / 2) * (sin x + cos x)
      return paramA * 0.5 * Math.exp(x) * (Math.sin(x) + Math.cos(x));
  }
}

/**
 * Evaluates the definite integral analytically and numerically via Simpson's rule.
 */
export function evaluateByPartsDefiniteIntegral(
  modelId: ByPartsModelId,
  lowerLimit: number,
  upperLimit: number,
  paramA = 1.0,
  numIntervals = 100
): ByPartsIntegralResult {
  const fUpper = evaluateByPartsAntiderivative(modelId, upperLimit, paramA);
  const fLower = evaluateByPartsAntiderivative(modelId, lowerLimit, paramA);
  const analyticalVal = fUpper - fLower;

  const n = numIntervals % 2 === 0 ? numIntervals : numIntervals + 1;
  const h = (upperLimit - lowerLimit) / n;
  let simpsonSum = evaluateByPartsIntegrand(modelId, lowerLimit, paramA) + evaluateByPartsIntegrand(modelId, upperLimit, paramA);

  for (let i = 1; i < n; i++) {
    const xi = lowerLimit + i * h;
    const weight = i % 2 === 0 ? 2 : 4;
    simpsonSum += weight * evaluateByPartsIntegrand(modelId, xi, paramA);
  }

  const numericalRiemannVal = (h / 3) * simpsonSum;
  const absoluteError = Math.abs(analyticalVal - numericalRiemannVal);
  const relativeErrorPercent = analyticalVal !== 0 ? (absoluteError / Math.abs(analyticalVal)) * 100 : 0;

  return {
    lowerLimit,
    upperLimit,
    analyticalVal,
    numericalRiemannVal,
    absoluteError,
    relativeErrorPercent
  };
}

/**
 * Verifies FTC derivative of candidate antiderivative F'(x) == f(x).
 */
export function verifyByPartsFTC(
  modelId: ByPartsModelId,
  testPoint: number,
  paramA = 1.0,
  h = 1e-6
): ByPartsFTCCheck {
  const fPlus = evaluateByPartsAntiderivative(modelId, testPoint + h, paramA);
  const fMinus = evaluateByPartsAntiderivative(modelId, testPoint - h, paramA);
  const numericDerivativeAtPoint = (fPlus - fMinus) / (2 * h);
  const integrandAtPoint = evaluateByPartsIntegrand(modelId, testPoint, paramA);
  const delta = Math.abs(numericDerivativeAtPoint - integrandAtPoint);

  return {
    testPoint,
    integrandAtPoint,
    numericDerivativeAtPoint,
    delta
  };
}

/**
 * Generates curve sample points along [xMin, xMax].
 */
export function generateByPartsCurvePoints(
  modelId: ByPartsModelId,
  xMin: number,
  xMax: number,
  steps: number,
  paramA: number,
  lowerLimit: number,
  upperLimit: number
): ByPartsCurvePoint[] {
  const points: ByPartsCurvePoint[] = [];
  const count = Math.max(10, steps);

  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const x = xMin + t * (xMax - xMin);
    const y = evaluateByPartsIntegrand(modelId, x, paramA);
    const isInsideInterval = x >= lowerLimit && x <= upperLimit;

    points.push({ x, y, isInsideInterval });
  }

  return points;
}

/**
 * Returns Tabular Integration rows for polynomial/exponential combinations.
 */
export function getTabularRows(modelId: ByPartsModelId): TabularStepRow[] {
  switch (modelId) {
    case 'linear-poly-exponential':
      return [
        { stepIndex: 1, sign: '+', uDerivLatex: 'u = x', vIntegLatex: 'dv = e^x', termProductLatex: '+x e^x' },
        { stepIndex: 2, sign: '-', uDerivLatex: 'u\' = 1', vIntegLatex: 'v = e^x', termProductLatex: '-e^x' },
        { stepIndex: 3, sign: '+', uDerivLatex: 'u\'\' = 0', vIntegLatex: 'v = e^x', termProductLatex: '0 (Son)' }
      ];

    case 'tabular-quadratic-exponential':
      return [
        { stepIndex: 1, sign: '+', uDerivLatex: 'u = x^2', vIntegLatex: 'dv = e^x', termProductLatex: '+x^2 e^x' },
        { stepIndex: 2, sign: '-', uDerivLatex: 'u\' = 2x', vIntegLatex: 'v = e^x', termProductLatex: '-2x e^x' },
        { stepIndex: 3, sign: '+', uDerivLatex: 'u\'\' = 2', vIntegLatex: 'v = e^x', termProductLatex: '+2 e^x' },
        { stepIndex: 4, sign: '-', uDerivLatex: 'u\'\'\' = 0', vIntegLatex: 'v = e^x', termProductLatex: '0 (Son)' }
      ];

    case 'hidden-factor-logarithm':
      return [
        { stepIndex: 1, sign: '+', uDerivLatex: 'u = \\ln x', vIntegLatex: 'dv = dx', termProductLatex: 'uv = x \\ln x' },
        { stepIndex: 2, sign: '-', uDerivLatex: 'du = (1/x) dx', vIntegLatex: 'v = x', termProductLatex: '-\\int v du = -\\int dx = -x' }
      ];

    case 'looping-trig-exponential':
      return [
        { stepIndex: 1, sign: '+', uDerivLatex: 'u = e^x', vIntegLatex: 'dv = \\cos x', termProductLatex: '+e^x \\sin x' },
        { stepIndex: 2, sign: '-', uDerivLatex: 'u\' = e^x', vIntegLatex: 'v = \\sin x', termProductLatex: '-(-e^x \\cos x) = +e^x \\cos x' },
        { stepIndex: 3, sign: '+', uDerivLatex: 'Döngü', vIntegLatex: '2I = e^x(\\sin x + \\cos x)', termProductLatex: 'I = \\frac{e^x}{2}(\\sin x + \\cos x)' }
      ];
  }
}

/**
 * Returns LIATE rule priorities.
 */
export function getLiateRuleList(): LiateRuleElement[] {
  return [
    { letter: 'L', categoryTr: 'Logaritmik Fonksiyonlar', categoryEn: 'Logarithmic Functions', exampleLatex: '\\ln x, \\log_2 x', priority: 1 },
    { letter: 'I', categoryTr: 'Ters Trigonometrik Fonksiyonlar', categoryEn: 'Inverse Trigonometric Functions', exampleLatex: '\\tan^{-1} x, \\sin^{-1} x', priority: 2 },
    { letter: 'A', categoryTr: 'Cebirsel / Polinom Fonksiyonlar', categoryEn: 'Algebraic / Polynomial Functions', exampleLatex: 'x, x^2, \\sqrt{x}', priority: 3 },
    { letter: 'T', categoryTr: 'Trigonometrik Fonksiyonlar', categoryEn: 'Trigonometric Functions', exampleLatex: '\\sin x, \\cos x', priority: 4 },
    { letter: 'E', categoryTr: 'Üstel Fonksiyonlar', categoryEn: 'Exponential Functions', exampleLatex: 'e^x, 2^x', priority: 5 }
  ];
}

/**
 * Calculates complete state for Section 8.2.
 */
export function calculateByPartsState(
  modelId: ByPartsModelId,
  paramA: number,
  lowerLimit: number,
  upperLimit: number,
  steps = 50
): ByPartsState {
  const model = BY_PARTS_MODELS[modelId];
  const definiteResult = evaluateByPartsDefiniteIntegral(modelId, lowerLimit, upperLimit, paramA, 80);

  const testPoint = (lowerLimit + upperLimit) / 2;
  const ftcCheck = verifyByPartsFTC(modelId, testPoint, paramA);

  const points = generateByPartsCurvePoints(
    modelId,
    model.xMin,
    model.xMax,
    steps,
    paramA,
    lowerLimit,
    upperLimit
  );

  const tabularRows = getTabularRows(modelId);

  let stepByStepStepsTr: string[] = [];
  let stepByStepStepsEn: string[] = [];

  switch (modelId) {
    case 'linear-poly-exponential':
      stepByStepStepsTr = [
        '1. Adım (LIATE Seçimi): Cebirsel terim x olduğu için u = x; üstel terim olduğu için dv = eˣ dx seçilir.',
        '2. Adım (Diferansiyel ve İntegral): du = dx ve v = ∫ eˣ dx = eˣ elde edilir.',
        '3. Adım (Formül Uygulaması): ∫ x eˣ dx = u v - ∫ v du = x eˣ - ∫ eˣ dx = (x - 1)eˣ + C.',
        `4. Adım (Sınırların Hesabı): [0, 1] aralığında F(1) - F(0) = (1 - 1)e¹ - (0 - 1)e⁰ = 0 - (-1) = ${definiteResult.analyticalVal.toFixed(6)}.`
      ];
      stepByStepStepsEn = [
        'Step 1 (LIATE Choice): Algebraic term x gives u = x; exponential term gives dv = eˣ dx.',
        'Step 2 (Differential & Antiderivative): du = dx and v = ∫ eˣ dx = eˣ.',
        'Step 3 (Formula Application): ∫ x eˣ dx = u v - ∫ v du = x eˣ - ∫ eˣ dx = (x - 1)eˣ + C.',
        `Step 4 (Limits Evaluation): On [0, 1], F(1) - F(0) = (1 - 1)e¹ - (0 - 1)e⁰ = 0 - (-1) = ${definiteResult.analyticalVal.toFixed(6)}.`
      ];
      break;

    case 'hidden-factor-logarithm':
      stepByStepStepsTr = [
        '1. Adım (Gizli Çarpan): İntegrand yalnız ln x olduğundan dv = dx gizli çarpanı kullanılır.',
        '2. Adım (LIATE): Logaritma en yüksek öncelikli: u = ln x, du = (1/x) dx ve v = x.',
        '3. Adım (Kısmi İntegrasyon): ∫ ln x dx = x ln x - ∫ x (1/x) dx = x ln x - ∫ dx = x ln x - x + C.',
        `4. Adım (Altın Sınırlar [1, e]): F(e) - F(1) = (e ln e - e) - (1 ln 1 - 1) = (e - e) - (0 - 1) = ${definiteResult.analyticalVal.toFixed(6)}.`
      ];
      stepByStepStepsEn = [
        'Step 1 (Hidden Factor): Since the integrand is isolated ln x, use hidden factor dv = dx.',
        'Step 2 (LIATE Priority): Logarithm has top priority: u = ln x, du = (1/x) dx, v = x.',
        'Step 3 (By Parts Formula): ∫ ln x dx = x ln x - ∫ x (1/x) dx = x ln x - x + C.',
        `Step 4 (Golden Limits [1, e]): F(e) - F(1) = (e ln e - e) - (1 ln 1 - 1) = (e - e) - (0 - 1) = ${definiteResult.analyticalVal.toFixed(6)}.`
      ];
      break;

    case 'tabular-quadratic-exponential':
      stepByStepStepsTr = [
        '1. Adım (Tablo Yöntemi Kurulumu): Polinom x² türev sütununa, eˣ integral sütununa yazılır.',
        '2. Adım (Ardışık Türevler): x² → 2x → 2 → 0 (sıfırda sonlanır).',
        '3. Adım (Ardışık İntegraller): eˣ → eˣ → eˣ → eˣ.',
        `4. Adım (Çapraz Çarpım ve İşaretler): +x² eˣ - 2x eˣ + 2 eˣ = (x² - 2x + 2)eˣ + C. Altın [0, 1] değeri = e - 2 ≈ ${definiteResult.analyticalVal.toFixed(6)}.`
      ];
      stepByStepStepsEn = [
        'Step 1 (Tabular Setup): Place polynomial x² in derivative column and eˣ in integral column.',
        'Step 2 (Repeated Derivatives): x² → 2x → 2 → 0 (terminates at zero).',
        'Step 3 (Repeated Integrals): eˣ → eˣ → eˣ → eˣ.',
        `Step 4 (Diagonal Products & Signs): +x² eˣ - 2x eˣ + 2 eˣ = (x² - 2x + 2)eˣ + C. Golden [0, 1] value = e - 2 ≈ ${definiteResult.analyticalVal.toFixed(6)}.`
      ];
      break;

    case 'looping-trig-exponential':
      stepByStepStepsTr = [
        '1. Adım (1. Kısmi İntegrasyon): u = eˣ, dv = cos x dx ⇒ I = eˣ sin x - ∫ eˣ sin x dx.',
        '2. Adım (2. Kısmi İntegrasyon): ∫ eˣ sin x dx için u = eˣ, dv = sin x dx ⇒ -eˣ cos x + ∫ eˣ cos x dx.',
        '3. Adım (Cebirsel Toplama): I = eˣ sin x - (-eˣ cos x + I) = eˣ(sin x + cos x) - I ⇒ 2I = eˣ(sin x + cos x).',
        `4. Adım (Sonuç ve Belirli İntegral): I = (eˣ/2)(sin x + cos x) + C. Altın [0, π/2] değeri = (e^{π/2} - 1)/2 ≈ ${definiteResult.analyticalVal.toFixed(6)}.`
      ];
      stepByStepStepsEn = [
        'Step 1 (1st By Parts): u = eˣ, dv = cos x dx ⇒ I = eˣ sin x - ∫ eˣ sin x dx.',
        'Step 2 (2nd By Parts): For ∫ eˣ sin x dx, u = eˣ, dv = sin x dx ⇒ -eˣ cos x + ∫ eˣ cos x dx.',
        'Step 3 (Algebraic Recombination): I = eˣ sin x - (-eˣ cos x + I) = eˣ(sin x + cos x) - I ⇒ 2I = eˣ(sin x + cos x).',
        `Step 4 (Result & Definite Limits): I = (eˣ/2)(sin x + cos x) + C. Golden [0, π/2] value = (e^{π/2} - 1)/2 ≈ ${definiteResult.analyticalVal.toFixed(6)}.`
      ];
      break;
  }

  return {
    modelId,
    paramA,
    lowerLimit,
    upperLimit,
    definiteResult,
    ftcCheck,
    points,
    tabularRows,
    stepByStepStepsTr,
    stepByStepStepsEn
  };
}
