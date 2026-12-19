export type Taylor2DModelId =
  | 'thomas-ex1-exp-cos'
  | 'thomas-ex2-rational-inv'
  | 'thomas-trig-wave'
  | 'ai-logistic-hessian-bowl';

export interface Taylor2DModelSpec {
  readonly id: Taylor2DModelId;
  readonly formulaTex: string;
  readonly t2OriginTex: string;
  readonly defaultX0: number;
  readonly defaultY0: number;
  readonly defaultH: number;
  readonly defaultK: number;
  readonly minCoord: number;
  readonly maxCoord: number;
  readonly maxStep: number;
  readonly zDisplayMin: number;
  readonly zDisplayMax: number;
  readonly shortLabel: string;
}

export interface Taylor2DScaleRow {
  readonly scale: number;
  readonly h: number;
  readonly k: number;
  readonly trueVal: number;
  readonly t1Val: number;
  readonly t2Val: number;
  readonly absErr1: number;
  readonly absErr2: number;
  readonly improvementFactor: number | null;
}

export interface Taylor2DInput {
  readonly modelId: Taylor2DModelId;
  readonly x0: number;
  readonly y0: number;
  readonly h: number;
  readonly k: number;
}

export interface Taylor2DResult {
  readonly modelId: Taylor2DModelId;
  readonly x0: number;
  readonly y0: number;
  readonly z0: number;
  readonly h: number;
  readonly k: number;
  readonly x1: number;
  readonly y1: number;
  readonly fx: number;
  readonly fy: number;
  readonly fxx: number;
  readonly fxy: number;
  readonly fyy: number;
  readonly trueVal: number;
  readonly t1Val: number;
  readonly t2Val: number;
  readonly linearTerm: number;
  readonly quadraticTerm: number;
  readonly err1: number;
  readonly err2: number;
  readonly absErr1: number;
  readonly absErr2: number;
  readonly improvementRatio: number | null;
  readonly hessianDet: number;
  readonly newtonStep: readonly [number, number] | null;
  readonly finiteDiffHessianError: number;
  readonly scaleRows: readonly Taylor2DScaleRow[];
}

const TAYLOR_2D_MODELS: readonly Taylor2DModelSpec[] = [
  {
    id: 'thomas-ex1-exp-cos',
    formulaTex: 'f(x, y) = e^x \\cos y',
    t2OriginTex: 'T_2(0,0) = 1 + h + \\tfrac{1}{2}h^2 - \\tfrac{1}{2}k^2',
    defaultX0: 0.0,
    defaultY0: 0.0,
    defaultH: 0.4,
    defaultK: 0.2,
    minCoord: -0.6,
    maxCoord: 0.6,
    maxStep: 0.8,
    zDisplayMin: 0.0,
    zDisplayMax: 3.5,
    shortLabel: 'eˣ cos(y)'
  },
  {
    id: 'thomas-ex2-rational-inv',
    formulaTex: 'f(x, y) = \\frac{1}{1 - x - y}',
    t2OriginTex: 'T_2(0,0) = 1 + (h + k) + (h + k)^2',
    defaultX0: 0.0,
    defaultY0: 0.0,
    defaultH: 0.2,
    defaultK: 0.1,
    minCoord: -0.25,
    maxCoord: 0.2,
    maxStep: 0.25,
    zDisplayMin: 0.5,
    zDisplayMax: 3.2,
    shortLabel: '1 / (1 - x - y)'
  },
  {
    id: 'thomas-trig-wave',
    formulaTex: 'f(x, y) = \\sin(x + y) + \\cos(x - y)',
    t2OriginTex: 'T_2(0,0) = 1 + h + k - \\tfrac{1}{2}(h - k)^2',
    defaultX0: 0.0,
    defaultY0: 0.0,
    defaultH: 0.3,
    defaultK: -0.2,
    minCoord: -0.8,
    maxCoord: 0.8,
    maxStep: 0.8,
    zDisplayMin: -1.8,
    zDisplayMax: 2.2,
    shortLabel: 'sin(x+y) + cos(x-y)'
  },
  {
    id: 'ai-logistic-hessian-bowl',
    formulaTex: 'f(x, y) = \\ln(1 + e^{x + y}) + \\tfrac{1}{2}(x^2 + 2y^2)',
    t2OriginTex: 'T_2(\\mathbf{x}_0 + \\Delta\\mathbf{x}) = f + \\nabla f^\\top \\Delta\\mathbf{x} + \\tfrac{1}{2}\\Delta\\mathbf{x}^\\top H \\Delta\\mathbf{x}',
    defaultX0: 0.5,
    defaultY0: 0.5,
    defaultH: -0.4,
    defaultK: -0.3,
    minCoord: -1.0,
    maxCoord: 1.0,
    maxStep: 0.8,
    zDisplayMin: 0.0,
    zDisplayMax: 4.5,
    shortLabel: 'softplus(x+y) + ½(x²+2y²)'
  }
];

