export type PathIndModelId =
  | 'thomas-ex1-polynomial-potential'
  | 'thomas-ex2-exponential-trig-potential'
  | 'thomas-ex3-nonconservative-curl'
  | 'ai-energy-landscape-potential';

export interface PathIndModelSpec {
  readonly id: PathIndModelId;
  readonly fieldTex: string;
  readonly potentialTex: string;
  readonly curlTestTex: string;
  readonly isConservative: boolean;
  readonly curlResidual: number;
  readonly potentialA: number | null;
  readonly potentialB: number | null;
  readonly shortLabel: string;
}

export interface PathIndCurvePoint {
  readonly t: number;
  readonly x: number;
  readonly y: number;
  readonly fx: number;
  readonly fy: number;
  readonly cumulativeWork: number;
  readonly potentialVal: number | null;
}

export interface PathIndComparisonRow {
  readonly segments: number;
  readonly path1Work: number;
  readonly path2Work: number;
  readonly loopDiff: number;
}

export interface PathIndInput {
  readonly modelId: PathIndModelId;
  readonly bendB: number;
  readonly segments: number;
}

export interface PathIndResult {
  readonly modelId: PathIndModelId;
  readonly bendB: number;
  readonly segments: number;
  readonly isConservative: boolean;
  readonly curlResidual: number;
  readonly exactPath1Work: number;
  readonly exactPath2Work: number;
  readonly exactLoopDiff: number;
  readonly approxPath1Work: number;
  readonly approxPath2Work: number;
  readonly approxLoopDiff: number;
  readonly potentialDiff: number | null;
  readonly path1Samples: readonly PathIndCurvePoint[];
  readonly path2Samples: readonly PathIndCurvePoint[];
  readonly comparisonRows: readonly PathIndComparisonRow[];
}

const PATH_IND_MODELS: readonly PathIndModelSpec[] = [
  {
    id: 'thomas-ex1-polynomial-potential',
    fieldTex: '\\mathbf{F}(x, y) = \\langle 2xy + 1,\\; x^2 + y \\rangle',
    potentialTex: 'f(x, y) = x^2 y + \\tfrac{1}{2}y^2 + x',
    curlTestTex: 'N_x - M_y = 2x - 2x = 0 \\;(\\text{Korunumlu})',
    isConservative: true,
    curlResidual: 0,
    potentialA: 0,
    potentialB: 12,
    shortLabel: 'Polinom Potansiyel (f(B)−f(A)=12)'
  },
  {
    id: 'thomas-ex2-exponential-trig-potential',
    fieldTex:
      '\\mathbf{F} = \\langle \\tfrac{1}{2}e^{x/2}\\cos(\\tfrac{\\pi y}{4}) + y,\\; -\\tfrac{\\pi}{4}e^{x/2}\\sin(\\tfrac{\\pi y}{4}) + x \\rangle',
    potentialTex: 'f(x, y) = e^{x/2}\\cos(\\tfrac{\\pi y}{4}) + xy',
    curlTestTex: 'N_x - M_y = 0 \\;(\\text{Korunumlu})',
    isConservative: true,
    curlResidual: 0,
    potentialA: 1,
    potentialB: 4,
    shortLabel: 'Üstel-Trig Potansiyel (f(B)−f(A)=3)'
  },
  {
    id: 'thomas-ex3-nonconservative-curl',
    fieldTex: '\\mathbf{F}(x, y) = \\langle -y,\\; 2x \\rangle',
    potentialTex: '\\text{Yok } (\\mathbf{F} \\neq \\nabla f)',
    curlTestTex: 'N_x - M_y = 2 - (-1) = 3 \\neq 0 \\;(\\text{Yola Bağımlı})',
    isConservative: false,
    curlResidual: 3,
    potentialA: null,
    potentialB: null,
    shortLabel: 'Korunumsuz Alan (W₁=2, W₂=2−2b)'
  },
  {
    id: 'ai-energy-landscape-potential',
    fieldTex:
      '\\mathbf{F} = -\\nabla E = \\langle -(x-1) - \\tfrac{1}{2}xy^2,\\; -(y-1) - \\tfrac{1}{2}x^2y \\rangle',
    potentialTex:
      'f(x, y) = -E(x, y) = -\\tfrac{1}{2}[(x-1)^2+(y-1)^2] - \\tfrac{1}{4}x^2y^2',
    curlTestTex: 'N_x - M_y = -xy - (-xy) = 0 \\;(\\text{Korunumlu EBM})',
    isConservative: true,
    curlResidual: 0,
    potentialA: -1,
    potentialB: -5,
    shortLabel: 'AI Enerji Peyzajı (E(A)−E(B)=−4)'
  }
];

function clampVal(v: number, lo: number, hi: number): number {
  if (!Number.isFinite(v)) return lo;
  return Math.min(hi, Math.max(lo, v));
}

export function getPathIndModels(): readonly PathIndModelSpec[] {
  return PATH_IND_MODELS;
}

export function getPathIndModel(modelId: PathIndModelId): PathIndModelSpec {
  const found = PATH_IND_MODELS.find((m) => m.id === modelId);
  return found ?? PATH_IND_MODELS[0]!;
}

export function evaluatePathIndPotential(
  modelId: PathIndModelId,
  x: number,
  y: number
): number | null {
  switch (modelId) {
    case 'thomas-ex1-polynomial-potential':
      return x * x * y + 0.5 * y * y + x;
    case 'thomas-ex2-exponential-trig-potential':
      return Math.exp(0.5 * x) * Math.cos((Math.PI * y) / 4) + x * y;
    case 'thomas-ex3-nonconservative-curl':
      return null;
    case 'ai-energy-landscape-potential':
      return (
        -0.5 * ((x - 1) * (x - 1) + (y - 1) * (y - 1)) - 0.25 * x * x * y * y
      );
  }
}

