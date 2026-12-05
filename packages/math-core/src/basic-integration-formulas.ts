/**
 * Thomas' Calculus 13e Chapter 8.1 - Using Basic Integration Formulas
 *
 * Mathematical Foundations:
 * 1. Basic Integration Formulas:
 *    - Standard arctan: \int \frac{dx}{a^2 + x^2} = \frac{1}{a} \tan^{-1}\left(\frac{x}{a}\right) + C
 *    - Standard arcsin: \int \frac{dx}{\sqrt{a^2 - x^2}} = \sin^{-1}\left(\frac{x}{a}\right) + C
 *    - Standard arcsec: \int \frac{dx}{x\sqrt{x^2 - a^2}} = \frac{1}{a} \sec^{-1}\left|\frac{x}{a}\right| + C
 * 2. Algebraic Procedures:
 *    - Completing the Square: x^2 + bx + c = (x + b/2)^2 + (c - b^2/4)
 *    - Splitting Numerator Fractions: \int \frac{px + q}{\sqrt{a^2 - x^2}} dx = p \int \frac{x}{\sqrt{a^2 - x^2}} dx + q \int \frac{dx}{\sqrt{a^2 - x^2}}
 *    - Conjugate Multiplication: \frac{1}{1 + \cos x} = \frac{1 - \cos x}{\sin^2 x} = \csc^2 x - \csc x \cot x
 * 3. FTC Derivative Verification:
 *    - Fundamental Theorem of Calculus: \frac{d}{dx} \left( \int_a^x f(t) dt \right) = f(x).
 *    - By analytically differentiating the candidate antiderivative F(x), we verify F'(x) == f(x).
 * 4. AI & Symbolic Computation Bridge:
 *    - Computer Algebra Systems (CAS) and neural symbolic AI models use AST rewrite rules and
 *      Risch algorithm heuristics for indefinite integration, followed by automated derivative verification.
 *
 * Developer: Kenan AY
 */

export type BasicIntegrationModelId =
  | 'standard-arctan-form'
  | 'completing-the-square'
  | 'splitting-fractions'
  | 'trig-conjugate-form';

export interface BasicIntegrationModelMeta {
  readonly id: BasicIntegrationModelId;
  readonly nameTr: string;
  readonly nameEn: string;
  readonly shortLabelTr: string;
  readonly shortLabelEn: string;
  readonly integrandLatex: string;
  readonly antiderivativeLatex: string;
  readonly techniqueTr: string;
  readonly techniqueEn: string;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
  readonly defaultA: number;
  readonly defaultB: number;
  readonly defaultLower: number;
  readonly defaultUpper: number;
  readonly xMin: number;
  readonly xMax: number;
}