function cleanZero(val: number): number {
  return Math.abs(val) < 1e-12 ? 0 : val;
}

function clamp(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return 0;
  return Math.min(max, Math.max(min, val));
}

function stableSoftplus(u: number): number {
  if (u > 30) return u;
  if (u < -30) return Math.exp(u);
  return Math.log1p(Math.exp(u));
}

function sigmoid(u: number): number {
  if (u >= 0) {
    const z = Math.exp(-u);
    return 1 / (1 + z);
  }
  const z = Math.exp(u);
  return z / (1 + z);
}

export function listTaylor2DModels(): readonly Taylor2DModelSpec[] {
  return TAYLOR_2D_MODELS;
}

export function getTaylor2DModel(modelId: Taylor2DModelId): Taylor2DModelSpec {
  const found = TAYLOR_2D_MODELS.find((m) => m.id === modelId);
  return found ?? TAYLOR_2D_MODELS[0]!;
}

export function evaluateTaylor2DSurfaceZ(
  modelId: Taylor2DModelId,
  x: number,
  y: number
): number {
  switch (modelId) {
    case 'thomas-ex1-exp-cos':
      return Math.exp(x) * Math.cos(y);
    case 'thomas-ex2-rational-inv': {
      const denom = Math.max(0.08, 1 - x - y);
      return 1 / denom;
    }
    case 'thomas-trig-wave':
      return Math.sin(x + y) + Math.cos(x - y);
    case 'ai-logistic-hessian-bowl':
      return stableSoftplus(x + y) + 0.5 * (x * x + 2 * y * y);
  }
}

function evaluateAnalyticJet(
  modelId: Taylor2DModelId,
  x: number,
  y: number
): {
  z: number;
  fx: number;
  fy: number;
  fxx: number;
  fxy: number;
  fyy: number;
} {
  switch (modelId) {
    case 'thomas-ex1-exp-cos': {
      const ex = Math.exp(x);
      const cy = Math.cos(y);
      const sy = Math.sin(y);
      return {
        z: ex * cy,
        fx: ex * cy,
        fy: -ex * sy,
        fxx: ex * cy,
        fxy: -ex * sy,
        fyy: -ex * cy
      };
    }
    case 'thomas-ex2-rational-inv': {
      const d = Math.max(0.08, 1 - x - y);
      const inv1 = 1 / d;
      const inv2 = inv1 * inv1;
      const inv3 = inv2 * inv1;
      return {
        z: inv1,
        fx: inv2,
        fy: inv2,
        fxx: 2 * inv3,
        fxy: 2 * inv3,
        fyy: 2 * inv3
      };
    }
    case 'thomas-trig-wave': {
      const sp = Math.sin(x + y);
      const cp = Math.cos(x + y);
      const sm = Math.sin(x - y);
      const cm = Math.cos(x - y);
      return {
        z: sp + cm,
        fx: cp - sm,
        fy: cp + sm,
        fxx: -sp - cm,
        fxy: -sp + cm,
        fyy: -sp - cm
      };
    }
    case 'ai-logistic-hessian-bowl': {
      const u = x + y;
      const s = sigmoid(u);
      const p = s * (1 - s);
      return {
        z: stableSoftplus(u) + 0.5 * (x * x + 2 * y * y),
        fx: s + x,
        fy: s + 2 * y,
        fxx: p + 1,
        fxy: p,
        fyy: p + 2
      };
    }
  }
}

