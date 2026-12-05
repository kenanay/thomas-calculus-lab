/**
 * Thomas' Calculus 13e — Chapter 10.4: Comparison Tests
 * Pure Mathematical Engine for Direct Comparison Test (Theorem 10),
 * Limit Comparison Test (Theorem 11), Benchmark p-Series / Geometric Series,
 * and AI Truncation Error Upper Bounds / Asymptotic Equivalence.
 *
 * @author Kenan AY
 */

export type ComparisonTestModelId =
  | 'direct-cosine-p2'
  | 'limit-rational-p2'
  | 'direct-log-harmonic'
  | 'limit-log-zero';

export type ComparisonTestType = 'direct-comparison' | 'limit-comparison';

export interface ComparisonStepPoint {
  n: number;
  an: number; // Target series term a_n
  bn: number; // Benchmark series term b_n
  ratioAnBn: number; // a_n / b_n
  snA: number; // Partial sum of target series s_n^(a)
  snB: number; // Partial sum of benchmark series s_n^(b)
  inequalityHolds: boolean; // a_n <= b_n (for direct convergence) or a_n >= b_n (for direct divergence)
}

export interface ComparisonTestModelDefinition {
  id: ComparisonTestModelId;
  testType: ComparisonTestType;
  titleTr: string;
  titleEn: string;
  categoryTr: string;
  categoryEn: string;
  targetSeriesLatex: string;
  benchmarkSeriesLatex: string;
  relationLatex: string;
  theoremBadgeTr: string;
  theoremBadgeEn: string;
  defaultScaleK: number;
  defaultMaxN: number;
  isConvergent: boolean;
  limitRatioC: number; // lim_{n->inf} (a_n / b_n) for LCT, or upper ratio bound for DCT
  descriptionTr: string;
  descriptionEn: string;
  evaluateAn: (n: number, k: number) => number;
  evaluateBn: (n: number, k: number) => number;
  evaluateBenchmarkTailBound: (n: number, k: number) => number | null; // Upper bound on R_n^(b)
}

export interface ComparisonTestSimulationInput {
  modelId: ComparisonTestModelId;
  scaleK?: number;
  maxN?: number;
}

export interface ComparisonTestSimulationResult {
  modelId: ComparisonTestModelId;
  testType: ComparisonTestType;
  scaleK: number;
  maxN: number;
  isConvergent: boolean;
  limitRatioC: number;
  partialSumTargetA: number; // s_N^(a)
  partialSumBenchmarkB: number; // s_N^(b)
  ratioAtMaxN: number; // a_N / b_N
  truncationErrorUpperBound: number | null; // Upper bound on R_N^(a) via benchmark tail
  steps: ComparisonStepPoint[];
  aiComparisonBridge: {
    asymptoticClass: string;
    tailErrorBoundAtMaxN: number | null;
    descriptionTr: string;
    descriptionEn: string;
  };
}

export interface ComparisonTestVisualGeometry {
  viewBox: string;
  width: number;
  height: number;
  zeroLinePy: number;
  targetPolylineD: string;
  benchmarkPolylineD: string;
  points: {
    n: number;
    px: number;
    pyA: number;
    pyB: number;
    an: number;
    bn: number;
  }[];
}

export const COMPARISON_TEST_MODELS: Record<
  ComparisonTestModelId,
  ComparisonTestModelDefinition
