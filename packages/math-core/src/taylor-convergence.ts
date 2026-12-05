/**
 * Thomas' Calculus 13e — Chapter 10.9: Convergence of Taylor Series
 * (Taylor Serilerinin Yakınsaklığı, pp. 631–637)
 *
 * Pure mathematical engine separated from presentation.
 * Implements:
 * - Theorem 23 (Taylor's Theorem & Taylor's Formula with Lagrange Remainder, pp. 631–632):
 *   f(x) = P_n(x) + R_n(x), where R_n(x) = [f^{(n+1)}(c) / (n+1)!] (x - a)^{n+1}
 *   for some c strictly between a and x.
 *   The Taylor series converges to f(x) if and only if lim_{n→∞} R_n(x) = 0.
 * - Theorem 24 (Remainder Estimation Theorem, p. 632):
 *   If |f^{(n+1)}(t)| <= M for all t between a and x, then
 *   |R_n(x)| <= M |x - a|^{n+1} / (n+1)!.
 * - Euler's Identity e^{iθ} = cos θ + i sin θ (pp. 635–636) and the Cauchy C^∞ non-analytic counterexample.
 *
 * @author Kenan AY
 */

export type TaylorConvergenceModelId =
  | 'remainder-exp'
  | 'remainder-sin'
  | 'remainder-cos'
  | 'cauchy-nonanalytic-trap';

export interface TaylorConvergenceModelMeta {
  id: TaylorConvergenceModelId;
  latexFunction: string;
  latexRemainderBound: string;
  titleTr: string;
  titleEn: string;
  categoryTr: string;
  categoryEn: string;
  centerA: number;
  defaultX: number;
  minX: number;
  maxX: number;
  stepX: number;
  convergesToFunction: boolean;
  theoremNoteTr: string;
  theoremNoteEn: string;
}

export interface TaylorRemainderStepPoint {
  /** Order k in 0..n */
  k: number;
  /** Taylor polynomial P_k(x) */
  polynomialPk: number;
  /** Signed remainder R_k(x) = f(x) - P_k(x) */
  signedRemainderRk: number;
  /** True absolute error |R_k(x)| = |f(x) - P_k(x)| */
  trueAbsError: number;
  /** Upper bound M on |f^{(k+1)}(t)| over interval [a, x] */
  derivativeBoundM: number;
  /** Theorem 24 theoretical upper bound: M |x - a|^{k+1} / (k+1)! (null if not applicable) */
  theorem24Bound: number | null;
  /** Whether |R_k(x)| <= theorem24Bound holds */
  boundHolds: boolean;
}

export interface TaylorConvergenceSimulationInput {
  modelId: TaylorConvergenceModelId;
  /** Evaluation point x in [-2.0, 2.0] */
  xValue: number;
  /** Order n in [1, 10] */
  orderN: number;
}

export interface TaylorConvergenceSimulationResult {
  modelId: TaylorConvergenceModelId;
  centerA: number;
  xValue: number;
  orderN: number;
  convergesToFunction: boolean;
  /** Exact target value f(x) */
  exactFx: number;
  /** Taylor polynomial P_n(x) */
  polynomialAtN: number;
  /** Signed remainder R_n(x) = f(x) - P_n(x) */
  signedRemainderAtN: number;
  /** True absolute error |R_n(x)| */
  trueAbsErrorAtN: number;
  /** Derivative bound M on [a, x] */
  derivativeBoundM: number;
  /** Theorem 24 upper bound M |x - a|^{n+1} / (n+1)! */
  theorem24BoundAtN: number | null;
  /** Theorem 23 Lagrange intermediate point c between a and x (when uniquely solvable, e.g., e^x) */
  lagrangeMidpointC: number | null;
  steps: TaylorRemainderStepPoint[];
}

export interface TaylorRemainderVisualPoint {
  k: number;
  xSvg: number;
  trueErrorY: number;
  boundErrorY: number | null;
}

export interface TaylorConvergenceVisualGeometry {
  width: number;
  height: number;
  paddingLeft: number;
  paddingRight: number;
  paddingTop: number;
  paddingBottom: number;
  trueErrorPolylineD: string;
  boundErrorPolylineD: string;
  points: TaylorRemainderVisualPoint[];
}

export const TAYLOR_CONVERGENCE_MODELS: Record<
  TaylorConvergenceModelId,
  TaylorConvergenceModelMeta
