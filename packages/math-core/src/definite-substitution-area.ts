/**
 * @file definite-substitution-area.ts
 * @description Pure TypeScript mathematical engine for Thomas' Calculus 13e Chapter 5.6:
 * "Definite Integral Substitutions and the Area Between Curves" (s. 347–356).
 *
 * Core mathematical competencies:
 * 1. Substitution in Definite Integrals:
 *    \int_a^b f(g(x)) g'(x) dx = \int_{g(a)}^{g(b)} f(u) du
 *    Demonstrates transformation of integration bounds [a, b] -> [u(a), u(b)] without back-substitution.
 * 2. Symmetry in Integrals:
 *    - Even function on [-a, a]: \int_{-a}^a f(x) dx = 2 \int_0^a f(x) dx
 *    - Odd function on [-a, a]: \int_{-a}^a f(x) dx = 0
 * 3. Area Between Curves:
 *    - A = \int_a^b [f(x) - g(x)] dx where f(x) >= g(x)
 *    - Intersecting curves split at roots: \int_a^b |f(x) - g(x)| dx
 *    - Horizontal slices (dy-integration): \int_c^d [f_{right}(y) - f_{left}(y)] dy
 * 4. AI & Computer Science Bridge:
 *    - Comparing continuous models: Total Variation distance TV(P, Q) = (1/2) \int |p(x) - q(x)| dx
 *    - Wasserstein-1 (Earth Mover's Distance) as area between cumulative distributions \int |F_P(x) - F_Q(x)| dx
 */

export type DefiniteAreaModelId =
  | 'def-sub-limits'
  | 'area-two-curves'
  | 'area-intersecting-split'
  | 'area-dy-integration';

export interface CurvePoint2D {
  x: number;
  y: number;
}

export interface DefiniteAreaModel {
  id: DefiniteAreaModelId;
  nameTr: string;
  nameEn: string;
  category: 'substitution' | 'area-dx' | 'area-split' | 'area-dy';
  formulaLatex: string;
  descriptionTr: string;
  descriptionEn: string;
  defaultA: number;
  defaultB: number;
  // Primary curve f(x) or f(y)
  evaluateF: (val: number) => number;
  // Secondary curve g(x) or g(y) (0 if single substitution curve)
  evaluateG: (val: number) => number;
  // Substitution function u = g(x) if applicable
  evaluateU?: (x: number) => number;
  // Transformed integrand h(u) if applicable
  evaluateTransformedH?: (u: number) => number;
  // Analytical exact area on [defaultA, defaultB]
  exactArea: number;
  intersectionPoints?: number[];
  isYIntegration?: boolean;
}

export interface DefiniteAreaCalculationResult {
  modelId: DefiniteAreaModelId;
  a: number;
  b: number;
  uA?: number;
  uB?: number;
  exactArea: number;
  numericalArea: number;
  areaError: number;
  // Trapezoidal / Simpson sampling for visual rendering
  samplesF: CurvePoint2D[];
  samplesG: CurvePoint2D[];
  // Transformed samples in u-space for substitution models
  samplesU?: CurvePoint2D[];
  intersectionPoints: number[];
  isSymmetricEven?: boolean;
  isSymmetricOdd?: boolean;
}

export interface DistributionDistanceResult {
  tvDistance: number; // Total Variation = 0.5 * \int |p(x) - q(x)| dx
  wasserstein1Distance: number; // \int |F_P(x) - F_Q(x)| dx
  samplesP: CurvePoint2D[];
  samplesQ: CurvePoint2D[];
  samplesCdfP: CurvePoint2D[];
  samplesCdfQ: CurvePoint2D[];
}

