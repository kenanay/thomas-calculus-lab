/**
 * Thomas' Calculus 13e — Chapter 10.2: Infinite Series
 * Pure Mathematical Engine for Partial Sums {s_n}, Geometric Series,
 * Telescoping Series, Harmonic Series, Theorem 7 (n-th Term Test for Divergence),
 * and AI Reinforcement Learning Discounted Return / Truncation Error Analogies.
 *
 * @author Kenan AY
 */

export type InfiniteSeriesModelId =
  | 'geometric-series'
  | 'telescoping-series'
  | 'harmonic-divergent'
  | 'nth-term-divergent';

export type SeriesConvergenceStatus =
  | 'converges-geometric'
  | 'converges-telescoping'
  | 'diverges-harmonic-an-zero'
  | 'diverges-nth-term-test';

export interface SeriesTermPoint {
  n: number;
  an: number; // n-th term a_n
  sn: number; // n-th partial sum s_n = a_1 + ... + a_n
  truncationError: number | null; // |S - s_n| when S exists
}

export interface InfiniteSeriesModelDefinition {
  id: InfiniteSeriesModelId;
  titleTr: string;
  titleEn: string;
  categoryTr: string;
  categoryEn: string;
  seriesLatex: string;
  partialSumLatex: string;
  theoremBadgeTr: string;
  theoremBadgeEn: string;
  defaultScaleA: number; // First term or scale multiplier a
  defaultParamR: number; // Ratio r (for geometric) or shape param
  defaultMaxN: number;
  yDomain: [number, number];
  descriptionTr: string;
  descriptionEn: string;
}

export interface InfiniteSeriesSimulationInput {
  modelId: InfiniteSeriesModelId;
  scaleA?: number;
  paramR?: number;
  maxN?: number;
}

export interface InfiniteSeriesSimulationResult {
  modelId: InfiniteSeriesModelId;
  scaleA: number;
  paramR: number;
  maxN: number;
  isConvergent: boolean;
  convergenceStatus: SeriesConvergenceStatus;
  limitTermAn: number; // lim_{n->inf} a_n
  theorem7Inconclusive: boolean; // true when lim a_n = 0 (Theorem 7 does not decide)
  theorem7ForcesDivergence: boolean; // true when lim a_n != 0
  exactSumS: number | null; // Finite sum S if convergent
  partialSumAtMaxN: number; // s_N
  truncationErrorAtMaxN: number | null; // |S - s_N|
  terms: SeriesTermPoint[];
  aiSeriesBridge: {
    bellmanReturnHorizon: number | null; // Effective horizon 1/(1-gamma)
    emaWeightCapturePct: number | null; // (1 - r^N) * 100
    descriptionTr: string;
    descriptionEn: string;
  };
}

export interface InfiniteSeriesVisualGeometry {
  viewBox: string;
  width: number;
  height: number;
  zeroLinePy: number;
  exactSumLinePy: number | null;
  partialSumPolylineD: string;
  termBars: {
    n: number;
    an: number;
    sn: number;
    barX: number;
    barY: number;
    barW: number;
    barH: number;
    dotPx: number;
    dotPy: number;
  }[];
}

export const INFINITE_SERIES_MODELS: Record<
  InfiniteSeriesModelId,
  InfiniteSeriesModelDefinition