> = {
  'remainder-exp': {
    id: 'remainder-exp',
    latexFunction: 'f(x) = e^x, \\quad P_n(x) = \\sum_{k=0}^{n} \\frac{x^k}{k!}',
    latexRemainderBound:
      '|R_n(x)| \\le M \\frac{|x|^{n+1}}{(n+1)!}, \\quad M = e^{\\max(0, x)}',
    titleTr: 'Üstel Seri Kalan Kestirimi: f(x) = e^x, M = e^max(0,x) (Teorem 23 & 24, Örnek 1 & 4)',
    titleEn: 'Exponential Remainder Bound: f(x) = e^x, M = e^max(0,x) (Theorems 23 & 24, Ex. 1 & 4)',
    categoryTr: 'Teorem 23 & 24 / M = e^max(0,x) / R_n(x) → 0',
    categoryEn: 'Theorems 23 & 24 / M = e^max(0,x) / R_n(x) → 0',
    centerA: 0,
    defaultX: 1.0,
    minX: -1.5,
    maxX: 1.5,
    stepX: 0.1,
    convergesToFunction: true,
    theoremNoteTr:
      'Thomas 10.9 Örnek 1 & 4 (s. 632–634): f^(n+1)(t) = e^t artan olduğundan [0, x] aralığında |f^(n+1)(t)| ≤ M = e^max(0,x) olur. Teorem 24 uyarınca |R_n(x)| ≤ M |x|^(n+1)/(n+1)! → 0 olduğundan Maclaurin serisi her x ∈ ℝ için e^x fonksiyonuna yakınsar.',
    theoremNoteEn:
      'Thomas 10.9 Examples 1 & 4 (pp. 632–634): Since f^(n+1)(t) = e^t is increasing, |f^(n+1)(t)| ≤ M = e^max(0,x) between 0 and x. By Theorem 24, |R_n(x)| ≤ M |x|^(n+1)/(n+1)! → 0, proving the series converges to e^x for all real x.',
  },
  'remainder-sin': {
    id: 'remainder-sin',
    latexFunction:
      'f(x) = \\sin x, \\quad P_n(x) = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots',
    latexRemainderBound:
      '|R_n(x)| \\le \\frac{|x|^{n+1}}{(n+1)!} \\quad (|f^{(n+1)}(t)| \\le M = 1)',
    titleTr: 'Sinüs Kalan Kestirimi: f(x) = sin x, M = 1 (Teorem 24, Örnek 2)',
    titleEn: 'Sine Remainder Bound: f(x) = sin x, M = 1 (Theorem 24, Example 2)',
    categoryTr: 'Teorem 24 / Evrensel Üst Sınır M = 1 / R_n(x) → 0',
    categoryEn: 'Theorem 24 / Universal Bound M = 1 / R_n(x) → 0',
    centerA: 0,
    defaultX: 1.0,
    minX: -2.0,
    maxX: 2.0,
    stepX: 0.1,
    convergesToFunction: true,
    theoremNoteTr:
      'Thomas 10.9 Örnek 2 (s. 633): sin x fonksiyonunun tüm türevleri ±sin t veya ±cos t olduğundan her gerçek t için |f^(n+1)(t)| ≤ M = 1 sağlanır. Teorem 24 ile |R_n(x)| ≤ |x|^(n+1)/(n+1)! → 0 elde edilir.',
    theoremNoteEn:
      'Thomas 10.9 Example 2 (p. 633): Because every derivative of sin x is ±sin t or ±cos t, |f^(n+1)(t)| ≤ M = 1 for all real t. Theorem 24 yields |R_n(x)| ≤ |x|^(n+1)/(n+1)! → 0.',
  },
  'remainder-cos': {
    id: 'remainder-cos',
    latexFunction:
      'f(x) = \\cos x, \\quad P_{2m}(x) = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\cdots',
    latexRemainderBound:
      '|R_n(x)| \\le \\frac{|x|^{n+1}}{(n+1)!} \\quad (|f^{(n+1)}(t)| \\le M = 1)',
    titleTr: 'Kosinüs Kalan Kestirimi: f(x) = cos x, M = 1 (Teorem 24, Örnek 3)',
    titleEn: 'Cosine Remainder Bound: f(x) = cos x, M = 1 (Theorem 24, Example 3)',
    categoryTr: 'Teorem 24 / Çift Mertebede Ekstra Keskinlik (Örnek 3)',
    categoryEn: 'Theorem 24 / Extra Sharpness at Even Degree (Example 3)',
    centerA: 0,
    defaultX: 1.0,
    minX: -2.0,
    maxX: 2.0,
    stepX: 0.1,
    convergesToFunction: true,
    theoremNoteTr:
      'Thomas 10.9 Örnek 3 (s. 633–634): cos x için de her t ∈ ℝ noktasında |f^(n+1)(t)| ≤ M = 1 geçerlidir. Ayrıca P_{2m}(x) = P_{2m+1}(x) olduğundan 2m dereceli polinomun hatası (2m+1). mertebe kalan formülüyle çok daha keskin sınırlanır!',
    theoremNoteEn:
      'Thomas 10.9 Example 3 (pp. 633–634): For cos x, |f^(n+1)(t)| ≤ M = 1 holds everywhere. Moreover, because P_{2m}(x) = P_{2m+1}(x), the error of the degree-2m polynomial is bounded even more tightly using order 2m+1!',
  },
  'cauchy-nonanalytic-trap': {
    id: 'cauchy-nonanalytic-trap',
    latexFunction:
      'f(x) = \\begin{cases} e^{-1/x^2}, & x \\neq 0 \\\\ 0, & x = 0 \\end{cases}, \\quad P_n(x) \\equiv 0',
    latexRemainderBound:
      'R_n(x) = f(x) - 0 = e^{-1/x^2} \\not\\to 0 \\quad (x \\neq 0)',
    titleTr: 'Cauchy Tuzağı: R_n(x) → 0 Olmayan Sonsuz Türevli Fonksiyon f(x) = e^(-1/x²)',
    titleEn: 'Cauchy Trap: Smooth Function Where R_n(x) Does NOT Vanish f(x) = e^(-1/x²)',
    categoryTr: 'Karşı-Örnek: P_n(x) = 0 Yakınsar Ama f(x)’e Yakınsamaz!',
    categoryEn: 'Counterexample: P_n(x) = 0 Converges But NOT to f(x)!',
    centerA: 0,
    defaultX: 1.0,
    minX: -1.5,
    maxX: 1.5,
    stepX: 0.1,
    convergesToFunction: false,
    theoremNoteTr:
      'Klasik Analiz Karşı-Örneği: f(x) = e^(-1/x²) (f(0)=0) fonksiyonunun a = 0’daki tüm türevleri f^(k)(0) = 0’dır! Dolayısıyla Maclaurin serisi 0 + 0 + ... = 0’a yakınsar; ancak x ≠ 0 için kalan R_n(x) = e^(-1/x²) > 0 sıfıra gitmediği için seri f(x)’e YAKINSAMAZ!',
    theoremNoteEn:
      'Classic Counterexample: Every derivative of f(x) = e^(-1/x²) (f(0)=0) at a = 0 is f^(k)(0) = 0! Its Maclaurin series converges to 0, yet for x ≠ 0 the remainder R_n(x) = e^(-1/x²) > 0 never approaches 0, so the series does NOT converge to f(x)!',
  },
};