export const DEFINITE_AREA_MODELS: Record<DefiniteAreaModelId, DefiniteAreaModel> = {
  'def-sub-limits': {
    id: 'def-sub-limits',
    nameTr: 'Belirli İntegralde Sınır Dönüşümü: ∫₀¹ x √(1 + x²) dx',
    nameEn: 'Definite Substitution with Bounds: ∫₀¹ x √(1 + x²) dx',
    category: 'substitution',
    formulaLatex: '\\int_0^1 x \\sqrt{1 + x^2} \\, dx = \\frac{1}{2} \\int_1^2 \\sqrt{u} \\, du',
    descriptionTr:
      'Thomas 5.6 Teorem 6: u = 1 + x² ikamesinde alt sınır u(0) = 1, üst sınır u(1) = 2 olur. Orijinal x değişkenine geri dönmeden doğrudan u uzayında (2√2 - 1)/3 ≈ 0.609476 hesaplanır.',
    descriptionEn:
      'Thomas 5.6 Theorem 6: Setting u = 1 + x² converts limits to u(0) = 1 and u(1) = 2. Evaluating directly in u-space yields (2√2 - 1)/3 ≈ 0.609476 without back-substitution.',
    defaultA: 0.0,
    defaultB: 1.0,
    evaluateF: (x: number) => x * Math.sqrt(1 + x * x),
    evaluateG: () => 0,
    evaluateU: (x: number) => 1 + x * x,
    evaluateTransformedH: (u: number) => 0.5 * Math.sqrt(Math.max(0, u)),
    exactArea: (2 * Math.SQRT2 - 1) / 3, // ≈ 0.6094757
  },

  'area-two-curves': {
    id: 'area-two-curves',
    nameTr: 'İki Eğri Arasındaki Alan: y = 2 - x² ve y = -x',
    nameEn: 'Area Between Two Curves: y = 2 - x² and y = -x',
    category: 'area-dx',
    formulaLatex: 'A = \\int_{-1}^2 [(2 - x^2) - (-x)] \\, dx = \\frac{9}{2} = 4.5',
    descriptionTr:
      'Thomas 5.6 Örnek 5: Parabol y = 2 - x² ile doğru y = -x, x = -1 ve x = 2 noktalarında kesişir. [-1, 2] aralığında parabol daima üstte kaldığından integral farkı 4.5 verir.',
    descriptionEn:
      'Thomas 5.6 Example 5: The parabola y = 2 - x² and line y = -x intersect at x = -1 and x = 2. The upper curve minus lower curve integral evaluates to exactly 4.5.',
    defaultA: -1.0,
    defaultB: 2.0,
    evaluateF: (x: number) => 2 - x * x, // Upper curve
    evaluateG: (x: number) => -x,        // Lower curve
    exactArea: 4.5,
    intersectionPoints: [-1.0, 2.0],
  },

  'area-intersecting-split': {
    id: 'area-intersecting-split',
    nameTr: 'Kesişen Eğrilerde Parçalı Alan: y = sin(x) ve y = cos(x) [0, π/2]',
    nameEn: 'Intersecting Curves Split: y = sin(x) and y = cos(x) [0, π/2]',
    category: 'area-split',
    formulaLatex: 'A = \\int_0^{\\pi/4} (\\cos x - \\sin x) dx + \\int_{\\pi/4}^{\\pi/2} (\\sin x - \\cos x) dx = 2(\\sqrt{2}-1)',
    descriptionTr:
      'Thomas 5.6 Örnek 6: x = π/4 noktasında eğriler birbirini keserek üst/alt rollerini değiştirir. Toplam alan mutlak fark entegrasyonuyla 2(√2 - 1) ≈ 0.828427 olarak iki parçada toplanır.',
    descriptionEn:
      'Thomas 5.6 Example 6: Curves cross at x = π/4, swapping upper/lower positions. The total area is partitioned into two regions summing to 2(√2 - 1) ≈ 0.828427.',
    defaultA: 0.0,
    defaultB: Math.PI / 2,
    evaluateF: (x: number) => Math.sin(x),
    evaluateG: (x: number) => Math.cos(x),
    exactArea: 2 * (Math.SQRT2 - 1), // ≈ 0.8284271
    intersectionPoints: [Math.PI / 4],
  },

  'area-dy-integration': {
    id: 'area-dy-integration',
    nameTr: 'y Eksenine Göre Entegrasyon: x = y + 2 ve x = y²',
    nameEn: 'Integrating with Respect to y: x = y + 2 and x = y²',
    category: 'area-dy',
    formulaLatex: 'A = \\int_{-1}^2 [(y + 2) - y^2] \\, dy = \\frac{9}{2} = 4.5',
    descriptionTr:
      'Thomas 5.6 Örnek 7: x = y² parabolü ile x = y + 2 doğrusu y = -1 ve y = 2 noktalarında kesişir. Yatay dilimlerle (dy) hesaplamak iki parçalı x-entegrasyonunu tek bir zarif integrale dönüştürür.',
    descriptionEn:
      'Thomas 5.6 Example 7: Integrating horizontal strips (dy) between x = y + 2 and x = y² simplifies two piecewise x-integrals into a single unified integral evaluating to 4.5.',
    defaultA: -1.0,
    defaultB: 2.0,
    evaluateF: (y: number) => y + 2, // Right curve x_right
    evaluateG: (y: number) => y * y, // Left curve x_left
    exactArea: 4.5,
    intersectionPoints: [-1.0, 2.0],
    isYIntegration: true,
  },
};

