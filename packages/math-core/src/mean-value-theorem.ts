/**
 * Pure TypeScript Math Engine for Thomas' Calculus 13e Chapter 4.2
 * The Mean Value Theorem (Ortalama Değer Teoremi)
 *
 * Core Concepts:
 * 1. Rolle's Theorem (Teorem 3):
 *    If f is continuous on [a, b], differentiable on (a, b), and f(a) = f(b),
 *    then there is at least one point c in (a, b) where f'(c) = 0.
 * 2. The Mean Value Theorem (Teorem 4 - MVT):
 *    If f is continuous on [a, b] and differentiable on (a, b),
 *    then there is at least one point c in (a, b) where:
 *      f'(c) = [f(b) - f(a)] / (b - a) = m_secant
 *    Geometrically: The tangent line at c is parallel to the secant line
 *    connecting (a, f(a)) and (b, f(b)).
 * 3. Physical Interpretation:
 *    Average velocity over [a, b] equals instantaneous velocity at some time c.
 *    (Section Control / Speed Enforcement Radars).
 * 4. Corollaries:
 *    - f'(x) = 0 on (a, b) => f is constant.
 *    - f'(x) = g'(x) on (a, b) => f(x) = g(x) + C.
 *    - f'(x) > 0 => strictly increasing; f'(x) < 0 => strictly decreasing.
 *
 * AI & Optimization Bridge:
 * - Lipschitz Continuity: |f(x) - f(y)| <= L |x - y| via MVT.
 * - Descent Lemma: Gradient Descent converges when learning rate eta <= 1/L.
 */

import type { MathResult, Point2D } from './index';

export type MVTModelId =
  | 'parabola'
  | 'cubic-rolle'
  | 'square-root'
  | 'sine-wave'
  | 'absolute-corner';

export type MVTModelMeta = Readonly<{
  id: MVTModelId;
  nameTr: string;
  nameEn: string;
  formulaLatex: string;
  derivativeLatex: string;
  defaultA: number;
  defaultB: number;
  allowedMinA: number;
  allowedMaxB: number;
  step: number;
}>;

export const MVT_MODELS: readonly MVTModelMeta[] = [
  {
    id: 'parabola',
    nameTr: 'Parabol: f(x) = x²',
    nameEn: 'Parabola: f(x) = x²',
    formulaLatex: 'f(x) = x^2',
    derivativeLatex: "f'(x) = 2x",
    defaultA: 0.0,
    defaultB: 2.0,
    allowedMinA: -3.0,
    allowedMaxB: 4.0,
    step: 0.1
  },
  {
    id: 'cubic-rolle',
    nameTr: 'Rolle Kübiği: f(x) = x³ - 3x',
    nameEn: 'Rolle Cubic: f(x) = x³ - 3x',
    formulaLatex: 'f(x) = x^3 - 3x',
    derivativeLatex: "f'(x) = 3x^2 - 3",
    defaultA: -1.732, // -sqrt(3)
    defaultB: 1.732,  // sqrt(3)
    allowedMinA: -3.0,
    allowedMaxB: 3.0,
    step: 0.05
  },
  {
    id: 'square-root',
    nameTr: 'Karekök: f(x) = √x',
    nameEn: 'Square Root: f(x) = √x',
    formulaLatex: 'f(x) = \\sqrt{x}',
    derivativeLatex: "f'(x) = \\frac{1}{2\\sqrt{x}}",
    defaultA: 1.0,
    defaultB: 4.0,
    allowedMinA: 0.1,
    allowedMaxB: 9.0,
    step: 0.1
  },
  {
    id: 'sine-wave',
    nameTr: 'Sinüzoid: f(x) = sin(x)',
    nameEn: 'Sinusoid: f(x) = sin(x)',
    formulaLatex: 'f(x) = \\sin(x)',
    derivativeLatex: "f'(x) = \\cos(x)",
    defaultA: 0.0,
    defaultB: 3.1416, // pi
    allowedMinA: -3.14,
    allowedMaxB: 6.28,
    step: 0.05
  },
  {
    id: 'absolute-corner',
    nameTr: 'Mutlak Değer: f(x) = |x| (Köşe Karşıt-Örneği)',
    nameEn: 'Absolute Value: f(x) = |x| (Corner Non-Example)',
    formulaLatex: 'f(x) = |x|',
    derivativeLatex: "f'(x) = \\operatorname{sgn}(x) \\; (x \\neq 0)",
    defaultA: -1.0,
    defaultB: 2.0,
    allowedMinA: -3.0,
    allowedMaxB: 3.0,
    step: 0.1
  }
];