export const BASIC_INTEGRATION_MODELS: Record<BasicIntegrationModelId, BasicIntegrationModelMeta> = {
  'standard-arctan-form': {
    id: 'standard-arctan-form',
    nameTr: 'Model 1: Standart Ark-Tanjant Formülü (1 / (a² + x²))',
    nameEn: 'Model 1: Standard Arc-Tangent Form (1 / (a² + x²))',
    shortLabelTr: 'Standart Ark-Tanjant',
    shortLabelEn: 'Standard Arc-Tangent',
    integrandLatex: 'f(x) = \\frac{1}{a^2 + x^2}',
    antiderivativeLatex: 'F(x) = \\frac{1}{a} \\tan^{-1}\\left(\\frac{x}{a}\\right) + C',
    techniqueTr: 'Tablo Eşleme: Standart rasyonel ark-tanjant integrali.',
    techniqueEn: 'Table Lookup: Standard rational arctan integration formula.',
    descriptionTr: "a = 1 için altın durum: ∫₀¹ 1/(1+x²) dx = tan⁻¹(1) - tan⁻¹(0) = π/4 ≈ 0.785398.",
    descriptionEn: "Golden case for a = 1: ∫₀¹ 1/(1+x²) dx = arctan(1) - arctan(0) = π/4 ≈ 0.785398.",
    defaultA: 1.0,
    defaultB: 0,
    defaultLower: 0.0,
    defaultUpper: 1.0,
    xMin: -2.0,
    xMax: 3.0
  },
  'completing-the-square': {
    id: 'completing-the-square',
    nameTr: 'Model 2: Tam Kareye Tamamlama (1 / (x² + 2x + 2))',
    nameEn: 'Model 2: Completing the Square (1 / (x² + 2x + 2))',
    shortLabelTr: 'Tam Kareye Tamamlama',
    shortLabelEn: 'Completing the Square',
    integrandLatex: 'f(x) = \\frac{1}{x^2 + 2x + 2} = \\frac{1}{(x+1)^2 + 1}',
    antiderivativeLatex: 'F(x) = \\tan^{-1}(x + 1) + C',
    techniqueTr: 'Cebirsel Manipülasyon: Paydadaki x² + 2x + 2 kuadratik terimi (x+1)² + 1 şeklinde tam kareye dönüştürülür.',
    techniqueEn: 'Algebraic Rewrite: The quadratic denominator x² + 2x + 2 is completed into (x+1)² + 1.',
    descriptionTr: "Altın durum: ∫₀¹ 1/(x²+2x+2) dx = tan⁻¹(2) - tan⁻¹(1) ≈ 1.107149 - 0.785398 = 0.321751.",
    descriptionEn: "Golden case: ∫₀¹ 1/(x²+2x+2) dx = arctan(2) - arctan(1) ≈ 1.107149 - 0.785398 = 0.321751.",
    defaultA: 1.0,
    defaultB: 2.0,
    defaultLower: 0.0,
    defaultUpper: 1.0,
    xMin: -1.0,
    xMax: 3.0
  },
  'splitting-fractions': {
    id: 'splitting-fractions',
    nameTr: 'Model 3: Payı Parçalama ve Değişken Değiştirme ((2x + 1) / √(1 - x²))',
    nameEn: 'Model 3: Splitting Fractions ((2x + 1) / √(1 - x²))',
    shortLabelTr: 'Payı Parçalama',
    shortLabelEn: 'Splitting Fractions',
    integrandLatex: 'f(x) = \\frac{2x + 1}{\\sqrt{1 - x^2}} = \\frac{2x}{\\sqrt{1-x^2}} + \\frac{1}{\\sqrt{1-x^2}}',
    antiderivativeLatex: 'F(x) = -2\\sqrt{1 - x^2} + \\sin^{-1}(x) + C',
    techniqueTr: 'Kesri İkiye Ayırma: İlk terim u = 1-x² ile, ikinci terim standart sin⁻¹(x) formülü ile çözülür.',
    techniqueEn: 'Fraction Splitting: First term integrates by substitution u = 1-x², second term by standard arcsin(x).',
    descriptionTr: "Altın durum: ∫₀^{0.5} (2x+1)/√(1-x²) dx = [-2√(1-x²) + sin⁻¹(x)]₀^{0.5} = 2 - √3 + π/6 ≈ 0.791548.",
    descriptionEn: "Golden case: ∫₀^{0.5} (2x+1)/√(1-x²) dx = [-2√(1-x²) + arcsin(x)]₀^{0.5} = 2 - √3 + π/6 ≈ 0.791548.",
    defaultA: 1.0,
    defaultB: 2.0,
    defaultLower: 0.0,
    defaultUpper: 0.5,
    xMin: 0.0,
    xMax: 0.95
  },
  'trig-conjugate-form': {
    id: 'trig-conjugate-form',
    nameTr: 'Model 4: Eşlenikle Çarpma ve Trigonometrik Özdeşlik (1 / (1 + cos x))',
    nameEn: 'Model 4: Conjugate Multiplication & Trig Identity (1 / (1 + cos x))',
    shortLabelTr: 'Eşlenikle Çarpma',
    shortLabelEn: 'Conjugate Form',
    integrandLatex: 'f(x) = \\frac{1}{1 + \\cos x} = \\frac{1 - \\cos x}{\\sin^2 x} = \\csc^2 x - \\csc x \\cot x',
    antiderivativeLatex: 'F(x) = -\\cot x + \\csc x = \\tan(x/2) + C',
    techniqueTr: 'Eşlenik Genişletmesi: Pay ve payda (1 - cos x) ile çarpılarak sin² x elde edilir ve csc/cot temel integrallerine ayrılır.',
    techniqueEn: 'Conjugate Expansion: Multiplying numerator and denominator by (1 - cos x) produces csc² x - csc x cot x.',
    descriptionTr: "Altın durum: ∫₀^{π/2} 1/(1+cos x) dx = [tan(x/2)]₀^{π/2} = tan(π/4) - tan(0) = 1.000000.",
    descriptionEn: "Golden case: ∫₀^{π/2} 1/(1+cos x) dx = [tan(x/2)]₀^{π/2} = tan(π/4) - tan(0) = 1.000000.",
    defaultA: 1.0,
    defaultB: 0,
    defaultLower: 0.0,
    defaultUpper: Math.PI / 2, // ~1.570796
    xMin: 0.05,
    xMax: 2.8
  }
};

