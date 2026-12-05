/**
 * Thomas' Calculus 13e Chapter 7.4 - Relative Rates of Growth
 *
 * Mathematical Foundations:
 * 1. Rates of growth comparison as x -> infinity:
 *    - f grows faster than g if lim_{x -> inf} f(x)/g(x) = inf (or lim g(x)/f(x) = 0). Notation: g = o(f).
 *    - f and g grow at the same rate if lim_{x -> inf} f(x)/g(x) = L (0 < L < inf). Notation: f = O(g) and g = O(f).
 *    - f grows slower than g if lim_{x -> inf} f(x)/g(x) = 0. Notation: f = o(g).
 * 2. Big-O notation:
 *    - f = O(g) if there exists M > 0 and x0 such that |f(x)| <= M |g(x)| for all x >= x0.
 * 3. Dominance Hierarchy:
 *    ln(ln x) << ln x << x^a << x^b << e^x << x! << x^x (0 < a < b).
 * 4. AI & Computational Complexity Bridge:
 *    - Full Attention FLOPs / memory: O(N^2)
 *    - Linear / Recurrent Attention: O(N)
 *    - Context window length explosion as N -> inf.
 *
 * Developer: Kenan AY
 */

export type GrowthModelId =
  | 'exponential-vs-poly'
  | 'log-vs-root'
  | 'same-rate-linear'
  | 'ai-attention-scaling';

export type GrowthAsymptoticType = 'f-faster' | 'same-rate' | 'g-faster';

export interface GrowthModelMeta {
  readonly id: GrowthModelId;
  readonly nameTr: string;
  readonly nameEn: string;
  readonly shortLabelTr: string;
  readonly shortLabelEn: string;
  readonly fFormulaLatex: string;
  readonly gFormulaLatex: string;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
  readonly defaultParam: number; // e.g. polynomial power or root power
  readonly defaultX: number;
  readonly xMin: number;
  readonly xMax: number;
}

export const GROWTH_MODELS: Record<GrowthModelId, GrowthModelMeta> = {
  'exponential-vs-poly': {
    id: 'exponential-vs-poly',
    nameTr: 'Model 1: Üstel Baskınlık (eˣ vs xᵏ Polinomu)',
    nameEn: 'Model 1: Exponential Dominance (eˣ vs xᵏ Polynomial)',
    shortLabelTr: 'Üstel Baskınlık',
    shortLabelEn: 'Exponential Dominance',
    fFormulaLatex: 'f(x) = e^x',
    gFormulaLatex: 'g(x) = x^k',
    descriptionTr: "Üstel fonksiyon eˣ, herhangi bir k dereceli polinomdan (xᵏ) sonsuza giderken daima katbekat hızlı büyür: lim xᵏ/eˣ = 0.",
    descriptionEn: "Exponential function eˣ strictly dominates any polynomial xᵏ as x -> infinity: lim xᵏ/eˣ = 0 by repeated L'Hôpital rule.",
    defaultParam: 3, // k = 3 => x^3
    defaultX: 10,
    xMin: 1,
    xMax: 20
  },
  'log-vs-root': {
    id: 'log-vs-root',
    nameTr: 'Model 2: Logaritmik Sönümleme (ln x vs xᵃ Kökü)',
    nameEn: 'Model 2: Logarithmic Slowness (ln x vs xᵃ Power)',
    shortLabelTr: 'Logaritmik Sönümleme',
    shortLabelEn: 'Logarithmic Slowness',
    fFormulaLatex: 'f(x) = \\ln(x)',
    gFormulaLatex: 'g(x) = x^a',
    descriptionTr: "Doğal logaritma ln(x), ne kadar küçük olursa olsun pozitif herhangi bir kuvvetten (xᵃ, a > 0) daima daha yavaş büyür: lim ln(x)/xᵃ = 0.",
    descriptionEn: "Natural log ln(x) grows slower than any positive power xᵃ as x -> infinity: lim ln(x)/xᵃ = 0.",
    defaultParam: 0.5, // a = 0.5 => sqrt(x)
    defaultX: 100,
    xMin: 2,
    xMax: 250
  },
  'same-rate-linear': {
    id: 'same-rate-linear',
    nameTr: 'Model 3: Eşdeğer Büyüme (√(x² + C) vs x)',
    nameEn: 'Model 3: Same Rate of Growth (√(x² + C) vs x)',
    shortLabelTr: 'Eşdeğer Büyüme',
    shortLabelEn: 'Same Rate of Growth',
    fFormulaLatex: 'f(x) = \\sqrt{x^2 + C}',
    gFormulaLatex: 'g(x) = x',
    descriptionTr: "Sabit terim C ne olursa olsun, kök altındaki x² baskın çıkarak lim √(x²+C)/x = 1 limitini verir; f ve g aynı hızda büyür.",
    descriptionEn: "Regardless of constant C, the quadratic term dominates, yielding lim √(x²+C)/x = 1; f and g grow at the same asymptotic rate.",
    defaultParam: 5, // C = 5 => sqrt(x^2 + 5)
    defaultX: 50,
    xMin: 1,
    xMax: 100
  },
  'ai-attention-scaling': {
    id: 'ai-attention-scaling',
    nameTr: 'Model 4: Yapay Zekâ Transformer Karmaşıklığı (N² vs N)',
    nameEn: 'Model 4: AI Transformer Complexity (N² vs N)',
    shortLabelTr: 'Transformer Dikkat',
    shortLabelEn: 'Transformer Attention',
    fFormulaLatex: 'f(N) = N^2 \\text{ (Standart Dikkat)}',
    gFormulaLatex: 'g(N) = N \\text{ (Doğrusal Dikkat)}',
    descriptionTr: "Transformer tam dikkat matrisi O(N²) ile kuadratik ölçeklenirken, doğrusal dikkat O(N) bellek harcar; bağlam uzadıkça oran N kat patlar.",
    descriptionEn: "Standard self-attention scales as O(N²) quadratic FLOPs/memory while linear attention scales as O(N); the memory ratio explodes linearly with context length.",
    defaultParam: 64, // head dimension d
    defaultX: 2048,
    xMin: 256,
    xMax: 8192
  }
};