export function getMVTModelMeta(modelId: MVTModelId): MVTModelMeta {
  const found = MVT_MODELS.find((m) => m.id === modelId);
  if (!found) throw new Error(`Unknown model: ${modelId}`);
  return found;
}

export type MVTCandidatePoint = Readonly<{
  c: number;
  fOfC: number;
  derivativeAtC: number;
  tangentLine: Readonly<{
    slope: number;
    intercept: number;
  }>;
}>;

export type MVTEvaluationResult = Readonly<{
  modelId: MVTModelId;
  intervalA: number;
  intervalB: number;
  fOfA: number;
  fOfB: number;
  secantSlope: number;
  secantIntercept: number;
  isContinuous: boolean;
  isDifferentiableOnInterior: boolean;
  mvtApplies: boolean;
  isRolleCondition: boolean;
  interiorPointsC: readonly MVTCandidatePoint[];
  curvePoints: readonly Point2D[];
  explanationTr: string;
  explanationEn: string;
}>;

export type LipschitzSimulationResult = Readonly<{
  lipschitzConstantL: number;
  learningRateEta: number;
  maxStepAllowed: number;
  isConvergent: boolean;
  stepStatusTr: string;
  stepStatusEn: string;
  explanationTr: string;
  explanationEn: string;
}>;

/**
 * Evaluates function value and derivative for an MVT model.
 */
export function evaluateMVTFunctionAndDerivative(
  modelId: MVTModelId,
  x: number
): { y: number; derivative: number | null } {
  switch (modelId) {
    case 'parabola':
      return { y: x * x, derivative: 2 * x };
    case 'cubic-rolle':
      return { y: x * x * x - 3 * x, derivative: 3 * x * x - 3 };
    case 'square-root': {
      if (x < 0) return { y: NaN, derivative: null };
      if (x === 0) return { y: 0, derivative: null };
      return { y: Math.sqrt(x), derivative: 0.5 / Math.sqrt(x) };
    }
    case 'sine-wave':
      return { y: Math.sin(x), derivative: Math.cos(x) };
    case 'absolute-corner': {
      const y = Math.abs(x);
      if (Math.abs(x) < 1e-9) return { y: 0, derivative: null };
      return { y, derivative: x > 0 ? 1 : -1 };
    }
  }
}

/**
 * Finds all interior points c in (a, b) where f'(c) = secantSlope.
 */
export function findInteriorMVTPoints(
  modelId: MVTModelId,
  a: number,
  b: number,
  secantSlope: number
): readonly number[] {
  const points: number[] = [];

  switch (modelId) {
    case 'parabola': {
      // f'(c) = 2c = m_sec => c = m_sec / 2
      const c = secantSlope / 2;
      if (c > a + 1e-9 && c < b - 1e-9) {
        points.push(c);
      }
      break;
    }
    case 'cubic-rolle': {
      // f'(c) = 3c^2 - 3 = m_sec => c^2 = (m_sec + 3) / 3
      const rad = (secantSlope + 3) / 3;
      if (rad >= 0) {
        const root = Math.sqrt(rad);
        const c1 = -root;
        const c2 = root;
        if (c1 > a + 1e-9 && c1 < b - 1e-9) points.push(c1);
        if (c2 > a + 1e-9 && c2 < b - 1e-9 && Math.abs(c2 - c1) > 1e-6) points.push(c2);
      }
      break;
    }
    case 'square-root': {
      // f'(c) = 1 / (2*sqrt(c)) = m_sec => sqrt(c) = 1 / (2*m_sec) => c = (1 / (2*m_sec))^2
      if (secantSlope > 1e-9) {
        const c = Math.pow(1 / (2 * secantSlope), 2);
        if (c > a + 1e-9 && c < b - 1e-9) {
          points.push(c);
        }
      }
      break;
    }
    case 'sine-wave': {
      // f'(c) = cos(c) = m_sec
      if (Math.abs(secantSlope) <= 1.0) {
        const baseAngle = Math.acos(Math.max(-1, Math.min(1, secantSlope)));
        // Test periodic multiples
        const kMin = Math.floor((a - baseAngle) / (2 * Math.PI)) - 1;
        const kMax = Math.ceil((b + baseAngle) / (2 * Math.PI)) + 1;
        for (let k = kMin; k <= kMax; k++) {
          const r1 = baseAngle + 2 * Math.PI * k;
          const r2 = -baseAngle + 2 * Math.PI * k;
          if (r1 > a + 1e-9 && r1 < b - 1e-9) points.push(r1);
          if (r2 > a + 1e-9 && r2 < b - 1e-9 && Math.abs(r2 - r1) > 1e-6) points.push(r2);
        }
      }
      break;
    }
    case 'absolute-corner': {
      // f'(c) is 1 for c > 0, -1 for c < 0. No smooth solution if secantSlope != +/-1.
      if (Math.abs(secantSlope - 1) < 1e-6 && b > 0) {
        // Any point in (0, b) works if slope is 1
        points.push((Math.max(0, a) + b) / 2);
      } else if (Math.abs(secantSlope + 1) < 1e-6 && a < 0) {
        // Any point in (a, 0) works if slope is -1
        points.push((a + Math.min(0, b)) / 2);
      }
      break;
    }
  }

  return points.sort((p1, p2) => p1 - p2);
}