> = {
  'direct-cosine-p2': {
    id: 'direct-cosine-p2',
    testType: 'direct-comparison',
    titleTr: 'Doğrudan Karşılaştırma: ∑ (2 + cos n) / n² ≤ ∑ 3 / n² (Teorem 10a)',
    titleEn: 'Direct Comparison: ∑ (2 + cos n) / n² ≤ ∑ 3 / n² (Theorem 10a)',
    categoryTr: 'Teorem 10(a) / Üstten Sınırlama (Yakınsak)',
    categoryEn: 'Theorem 10(a) / Upper Bounding (Convergent)',
    targetSeriesLatex: 'a_n = k \\frac{2 + \\cos n}{n^2}',
    benchmarkSeriesLatex: 'b_n = \\frac{3k}{n^2} \\quad (p = 2 > 1 \\text{ Yakınsak})',
    relationLatex: '0 < a_n \\le b_n = \\frac{3k}{n^2} \\implies \\sum a_n \\text{ Yakınsak}',
    theoremBadgeTr: 'Teorem 10(a) Doğrudan Karşılaştırma (0 ≤ a_n ≤ b_n, ∑ b_n < ∞)',
    theoremBadgeEn: 'Theorem 10(a) Direct Comparison (0 ≤ a_n ≤ b_n, ∑ b_n < ∞)',
    defaultScaleK: 1.0,
    defaultMaxN: 10,
    isConvergent: true,
    limitRatioC: 1.0,
    descriptionTr:
      'Thomas 10.4 Teorem 10(a): cos(n) terimi [-1, 1] arasında salındığı için İntegral Testi doğrudan uygulanamaz; ancak her n ≥ 1 için 0 < (2 + cos n)/n² ≤ 3/n² eşitsizliği geçerlidir. Üstteki ∑ 3/n² = 3(π²/6) serisi yakınsak bir p-serisi (p = 2 > 1) olduğundan ∑ a_n serisi de kesinlikle yakınsaktır.',
    descriptionEn:
      'Thomas 10.4 Theorem 10(a): Because cos(n) oscillates in [-1, 1], we bound 0 < (2 + cos n)/n² ≤ 3/n² for all n ≥ 1. Since the dominating benchmark ∑ 3/n² converges (p = 2 > 1), the target series ∑ a_n converges by Direct Comparison.',
    evaluateAn: (n: number, k: number) => (k * (2 + Math.cos(n))) / (n * n),
    evaluateBn: (n: number, k: number) => (3 * k) / (n * n),
    // By Integral Remainder Estimate on ∑ 3k/n^2: R_n^(a) <= R_n^(b) <= ∫_n^∞ (3k/x^2) dx = 3k / n
    evaluateBenchmarkTailBound: (n: number, k: number) => (3 * k) / n,
  },

  'limit-rational-p2': {
    id: 'limit-rational-p2',
    testType: 'limit-comparison',
    titleTr: 'Limit Karşılaştırma: ∑ k(2n + 1) / (n³ + n + 1) vs ∑ k / n² (Teorem 11.1)',
    titleEn: 'Limit Comparison: ∑ k(2n + 1) / (n³ + n + 1) vs ∑ k / n² (Theorem 11.1)',
    categoryTr: 'Teorem 11(1) / Sonlu Pozitif Oran c = 2',
    categoryEn: 'Theorem 11(1) / Finite Positive Limit c = 2',
    targetSeriesLatex: 'a_n = k \\frac{2n + 1}{n^3 + n + 1}',
    benchmarkSeriesLatex: 'b_n = \\frac{k}{n^2} \\quad (p = 2 > 1 \\text{ Yakınsak})',
    relationLatex:
      '\\lim_{n \\to \\infty} \\frac{a_n}{b_n} = \\lim_{n \\to \\infty} \\frac{2n^3 + n^2}{n^3 + n + 1} = 2 > 0',
    theoremBadgeTr: 'Teorem 11(1) Limit Karşılaştırma (lim a_n/b_n = c = 2 > 0)',
    theoremBadgeEn: 'Theorem 11(1) Limit Comparison (lim a_n/b_n = c = 2 > 0)',
    defaultScaleK: 1.0,
    defaultMaxN: 10,
    isConvergent: true,
    limitRatioC: 2.0,
    descriptionTr:
      'Thomas 10.4 Teorem 11(1) & Örnek 3: Rasyonel bir seri teriminde n büyüdükçe en yüksek dereceli kuvvetler baskındır: (2n)/(n³) = 2/n². Kıyaslama serisi b_n = k/n² seçildiğinde lim (a_n / b_n) = 2 > 0 bulunur. ∑ b_n yakınsak olduğundan ∑ a_n serisi de yakınsaktır.',
    descriptionEn:
      'Thomas 10.4 Theorem 11(1) & Example 3: For rational terms, keeping leading powers gives (2n)/(n³) = 2/n². Choosing benchmark b_n = k/n² yields lim (a_n / b_n) = 2 > 0. Since ∑ b_n converges (p = 2 > 1), ∑ a_n also converges.',
    evaluateAn: (n: number, k: number) => (k * (2 * n + 1)) / (n * n * n + n + 1),
    evaluateBn: (n: number, k: number) => k / (n * n),
    // Since a_n = k(2n+1)/(n^3+n+1) <= 3k/n^2 for n >= 1, tail is bounded by 3k/n (or asymptotically 2k/n)
    evaluateBenchmarkTailBound: (n: number, k: number) => (2 * k) / n,
  },

  'direct-log-harmonic': {
    id: 'direct-log-harmonic',
    testType: 'direct-comparison',
    titleTr: 'Doğrudan Karşılaştırma: ∑ k(1 + ln n) / n ≥ ∑ k / n (Teorem 10b Iraksak)',
    titleEn: 'Direct Comparison: ∑ k(1 + ln n) / n ≥ ∑ k / n (Theorem 10b Divergent)',
    categoryTr: 'Teorem 10(b) / Alttan İtme (Iraksak)',
    categoryEn: 'Theorem 10(b) / Lower Bounding (Divergent)',
    targetSeriesLatex: 'a_n = k \\frac{1 + \\ln n}{n}',
    benchmarkSeriesLatex: 'b_n = \\frac{k}{n} \\quad (\\text{Harmonik Seri — Iraksak})',
    relationLatex: 'a_n = k \\frac{1 + \\ln n}{n} \\ge b_n = \\frac{k}{n} > 0 \\implies \\sum a_n = \\infty',
    theoremBadgeTr: 'Teorem 10(b) Doğrudan Karşılaştırma (a_n ≥ b_n ≥ 0, ∑ b_n = ∞)',
    theoremBadgeEn: 'Theorem 10(b) Direct Comparison (a_n ≥ b_n ≥ 0, ∑ b_n = ∞)',
    defaultScaleK: 1.0,
    defaultMaxN: 10,
    isConvergent: false,
    limitRatioC: Infinity,
    descriptionTr:
      'Thomas 10.4 Teorem 10(b): Her n ≥ 1 için ln n ≥ 0 olduğundan a_n = k(1 + ln n)/n ≥ k/n eşitsizliği sağlanır. Altta kalan ∑ k/n harmonik serisi ıraksak olduğundan, ondan daha büyük terimlere sahip olan ∑ a_n serisi de kesinlikle ıraksar.',
    descriptionEn:
      'Thomas 10.4 Theorem 10(b): Since ln n ≥ 0 for all n ≥ 1, we have a_n = k(1 + ln n)/n ≥ k/n. Because the smaller harmonic series ∑ k/n diverges, the larger series ∑ a_n must also diverge.',
    evaluateAn: (n: number, k: number) => (k * (1 + Math.log(n))) / n,
    evaluateBn: (n: number, k: number) => k / n,
    evaluateBenchmarkTailBound: () => null,
  },

  'limit-log-zero': {
    id: 'limit-log-zero',
    testType: 'limit-comparison',
    titleTr: 'Limit Karşılaştırma: ∑ k·ln(n) / n^(3/2) vs ∑ k / n^(5/4) (Teorem 11.2)',
    titleEn: 'Limit Comparison: ∑ k·ln(n) / n^(3/2) vs ∑ k / n^(5/4) (Theorem 11.2)',
    categoryTr: 'Teorem 11(2) / Sıfır Oran lim a_n/b_n = 0',
    categoryEn: 'Theorem 11(2) / Zero Limit lim a_n/b_n = 0',
    targetSeriesLatex: 'a_n = k \\frac{\\ln n}{n^{3/2}}',
    benchmarkSeriesLatex: 'b_n = \\frac{k}{n^{5/4}} \\quad (p = 1.25 > 1 \\text{ Yakınsak})',
    relationLatex:
      '\\lim_{n \\to \\infty} \\frac{a_n}{b_n} = \\lim_{n \\to \\infty} \\frac{\\ln n}{n^{1/4}} = 0 \\implies \\sum a_n \\text{ Yakınsak}',
    theoremBadgeTr: 'Teorem 11(2) Limit Karşılaştırma (lim a_n/b_n = 0 & ∑ b_n < ∞)',
    theoremBadgeEn: 'Theorem 11(2) Limit Comparison (lim a_n/b_n = 0 & ∑ b_n < ∞)',
    defaultScaleK: 1.0,
    defaultMaxN: 10,
    isConvergent: true,
    limitRatioC: 0.0,
    descriptionTr:
      'Thomas 10.4 Örnek 4(a): ln(n) fonksiyonu n’nin her pozitif kuvvetinden yavaş büyür. p = 3/2 = 1.5 ile 1 arasında p = 5/4 = 1.25 seçilerek b_n = k/n^(5/4) yakınsak p-serisiyle karşılaştırıldığında lim (a_n / b_n) = lim (ln n / n^(1/4)) = 0 bulunur ve Teorem 11(2) uyarınca ∑ a_n yakınsar.',
    descriptionEn:
      'Thomas 10.4 Example 4(a): Because ln(n) grows slower than any positive power of n, choosing p = 5/4 = 1.25 ∈ (1, 3/2) gives a convergent p-series b_n = k/n^(5/4) with lim (a_n / b_n) = lim (ln n / n^(1/4)) = 0. By Theorem 11(2), ∑ a_n converges.',
    evaluateAn: (n: number, k: number) => (k * Math.log(n)) / Math.pow(n, 1.5),
    evaluateBn: (n: number, k: number) => k / Math.pow(n, 1.25),
    // Tail of ∑ k/n^(1.25) is ∫_n^∞ k x^(-1.25) dx = 4k / n^(0.25)
    evaluateBenchmarkTailBound: (n: number, k: number) => (4 * k) / Math.pow(n, 0.25),
  },
};