/**
 * High-accuracy composite Simpson's rule for numerical integration:
 * \int_a^b h(x) dx \approx \frac{s}{3} [h(x_0) + 4\sum_{odd} h(x_i) + 2\sum_{even} h(x_i) + h(x_n)]
 */
export function numericalIntegrate(
  func: (t: number) => number,
  a: number,
  b: number,
  n = 100
): number {
  if (Math.abs(b - a) < 1e-12) return 0;
  // Ensure even number of subdivisions for Simpson's rule
  const steps = n % 2 === 0 ? n : n + 1;
  const h = (b - a) / steps;
  let sum = func(a) + func(b);

  for (let i = 1; i < steps; i++) {
    const t = a + i * h;
    const factor = i % 2 === 0 ? 2 : 4;
    sum += factor * func(t);
  }

  return (h / 3) * sum;
}

/**
 * Evaluates the complete definite substitution and area state for a given model on [a, b].
 */
export function calculateDefiniteAreaState(
  modelId: DefiniteAreaModelId,
  userA?: number,
  userB?: number,
  samplePoints = 80
): DefiniteAreaCalculationResult {
  const model = DEFINITE_AREA_MODELS[modelId];
  if (!model) {
    throw new Error(`Geçersiz model kimliği: ${modelId}`);
  }

  const a = userA !== undefined ? userA : model.defaultA;
  const b = userB !== undefined ? userB : model.defaultB;
  const minLim = Math.min(a, b);
  const maxLim = Math.max(a, b);

  let uA: number | undefined;
  let uB: number | undefined;

  if (model.evaluateU) {
    uA = model.evaluateU(a);
    uB = model.evaluateU(b);
  }

  // Curve sampling
  const samplesF: CurvePoint2D[] = [];
  const samplesG: CurvePoint2D[] = [];
  const samplesU: CurvePoint2D[] = [];

  const step = (maxLim - minLim) / samplePoints;
  for (let i = 0; i <= samplePoints; i++) {
    const t = minLim + i * step;
    samplesF.push({ x: t, y: model.evaluateF(t) });
    samplesG.push({ x: t, y: model.evaluateG(t) });
  }

  // If substitution model, sample transformed curve h(u) on [min(uA, uB), max(uA, uB)]
  if (model.evaluateTransformedH && uA !== undefined && uB !== undefined) {
    const minU = Math.min(uA, uB);
    const maxU = Math.max(uA, uB);
    const stepU = (maxU - minU) / samplePoints || 1;
    for (let i = 0; i <= samplePoints; i++) {
      const u = minU + i * stepU;
      samplesU.push({ x: u, y: model.evaluateTransformedH(u) });
    }
  }

  // Calculate numerical area depending on category
  let numericalArea = 0;
  if (model.category === 'substitution') {
    // \int_a^b f(x) dx
    numericalArea = numericalIntegrate(model.evaluateF, minLim, maxLim, 120);
  } else if (model.category === 'area-dx' || model.category === 'area-dy') {
    // Upper minus lower or right minus left: (f - g)
    numericalArea = numericalIntegrate(
      (t) => model.evaluateF(t) - model.evaluateG(t),
      minLim,
      maxLim,
      120
    );
  } else if (model.category === 'area-split') {
    // Absolute difference |f(x) - g(x)|
    numericalArea = numericalIntegrate(
      (t) => Math.abs(model.evaluateF(t) - model.evaluateG(t)),
      minLim,
      maxLim,
      160
    );
  }

  const exactArea =
    a === model.defaultA && b === model.defaultB ? model.exactArea : numericalArea;
  const areaError = Math.abs(numericalArea - exactArea);

  // Symmetry checks on [-L, +L]
  let isSymmetricEven = false;
  let isSymmetricOdd = false;
  if (Math.abs(minLim + maxLim) < 1e-6 && maxLim > 0) {
    // Test points
    const testPt = maxLim / 2;
    const fPlus = model.evaluateF(testPt);
    const fMinus = model.evaluateF(-testPt);
    isSymmetricEven = Math.abs(fPlus - fMinus) < 1e-5;
    isSymmetricOdd = Math.abs(fPlus + fMinus) < 1e-5;
  }

  return {
    modelId,
    a,
    b,
    uA,
    uB,
    exactArea,
    numericalArea,
    areaError,
    samplesF,
    samplesG,
    samplesU: samplesU.length > 0 ? samplesU : undefined,
    intersectionPoints: model.intersectionPoints ?? [],
    isSymmetricEven,
    isSymmetricOdd,
  };
}