/**
 * Execute MVT analysis for model on [a, b].
 */
export function evaluateMeanValueTheorem(
  modelId: MVTModelId,
  intervalA: number,
  intervalB: number
): MathResult<MVTEvaluationResult> {
  if (intervalA >= intervalB) {
    return {
      ok: false,
      issues: [
        {
          code: 'DOMAIN',
          messageKey: 'mvt.invalidInterval',
          details: { intervalA, intervalB }
        }
      ]
    };
  }

  // Model domain checks
  if (modelId === 'square-root' && intervalA < 0) {
    return {
      ok: false,
      issues: [
        {
          code: 'DOMAIN',
          messageKey: 'mvt.squareRootNegativeDomain',
          details: { intervalA }
        }
      ]
    };
  }

  const evalA = evaluateMVTFunctionAndDerivative(modelId, intervalA);
  const evalB = evaluateMVTFunctionAndDerivative(modelId, intervalB);

  const fOfA = evalA.y;
  const fOfB = evalB.y;

  const deltaX = intervalB - intervalA;
  const deltaY = fOfB - fOfA;
  const secantSlope = deltaY / deltaX;

  // Differentiability check on interior (a, b)
  let isDifferentiableOnInterior = true;
  if (modelId === 'absolute-corner' && intervalA < 0 && 0 < intervalB) {
    isDifferentiableOnInterior = false; // Corner at x=0
  }

  const isContinuous = true; // All 5 models are continuous on their allowed domains
  const mvtApplies = isContinuous && isDifferentiableOnInterior;
  const isRolleCondition = mvtApplies && (Math.abs(deltaY) < 1e-2 || Math.abs(secantSlope) < 1e-2);
  const normalizedSecantSlope = isRolleCondition && Math.abs(secantSlope) < 1e-3 ? 0 : secantSlope;
  const normalizedIntercept = fOfA - normalizedSecantSlope * intervalA;

  // Find interior points c
  const rawPointsC = mvtApplies ? findInteriorMVTPoints(modelId, intervalA, intervalB, normalizedSecantSlope) : [];

  const interiorPointsC: MVTCandidatePoint[] = rawPointsC.map((c) => {
    const ptEval = evaluateMVTFunctionAndDerivative(modelId, c);
    const slope = ptEval.derivative ?? secantSlope;
    const intercept = ptEval.y - slope * c;
    return {
      c,
      fOfC: ptEval.y,
      derivativeAtC: slope,
      tangentLine: {
        slope,
        intercept
      }
    };
  });

  // Curve points on [intervalA, intervalB]
  const sampleCount = 80;
  const stepSize = deltaX / sampleCount;
  const curvePoints: Point2D[] = [];
  for (let i = 0; i <= sampleCount; i++) {
    const px = intervalA + i * stepSize;
    const py = evaluateMVTFunctionAndDerivative(modelId, px).y;
    curvePoints.push({ x: px, y: py });
  }

  const explanationTr = mvtApplies
    ? isRolleCondition
      ? `Rolle Teoremi Geçerli: [${intervalA.toFixed(2)}, ${intervalB.toFixed(2)}] üzerinde f(a)=f(b) olduğundan kiriş eğimi sıfırdır. ` +
        `Türevi sıfır olan ${interiorPointsC.length} adet yatay teğet noktası (c) bulundu.`
      : `Ortalama Değer Teoremi (MVT) Geçerli: [${intervalA.toFixed(2)}, ${intervalB.toFixed(2)}] üzerinde f sürekli ve (a, b)'de türevlenebilirdir. ` +
        `Kiriş eğimi m_sekant = ${normalizedSecantSlope.toFixed(4)}. Kirişe paralel teğete sahip ${interiorPointsC.length} adet c noktası bulundu: ` +
        interiorPointsC.map((p) => `c = ${p.c.toFixed(3)} (f'(c) = ${p.derivativeAtC.toFixed(4)})`).join(', ') + '.'
    : `MVT Koşulu Bozuldu: Fonksiyon (a, b) açık aralığında türevlenebilir değildir (x = 0 köşesi). ` +
      `Kiriş eğimi m_sekant = ${normalizedSecantSlope.toFixed(4)} olmasına rağmen bu eğime sahip paralel teğet bulunamaz.`;

  const explanationEn = mvtApplies
    ? isRolleCondition
      ? `Rolle's Theorem applies: Since f(a)=f(b) on [${intervalA.toFixed(2)}, ${intervalB.toFixed(2)}], secant slope is 0. ` +
        `Found ${interiorPointsC.length} horizontal tangent point(s) where f'(c) = 0.`
      : `The Mean Value Theorem (MVT) applies: f is continuous on [${intervalA.toFixed(2)}, ${intervalB.toFixed(2)}] and differentiable on (a, b). ` +
        `Secant slope m_secant = ${normalizedSecantSlope.toFixed(4)}. Found ${interiorPointsC.length} point(s) c with parallel tangents: ` +
        interiorPointsC.map((p) => `c = ${p.c.toFixed(3)} (f'(c) = ${p.derivativeAtC.toFixed(4)})`).join(', ') + '.'
    : `MVT Hypothesis Violated: Function is not differentiable on the interior (corner at x = 0). ` +
      `Despite secant slope m_secant = ${normalizedSecantSlope.toFixed(4)}, no parallel tangent exists.`;

  return {
    ok: true,
    value: {
      modelId,
      intervalA,
      intervalB,
      fOfA,
      fOfB,
      secantSlope: normalizedSecantSlope,
      secantIntercept: normalizedIntercept,
      isContinuous,
      isDifferentiableOnInterior,
      mvtApplies,
      isRolleCondition,
      interiorPointsC,
      curvePoints,
      explanationTr,
      explanationEn
    },
    issues: []
  };
}