export function simulateComparisonTest(
  input: ComparisonTestSimulationInput
): ComparisonTestSimulationResult {
  const model =
    COMPARISON_TEST_MODELS[input.modelId] ?? COMPARISON_TEST_MODELS['direct-cosine-p2'];

  const rawK =
    typeof input.scaleK === 'number' && Number.isFinite(input.scaleK)
      ? input.scaleK
      : model.defaultScaleK;
  const scaleK = Math.round(Math.max(0.5, Math.min(2.5, rawK)) * 100) / 100;

  const rawMaxN =
    typeof input.maxN === 'number' && Number.isFinite(input.maxN)
      ? Math.round(input.maxN)
      : model.defaultMaxN;
  const maxN = Math.max(5, Math.min(30, rawMaxN));

  const steps: ComparisonStepPoint[] = [];
  let sumA = 0;
  let sumB = 0;

  for (let n = 1; n <= maxN; n++) {
    const an = model.evaluateAn(n, scaleK);
    const bn = model.evaluateBn(n, scaleK);
    sumA += an;
    sumB += bn;

    const ratio = bn > 1e-12 ? an / bn : 0;
    const inequalityHolds =
      model.id === 'direct-log-harmonic' ? an + 1e-12 >= bn : an <= bn + 1e-12;

    steps.push({
      n,
      an: Math.round(an * 10000) / 10000,
      bn: Math.round(bn * 10000) / 10000,
      ratioAnBn: Math.round(ratio * 10000) / 10000,
      snA: Math.round(sumA * 10000) / 10000,
      snB: Math.round(sumB * 10000) / 10000,
      inequalityHolds,
    });
  }

  const lastStep = steps[steps.length - 1];
  const partialSumTargetA = lastStep ? lastStep.snA : 0;
  const partialSumBenchmarkB = lastStep ? lastStep.snB : 0;
  const ratioAtMaxN = lastStep ? lastStep.ratioAnBn : 0;

  const rawTail = model.evaluateBenchmarkTailBound(maxN, scaleK);
  const truncationErrorUpperBound =
    rawTail !== null && Number.isFinite(rawTail)
      ? Math.round(rawTail * 10000) / 10000
      : null;

  const asymptoticClass =
    model.id === 'direct-cosine-p2'
      ? 'O(1 / n²)'
      : model.id === 'limit-rational-p2'
      ? 'Θ(1 / n²) (c = 2)'
      : model.id === 'direct-log-harmonic'
      ? 'Ω(1 / n) (Divergent)'
      : 'o(1 / n^(5/4)) (c = 0)';

  return {
    modelId: model.id,
    testType: model.testType,
    scaleK,
    maxN,
    isConvergent: model.isConvergent,
    limitRatioC: model.limitRatioC,
    partialSumTargetA,
    partialSumBenchmarkB,
    ratioAtMaxN,
    truncationErrorUpperBound,
    steps,
    aiComparisonBridge: {
      asymptoticClass,
      tailErrorBoundAtMaxN: truncationErrorUpperBound,
      descriptionTr: model.isConvergent
        ? `Kıyaslama serisi b_n üzerinden n = ${maxN} adım sonrasındaki kesme hatası R_${maxN}^(a) ≤ ${truncationErrorUpperBound?.toFixed(4)} üst sınırıyla garanti altına alınmıştır (${asymptoticClass}).`
        : `Alttan sınırlayan b_n = k/n harmonik serisi ıraksak olduğundan kısmi toplamlar s_n^(a) ≥ s_n^(b) → ∞ hızıyla sınırsız büyür.`,
      descriptionEn: model.isConvergent
        ? `Via the dominating benchmark b_n, the truncation error after n = ${maxN} steps is guaranteed to satisfy R_${maxN}^(a) ≤ ${truncationErrorUpperBound?.toFixed(4)} (${asymptoticClass}).`
        : `Because the lower-bounding harmonic benchmark b_n = k/n diverges, partial sums grow without bound: s_n^(a) ≥ s_n^(b) → ∞.`,
    },
  };
}

