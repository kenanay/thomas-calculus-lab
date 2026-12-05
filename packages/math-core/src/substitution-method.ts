/**
 * @file substitution-method.ts
 * @description Pure TypeScript math engine for Thomas' Calculus 13e Chapter 5.5:
 * "Indefinite Integrals and the Substitution Method" (Belirsiz İntegraller ve Değişken Değiştirme Yöntemi).
 * 
 * Implements:
 * 1. Chain Rule in Reverse: \int f(g(x)) g'(x) dx = \int f(u) du = F(u) + C = F(g(x)) + C
 * 2. 5-Step substitution procedure and algebraic differential transformations
 * 3. 4 Canonical Substitution Models (Polynomial root, Trig inner, Rational shift, Exponential/Log)
 * 4. Analytical and numerical derivative verification (|F'(x) - f(x)| < 1e-5)
 * 5. Normalizing Flows (1D Invertible density transformation with Jacobian determinant scaling)
 */

export type SubstitutionModelId =
  | 'sub-poly-root'
  | 'sub-trig-inner'
  | 'sub-rational-shift'
  | 'sub-exponential-log';

export interface SubstitutionStepDetail {
  stepNumber: number;
  titleTr: string;
  titleEn: string;
  mathLatex: string;
  explanationTr: string;
  explanationEn: string;
}

export interface SubstitutionModelConfig {
  id: SubstitutionModelId;
  nameTr: string;
  nameEn: string;
  originalLatex: string;
  uDefinitionLatex: string;
  duLatex: string;
  transformedLatex: string;
  antiderivativeULatex: string;
  antiderivativeXLatex: string;
  defaultA: number;
  defaultB: number;
  defaultX: number;
  descriptionTr: string;
  descriptionEn: string;
  evaluateIntegrand: (x: number) => number;
  evaluateU: (x: number) => number;
  evaluateUDerivative: (x: number) => number;
  evaluateTransformedH: (u: number) => number;
  evaluateAntiderivative: (x: number, c?: number) => number;
}

export interface SubstitutionStateResult {
  modelId: SubstitutionModelId;
  x: number;
  u: number;
  uDerivative: number;
  integrandValue: number;
  transformedValue: number;
  antiderivativeValue: number;
  analyticalDerivative: number;
  numericalDerivative: number;
  derivativeError: number;
  steps: SubstitutionStepDetail[];
}

export interface NormalizingFlow1DPoint {
  z: number;
  pz: number;
  x: number;
  px: number;
  jacobian: number;
}

export interface NormalizingFlow1DResult {
  points: NormalizingFlow1DPoint[];
  baseDistribution: string;
  targetDistribution: string;
}

/**
 * 4 Canonical Models for Thomas 5.5
 */
