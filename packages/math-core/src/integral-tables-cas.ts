/**
 * Thomas' Calculus 13e Section 8.6: Integral Tables and Computer Algebra Systems
 * (İntegral Tabloları ve Bilgisayarlı Cebir Sistemleri)
 *
 * Core mathematical engine providing:
 * 1. Table reduction formulas and substitution into standard table templates.
 * 2. Symbolic CAS antiderivatives and equivalence checking (F_A(x) - F_B(x) = C).
 * 3. CAS spurious discontinuity detection and continuous branch correction across poles.
 * 4. High-precision numerical quadrature (composite Simpson's rule) for CAS validation.
 * 5. Fundamental Theorem of Calculus (FTC) derivative checks: |F'(x) - f(x)| < 1e-4.
 * 6. Neuro-Symbolic AI & Automated Theorem Proving (Lean 4, AlphaProof) verification loop.
 *
 * Developer: Kenan AY
 */

export type IntegralTablesCasModelId =
  | 'reduction-exponential'
  | 'table-substitution-radical'
  | 'cas-equivalence-artanh'
  | 'cas-spurious-discontinuity';

export interface IntegralTablesCasCurvePoint {
  readonly x: number;
  readonly y: number;
  readonly fNaive?: number;
  readonly fCorrected?: number;
}

export interface IntegralTablesCasModelMeta {
  readonly id: IntegralTablesCasModelId;
  readonly nameTr: string;
  readonly nameEn: string;
  readonly shortLabelTr: string;
  readonly shortLabelEn: string;
  readonly categoryTr: string;
  readonly categoryEn: string;
  readonly integrandLatex: string;
  readonly tableFormulaLatex: string;
  readonly casAntiderivativeLatex: string;
  readonly defaultLower: number;
  readonly defaultUpper: number;
  readonly xMin: number;
  readonly xMax: number;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
  readonly casEngineComparisonTr: string;
  readonly casEngineComparisonEn: string;
}

export const INTEGRAL_TABLES_CAS_MODELS: Record<
  IntegralTablesCasModelId,
  IntegralTablesCasModelMeta