function clamp(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.min(max, Math.max(min, val));
}

function factorial(n: number): number {
  let res = 1;
  for (let k = 2; k <= n; k++) {
    res *= k;
  }
  return res;
}

function evaluateExactFunction(
  modelId: TaylorConvergenceModelId,
  x: number
): number {
  if (modelId === 'remainder-exp') return Math.exp(x);
  if (modelId === 'remainder-sin') return Math.sin(x);
  if (modelId === 'remainder-cos') return Math.cos(x);
  // cauchy-nonanalytic-trap
  if (Math.abs(x) < 1e-9) return 0;
  return Math.exp(-1 / (x * x));
}

function evaluateDerivativeBoundM(
  modelId: TaylorConvergenceModelId,
  x: number
): number {
  if (modelId === 'remainder-exp') {
    return Math.exp(Math.max(0, x));
  }
  if (modelId === 'remainder-sin' || modelId === 'remainder-cos') {
    return 1.0;
  }
  return Number.POSITIVE_INFINITY;
}

function evaluateTermAtOrder(
  modelId: TaylorConvergenceModelId,
  k: number,
  x: number
): number {
  const factK = factorial(k);
  if (modelId === 'remainder-exp') {
    return Math.pow(x, k) / factK;
  }
  if (modelId === 'remainder-sin') {
    const mod4 = k % 4;
    const d = mod4 === 1 ? 1 : mod4 === 3 ? -1 : 0;
    return (d * Math.pow(x, k)) / factK;
  }
  if (modelId === 'remainder-cos') {
    const mod4 = k % 4;
    const d = mod4 === 0 ? 1 : mod4 === 2 ? -1 : 0;
    return (d * Math.pow(x, k)) / factK;
  }
  // cauchy-nonanalytic-trap: all derivatives at 0 are 0
  return 0;
}

/**
 * Runs the pure mathematical simulation for Thomas 10.9 Convergence of Taylor Series.
 */