> = {
  'geometric-series': {
    id: 'geometric-series',
    titleTr: 'Geometrik Seri: ∑ a·r^(n-1) (Thomas 10.2 s. 585)',
    titleEn: 'Geometric Series: ∑ a·r^(n-1) (Thomas 10.2 p. 585)',
    categoryTr: 'Geometrik Seri / |r| < 1 Yakınsama',
    categoryEn: 'Geometric Series / |r| < 1 Convergence',
    seriesLatex: '\\sum_{n=1}^{\\infty} a r^{n-1} = a + ar + ar^2 + \\cdots',
    partialSumLatex: 's_n = \\frac{a(1 - r^n)}{1 - r}, \\quad S = \\frac{a}{1 - r} \\; (|r| < 1)',
    theoremBadgeTr: 'Geometrik Seri Teoremi (|r| < 1 ⟺ Yakınsak)',
    theoremBadgeEn: 'Geometric Series Theorem (|r| < 1 ⟺ Convergent)',
    defaultScaleA: 1.0,
    defaultParamR: 0.5,
    defaultMaxN: 15,
    yDomain: [-0.5, 3.5],
    descriptionTr:
      'Thomas 10.2: Ardışık terimleri sabit bir r ortak çarpanıyla değişen seridir. |r| < 1 olduğunda r^n → 0 olur ve kısmi toplamlar s_n = a(1-r^n)/(1-r) dizisi S = a/(1-r) gerçek toplamına üstel hızla yakınsar. |r| ≥ 1 olduğunda ise lim a_n ≠ 0 olduğundan Teorem 7 gereği ıraksar.',
    descriptionEn:
      'Thomas 10.2: A series with constant ratio r between consecutive terms. When |r| < 1, r^n → 0 and the partial sums s_n = a(1-r^n)/(1-r) converge exponentially to S = a/(1-r). When |r| ≥ 1, lim a_n ≠ 0 and the series diverges by Theorem 7.',
  },

  'telescoping-series': {
    id: 'telescoping-series',
    titleTr: 'Teleskopik Seri: ∑ a / [n(n+1)] (Thomas 10.2 Örnek 6)',
    titleEn: 'Telescoping Series: ∑ a / [n(n+1)] (Thomas 10.2 Ex. 6)',
    categoryTr: 'Teleskopik İptal / Basit Kesirler',
    categoryEn: 'Telescoping Cancellation / Partial Fractions',
    seriesLatex:
      '\\sum_{n=1}^{\\infty} \\frac{a}{n(n+1)} = \\sum_{n=1}^{\\infty} a\\left(\\frac{1}{n} - \\frac{1}{n+1}\\right)',
    partialSumLatex: 's_n = a\\left(1 - \\frac{1}{n+1}\\right) = \\frac{a n}{n+1} \\to a',
    theoremBadgeTr: 'Teleskopik Kısmi Toplam Limiti (Örnek 6)',
    theoremBadgeEn: 'Telescoping Partial Sum Limit (Example 6)',
    defaultScaleA: 1.0,
    defaultParamR: 0.5,
    defaultMaxN: 15,
    yDomain: [0.0, 1.5],
    descriptionTr:
      'Thomas 10.2 Örnek 6: Basit kesirlere ayırma ile a/[n(n+1)] = a(1/n - 1/(n+1)) yazıldığında kısmi toplamdaki tüm ara terimler birbirini götürür ve geriye yalnız ilk ile son terim kalır: s_n = a(1 - 1/(n+1)). n → ∞ iken s_n → a toplamına yakınsar.',
    descriptionEn:
      'Thomas 10.2 Example 6: Using partial fractions a/[n(n+1)] = a(1/n - 1/(n+1)), intermediate terms cancel out in the partial sum, leaving only the first and last terms: s_n = a(1 - 1/(n+1)) → a as n → ∞.',
  },

  'harmonic-divergent': {
    id: 'harmonic-divergent',
    titleTr: 'Harmonik Seri: ∑ a / n (Thomas 10.2 Örnek 9 — a_n → 0 Tuzağı)',
    titleEn: 'Harmonic Series: ∑ a / n (Thomas 10.2 Ex. 9 — a_n → 0 Trap)',
    categoryTr: 'a_n → 0 Tuzağı / Logaritmik Iraksama',
    categoryEn: 'a_n → 0 Trap / Logarithmic Divergence',
    seriesLatex: '\\sum_{n=1}^{\\infty} \\frac{a}{n} = a\\left(1 + \\frac{1}{2} + \\frac{1}{3} + \\cdots\\right)',
    partialSumLatex: 's_{2^k} > a\\left(1 + \\frac{k}{2}\\right) \\to \\infty \\quad (\\text{Iraksak / Divergent})',
    theoremBadgeTr: 'Uyarı: lim a_n = 0 Yakınsama İçin Yeterli Değildir!',
    theoremBadgeEn: 'Caution: lim a_n = 0 Is NOT Sufficient for Convergence!',
    defaultScaleA: 1.0,
    defaultParamR: 0.5,
    defaultMaxN: 20,
    yDomain: [0.0, 4.5],
    descriptionTr:
      'Thomas 10.2: a_n = a/n → 0 olmasına rağmen harmonik seri ıraksaktır! Terimler 2’nin kuvvetleri halinde gruplandığında her grup en az a/2 katkısı yapar (s_{2^k} > a(1 + k/2)), böylece kısmi toplamlar üst sınır tanımadan logaritmik hızla sonsuza büyür.',
    descriptionEn:
      'Thomas 10.2: Even though a_n = a/n → 0, the harmonic series diverges! Grouping terms into powers of 2 shows each block contributes at least a/2 (s_{2^k} > a(1 + k/2)), causing partial sums to grow logarithmically without bound.',
  },

  'nth-term-divergent': {
    id: 'nth-term-divergent',
    titleTr: 'n. Terim Iraksaklık Testi: ∑ a·n / (n+1) (Thomas 10.2 Teorem 7)',
    titleEn: 'n-th Term Divergence Test: ∑ a·n / (n+1) (Thomas 10.2 Theorem 7)',
    categoryTr: 'Teorem 7 / lim a_n ≠ 0 Iraksaması',
    categoryEn: 'Theorem 7 / lim a_n ≠ 0 Divergence',
    seriesLatex: '\\sum_{n=1}^{\\infty} \\frac{a n}{n + 1}, \\quad \\lim_{n \\to \\infty} a_n = a \\neq 0',
    partialSumLatex: 's_n = \\sum_{k=1}^n \\frac{a k}{k+1} \\sim a n \\to \\infty',
    theoremBadgeTr: 'Teorem 7 (n. Terim Testi: lim a_n ≠ 0 ⟹ Iraksak)',
    theoremBadgeEn: 'Theorem 7 (n-th Term Test: lim a_n ≠ 0 ⟹ Divergent)',
    defaultScaleA: 1.0,
    defaultParamR: 0.5,
    defaultMaxN: 15,
    yDomain: [0.0, 15.0],
    descriptionTr:
      'Thomas 10.2 Teorem 7 (Iraksaklık İçin n. Terim Testi): Bir ∑ a_n serisinin yakınsaması için lim a_n = 0 olması zorunludur. Bu seride lim_{n→∞} a·n/(n+1) = a ≠ 0 olduğundan kısmi toplamlara her adımda yaklaşık a kadar sabit bir kütle eklenir ve seri doğrusal olarak ıraksar.',
    descriptionEn:
      'Thomas 10.2 Theorem 7 (The n-th Term Test for Divergence): If ∑ a_n converges, then lim a_n must equal 0. Here lim_{n→∞} a·n/(n+1) = a ≠ 0, so each step adds nearly a constant mass a to the partial sum and the series diverges linearly.',
  },
};