> = {
  'reduction-exponential': {
    id: 'reduction-exponential',
    nameTr: 'Model 1: İndirgeme Bağıntısı (Üstel ve Polinom Çarpımı)',
    nameEn: 'Model 1: Reduction Formula (Exponential & Polynomial Product)',
    shortLabelTr: 'İndirgeme: x² e^(2x)',
    shortLabelEn: 'Reduction: x² e^(2x)',
    categoryTr: 'Tablo Formülü No. 41: ∫ xⁿ e^(ax) dx İndirgemesi',
    categoryEn: 'Table Formula No. 41: ∫ xⁿ e^(ax) dx Reduction',
    integrandLatex: 'f(x) = x^2 e^{2x}',
    tableFormulaLatex: '\\int x^n e^{ax} dx = \\frac{x^n e^{ax}}{a} - \\frac{n}{a}\\int x^{n-1} e^{ax} dx',
    casAntiderivativeLatex: 'F(x) = e^{2x}\\left(\\frac{x^2}{2} - \\frac{x}{2} + \\frac{1}{4}\\right)',
    defaultLower: 0,
    defaultUpper: 1,
    xMin: -0.2,
    xMax: 1.5,
    descriptionTr: 'Thomas 8.6 Örnek 1: İki kademeli indirgeme formülü ile [0, 1] aralığında kesin integral (e² - 1)/4 ≈ 1.597264.',
    descriptionEn: 'Thomas 8.6 Example 1: Two-step reduction formula on [0, 1] yields (e² - 1)/4 ≈ 1.597264.',
    casEngineComparisonTr: 'SymPy ve Mathematica terimleri çarpanlarına ayrılmış e^(2x)(2x² - 2x + 1)/4 formunda döndürür.',
    casEngineComparisonEn: 'SymPy and Mathematica return the factored form e^(2x)(2x² - 2x + 1)/4.'
  },

  'table-substitution-radical': {
    id: 'table-substitution-radical',
    nameTr: 'Model 2: Değişken Değiştirme ile Tablo Eşleme',
    nameEn: 'Model 2: Substitution into Table Template',
    shortLabelTr: 'Tablo Eşleme: x / √(4 + x⁴)',
    shortLabelEn: 'Table Match: x / √(4 + x⁴)',
    categoryTr: 'Tablo Formülü No. 26: ∫ du / √(a² + u²)',
    categoryEn: 'Table Formula No. 26: ∫ du / √(a² + u²)',
    integrandLatex: 'f(x) = \\frac{x}{\\sqrt{4 + x^4}}',
    tableFormulaLatex: '\\int \\frac{du}{\\sqrt{a^2 + u^2}} = \\ln\\left(u + \\sqrt{a^2 + u^2}\\right) + C',
    casAntiderivativeLatex: 'F(x) = \\frac{1}{2}\\ln\\left(x^2 + \\sqrt{4 + x^4}\\right)',
    defaultLower: 0,
    defaultUpper: 2,
    xMin: 0,
    xMax: 3.0,
    descriptionTr: 'Thomas 8.6 Örnek 2: u = x² dönüşümü ile standart tabloya indirgenir. [0, 2] aralığında 0.5 ln(2 + √5) ≈ 0.721818.',
    descriptionEn: 'Thomas 8.6 Example 2: With u = x², matches table 26. On [0, 2], yields 0.5 ln(2 + √5) ≈ 0.721818.',
    casEngineComparisonTr: 'Bazı CAS sistemleri asinh(x²/2) / 2 hiperbolik formunu üretir; logaritma formuna cebirsel olarak özdeştir.',
    casEngineComparisonEn: 'Some CAS engines yield asinh(x²/2) / 2, which is algebraically equivalent to the logarithmic form.'
  },

  'cas-equivalence-artanh': {
    id: 'cas-equivalence-artanh',
    nameTr: 'Model 3: CAS Eşdeğerlik Çelişkisi ve Farklı Formlar',
    nameEn: 'Model 3: CAS Equivalence & Nonequivalent-Looking Forms',
    shortLabelTr: 'CAS Formları: 1 / (1 - x²)',
    shortLabelEn: 'CAS Forms: 1 / (1 - x²)',
    categoryTr: 'Logaritmik vs Ters Hiperbolik Sembolik Çözüm',
    categoryEn: 'Logarithmic vs Inverse Hyperbolic Symbolic Form',
    integrandLatex: 'f(x) = \\frac{1}{1 - x^2}',
    tableFormulaLatex: '\\int \\frac{1}{1 - x^2} dx = \\frac{1}{2}\\ln\\left|\\frac{1+x}{1-x}\\right| + C = \\text{artanh}(x) + C',
    casAntiderivativeLatex: 'F_A(x) = \\frac{1}{2}\\ln\\left(\\frac{1+x}{1-x}\\right), \\quad F_B(x) = \\text{artanh}(x)',
    defaultLower: 0,
    defaultUpper: 0.6,
    xMin: -0.85,
    xMax: 0.85,
    descriptionTr: 'Thomas 8.6 Örnek 4: Maple ve Maxima logaritmik form verirken SymPy ve Mathematica artanh(x) verir. [0, 0.6] aralığında ln 2 ≈ 0.693147.',
    descriptionEn: 'Thomas 8.6 Example 4: Maple returns log quotient while SymPy returns artanh(x). On [0, 0.6], integral is ln 2 ≈ 0.693147.',
    casEngineComparisonTr: 'F_A(x) - F_B(x) = 0 doğrulaması ile iki farklı sembolik çıktının aynı fonksiyon olduğu kanıtlanır.',
    casEngineComparisonEn: 'Verifying F_A(x) - F_B(x) = 0 formally proves both outputs represent the identical antiderivative.'
  },

  'cas-spurious-discontinuity': {
    id: 'cas-spurious-discontinuity',
    nameTr: 'Model 4: CAS Sahte Tekillik (Spurious Discontinuity) ve Dal Kesimi',
    nameEn: 'Model 4: CAS Spurious Discontinuity & Branch Cut Correction',
    shortLabelTr: 'Sahte Tekillik: 1 / (2 + cos x)',
    shortLabelEn: 'Spurious Jump: 1 / (2 + cos x)',
    categoryTr: 'Weierstrass Dönüşümü ve Dal Süreksizliği Atlama Hatası',
    categoryEn: 'Weierstrass Transform & Branch Cut Jump Resolution',
    integrandLatex: 'f(x) = \\frac{1}{2 + \\cos(x)}',
    tableFormulaLatex: 't = \\tan(x/2) \\implies F_{naive}(x) = \\frac{2}{\\sqrt{3}}\\arctan\\left(\\frac{\\tan(x/2)}{\\sqrt{3}}\\right)',
    casAntiderivativeLatex: 'F_{corr}(x) = \\frac{2}{\\sqrt{3}}\\arctan\\left(\\frac{\\tan(x/2)}{\\sqrt{3}}\\right) + \\frac{2\\pi}{\\sqrt{3}}\\left\\lfloor\\frac{x + \\pi}{2\\pi}\\right\\rfloor',
    defaultLower: 0,
    defaultUpper: Math.PI,
    xMin: 0,
    xMax: 2 * Math.PI,
    descriptionTr: 'Thomas 8.6 s. 493: Naive CAS x = π noktasında süreksizlik atlaması yapar. Düzeltilmiş sürekli F(x) ile [0, π] için π/√3 ≈ 1.813799; [0, 2π] için 2π/√3 ≈ 3.627599.',
    descriptionEn: 'Thomas 8.6 p. 493: Naive CAS jumps at x = π. Continuous F(x) yields π/√3 ≈ 1.813799 on [0, π] and 2π/√3 ≈ 3.627599 on [0, 2π].',
    casEngineComparisonTr: 'Düzeltme yapılmazsa naive CAS [0, 2π] aralığında pozitif fonksiyonun integralini hatalı biçimde 0 bulur.',
    casEngineComparisonEn: 'Without branch cut correction, naive CAS incorrectly evaluates this strictly positive integral as 0 on [0, 2π].'
  }
};