export interface GrowthPoint {
  readonly x: number;
  readonly fVal: number;
  readonly gVal: number;
  readonly ratio: number; // f(x) / g(x)
  readonly logRatio: number; // log10(ratio)
}

export interface GrowthComparisonState {
  readonly modelId: GrowthModelId;
  readonly x: number;
  readonly param: number;
  readonly fVal: number;
  readonly gVal: number;
  readonly ratio: number;
  readonly inverseRatio: number;
  readonly classification: GrowthAsymptoticType;
  readonly lHopitalExplanationTr: string;
  readonly lHopitalExplanationEn: string;
  readonly bigOSymbol: string;
  readonly points: readonly GrowthPoint[];
}

export interface AttentionScalingStep {
  readonly seqLengthN: number;
  readonly standardAttentionFlops: number; // 2 * N^2 * d
  readonly linearAttentionFlops: number;   // 2 * N * d^2
  readonly memoryRatio: number;            // N / d
}

/**
 * Computes f(x) and g(x) according to the selected canonical model.
 */
export function evaluateGrowthFunctions(
  modelId: GrowthModelId,
  x: number,
  param: number
): { fVal: number; gVal: number } {
  const safeX = Math.max(1e-6, x);

  switch (modelId) {
    case 'exponential-vs-poly': {
      // f(x) = e^x, g(x) = x^k
      const fVal = Math.exp(Math.min(safeX, 100)); // cap to avoid Infinity in JS
      const gVal = Math.pow(safeX, param);
      return { fVal, gVal };
    }
    case 'log-vs-root': {
      // f(x) = ln x, g(x) = x^a
      const fVal = Math.log(safeX);
      const gVal = Math.pow(safeX, param);
      return { fVal, gVal };
    }
    case 'same-rate-linear': {
      // f(x) = sqrt(x^2 + C), g(x) = x
      const fVal = Math.sqrt(safeX * safeX + param);
      const gVal = safeX;
      return { fVal, gVal };
    }
    case 'ai-attention-scaling': {
      // f(N) = N^2, g(N) = N
      const fVal = safeX * safeX;
      const gVal = safeX;
      return { fVal, gVal };
    }
  }
}

/**
 * Generates an array of curve sample points across [xMin, xMax].
 */
export function generateGrowthPoints(
  modelId: GrowthModelId,
  xMin: number,
  xMax: number,
  steps: number,
  param: number
): GrowthPoint[] {
  const points: GrowthPoint[] = [];
  const count = Math.max(10, steps);

  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const xVal = xMin + t * (xMax - xMin);
    const { fVal, gVal } = evaluateGrowthFunctions(modelId, xVal, param);
    const ratio = gVal !== 0 ? fVal / gVal : 0;
    const logRatio = ratio > 0 ? Math.log10(ratio) : 0;

    points.push({
      x: xVal,
      fVal,
      gVal,
      ratio,
      logRatio
    });
  }

  return points;
}