/**
 * Normal Gaussian PDF: N(mu, sigma^2)
 */
function gaussianPdf(x: number, mu: number, sigma: number): number {
  const norm = 1 / (sigma * Math.sqrt(2 * Math.PI));
  const diff = (x - mu) / sigma;
  return norm * Math.exp(-0.5 * diff * diff);
}

/**
 * Standard Normal CDF approximation (Abramowitz & Stegun 7.1.26):
 */
function gaussianCdf(x: number, mu: number, sigma: number): number {
  const z = (x - mu) / sigma;
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989422804014327 * Math.exp((-z * z) / 2);
  const prob =
    d *
    t *
    (0.31938153 +
      t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z > 0 ? 1 - prob : prob;
}

/**
 * Simulates Continuous Model Comparison in Generative AI (GANs / Distribution Alignment):
 * Computes the Area between density curves p(x) ~ N(muP, sigmaP^2) and q(x) ~ N(muQ, sigmaQ^2).
 *
 * 1. Total Variation Distance: TV(P, Q) = 0.5 * \int |p(x) - q(x)| dx = (Area Between Curves) / 2
 * 2. Wasserstein-1 Distance: W_1(P, Q) = \int |F_P(x) - F_Q(x)| dx = Area Between CDFs
 */
export function simulateModelDistributionComparison(
  muP = 0.0,
  sigmaP = 1.0,
  muQ = 1.2,
  sigmaQ = 1.0,
  range = 4.0,
  sampleCount = 100
): DistributionDistanceResult {
  const xMin = Math.min(muP, muQ) - range;
  const xMax = Math.max(muP, muQ) + range;
  const step = (xMax - xMin) / sampleCount;

  const samplesP: CurvePoint2D[] = [];
  const samplesQ: CurvePoint2D[] = [];
  const samplesCdfP: CurvePoint2D[] = [];
  const samplesCdfQ: CurvePoint2D[] = [];

  for (let i = 0; i <= sampleCount; i++) {
    const x = xMin + i * step;
    const pVal = gaussianPdf(x, muP, sigmaP);
    const qVal = gaussianPdf(x, muQ, sigmaQ);
    const cdfPVal = gaussianCdf(x, muP, sigmaP);
    const cdfQVal = gaussianCdf(x, muQ, sigmaQ);

    samplesP.push({ x, y: pVal });
    samplesQ.push({ x, y: qVal });
    samplesCdfP.push({ x, y: cdfPVal });
    samplesCdfQ.push({ x, y: cdfQVal });
  }

  // Integrate |p(x) - q(x)| dx over [xMin, xMax]
  const areaBetweenPdfs = numericalIntegrate(
    (x) => Math.abs(gaussianPdf(x, muP, sigmaP) - gaussianPdf(x, muQ, sigmaQ)),
    xMin,
    xMax,
    160
  );
  const tvDistance = 0.5 * areaBetweenPdfs;

  // Integrate |F_P(x) - F_Q(x)| dx over [xMin, xMax]
  const wasserstein1Distance = numericalIntegrate(
    (x) => Math.abs(gaussianCdf(x, muP, sigmaP) - gaussianCdf(x, muQ, sigmaQ)),
    xMin,
    xMax,
    160
  );

  return {
    tvDistance,
    wasserstein1Distance,
    samplesP,
    samplesQ,
    samplesCdfP,
    samplesCdfQ,
  };
}