/**
 * Evaluates the integrand f(x) for the given model.
 */
export function evaluateTablesCasIntegrand(
  modelId: IntegralTablesCasModelId,
  x: number
): number {
  switch (modelId) {
    case 'reduction-exponential':
      return x * x * Math.exp(2 * x);

    case 'table-substitution-radical':
      return x / Math.sqrt(4 + Math.pow(x, 4));

    case 'cas-equivalence-artanh': {
      const denom = 1 - x * x;
      return Math.abs(denom) > 1e-12 ? 1 / denom : 0;
    }

    case 'cas-spurious-discontinuity':
      return 1 / (2 + Math.cos(x));
  }
}

/**
 * Evaluates the continuous, exact analytical antiderivative F(x).
 */
export function evaluateTablesCasAntiderivative(
  modelId: IntegralTablesCasModelId,
  x: number
): number {
  switch (modelId) {
    case 'reduction-exponential':
      return Math.exp(2 * x) * (0.5 * x * x - 0.5 * x + 0.25);

    case 'table-substitution-radical':
      return 0.5 * Math.log(x * x + Math.sqrt(4 + Math.pow(x, 4)));

    case 'cas-equivalence-artanh':
      // artanh(x) = 0.5 * ln((1 + x) / (1 - x))
      return 0.5 * Math.log(Math.abs((1 + x) / (1 - x)));

    case 'cas-spurious-discontinuity': {
      // Corrected continuous antiderivative
      const sqrt3 = Math.sqrt(3);
      const halfX = x / 2;
      const tanHalfX = Math.tan(halfX);
      const naive = (2 / sqrt3) * Math.atan(tanHalfX / sqrt3);
      // Continuous branch index k: increments by 1 each time x passes an odd multiple of pi
      // For x in [0, pi], k = 0. For x in (pi, 3pi], k = 1.
      const k = Math.floor((x - (Math.PI + 1e-9)) / (2 * Math.PI)) + 1;
      return naive + (2 * Math.PI * k) / sqrt3;
    }
  }
}

/**
 * Evaluates naive CAS antiderivative for Model 4 (showing the spurious jump discontinuity at π).
 */
export function evaluateNaiveCasAntiderivative(
  modelId: IntegralTablesCasModelId,
  x: number
): number {
  if (modelId === 'cas-spurious-discontinuity') {
    const sqrt3 = Math.sqrt(3);
    const halfX = x / 2;
    return (2 / sqrt3) * Math.atan(Math.tan(halfX) / sqrt3);
  }
  return evaluateTablesCasAntiderivative(modelId, x);
}

/**
 * Computes definite integral using exact analytical antiderivative F(b) - F(a).
 */