export interface BasicIntegrationCurvePoint {
  readonly x: number;
  readonly y: number;
  readonly isInsideInterval: boolean;
}

export interface DefiniteIntegralResult {
  readonly lowerLimit: number;
  readonly upperLimit: number;
  readonly analyticalVal: number;
  readonly numericalRiemannVal: number;
  readonly absoluteError: number;
  readonly relativeErrorPercent: number;
}

export interface FTCDerivativeCheck {
  readonly testPoint: number;
  readonly integrandAtPoint: number;
  readonly numericDerivativeAtPoint: number;
  readonly delta: number;
}

export interface BasicIntegrationState {
  readonly modelId: BasicIntegrationModelId;
  readonly paramA: number;
  readonly paramB: number;
  readonly lowerLimit: number;
  readonly upperLimit: number;
  readonly definiteResult: DefiniteIntegralResult;
  readonly ftcCheck: FTCDerivativeCheck;
  readonly points: readonly BasicIntegrationCurvePoint[];
  readonly stepByStepStepsTr: readonly string[];
  readonly stepByStepStepsEn: readonly string[];
}

export interface CasSymbolicRule {
  readonly patternNameTr: string;
  readonly patternNameEn: string;
  readonly matchCondition: string;
  readonly transformationRule: string;
  readonly verifiedByFTC: boolean;
}

/**
 * Evaluates the integrand f(x).
 */
export function evaluateIntegrand(
  modelId: BasicIntegrationModelId,
  x: number,
  paramA = 1.0,
  paramB = 2.0
): number {
  switch (modelId) {
    case 'standard-arctan-form': {
      // f(x) = 1 / (a^2 + x^2)
      const a = Math.max(0.1, paramA);
      return 1 / (a * a + x * x);
    }
    case 'completing-the-square': {
      // f(x) = 1 / (x^2 + b*x + (b^2/4 + a^2)) where default a=1, b=2 => x^2 + 2x + 2
      const halfB = paramB / 2;
      const c = halfB * halfB + paramA * paramA;
      const denom = x * x + paramB * x + c;
      return denom !== 0 ? 1 / denom : 0;
    }
    case 'splitting-fractions': {
      // f(x) = (paramB*x + 1) / sqrt(paramA^2 - x^2)
      const safeRadius = Math.max(0.1, paramA);
      const rad = safeRadius * safeRadius - x * x;
      if (rad <= 1e-7) return 0;
      return (paramB * x + 1) / Math.sqrt(rad);
    }
    case 'trig-conjugate-form': {
      // f(x) = 1 / (1 + cos(x))
      const denom = 1 + Math.cos(x);
      if (Math.abs(denom) < 1e-7) return 0;
      return 1 / denom;
    }
  }
}