/**
 * Calculates the complete state for Section 7.4.
 */
export function calculateGrowthState(
  modelId: GrowthModelId,
  x: number,
  param: number,
  pointCount = 40
): GrowthComparisonState {
  const model = GROWTH_MODELS[modelId];
  const { fVal, gVal } = evaluateGrowthFunctions(modelId, x, param);
  const ratio = gVal !== 0 ? fVal / gVal : 0;
  const inverseRatio = fVal !== 0 ? gVal / fVal : 0;

  const points = generateGrowthPoints(modelId, model.xMin, model.xMax, pointCount, param);

  let classification: GrowthAsymptoticType;
  let lHopitalExplanationTr = '';
  let lHopitalExplanationEn = '';
  let bigOSymbol = '';

  switch (modelId) {
    case 'exponential-vs-poly':
      classification = 'f-faster';
      lHopitalExplanationTr = `L'Hôpital Kuralı (${param} kez türev): lim_{x→∞} eˣ / x^${param} = lim_{x→∞} eˣ / ${param}! = ∞. Üstel fonksiyon eˣ, x^${param} polinomundan daima daha hızlı büyür.`;
      lHopitalExplanationEn = `L'Hôpital's Rule (${param} derivatives): lim_{x→∞} eˣ / x^${param} = lim_{x→∞} eˣ / ${param}! = ∞. Exponential eˣ strictly grows faster than x^${param}.`;
      bigOSymbol = `x^${param} = o(e^x)`;
      break;

    case 'log-vs-root':
      classification = 'g-faster';
      lHopitalExplanationTr = `L'Hôpital Kuralı (1 kez türev): lim_{x→∞} (1/x) / (${param} x^${(param - 1).toFixed(1)}) = lim_{x→∞} (1/${param}) · (1 / x^${param}) = 0. Doğal logaritma ln(x), x^${param} kökünden daima daha yavaş büyür.`;
      lHopitalExplanationEn = `L'Hôpital's Rule (1 derivative): lim_{x→∞} (1/x) / (${param} x^${(param - 1).toFixed(1)}) = lim_{x→∞} (1/${param}) · (1 / x^${param}) = 0. Natural log ln(x) grows strictly slower than x^${param}.`;
      bigOSymbol = `\\ln(x) = o(x^{${param}})`;
      break;

    case 'same-rate-linear':
      classification = 'same-rate';
      lHopitalExplanationTr = `Cebirsel Limit: lim_{x→∞} √(x² + ${param}) / x = lim_{x→∞} √(1 + ${param}/x²) = 1. Limit sonlu ve pozitif (L = 1) olduğundan f ve g aynı hızda büyür.`;
      lHopitalExplanationEn = `Algebraic Limit: lim_{x→∞} √(x² + ${param}) / x = lim_{x→∞} √(1 + ${param}/x²) = 1. Since the limit is finite and positive (L = 1), f and g grow at the same asymptotic rate.`;
      bigOSymbol = `\\sqrt{x^2 + ${param}} \\sim x \\text{ ve } f = O(g), g = O(f)`;
      break;

    case 'ai-attention-scaling':
      classification = 'f-faster';
      lHopitalExplanationTr = `Karmaşıklık Oranı: lim_{N→∞} N² / N = lim_{N→∞} N = ∞. Dizi uzunluğu uzadıkça standart Transformer dikkati O(N²) bellek dar boğazına girer.`;
      lHopitalExplanationEn = `Complexity Ratio: lim_{N→∞} N² / N = lim_{N→∞} N = ∞. As sequence length N increases, quadratic standard attention triggers an O(N²) memory bottleneck.`;
      bigOSymbol = `O(N) = o(N^2)`;
      break;
  }

  return {
    modelId,
    x,
    param,
    fVal,
    gVal,
    ratio,
    inverseRatio,
    classification,
    lHopitalExplanationTr,
    lHopitalExplanationEn,
    bigOSymbol,
    points
  };
}

/**
 * Computes AI Transformer attention scaling metrics across different sequence lengths.
 */
export function simulateAttentionScaling(
  seqLengths: number[] = [512, 1024, 2048, 4096, 8192, 16384],
  hiddenDim = 64
): AttentionScalingStep[] {
  return seqLengths.map((n) => {
    const standardAttentionFlops = 2 * n * n * hiddenDim;
    const linearAttentionFlops = 2 * n * hiddenDim * hiddenDim;
    const memoryRatio = n / hiddenDim;

    return {
      seqLengthN: n,
      standardAttentionFlops,
      linearAttentionFlops,
      memoryRatio
    };
  });
}