export function evaluateTaylor2D(input: Taylor2DInput): Taylor2DResult {
  const spec = getTaylor2DModel(input.modelId);
  const x0 = clamp(input.x0, spec.minCoord, spec.maxCoord);
  const y0 = clamp(input.y0, spec.minCoord, spec.maxCoord);
  const h = clamp(input.h, -spec.maxStep, spec.maxStep);
  const k = clamp(input.k, -spec.maxStep, spec.maxStep);

  const jet = evaluateAnalyticJet(spec.id, x0, y0);
  const z0 = cleanZero(jet.z);
  const fx = cleanZero(jet.fx);
  const fy = cleanZero(jet.fy);
  const fxx = cleanZero(jet.fxx);
  const fxy = cleanZero(jet.fxy);
  const fyy = cleanZero(jet.fyy);

  const x1 = x0 + h;
  const y1 = y0 + k;
  const trueVal = cleanZero(evaluateTaylor2DSurfaceZ(spec.id, x1, y1));
  const linearTerm = cleanZero(fx * h + fy * k);
  const quadraticTerm = cleanZero(
    0.5 * (fxx * h * h + 2 * fxy * h * k + fyy * k * k)
  );
  const t1Val = cleanZero(z0 + linearTerm);
  const t2Val = cleanZero(t1Val + quadraticTerm);

  const err1 = cleanZero(trueVal - t1Val);
  const err2 = cleanZero(trueVal - t2Val);
  const absErr1 = Math.abs(err1);
  const absErr2 = Math.abs(err2);
  const improvementRatio = absErr2 > 1e-12 ? absErr1 / absErr2 : null;

  const hessianDet = cleanZero(fxx * fyy - fxy * fxy);
  let newtonStep: readonly [number, number] | null = null;
  if (Math.abs(hessianDet) > 1e-6) {
    const nx = -(fyy * fx - fxy * fy) / hessianDet;
    const ny = -(-fxy * fx + fxx * fy) / hessianDet;
    newtonStep = [cleanZero(nx), cleanZero(ny)];
  }

  // Finite-difference Hessian sanity check
  const eps = 1e-4;
  const f00 = evaluateTaylor2DSurfaceZ(spec.id, x0, y0);
  const numFxx =
    (evaluateTaylor2DSurfaceZ(spec.id, x0 + eps, y0) -
      2 * f00 +
      evaluateTaylor2DSurfaceZ(spec.id, x0 - eps, y0)) /
    (eps * eps);
  const numFyy =
    (evaluateTaylor2DSurfaceZ(spec.id, x0, y0 + eps) -
      2 * f00 +
      evaluateTaylor2DSurfaceZ(spec.id, x0, y0 - eps)) /
    (eps * eps);
  const numFxy =
    (evaluateTaylor2DSurfaceZ(spec.id, x0 + eps, y0 + eps) -
      evaluateTaylor2DSurfaceZ(spec.id, x0 + eps, y0 - eps) -
      evaluateTaylor2DSurfaceZ(spec.id, x0 - eps, y0 + eps) +
      evaluateTaylor2DSurfaceZ(spec.id, x0 - eps, y0 - eps)) /
    (4 * eps * eps);
  const finiteDiffHessianError = Math.max(
    Math.abs(numFxx - fxx),
    Math.abs(numFyy - fyy),
    Math.abs(numFxy - fxy)
  );

  const scales = [1.0, 0.5, 0.25, 0.1] as const;
  const scaleRows: Taylor2DScaleRow[] = scales.map((scale) => {
    const sh = h * scale;
    const sk = k * scale;
    const sTrue = cleanZero(evaluateTaylor2DSurfaceZ(spec.id, x0 + sh, y0 + sk));
    const sT1 = cleanZero(z0 + fx * sh + fy * sk);
    const sT2 = cleanZero(
      sT1 + 0.5 * (fxx * sh * sh + 2 * fxy * sh * sk + fyy * sk * sk)
    );
    const e1 = Math.abs(sTrue - sT1);
    const e2 = Math.abs(sTrue - sT2);
    return {
      scale,
      h: sh,
      k: sk,
      trueVal: sTrue,
      t1Val: sT1,
      t2Val: sT2,
      absErr1: e1,
      absErr2: e2,
      improvementFactor: e2 > 1e-12 ? e1 / e2 : null
    };
  });

  return {
    modelId: spec.id,
    x0,
    y0,
    z0,
    h,
    k,
    x1,
    y1,
    fx,
    fy,
    fxx,
    fxy,
    fyy,
    trueVal,
    t1Val,
    t2Val,
    linearTerm,
    quadraticTerm,
    err1,
    err2,
    absErr1,
    absErr2,
    improvementRatio,
    hessianDet,
    newtonStep,
    finiteDiffHessianError,
    scaleRows
  };
}