/**
 * Evaluates the analytical antiderivative F(x).
 */
export function evaluateAntiderivative(
  modelId: BasicIntegrationModelId,
  x: number,
  paramA = 1.0,
  paramB = 2.0
): number {
  switch (modelId) {
    case 'standard-arctan-form': {
      // F(x) = (1/a) * arctan(x/a)
      const a = Math.max(0.1, paramA);
      return (1 / a) * Math.atan(x / a);
    }
    case 'completing-the-square': {
      // F(x) = (1/a) * arctan((x + b/2) / a)
      const a = Math.max(0.1, paramA);
      const u = x + paramB / 2;
      return (1 / a) * Math.atan(u / a);
    }
    case 'splitting-fractions': {
      // f(x) = (b*x + 1) / sqrt(a^2 - x^2)
      // Integral = -b * sqrt(a^2 - x^2) + arcsin(x / a)
      const a = Math.max(0.1, paramA);
      const rad = Math.max(0, a * a - x * x);
      const clampedXoverA = Math.max(-1, Math.min(1, x / a));
      return -paramB * Math.sqrt(rad) + Math.asin(clampedXoverA);
    }
    case 'trig-conjugate-form': {
      // F(x) = tan(x / 2)
      return Math.tan(x / 2);
    }
  }
}

/**
 * Evaluates the definite integral analytically and numerically via Simpson's composite rule.
 */