export function evaluatePathIndField(
  modelId: PathIndModelId,
  x: number,
  y: number
): {readonly fx: number; readonly fy: number} {
  switch (modelId) {
    case 'thomas-ex1-polynomial-potential':
      return {fx: 2 * x * y + 1, fy: x * x + y};
    case 'thomas-ex2-exponential-trig-potential': {
      const ex = Math.exp(0.5 * x);
      const ang = (Math.PI * y) / 4;
      return {
        fx: 0.5 * ex * Math.cos(ang) + y,
        fy: -(Math.PI / 4) * ex * Math.sin(ang) + x
      };
    }
    case 'thomas-ex3-nonconservative-curl':
      return {fx: -y, fy: 2 * x};
    case 'ai-energy-landscape-potential':
      return {
        fx: -(x - 1) - 0.5 * x * y * y,
        fy: -(y - 1) - 0.5 * x * x * y
      };
  }
}

export function evaluateBowedPath(
  t: number,
  bendB: number
): {readonly x: number; readonly y: number; readonly dx: number; readonly dy: number} {
  const quad = t * (1 - t);
  const dQuad = 1 - 2 * t;
  return {
    x: 2 * t - bendB * quad,
    y: 2 * t + bendB * quad,
    dx: 2 - bendB * dQuad,
    dy: 2 + bendB * dQuad
  };
}

export function integratePathWorkMidpoint(
  modelId: PathIndModelId,
  bendB: number,
  segments: number
): number {
  const dt = 1 / segments;
  let total = 0;
  for (let i = 0; i < segments; i += 1) {
    const t = (i + 0.5) * dt;
    const p = evaluateBowedPath(t, bendB);
    const f = evaluatePathIndField(modelId, p.x, p.y);
    total += (f.fx * p.dx + f.fy * p.dy) * dt;
  }
  return total;
}

export function exactPathWork(
  modelId: PathIndModelId,
  bendB: number
): number {
  switch (modelId) {
    case 'thomas-ex1-polynomial-potential':
      return 12;
    case 'thomas-ex2-exponential-trig-potential':
      return 3;
    case 'thomas-ex3-nonconservative-curl':
      return 2 - 2 * bendB;
    case 'ai-energy-landscape-potential':
      return -4;
  }
}

function buildPathSamples(
  modelId: PathIndModelId,
  bendB: number,
  sampleCount: number
): readonly PathIndCurvePoint[] {
  const dt = 1 / sampleCount;
  const pts: PathIndCurvePoint[] = [];
  let cumW = 0;
  for (let i = 0; i <= sampleCount; i += 1) {
    const t = i / sampleCount;
    if (i > 0) {
      const tMid = (i - 0.5) * dt;
      const pm = evaluateBowedPath(tMid, bendB);
      const fm = evaluatePathIndField(modelId, pm.x, pm.y);
      cumW += (fm.fx * pm.dx + fm.fy * pm.dy) * dt;
    }
    const p = evaluateBowedPath(t, bendB);
    const f = evaluatePathIndField(modelId, p.x, p.y);
    pts.push({
      t,
      x: p.x,
      y: p.y,
      fx: f.fx,
      fy: f.fy,
      cumulativeWork: cumW,
      potentialVal: evaluatePathIndPotential(modelId, p.x, p.y)
    });
  }
  return pts;
}

export function evaluatePathIndependence(input: PathIndInput): PathIndResult {
  const spec = getPathIndModel(input.modelId);
  const bendB = clampVal(input.bendB, -1.5, 1.5);
  const segments = Math.min(
    80,
    Math.max(4, Math.round(Number.isFinite(input.segments) ? input.segments : 20))
  );

  const exactPath1Work = exactPathWork(spec.id, 0);
  const exactPath2Work = exactPathWork(spec.id, bendB);
  const exactLoopDiff = exactPath1Work - exactPath2Work;

  const approxPath1Work = integratePathWorkMidpoint(spec.id, 0, segments);
  const approxPath2Work = integratePathWorkMidpoint(spec.id, bendB, segments);
  const approxLoopDiff = approxPath1Work - approxPath2Work;

  const potentialDiff =
    spec.potentialA !== null && spec.potentialB !== null
      ? spec.potentialB - spec.potentialA
      : null;

  const path1Samples = buildPathSamples(spec.id, 0, 36);
  const path2Samples = buildPathSamples(spec.id, bendB, 36);

  const grids = [8, 16, 32, 64] as const;
  const comparisonRows: PathIndComparisonRow[] = grids.map((seg) => {
    const w1 = integratePathWorkMidpoint(spec.id, 0, seg);
    const w2 = integratePathWorkMidpoint(spec.id, bendB, seg);
    return {
      segments: seg,
      path1Work: w1,
      path2Work: w2,
      loopDiff: w1 - w2
    };
  });

  return {
    modelId: spec.id,
    bendB,
    segments,
    isConservative: spec.isConservative,
    curlResidual: spec.curlResidual,
    exactPath1Work,
    exactPath2Work,
    exactLoopDiff,
    approxPath1Work,
    approxPath2Work,
    approxLoopDiff,
    potentialDiff,
    path1Samples,
    path2Samples,
    comparisonRows
  };
}