export function simulateTaylorConvergence(
  input: TaylorConvergenceSimulationInput
): TaylorConvergenceSimulationResult {
  const meta =
    TAYLOR_CONVERGENCE_MODELS[input.modelId] ??
    TAYLOR_CONVERGENCE_MODELS['remainder-exp'];
  const xValue = Number(
    clamp(input.xValue, meta.minX, meta.maxX).toFixed(4)
  );
  const orderN = Math.round(clamp(input.orderN, 1, 10));

  const exactFx = evaluateExactFunction(meta.id, xValue);
  const derivativeBoundM = evaluateDerivativeBoundM(meta.id, xValue);
  const absX = Math.abs(xValue - meta.centerA);

  const steps: TaylorRemainderStepPoint[] = [];
  let runningPk = 0;

  for (let k = 0; k <= orderN; k++) {
    runningPk += evaluateTermAtOrder(meta.id, k, xValue);
    const signedRemainderRk = exactFx - runningPk;
    const trueAbsError = Math.abs(signedRemainderRk);

    let theorem24Bound: number | null = null;
    let boundHolds = false;
    if (Number.isFinite(derivativeBoundM)) {
      theorem24Bound =
        (derivativeBoundM * Math.pow(absX, k + 1)) / factorial(k + 1);
      boundHolds = trueAbsError <= theorem24Bound + 1e-15;
    }

    steps.push({
      k,
      polynomialPk: runningPk,
      signedRemainderRk,
      trueAbsError,
      derivativeBoundM,
      theorem24Bound,
      boundHolds,
    });
  }

  const lastStep = steps[steps.length - 1]!;

  // Solve for Lagrange intermediate point c in (0, x) for e^x when x != 0
  let lagrangeMidpointC: number | null = null;
  if (meta.id === 'remainder-exp' && Math.abs(xValue) > 1e-6) {
    const ratio =
      (lastStep.signedRemainderRk * factorial(orderN + 1)) /
      Math.pow(xValue, orderN + 1);
    if (ratio > 0) {
      lagrangeMidpointC = Math.log(ratio);
    }
  }

  return {
    modelId: meta.id,
    centerA: meta.centerA,
    xValue,
    orderN,
    convergesToFunction: meta.convergesToFunction || Math.abs(xValue) < 1e-9,
    exactFx,
    polynomialAtN: lastStep.polynomialPk,
    signedRemainderAtN: lastStep.signedRemainderRk,
    trueAbsErrorAtN: lastStep.trueAbsError,
    derivativeBoundM,
    theorem24BoundAtN: lastStep.theorem24Bound,
    lagrangeMidpointC,
    steps,
  };
}

/**
 * Builds deterministic SVG coordinate geometry comparing the true error |R_k(x)|
 * against the Theorem 24 Remainder Estimation upper bound across orders k = 0..n.
 */
export function buildTaylorConvergenceVisualGeometry(
  result: TaylorConvergenceSimulationResult,
  width = 640,
  height = 260
): TaylorConvergenceVisualGeometry {
  const paddingLeft = 56;
  const paddingRight = 24;
  const paddingTop = 24;
  const paddingBottom = 34;

  const plotWidth = width - paddingLeft - paddingRight;
  const plotHeight = height - paddingTop - paddingBottom;

  let maxVal = 0.01;
  for (const s of result.steps) {
    if (s.trueAbsError > maxVal) maxVal = s.trueAbsError;
    if (s.theorem24Bound !== null && s.theorem24Bound > maxVal) {
      maxVal = s.theorem24Bound;
    }
  }
  const yMax = maxVal * 1.12;

  const mapX = (k: number): number => {
    const denom = Math.max(1, result.orderN);
    return Number((paddingLeft + (k / denom) * plotWidth).toFixed(2));
  };

  const mapY = (val: number): number => {
    const clamped = clamp(val, 0, yMax);
    const t = clamped / yMax;
    return Number((paddingTop + (1 - t) * plotHeight).toFixed(2));
  };

  const points: TaylorRemainderVisualPoint[] = [];
  const trueSegments: string[] = [];
  const boundSegments: string[] = [];

  result.steps.forEach((s, idx) => {
    const xSvg = mapX(s.k);
    const trueErrorY = mapY(s.trueAbsError);
    trueSegments.push(`${idx === 0 ? 'M' : 'L'} ${xSvg} ${trueErrorY}`);

    let boundErrorY: number | null = null;
    if (s.theorem24Bound !== null) {
      boundErrorY = mapY(s.theorem24Bound);
      boundSegments.push(`${idx === 0 ? 'M' : 'L'} ${xSvg} ${boundErrorY}`);
    }

    points.push({
      k: s.k,
      xSvg,
      trueErrorY,
      boundErrorY,
    });
  });

  return {
    width,
    height,
    paddingLeft,
    paddingRight,
    paddingTop,
    paddingBottom,
    trueErrorPolylineD: trueSegments.join(' '),
    boundErrorPolylineD: boundSegments.join(' '),
    points,
  };
}