export function simulateInfiniteSeries(
  input: InfiniteSeriesSimulationInput
): InfiniteSeriesSimulationResult {
  const model = INFINITE_SERIES_MODELS[input.modelId] ?? INFINITE_SERIES_MODELS['geometric-series'];

  const rawA =
    typeof input.scaleA === 'number' && Number.isFinite(input.scaleA)
      ? input.scaleA
      : model.defaultScaleA;
  // Ensure positive non-zero scale in [0.2, 2.5]
  const scaleA = Math.round(Math.max(0.2, Math.min(2.5, rawA)) * 100) / 100;

  const rawR =
    typeof input.paramR === 'number' && Number.isFinite(input.paramR)
      ? input.paramR
      : model.defaultParamR;
  // Clamp common ratio r in [-0.9, 1.2]
  const paramR = Math.round(Math.max(-0.9, Math.min(1.2, rawR)) * 100) / 100;

  const rawMaxN =
    typeof input.maxN === 'number' && Number.isFinite(input.maxN)
      ? Math.round(input.maxN)
      : model.defaultMaxN;
  const maxN = Math.max(5, Math.min(40, rawMaxN));

  let isConvergent = false;
  let convergenceStatus: SeriesConvergenceStatus = 'converges-geometric';
  let limitTermAn = 0;
  let theorem7Inconclusive = true;
  let theorem7ForcesDivergence = false;
  let exactSumS: number | null = null;

  if (model.id === 'geometric-series') {
    if (Math.abs(paramR) < 1) {
      isConvergent = true;
      convergenceStatus = 'converges-geometric';
      limitTermAn = 0;
      theorem7Inconclusive = true;
      theorem7ForcesDivergence = false;
      exactSumS = Math.round((scaleA / (1 - paramR)) * 10000) / 10000;
    } else {
      isConvergent = false;
      convergenceStatus = 'diverges-nth-term-test';
      limitTermAn = paramR === 1 ? scaleA : Infinity;
      theorem7Inconclusive = false;
      theorem7ForcesDivergence = true;
      exactSumS = null;
    }
  } else if (model.id === 'telescoping-series') {
    isConvergent = true;
    convergenceStatus = 'converges-telescoping';
    limitTermAn = 0;
    theorem7Inconclusive = true;
    theorem7ForcesDivergence = false;
    exactSumS = Math.round(scaleA * 10000) / 10000;
  } else if (model.id === 'harmonic-divergent') {
    isConvergent = false;
    convergenceStatus = 'diverges-harmonic-an-zero';
    limitTermAn = 0;
    theorem7Inconclusive = true; // Trap: lim a_n = 0 yet series diverges!
    theorem7ForcesDivergence = false;
    exactSumS = null;
  } else {
    // nth-term-divergent
    isConvergent = false;
    convergenceStatus = 'diverges-nth-term-test';
    limitTermAn = scaleA;
    theorem7Inconclusive = false;
    theorem7ForcesDivergence = true;
    exactSumS = null;
  }

  const terms: SeriesTermPoint[] = [];
  let runningSum = 0;

  for (let n = 1; n <= maxN; n++) {
    let an = 0;
    if (model.id === 'geometric-series') {
      an = scaleA * Math.pow(paramR, n - 1);
    } else if (model.id === 'telescoping-series') {
      an = scaleA / (n * (n + 1));
    } else if (model.id === 'harmonic-divergent') {
      an = scaleA / n;
    } else {
      an = (scaleA * n) / (n + 1);
    }

    runningSum += an;

    let snRounded = Math.round(runningSum * 10000) / 10000;
    // Exact closed-form alignment for geometric and telescoping
    if (model.id === 'geometric-series' && Math.abs(1 - paramR) > 1e-9) {
      const exactSn = (scaleA * (1 - Math.pow(paramR, n))) / (1 - paramR);
      snRounded = Math.round(exactSn * 10000) / 10000;
    } else if (model.id === 'telescoping-series') {
      const exactSn = scaleA * (1 - 1 / (n + 1));
      snRounded = Math.round(exactSn * 10000) / 10000;
    }

    const truncErr =
      exactSumS !== null ? Math.round(Math.abs(exactSumS - snRounded) * 10000) / 10000 : null;

    terms.push({
      n,
      an: Math.round(an * 10000) / 10000,
      sn: snRounded,
      truncationError: truncErr,
    });
  }

  const lastTerm = terms[terms.length - 1];
  const partialSumAtMaxN = lastTerm ? lastTerm.sn : 0;
  const truncationErrorAtMaxN = lastTerm ? lastTerm.truncationError : null;

  const isValidDiscount = model.id === 'geometric-series' && paramR >= 0 && paramR < 1;
  const bellmanReturnHorizon = isValidDiscount
    ? Math.round((1 / (1 - paramR)) * 100) / 100
    : null;
  const emaWeightCapturePct =
    model.id === 'geometric-series' && Math.abs(paramR) < 1
      ? Math.round((1 - Math.pow(Math.abs(paramR), maxN)) * 10000) / 100
      : null;

  return {
    modelId: model.id,
    scaleA,
    paramR,
    maxN,
    isConvergent,
    convergenceStatus,
    limitTermAn,
    theorem7Inconclusive,
    theorem7ForcesDivergence,
    exactSumS,
    partialSumAtMaxN,
    truncationErrorAtMaxN,
    terms,
    aiSeriesBridge: {
      bellmanReturnHorizon,
      emaWeightCapturePct,
      descriptionTr: isConvergent
        ? `Pekiştirmeli öğrenmede (RL) γ = ${paramR.toFixed(2)} indirim faktörü ve R = ${scaleA.toFixed(2)} ödülü için toplam beklenen getiri S = ${exactSumS?.toFixed(4)} sınırına yakınsar; N = ${maxN} adımda kesme hatası (truncation error) |S - s_N| = ${truncationErrorAtMaxN?.toFixed(4)} düzeyindedir.`
        : `Seri ıraksak olduğundan sonsuz ufuklu ödül toplamı sınırsız büyür; kararlı eğitim için |γ| < 1 indirim çarpanı veya sonlu ufuk kesmesi zorunludur.`,
      descriptionEn: isConvergent
        ? `In Reinforcement Learning (RL) with discount factor γ = ${paramR.toFixed(2)} and reward R = ${scaleA.toFixed(2)}, cumulative return converges to S = ${exactSumS?.toFixed(4)}, with N = ${maxN}-step truncation error |S - s_N| = ${truncationErrorAtMaxN?.toFixed(4)}.`
        : `Because the series diverges, undiscounted infinite-horizon return grows without bound; stable training requires a discount factor |γ| < 1 or finite horizon truncation.`,
    },
  };
}