/**
 * Simulates Lipschitz Gradient Continuity & Gradient Descent step limits:
 * |f'(x) - f'(y)| <= L |x - y|
 * Descent Lemma guarantees loss decrease if learningRate <= 1/L.
 */
export function evaluateLipschitzDescent(
  lipschitzL: number,
  learningRateEta: number
): MathResult<LipschitzSimulationResult> {
  if (lipschitzL <= 0 || learningRateEta <= 0) {
    return {
      ok: false,
      issues: [
        {
          code: 'DOMAIN',
          messageKey: 'mvt.invalidLipschitz',
          details: { lipschitzL, learningRateEta }
        }
      ]
    };
  }

  const maxStepAllowed = 2.0 / lipschitzL;
  const isOptimal = learningRateEta <= 1.0 / lipschitzL;
  const isConvergent = learningRateEta < maxStepAllowed;

  const stepStatusTr = isOptimal
    ? 'Monoton Azalma Garantisi (η ≤ 1/L)'
    : isConvergent
      ? 'Salınımlı Yakınsama (1/L < η < 2/L)'
      : 'Iraksama / Gradyan Patlaması (η ≥ 2/L)';

  const stepStatusEn = isOptimal
    ? 'Monotone Decrease Guaranteed (η ≤ 1/L)'
    : isConvergent
      ? 'Oscillatory Convergence (1/L < η < 2/L)'
      : 'Divergence / Gradient Explosion (η ≥ 2/L)';

  const explanationTr =
    `Ortalama Değer Teoremi gereği eğrinin gradyan değişim hızı L-Lipschitz sabitiyle (L = ${lipschitzL.toFixed(1)}) sınırlandırılır. ` +
    `İniş Lemması (Descent Lemma), öğrenme oranı η ≤ ${(1.0 / lipschitzL).toFixed(3)} iken her iterasyonda kaybın kesin olarak azalacağını kanıtlar. ` +
    `Seçilen η = ${learningRateEta.toFixed(3)} değeri ${isOptimal ? 'güvenli bölgededir' : isConvergent ? 'salınımlıdır ancak yakınsar' : 'yakınsama sınırını (2/L) aşmış ve kararsızdır'}.`;

  const explanationEn =
    `By the Mean Value Theorem, the rate of gradient change is bounded by the Lipschitz constant (L = ${lipschitzL.toFixed(1)}). ` +
    `The Descent Lemma guarantees loss reduction at every step when η <= ${(1.0 / lipschitzL).toFixed(3)}. ` +
    `The selected η = ${learningRateEta.toFixed(3)} is ${isOptimal ? 'within the optimal safe bound' : isConvergent ? 'oscillatory yet convergent' : 'divergent exceeding the stability limit (2/L)'}.`;

  return {
    ok: true,
    value: {
      lipschitzConstantL: lipschitzL,
      learningRateEta,
      maxStepAllowed,
      isConvergent,
      stepStatusTr,
      stepStatusEn,
      explanationTr,
      explanationEn
    },
    issues: []
  };
}