export function buildComparisonTestVisualGeometry(
  result: ComparisonTestSimulationResult,
  width = 680,
  height = 340
): ComparisonTestVisualGeometry {
  const padL = 52;
  const padR = 28;
  const padT = 26;
  const padB = 38;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const allVals = result.steps.flatMap((s) => [s.an, s.bn, 0]);
  const yMax = Math.max(0.5, Math.max(...allVals) * 1.15);

  const toPx = (n: number) => {
    const ratio = (n - 0.5) / Math.max(1, result.maxN);
    return Math.round((padL + ratio * plotW) * 100) / 100;
  };

  const toPy = (y: number) => {
    const clamped = Math.max(0, Math.min(yMax, y));
    const ratio = clamped / Math.max(1e-6, yMax);
    return Math.round((padT + plotH * (1 - ratio)) * 100) / 100;
  };

  const zeroLinePy = toPy(0);

  const points = result.steps.map((s) => ({
    n: s.n,
    px: toPx(s.n),
    pyA: toPy(s.an),
    pyB: toPy(s.bn),
    an: s.an,
    bn: s.bn,
  }));

  const targetPolylineD = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.px} ${p.pyA}`)
    .join(' ');
  const benchmarkPolylineD = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.px} ${p.pyB}`)
    .join(' ');

  return {
    viewBox: `0 0 ${width} ${height}`,
    width,
    height,
    zeroLinePy,
    targetPolylineD,
    benchmarkPolylineD,
    points,
  };
}

