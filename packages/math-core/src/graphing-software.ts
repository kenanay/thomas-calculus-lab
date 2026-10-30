import type {MathResult, Point2D} from './index';

export type GraphingFunctionId =
  | 'cubic-roots'
  | 'high-freq-sine'
  | 'rational-asymptote'
  | 'adversarial-noise';

export type ViewingWindow = Readonly<{
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}>;

export type WindowPreset = Readonly<{
  id: string;
  labelTr: string;
  labelEn: string;
  window: ViewingWindow;
  explanationTr: string;
  explanationEn: string;
  sampleCount?: number;
}>;

export type GraphingFunctionInfo = Readonly<{
  id: GraphingFunctionId;
  nameTr: string;
  nameEn: string;
  formulaLatex: string;
  descriptionTr: string;
  descriptionEn: string;
  defaultWindow: ViewingWindow;
  presets: readonly WindowPreset[];
  recommendedSampleCount: number;
  hasAsymptote: boolean;
}>;

export const GRAPHING_CATALOG: Readonly<Record<GraphingFunctionId, GraphingFunctionInfo>> = {
  'cubic-roots': {
    id: 'cubic-roots',
    nameTr: 'Kübik Polinom (Kök Tuzağı)',
    nameEn: 'Cubic Polynomial (Root Trap)',
    formulaLatex: 'f(x) = x^3 - 49x',
    descriptionTr:
      'Dar bir pencerede yerel tepe/çukur görünürken, gerçek kökler (x = -7, 0, 7) pencere dışına taşarak yanlış kanı oluşturur.',
    descriptionEn:
      'In a narrow window local extrema appear, but the true roots (x = -7, 0, 7) lie outside the frame, misleading the viewer.',
    defaultWindow: {xMin: -3, xMax: 3, yMin: -60, yMax: 60},
    recommendedSampleCount: 120,
    hasAsymptote: false,
    presets: [
      {
        id: 'narrow-misleading',
        labelTr: 'Dar Pencere (Yanıltıcı)',
        labelEn: 'Narrow Window (Misleading)',
        window: {xMin: -3, xMax: 3, yMin: -60, yMax: 60},
        explanationTr: 'Kökler x = ±7 pencerenin dışında kaldığı için fonksiyonun sadece tek kökü varmış gibi görünür.',
        explanationEn: 'Roots x = ±7 lie outside, making the function appear to have only a single root at origin.'
      },
      {
        id: 'broad-optimal',
        labelTr: 'Geniş Pencere (Optimal)',
        labelEn: 'Broad Window (Optimal)',
        window: {xMin: -10, xMax: 10, yMin: -150, yMax: 150},
        explanationTr: 'Tüm kökler (-7, 0, 7) ve yerel ekstremumlar eksiksiz ve orantılı biçimde açığa çıkar.',
        explanationEn: 'All three roots (-7, 0, 7) and local extrema are completely and proportionally revealed.'
      }
    ]
  },
  'high-freq-sine': {
    id: 'high-freq-sine',
    nameTr: 'Yüksek Frekanslı Sinüs (Aliasing / Örtüşme)',
    nameEn: 'High-Frequency Sine (Aliasing Artifacts)',
    formulaLatex: 'f(x) = \\sin(50x)',
    descriptionTr:
      'Örnekleme sıklığı yetersiz olduğunda Nyquist sınırının altına düşülür ve ekranda sahte, yapay düşük frekanslı dalgalar belirir.',
    descriptionEn:
      'When sampling rate falls below the Nyquist threshold, false low-frequency pseudo-waves (aliasing) appear.',
    defaultWindow: {xMin: 0, xMax: 2, yMin: -1.25, yMax: 1.25},
    recommendedSampleCount: 300,
    hasAsymptote: false,
    presets: [
      {
        id: 'under-sampled',
        labelTr: 'Yetersiz Örnekleme (15 Nokta)',
        labelEn: 'Under-sampled (15 Points)',
        window: {xMin: 0, xMax: 2, yMin: -1.25, yMax: 1.25},
        explanationTr: '15 nokta çok seyrektir; ortaya çıkan yavaş salınım tamamen bilgisayarın uydurduğu sahte bir dalgadır (aliasing).',
        explanationEn: '15 samples is too sparse; the apparent slow oscillation is a purely artificial aliasing illusion.',
        sampleCount: 15
      },
      {
        id: 'nyquist-adequate',
        labelTr: 'Yeterli Örnekleme (400 Nokta)',
        labelEn: 'Adequate Sampling (400 Points)',
        window: {xMin: 0, xMax: 2, yMin: -1.25, yMax: 1.25},
        explanationTr: 'Yüksek örnekleme sıklığı ile gerçek sık frekanslı sinüzoidal dalga aslına sadık biçimde çizilir.',
        explanationEn: 'High sampling density faithfully resolves the true rapid 50-radian sinusoidal frequency.',
        sampleCount: 400
      }
    ]
  },
  'rational-asymptote': {
    id: 'rational-asymptote',
    nameTr: 'Rasyonel Fonksiyon (Sahte Düşey Çizgi)',
    nameEn: 'Rational Function (False Vertical Line)',
    formulaLatex: 'f(x) = \\frac{1}{x - 2}',
    descriptionTr:
      'Basit çizim yazılımları x = 2 asimptotunda -∞ ile +∞ arasındaki ayrık noktaları düz çizgiyle birleştirerek yanlış bir düşey kol çizer.',
    descriptionEn:
      'Naive plotters connect points across x = 2 between -∞ and +∞ with a false vertical line segment.',
    defaultWindow: {xMin: -2, xMax: 6, yMin: -10, yMax: 10},
    recommendedSampleCount: 200,
    hasAsymptote: true,
    presets: [
      {
        id: 'asymptote-standard',
        labelTr: 'Standart Pencere',
        labelEn: 'Standard Window',
        window: {xMin: -2, xMax: 6, yMin: -10, yMax: 10},
        explanationTr: 'x = 2 noktasında düşey asimptot yer alır; akıllı çizim iki kolu birbirinden ayırmalıdır.',
        explanationEn: 'Vertical asymptote at x = 2; smart plotting must disconnect the branches instead of bridging them.'
      }
    ]
  },
  'adversarial-noise': {
    id: 'adversarial-noise',
    nameTr: 'Yüksek Frekanslı Gürültü (Adversarial Parazit)',
    nameEn: 'High-Frequency Noise (Adversarial Perturbation)',
    formulaLatex: 'f(x) = \\cos(x) + 0.05\\sin(120x)',
    descriptionTr:
      'Kaba örnekleme küçük ölçekli dalgalanmaları tamamen filtreleyip gizlerken, ince örnekleme parazitli yüzeyi açığa çıkarır.',
    descriptionEn:
      'Coarse sampling completely masks high-frequency oscillations, while fine resolution reveals micro-textures.',
    defaultWindow: {xMin: -3, xMax: 3, yMin: -1.3, yMax: 1.3},
    recommendedSampleCount: 250,
    hasAsymptote: false,
    presets: [
      {
        id: 'coarse-smooth',
        labelTr: 'Kaba Görünüm (Pürüzsüz Yanılgı)',
        labelEn: 'Coarse View (Smooth Illusion)',
        window: {xMin: -3, xMax: 3, yMin: -1.3, yMax: 1.3},
        explanationTr: 'Düşük örnekleme sıklığı mikro salınımları yutarak fonksiyonu saf kosinüs gibi gösterir.',
        explanationEn: 'Low sampling density swallows micro-oscillations, falsely depicting a smooth cosine curve.',
        sampleCount: 30
      },
      {
        id: 'fine-perturbed',
        labelTr: 'Detaylı Görünüm (Gerçek Dalgalanma)',
        labelEn: 'Detailed View (True Perturbation)',
        window: {xMin: -3, xMax: 3, yMin: -1.3, yMax: 1.3},
        explanationTr: 'Yüksek çözünürlük ile derin öğrenmedeki adversarial parazitlere benzeyen mikro titreşimler görünür olur.',
        explanationEn: 'High resolution reveals micro-ripples analogous to adversarial perturbations in deep learning.',
        sampleCount: 450
      }
    ]
  }
};