export function buildInfiniteSeriesVisualGeometry(
  result: InfiniteSeriesSimulationResult,
  width = 680,
  height = 340
): InfiniteSeriesVisualGeometry {
  const padL = 52;
  const padR = 28;
  const padT = 26;
  const padB = 38;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const allValues = result.terms.flatMap((t) => [t.an, t.sn, 0]);
  if (result.exactSumS !== null) {
    allValues.push(result.exactSumS);
  }

  const rawMin = Math.min(...allValues);
  const rawMax = Math.max(...allValues);
  const span = Math.max(0.5, rawMax - rawMin);
  const yMin = rawMin - span * 0.12;
  const yMax = rawMax + span * 0.15;

  const toPx = (n: number) => {
    const ratio = (n - 0.5) / Math.max(1, result.maxN);
    return Math.round((padL + ratio * plotW) * 100) / 100;
  };

  const toPy = (y: number) => {
    const clamped = Math.max(yMin, Math.min(yMax, y));
    const ratio = (clamped - yMin) / Math.max(1e-6, yMax - yMin);
    return Math.round((padT + plotH * (1 - ratio)) * 100) / 100;
  };

  const zeroLinePy = toPy(0);
  const exactSumLinePy = result.exactSumS !== null ? toPy(result.exactSumS) : null;

  const slotW = plotW / Math.max(1, result.maxN);
  const barW = Math.round(Math.max(4, Math.min(22, slotW * 0.55)) * 100) / 100;

  const termBars = result.terms.map((t) => {
    const cx = toPx(t.n);
    const barX = Math.round((cx - barW / 2) * 100) / 100;
    const pyAn = toPy(t.an);
    const barY = Math.min(zeroLinePy, pyAn);
    const barH = Math.max(1.5, Math.round(Math.abs(zeroLinePy - pyAn) * 100) / 100);
    const dotPy = toPy(t.sn);

    return {
      n: t.n,
      an: t.an,
      sn: t.sn,
      barX,
      barY,
      barW,
      barH,
      dotPx: cx,
      dotPy,
    };
  });

  const partialSumPolylineD =
    termBars.length > 0
      ? termBars
          .map((b, idx) => `${idx === 0 ? 'M' : 'L'} ${b.dotPx} ${b.dotPy}`)
          .join(' ')
      : '';

  return {
    viewBox: `0 0 ${width} ${height}`,
    width,
    height,
    zeroLinePy,
    exactSumLinePy,
    partialSumPolylineD,
    termBars,
  };
}