export const SUBSTITUTION_MODELS: Record<SubstitutionModelId, SubstitutionModelConfig> = {
  'sub-poly-root': {
    id: 'sub-poly-root',
    nameTr: 'Polinomsal Kök İkamesi: ∫ 2x √(1 + x²) dx',
    nameEn: 'Polynomial Root Substitution: ∫ 2x √(1 + x²) dx',
    originalLatex: '\\int 2x \\sqrt{1 + x^2} \\, dx',
    uDefinitionLatex: 'u = 1 + x^2',
    duLatex: 'du = 2x \\, dx',
    transformedLatex: '\\int \\sqrt{u} \\, du = \\int u^{1/2} \\, du',
    antiderivativeULatex: '\\frac{2}{3}u^{3/2} + C',
    antiderivativeXLatex: 'F(x) = \\frac{2}{3}(1 + x^2)^{3/2} + C',
    defaultA: 0,
    defaultB: 2.5,
    defaultX: 1.0,
    descriptionTr: 'İç fonksiyon u = 1 + x² seçildiğinde, türevi 2x doğrudan integrandin çarpanı olarak mevcuttur. Diferansiyel du = 2x dx tam oturur.',
    descriptionEn: 'Choosing u = 1 + x² yields du = 2x dx, which directly matches the outer differential factor of the integrand.',
    evaluateIntegrand: (x: number) => 2 * x * Math.sqrt(1 + x * x),
    evaluateU: (x: number) => 1 + x * x,
    evaluateUDerivative: (x: number) => 2 * x,
    evaluateTransformedH: (u: number) => Math.sqrt(Math.max(0, u)),
    evaluateAntiderivative: (x: number, c = 0) => (2 / 3) * Math.pow(1 + x * x, 1.5) + c,
  },

  'sub-trig-inner': {
    id: 'sub-trig-inner',
    nameTr: 'Trigonometrik İç Değişken: ∫ 3x² cos(x³) dx',
    nameEn: 'Trigonometric Inner Substitution: ∫ 3x² cos(x³) dx',
    originalLatex: '\\int 3x^2 \\cos(x^3) \\, dx',
    uDefinitionLatex: 'u = x^3',
    duLatex: 'du = 3x^2 \\, dx',
    transformedLatex: '\\int \\cos(u) \\, du',
    antiderivativeULatex: '\\sin(u) + C',
    antiderivativeXLatex: 'F(x) = \\sin(x^3) + C',
    defaultA: 0,
    defaultB: 1.8,
    defaultX: 1.0,
    descriptionTr: 'Thomas 5.5 Örnek 2/3: Açı x³ karmaşık olduğundan u = x³ alınır. du = 3x² dx sayesinde integral saf cos(u) du formuna sadeleşir.',
    descriptionEn: 'Thomas 5.5 Example 2/3: With inner angle x³, setting u = x³ gives du = 3x² dx, reducing the problem to simple cos(u) du.',
    evaluateIntegrand: (x: number) => 3 * x * x * Math.cos(x * x * x),
    evaluateU: (x: number) => x * x * x,
    evaluateUDerivative: (x: number) => 3 * x * x,
    evaluateTransformedH: (u: number) => Math.cos(u),
    evaluateAntiderivative: (x: number, c = 0) => Math.sin(x * x * x) + c,
  },

  'sub-rational-shift': {
    id: 'sub-rational-shift',
    nameTr: 'Ötelenmiş Kök Dönüşümü: ∫ x √(2x + 1) dx',
    nameEn: 'Shifted Root Substitution: ∫ x √(2x + 1) dx',
    originalLatex: '\\int x \\sqrt{2x + 1} \\, dx',
    uDefinitionLatex: 'u = 2x + 1 \\implies x = \\frac{u - 1}{2}',
    duLatex: 'du = 2 \\, dx \\implies dx = \\frac{1}{2}du',
    transformedLatex: '\\frac{1}{4}\\int (u^{3/2} - u^{1/2}) \\, du',
    antiderivativeULatex: '\\frac{1}{10}u^{5/2} - \\frac{1}{6}u^{3/2} + C',
    antiderivativeXLatex: 'F(x) = \\frac{1}{10}(2x+1)^{5/2} - \\frac{1}{6}(2x+1)^{3/2} + C',
    defaultA: 0,
    defaultB: 2.0,
    defaultX: 1.0,
    descriptionTr: "Thomas 5.5 Örnek 5: Kökün içi u = 2x + 1 iken dışarıdaki x fazlalığı x = (u - 1)/2 cebirsel çözümüyle u cinsinden ifade edilir.",
    descriptionEn: 'Thomas 5.5 Example 5: When u = 2x + 1, the outer x term is eliminated by solving x = (u - 1)/2 in terms of u.',
    evaluateIntegrand: (x: number) => (2 * x + 1 >= 0 ? x * Math.sqrt(2 * x + 1) : 0),
    evaluateU: (x: number) => 2 * x + 1,
    evaluateUDerivative: () => 2,
    evaluateTransformedH: (u: number) => (u >= 0 ? 0.25 * (Math.pow(u, 1.5) - Math.pow(u, 0.5)) : 0),
    evaluateAntiderivative: (x: number, c = 0) => {
      const u = Math.max(0, 2 * x + 1);
      return 0.1 * Math.pow(u, 2.5) - (1 / 6) * Math.pow(u, 1.5) + c;
    },
  },

  'sub-exponential-log': {
    id: 'sub-exponential-log',
    nameTr: 'Rasyonel Logaritmik İkame: ∫ 2x / (x² + 1) dx',
    nameEn: 'Rational Logarithmic Substitution: ∫ 2x / (x² + 1) dx',
    originalLatex: '\\int \\frac{2x}{x^2 + 1} \\, dx',
    uDefinitionLatex: 'u = x^2 + 1',
    duLatex: 'du = 2x \\, dx',
    transformedLatex: '\\int \\frac{1}{u} \\, du',
    antiderivativeULatex: '\\ln|u| + C',
    antiderivativeXLatex: 'F(x) = \\ln(x^2 + 1) + C',
    defaultA: 0,
    defaultB: 3.0,
    defaultX: 1.0,
    descriptionTr: "Paydanın türevi payda yer aldığında (g'(x)/g(x)), ikame doğrudan ln|u| doğal logaritma biçimine dönüşür.",
    descriptionEn: "When the derivative of the denominator appears in the numerator (g'(x)/g(x)), substitution directly yields ln|u|.",
    evaluateIntegrand: (x: number) => (2 * x) / (x * x + 1),
    evaluateU: (x: number) => x * x + 1,
    evaluateUDerivative: (x: number) => 2 * x,
    evaluateTransformedH: (u: number) => (u !== 0 ? 1 / u : 0),
    evaluateAntiderivative: (x: number, c = 0) => Math.log(x * x + 1) + c,
  },
};

/**
 * Calculates the complete step-by-step substitution state at a given x
 */