export function evaluateGraphingFunction(
  id: GraphingFunctionId,
  x: number
): number | null {
  if (!Number.isFinite(x)) return null;

  switch (id) {
    case 'cubic-roots':
      return x * x * x - 49 * x;
    case 'high-freq-sine':
      return Math.sin(50 * x);
    case 'rational-asymptote': {
      const denom = x - 2;
      if (Math.abs(denom) < 1e-12) return null;
      return 1 / denom;
    }
    case 'adversarial-noise':
      return Math.cos(x) + 0.05 * Math.sin(120 * x);
  }
}

export type SamplingResult = Readonly<{
  points: readonly Point2D[];
  smartSegments: readonly (readonly Point2D[])[];
  naiveSegments: readonly (readonly Point2D[])[];
  sampleCount: number;
  hasAsymptoteJump: boolean;
  isAliased: boolean;
}>;

export function generateGraphSamples(
  id: GraphingFunctionId,
  window: ViewingWindow,
  sampleCount: number,
  smartAsymptoteHandling = true
): MathResult<SamplingResult> {
  if (sampleCount < 4 || sampleCount > 5000 || !Number.isInteger(sampleCount)) {
    return {
      ok: false,
      issues: [{
        code: 'DOMAIN',
        messageKey: 'graphing.invalidSampleCount',
        details: {sampleCount}
      }]
    };
  }

  if (window.xMin >= window.xMax || window.yMin >= window.yMax) {
    return {
      ok: false,
      issues: [{
        code: 'DOMAIN',
        messageKey: 'graphing.invalidWindow',
        details: {xMin: window.xMin, xMax: window.xMax, yMin: window.yMin, yMax: window.yMax}
      }]
    };
  }

  const step = (window.xMax - window.xMin) / (sampleCount - 1);
  const points: Point2D[] = [];
  const naiveSegments: Point2D[][] = [[]];
  const smartSegments: Point2D[][] = [[]];

  let hasAsymptoteJump = false;
  let prevY: number | null = null;
  const ySpan = window.yMax - window.yMin;

  for (let i = 0; i < sampleCount; i += 1) {
    const x = window.xMin + i * step;
    const y = evaluateGraphingFunction(id, x);

    if (y !== null && Number.isFinite(y)) {
      const pt: Point2D = {x, y};
      points.push(pt);

      // Naive segment collector
      naiveSegments[naiveSegments.length - 1]!.push(pt);

      // Smart asymptote detection:
      // If previous point exists and y changes sign with a steep jump (greater than 0.7 * ySpan)
      if (prevY !== null && id === 'rational-asymptote') {
        const isSignOpposite = (prevY > 0 && y < 0) || (prevY < 0 && y > 0);
        const jumpDistance = Math.abs(y - prevY);
        if (isSignOpposite && jumpDistance > ySpan * 0.5) {
          hasAsymptoteJump = true;
          // Start a new disconnected smart segment
          smartSegments.push([pt]);
          prevY = y;
          continue;
        }
      }

      smartSegments[smartSegments.length - 1]!.push(pt);
      prevY = y;
    } else {
      // Discontinuity / undefined point
      hasAsymptoteJump = true;
      if (smartSegments[smartSegments.length - 1]!.length > 0) {
        smartSegments.push([]);
      }
      if (naiveSegments[naiveSegments.length - 1]!.length > 0) {
        naiveSegments.push([]);
      }
      prevY = null;
    }
  }

  // Aliasing check:
  // For sin(50x), period is 2pi / 50 approx 0.1256.
  // Nyquist criterion requires at least 2 samples per period -> step < 0.0628.
  const isAliased = id === 'high-freq-sine' && step > 0.06;

  // Filter out empty segments
  const cleanSmart = smartSegments.filter((seg) => seg.length > 0);
  const cleanNaive = naiveSegments.filter((seg) => seg.length > 0);

  return {
    ok: true,
    value: {
      points,
      smartSegments: smartAsymptoteHandling ? cleanSmart : cleanNaive,
      naiveSegments: cleanNaive,
      sampleCount,
      hasAsymptoteJump,
      isAliased
    },
    issues: []
  };
}