export function evaluateDefiniteIntegral(
  modelId: BasicIntegrationModelId,
  lowerLimit: number,
  upperLimit: number,
  paramA = 1.0,
  paramB = 2.0,
  numIntervals = 100
): DefiniteIntegralResult {
  const fUpper = evaluateAntiderivative(modelId, upperLimit, paramA, paramB);
  const fLower = evaluateAntiderivative(modelId, lowerLimit, paramA, paramB);
  const analyticalVal = fUpper - fLower;

  // Composite Simpson's Rule for numerical verification
  const n = numIntervals % 2 === 0 ? numIntervals : numIntervals + 1;
  const h = (upperLimit - lowerLimit) / n;
  let simpsonSum = evaluateIntegrand(modelId, lowerLimit, paramA, paramB) + evaluateIntegrand(modelId, upperLimit, paramA, paramB);

  for (let i = 1; i < n; i++) {
    const xi = lowerLimit + i * h;
    const weight = i % 2 === 0 ? 2 : 4;
    simpsonSum += weight * evaluateIntegrand(modelId, xi, paramA, paramB);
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
 * Verifies FTC derivative of the candidate antiderivative: F'(x) == f(x).
 */
export function verifyFTCDerivative(
  modelId: BasicIntegrationModelId,
  testPoint: number,
  paramA = 1.0,
  paramB = 2.0,
  h = 1e-5
): FTCDerivativeCheck {
  const fPlus = evaluateAntiderivative(modelId, testPoint + h, paramA, paramB);
  const fMinus = evaluateAntiderivative(modelId, testPoint - h, paramA, paramB);
  const numericDerivativeAtPoint = (fPlus - fMinus) / (2 * h);
  const integrandAtPoint = evaluateIntegrand(modelId, testPoint, paramA, paramB);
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
export function generateIntegrandCurvePoints(
  modelId: BasicIntegrationModelId,
  xMin: number,
  xMax: number,
  steps: number,
  paramA: number,
  paramB: number,
  lowerLimit: number,
  upperLimit: number
): BasicIntegrationCurvePoint[] {
  const points: BasicIntegrationCurvePoint[] = [];
  const count = Math.max(10, steps);

  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const x = xMin + t * (xMax - xMin);
    const y = evaluateIntegrand(modelId, x, paramA, paramB);
    const isInsideInterval = x >= lowerLimit && x <= upperLimit;

    points.push({ x, y, isInsideInterval });
  }

  return points;
}

/**
 * Calculates complete state for Section 8.1.
 */
export function calculateBasicIntegrationState(
  modelId: BasicIntegrationModelId,
  paramA: number,
  paramB: number,
  lowerLimit: number,
  upperLimit: number,
  steps = 50
): BasicIntegrationState {
  const model = BASIC_INTEGRATION_MODELS[modelId];
  const definiteResult = evaluateDefiniteIntegral(modelId, lowerLimit, upperLimit, paramA, paramB, 80);

  const testPoint = (lowerLimit + upperLimit) / 2;
  const ftcCheck = verifyFTCDerivative(modelId, testPoint, paramA, paramB);

  const points = generateIntegrandCurvePoints(
    modelId,
    model.xMin,
    model.xMax,
    steps,
    paramA,
    paramB,
    lowerLimit,
    upperLimit
  );

  let stepByStepStepsTr: string[] = [];
  let stepByStepStepsEn: string[] = [];

  switch (modelId) {
    case 'standard-arctan-form':
      stepByStepStepsTr = [
        "1. Adım: İntegrandın formunu belirle: f(x) = 1 / (a² + x²).",
        `2. Adım: Standart formülü uygula: ∫ 1/(a² + x²) dx = (1/a) arctan(x/a) + C (a = ${paramA.toFixed(1)}).`,
        `3. Adım: Belirli integral sınırlarını yerleştir: F(${upperLimit.toFixed(2)}) - F(${lowerLimit.toFixed(2)}) = ${definiteResult.analyticalVal.toFixed(6)}.`,
        "4. Adım: FTC Doğrulaması: d/dx [(1/a) arctan(x/a)] = 1/(a² + x²) kesin sağlanır."
      ];
      stepByStepStepsEn = [
        "Step 1: Identify standard pattern: f(x) = 1 / (a² + x²).",
        `Step 2: Apply table formula: ∫ 1/(a² + x²) dx = (1/a) arctan(x/a) + C (a = ${paramA.toFixed(1)}).`,
        `Step 3: Evaluate limits: F(${upperLimit.toFixed(2)}) - F(${lowerLimit.toFixed(2)}) = ${definiteResult.analyticalVal.toFixed(6)}.`,
        "Step 4: FTC Verification: d/dx [(1/a) arctan(x/a)] = 1/(a² + x²) strictly confirmed."
      ];
      break;

    case 'completing-the-square':
      stepByStepStepsTr = [
        `1. Adım: Kuadratik paydayı incele: x² + ${paramB}x + c.`,
        `2. Adım: Tam kareye dönüştür: (x + ${paramB / 2})² + ${paramA * paramA}.`,
        `3. Adım: Değişken değiştir: u = x + ${paramB / 2}, du = dx. İntegral ∫ 1/(u² + a²) du halini alır.`,
        `4. Adım: Belirli integral sonucu: F(${upperLimit.toFixed(2)}) - F(${lowerLimit.toFixed(2)}) = ${definiteResult.analyticalVal.toFixed(6)}.`
      ];
      stepByStepStepsEn = [
        `Step 1: Examine quadratic denominator: x² + ${paramB}x + c.`,
        `Step 2: Complete the square: (x + ${paramB / 2})² + ${paramA * paramA}.`,
        `Step 3: Substitute: u = x + ${paramB / 2}, du = dx, yielding ∫ 1/(u² + a²) du.`,
        `Step 4: Definite integral evaluation: F(${upperLimit.toFixed(2)}) - F(${lowerLimit.toFixed(2)}) = ${definiteResult.analyticalVal.toFixed(6)}.`
      ];
      break;

    case 'splitting-fractions':
      stepByStepStepsTr = [
        `1. Adım: Payı iki ayrı kesre böl: (${paramB}x + 1)/√(a² - x²) = ${paramB}x/√(a² - x²) + 1/√(a² - x²).`,
        "2. Adım: Birinci kesri çöz: u = a² - x², du = -2x dx => -b √(a² - x²).",
        "3. Adım: İkinci kesri çöz: Standart arcsin(x/a).",
        `4. Adım: Birleşik sonuç: F(x) = -${paramB}√(a² - x²) + arcsin(x/a) + C.`
      ];
      stepByStepStepsEn = [
        `Step 1: Split fraction: (${paramB}x + 1)/√(a² - x²) = ${paramB}x/√(a² - x²) + 1/√(a² - x²).`,
        "Step 2: Integrate first part by u-substitution: u = a² - x², du = -2x dx => -b √(a² - x²).",
        "Step 3: Integrate second part: Standard arcsin(x/a).",
        `Step 4: Combined antiderivative: F(x) = -${paramB}√(a² - x²) + arcsin(x/a) + C.`
      ];
      break;

    case 'trig-conjugate-form':
      stepByStepStepsTr = [
        "1. Adım: Pay ve paydayı eşlenik (1 - cos x) ile genişlet: (1 - cos x) / [(1 + cos x)(1 - cos x)].",
        "2. Adım: Trigonometrik özdeşlik: Payda 1 - cos² x = sin² x olur.",
        "3. Adım: İki temel integrale ayır: 1/sin² x - cos x / sin² x = csc² x - csc x cot x.",
        `4. Adım: İntegrasyon: F(x) = -cot x + csc x = tan(x/2) + C. Altın sınır [0, π/2] için sonuç = 1.000000.`
      ];
      stepByStepStepsEn = [
        "Step 1: Multiply numerator and denominator by conjugate (1 - cos x).",
        "Step 2: Pythagorean identity: Denominator simplifies to 1 - cos² x = sin² x.",
        "Step 3: Decompose into elementary integrals: csc² x - csc x cot x.",
        `Step 4: Integration: F(x) = -cot x + csc x = tan(x/2) + C. For [0, π/2] result = 1.000000.`
      ];
      break;
  }

  return {
    modelId,
    paramA,
    paramB,
    lowerLimit,
    upperLimit,
    definiteResult,
    ftcCheck,
    points,
    stepByStepStepsTr,
    stepByStepStepsEn
  };
}

/**
 * Returns CAS AST rule transformations for the AI & Symbolic Computation bridge.
 */
export function getCasSymbolicRules(): CasSymbolicRule[] {
  return [
    {
      patternNameTr: 'Kural 1: Kuadratik Payda Tam Kare Eşleme',
      patternNameEn: 'Rule 1: Quadratic Denominator Completing the Square',
      matchCondition: 'Pattern: 1 / (A*x^2 + B*x + C) with B^2 - 4*A*C < 0',
      transformationRule: 'Rewrite: 1 / [A * ((x + B/(2A))^2 + (4AC - B^2)/(4A^2))] -> arctan form',
      verifiedByFTC: true
    },
    {
      patternNameTr: 'Kural 2: Doğrusal Pay Parçalama',
      patternNameEn: 'Rule 2: Linear Numerator Decomposition',
      matchCondition: 'Pattern: (P*x + Q) / R(x) where R contains x^2',
      transformationRule: 'Decompose: (P/2) * (2x / R(x)) + Q / R(x) -> Log/Power + Inverse Trig',
      verifiedByFTC: true
    },
    {
      patternNameTr: 'Kural 3: Trigonometrik Eşlenik Genişletmesi',
      patternNameEn: 'Rule 3: Trigonometric Conjugate Expansion',
      matchCondition: 'Pattern: 1 / (1 ± cos x) or 1 / (1 ± sin x)',
      transformationRule: 'Multiply by (1 ∓ cos x) -> (1 ∓ cos x) / sin^2 x = csc^2 x ∓ csc x cot x',
      verifiedByFTC: true
    }
  ];
}