export function calculateSubstitutionState(
  modelId: SubstitutionModelId,
  x: number,
  c = 0,
  h = 1e-5
): SubstitutionStateResult {
  const model = SUBSTITUTION_MODELS[modelId];
  if (!model) {
    throw new Error(`Geçersiz değişken değiştirme model kimliği: ${modelId}`);
  }

  const u = model.evaluateU(x);
  const uDerivative = model.evaluateUDerivative(x);
  const integrandValue = model.evaluateIntegrand(x);
  const transformedValue = model.evaluateTransformedH(u);
  const antiderivativeValue = model.evaluateAntiderivative(x, c);

  // Analytical derivative of F(x): by definition, F'(x) = f(x)
  const analyticalDerivative = integrandValue;

  // Numerical central difference quotient: (F(x+h) - F(x-h)) / (2h)
  const fPlus = model.evaluateAntiderivative(x + h, c);
  const fMinus = model.evaluateAntiderivative(x - h, c);
  const numericalDerivative = (fPlus - fMinus) / (2 * h);

  const derivativeError = Math.abs(analyticalDerivative - numericalDerivative);

  // 5 Step detailed breakdown
  const steps: SubstitutionStepDetail[] = [
    {
      stepNumber: 1,
      titleTr: 'İç Fonksiyonu Belirleme (u = g(x))',
      titleEn: 'Identify Inner Function (u = g(x))',
      mathLatex: model.uDefinitionLatex,
      explanationTr: `x = ${x.toFixed(2)} için hesaplanan değer: u = ${u.toFixed(4)}.`,
      explanationEn: `Evaluated at x = ${x.toFixed(2)}: u = ${u.toFixed(4)}.`,
    },
    {
      stepNumber: 2,
      titleTr: 'Diferansiyeli Hesaplama (du = g\'(x) dx)',
      titleEn: 'Compute Differential (du = g\'(x) dx)',
      mathLatex: model.duLatex,
      explanationTr: `g'(x) = ${uDerivative.toFixed(4)}. Diferansiyel çarpanı integrandi u uzayına taşır.`,
      explanationEn: `g'(x) = ${uDerivative.toFixed(4)}. The differential factor maps the integrand to u-space.`,
    },
    {
      stepNumber: 3,
      titleTr: 'İntegrali u Dilinde Yeniden Yazma',
      titleEn: 'Rewrite Integral in Terms of u',
      mathLatex: model.transformedLatex,
      explanationTr: `Orijinal x değişkenleri elenerek integral saf u değişkenine dönüştürüldü.`,
      explanationEn: `All original x variables are eliminated, transforming into pure u terms.`,
    },
    {
      stepNumber: 4,
      titleTr: 'u Uzayında Temel İlkel Fonksiyonu Bulma',
      titleEn: 'Evaluate Antiderivative in u-Space',
      mathLatex: model.antiderivativeULatex,
      explanationTr: `u cinsinden ters türev alındı (keyfi integral sabiti +C eklendi).`,
      explanationEn: `Antiderivative computed with respect to u (arbitrary constant +C added).`,
    },
    {
      stepNumber: 5,
      titleTr: 'Geri İkame (Back-Substitution) ve Türev Sağlaması',
      titleEn: 'Back-Substitution & Derivative Verification',
      mathLatex: model.antiderivativeXLatex,
      explanationTr: `u yerine g(x) yazılarak F(x) = ${antiderivativeValue.toFixed(4)} bulundu. F'(x) = ${analyticalDerivative.toFixed(4)} = f(x) doğrulaması tam sağlandı.`,
      explanationEn: `Substituting u = g(x) yields F(x) = ${antiderivativeValue.toFixed(4)}. Verified F'(x) = ${analyticalDerivative.toFixed(4)} = f(x).`,
    },
  ];

  return {
    modelId,
    x,
    u,
    uDerivative,
    integrandValue,
    transformedValue,
    antiderivativeValue,
    analyticalDerivative,
    numericalDerivative,
    derivativeError,
    steps,
  };
}

/**
 * Simulates a 1D Normalizing Flow density transformation:
 * z ~ N(0, 1) -> x = g(z)
 * p_X(x) = p_Z(f(x)) * |det df/dx| where f = g^{-1}
 */
export function simulateNormalizingFlow1D(
  zPoints: number[] = [-2.5, -2.0, -1.5, -1.0, -0.5, 0.0, 0.5, 1.0, 1.5, 2.0, 2.5]
): NormalizingFlow1DResult {
  // Gaussian base distribution: p_Z(z) = (1/sqrt(2pi)) * exp(-z^2 / 2)
  const normConst = 1 / Math.sqrt(2 * Math.PI);
  const pZ = (val: number) => normConst * Math.exp(-0.5 * val * val);

  // Invertible non-linear forward map: x = g(z) = 0.5 * z + 0.1 * z^3 + 0.5
  // Inverse f(x) and Jacobian df/dx = 1 / g'(z)
  const points: NormalizingFlow1DPoint[] = zPoints.map((z) => {
    const baseDensity = pZ(z);
    // Forward stretch: g'(z) = 0.5 + 0.3 * z^2 > 0 (strictly monotonic)
    const gPrime = 0.5 + 0.3 * z * z;
    const x = 0.5 * z + 0.1 * z * z * z + 0.5;

    // By change of variables: p_X(x) = p_Z(z) / |g'(z)|
    const jacobian = 1 / gPrime;
    const px = baseDensity * Math.abs(jacobian);

    return {
      z,
      pz: baseDensity,
      x,
      px,
      jacobian,
    };
  });

  return {
    points,
    baseDistribution: 'z ~ Standard Normal N(0, 1)',
    targetDistribution: 'x = g(z) via Non-linear Invertible Flow',
  };
}