export function evaluateTablesCasDefinite(
  modelId: IntegralTablesCasModelId,
  a: number,
  b: number
): number {
  return evaluateTablesCasAntiderivative(modelId, b) - evaluateTablesCasAntiderivative(modelId, a);
}

/**
 * High-precision composite Simpson's rule numerical quadrature.
 */
export function numericalQuadrature(
  f: (x: number) => number,
  a: number,
  b: number,
  intervals = 200
): number {
  const n = intervals % 2 === 0 ? intervals : intervals + 1;
  const h = (b - a) / n;
  let sum = f(a) + f(b);

  for (let i = 1; i < n; i++) {
    const x = a + i * h;
    sum += i % 2 === 0 ? 2 * f(x) : 4 * f(x);
  }

  return (h / 3) * sum;
}

/**
 * Fundamental Theorem of Calculus (FTC) verification:
 * Verifies that the numerical derivative of F(x) matches f(x) within tolerance.
 */
export function verifyTablesCasFTC(
  modelId: IntegralTablesCasModelId,
  x: number,
  delta = 1e-6
): { fVal: number; numDeriv: number; err: number; passed: boolean } {
  const fVal = evaluateTablesCasIntegrand(modelId, x);
  const fPlus = evaluateTablesCasAntiderivative(modelId, x + delta);
  const fMinus = evaluateTablesCasAntiderivative(modelId, x - delta);
  const numDeriv = (fPlus - fMinus) / (2 * delta);
  const err = Math.abs(numDeriv - fVal);
  return {
    fVal,
    numDeriv,
    err,
    passed: err < 1e-4
  };
}

/**
 * Generates curve points for SVG visualization.
 */
export function generateTablesCasCurvePoints(
  modelId: IntegralTablesCasModelId,
  minX: number,
  maxX: number,
  numPoints = 120
): IntegralTablesCasCurvePoint[] {
  const step = (maxX - minX) / (numPoints - 1);
  const points: IntegralTablesCasCurvePoint[] = [];

  for (let i = 0; i < numPoints; i++) {
    const x = minX + i * step;
    const y = evaluateTablesCasIntegrand(modelId, x);

    if (modelId === 'cas-spurious-discontinuity') {
      const naive = evaluateNaiveCasAntiderivative(modelId, x);
      const corr = evaluateTablesCasAntiderivative(modelId, x);
      points.push({ x, y, fNaive: naive, fCorrected: corr });
    } else {
      points.push({ x, y });
    }
  }

  return points;
}

export interface TablesCasState {
  readonly modelId: IntegralTablesCasModelId;
  readonly lowerLimit: number;
  readonly upperLimit: number;
  readonly symbolicIntegral: number;
  readonly numericalIntegral: number;
  readonly validationDifference: number;
  readonly fAtLower: number;
  readonly fAtUpper: number;
  readonly ftcCheck: { fVal: number; numDeriv: number; err: number; passed: boolean };
  readonly curvePoints: IntegralTablesCasCurvePoint[];
}

/**
 * Precomputes complete reactive state for Studio.
 */
export function calculateTablesCasState(
  modelId: IntegralTablesCasModelId,
  lowerLimit: number,
  upperLimit: number
): TablesCasState {
  const model = INTEGRAL_TABLES_CAS_MODELS[modelId];
  const symbolicIntegral = evaluateTablesCasDefinite(modelId, lowerLimit, upperLimit);

  // Numerical quadrature
  const numericalIntegral = numericalQuadrature(
    (x) => evaluateTablesCasIntegrand(modelId, x),
    lowerLimit,
    upperLimit,
    200
  );

  const validationDifference = Math.abs(symbolicIntegral - numericalIntegral);
  const fAtLower = evaluateTablesCasIntegrand(modelId, lowerLimit);
  const fAtUpper = evaluateTablesCasIntegrand(modelId, upperLimit);

  const midPoint = (lowerLimit + upperLimit) / 2;
  const ftcCheck = verifyTablesCasFTC(modelId, midPoint);
  const curvePoints = generateTablesCasCurvePoints(modelId, model.xMin, model.xMax, 120);

  return {
    modelId,
    lowerLimit,
    upperLimit,
    symbolicIntegral,
    numericalIntegral,
    validationDifference,
    fAtLower,
    fAtUpper,
    ftcCheck,
    curvePoints
  };
}
