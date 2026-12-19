export type LineIntModelId =
  | 'thomas-ex1-quarter-circle-curtain'
  | 'thomas-ex2-parabolic-wire-mass'
  | 'thomas-ex3-helix-3d-wire'
  | 'ai-spatial-path-cost-robot';

export interface LineIntModelSpec {
  readonly id: LineIntModelId;
  readonly curveTex: string;
  readonly fieldTex: string;
  readonly dsTex: string;
  readonly tMin: number;
  readonly tMax: number;
  readonly exactIntegral: number;
  readonly exactArcLength: number;
  readonly is3D: boolean;
  readonly shortLabel: string;
}

export interface LineIntPointSample {
  readonly u: number;
  readonly tau: number;
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly fieldValue: number;
  readonly baseSpeed: number;
  readonly effectiveSpeed: number;
  readonly cumulativeS: number;
}

export interface LineIntConvergenceRow {
  readonly segments: number;
  readonly withDsSum: number;
  readonly withDsErr: number;
  readonly omitDsSum: number;
  readonly omitDsErr: number;
}

export interface LineIntInput {
  readonly modelId: LineIntModelId;
  readonly segments: number;
  readonly speedBiasC: number;
  readonly probeU: number;
}

export interface LineIntResult {
  readonly modelId: LineIntModelId;
  readonly segments: number;
  readonly speedBiasC: number;
  readonly exactIntegral: number;
  readonly exactArcLength: number;
  readonly averageField: number;
  readonly withDsSum: number;
  readonly withDsAbsError: number;
  readonly withDsRelErrorPct: number;
  readonly omitDsSum: number;
  readonly omitDsAbsError: number;
  readonly approxArcLength: number;
  readonly probe: LineIntPointSample;
  readonly samples: readonly LineIntPointSample[];
  readonly convergenceRows: readonly LineIntConvergenceRow[];
}

const LINE_INT_MODELS: readonly LineIntModelSpec[] = [
  {
    id: 'thomas-ex1-quarter-circle-curtain',
    curveTex:
      '\\mathbf{r}(t) = (2\\cos t,\\; 2\\sin t),\\quad 0 \\le t \\le \\pi/2',
    fieldTex: 'f(x, y) = 2 + x^2 y',
    dsTex: 'ds = \\|\\mathbf{r}\'(t)\\|\\,dt = 2\\,dt',
    tMin: 0,
    tMax: Math.PI / 2,
    exactIntegral: 2 * Math.PI + 16 / 3,
    exactArcLength: Math.PI,
    is3D: false,
    shortLabel: 'Çeyrek Çember Perde (2π + 16/3)'
  },
  {
    id: 'thomas-ex2-parabolic-wire-mass',
    curveTex: '\\mathbf{r}(t) = (t,\\; t^2),\\quad 0 \\le t \\le 1',
    fieldTex: 'f(x, y) = x',
    dsTex: 'ds = \\sqrt{1 + 4t^2}\\,dt',
    tMin: 0,
    tMax: 1,
    exactIntegral: (5 * Math.sqrt(5) - 1) / 12,
    exactArcLength: Math.sqrt(5) / 2 + Math.asinh(2) / 4,
    is3D: false,
    shortLabel: 'Parabolik Tel ((5√5−1)/12)'
  },
  {
    id: 'thomas-ex3-helix-3d-wire',
    curveTex:
      '\\mathbf{r}(t) = (\\cos t,\\; \\sin t,\\; t),\\quad 0 \\le t \\le 2\\pi',
    fieldTex: 'f(x, y, z) = x^2 + y^2 + z',
    dsTex: 'ds = \\sqrt{\\sin^2 t + \\cos^2 t + 1}\\,dt = \\sqrt{2}\\,dt',
    tMin: 0,
    tMax: 2 * Math.PI,
    exactIntegral: 2 * Math.PI * Math.SQRT2 * (1 + Math.PI),
    exactArcLength: 2 * Math.PI * Math.SQRT2,
    is3D: true,
    shortLabel: '3B Sarmal Tel (2π√2(1+π))'
  },
  {
    id: 'ai-spatial-path-cost-robot',
    curveTex:
      '\\mathbf{r}(t) = (2\\cos t,\\; 2\\sin t),\\quad 0 \\le t \\le \\pi',
    fieldTex: 'c(x, y) = 1 + \\tfrac{1}{2}y + \\tfrac{1}{4}x^2',
    dsTex: 'ds = \\|\\mathbf{r}\'(t)\\|\\,dt = 2\\,dt',
    tMin: 0,
    tMax: Math.PI,
    exactIntegral: 3 * Math.PI + 4,
    exactArcLength: 2 * Math.PI,
    is3D: false,
    shortLabel: 'AI Yol Maliyeti (3π + 4)'
  }
];

function clampVal(v: number, lo: number, hi: number): number {
  if (!Number.isFinite(v)) return lo;
  return Math.min(hi, Math.max(lo, v));
}

export function getLineIntModels(): readonly LineIntModelSpec[] {
  return LINE_INT_MODELS;
}

export function getLineIntModel(modelId: LineIntModelId): LineIntModelSpec {
  const found = LINE_INT_MODELS.find((m) => m.id === modelId);
  return found ?? LINE_INT_MODELS[0]!;
}

export function evaluateLineIntBasePoint(
  modelId: LineIntModelId,
  tau: number
): {
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly fieldValue: number;
  readonly baseSpeed: number;
} {
  switch (modelId) {
    case 'thomas-ex1-quarter-circle-curtain': {
      const x = 2 * Math.cos(tau);
      const y = 2 * Math.sin(tau);
      return {
        x,
        y,
        z: 0,
        fieldValue: 2 + x * x * y,
        baseSpeed: 2
      };
    }
    case 'thomas-ex2-parabolic-wire-mass': {
      const x = tau;
      const y = tau * tau;
      return {
        x,
        y,
        z: 0,
        fieldValue: x,
        baseSpeed: Math.sqrt(1 + 4 * tau * tau)
      };
    }
    case 'thomas-ex3-helix-3d-wire': {
      const x = Math.cos(tau);
      const y = Math.sin(tau);
      const z = tau;
      return {
        x,
        y,
        z,
        fieldValue: x * x + y * y + z,
        baseSpeed: Math.SQRT2
      };
    }
    case 'ai-spatial-path-cost-robot': {
      const x = 2 * Math.cos(tau);
      const y = 2 * Math.sin(tau);
      return {
        x,
        y,
        z: 0,
        fieldValue: 1 + 0.5 * y + 0.25 * x * x,
        baseSpeed: 2
      };
    }
  }
}

export function evaluateReparam(
  tMin: number,
  tMax: number,
  u: number,
  speedBiasC: number
): {readonly tau: number; readonly dTauDu: number} {
  const span = tMax - tMin;
  const tau = tMin + span * (u + (speedBiasC * Math.sin(Math.PI * u)) / Math.PI);
  const dTauDu = span * (1 + speedBiasC * Math.cos(Math.PI * u));
  return {tau, dTauDu};
}

export function integrateLineMidpoint(
  modelId: LineIntModelId,
  segments: number,
  speedBiasC: number
): {
  readonly withDsSum: number;
  readonly omitDsSum: number;
  readonly approxArcLength: number;
} {
  const spec = getLineIntModel(modelId);
  const du = 1 / segments;
  const span = spec.tMax - spec.tMin;
  let withDsSum = 0;
  let omitDsSum = 0;
  let approxArcLength = 0;

  for (let i = 0; i < segments; i += 1) {
    const u = (i + 0.5) * du;
    const {tau, dTauDu} = evaluateReparam(spec.tMin, spec.tMax, u, speedBiasC);
    const pt = evaluateLineIntBasePoint(modelId, tau);
    const ds = pt.baseSpeed * dTauDu * du;
    withDsSum += pt.fieldValue * ds;
    // Trap: forgetting ||r'(u)|| and integrating raw f(r(u)) * (b - a) du
    omitDsSum += pt.fieldValue * span * du;
    approxArcLength += ds;
  }

  return {withDsSum, omitDsSum, approxArcLength};
}

export function evaluateLineIntegral(input: LineIntInput): LineIntResult {
  const spec = getLineIntModel(input.modelId);
  const segments = Math.min(
    80,
    Math.max(4, Math.round(Number.isFinite(input.segments) ? input.segments : 20))
  );
  const speedBiasC = clampVal(input.speedBiasC, -0.75, 0.75);
  const probeU = clampVal(input.probeU, 0.05, 0.95);

  const {withDsSum, omitDsSum, approxArcLength} = integrateLineMidpoint(
    spec.id,
    segments,
    speedBiasC
  );

  const withDsAbsError = Math.abs(withDsSum - spec.exactIntegral);
  const withDsRelErrorPct = (withDsAbsError / spec.exactIntegral) * 100;
  const omitDsAbsError = Math.abs(omitDsSum - spec.exactIntegral);
  const averageField = spec.exactIntegral / spec.exactArcLength;

  // Build dense samples along u in [0, 1] for SVG curve & curtain profile
  const sampleCount = 40;
  const samples: LineIntPointSample[] = [];
  let cumS = 0;
  let prevX = 0;
  let prevY = 0;
  let prevZ = 0;
  for (let i = 0; i <= sampleCount; i += 1) {
    const u = i / sampleCount;
    const {tau, dTauDu} = evaluateReparam(spec.tMin, spec.tMax, u, speedBiasC);
    const pt = evaluateLineIntBasePoint(spec.id, tau);
    if (i > 0) {
      cumS += Math.hypot(pt.x - prevX, pt.y - prevY, pt.z - prevZ);
    }
    prevX = pt.x;
    prevY = pt.y;
    prevZ = pt.z;
    samples.push({
      u,
      tau,
      x: pt.x,
      y: pt.y,
      z: pt.z,
      fieldValue: pt.fieldValue,
      baseSpeed: pt.baseSpeed,
      effectiveSpeed: pt.baseSpeed * dTauDu,
      cumulativeS: cumS
    });
  }

  // Probe point evaluation with accurate cumulative arc length
  const probeSteps = 40;
  let probeS = 0;
  let pxPrev = 0;
  let pyPrev = 0;
  let pzPrev = 0;
  for (let i = 0; i <= probeSteps; i += 1) {
    const u = (i / probeSteps) * probeU;
    const {tau} = evaluateReparam(spec.tMin, spec.tMax, u, speedBiasC);
    const pt = evaluateLineIntBasePoint(spec.id, tau);
    if (i > 0) {
      probeS += Math.hypot(pt.x - pxPrev, pt.y - pyPrev, pt.z - pzPrev);
    }
    pxPrev = pt.x;
    pyPrev = pt.y;
    pzPrev = pt.z;
  }
  const probeRep = evaluateReparam(spec.tMin, spec.tMax, probeU, speedBiasC);
  const probeBase = evaluateLineIntBasePoint(spec.id, probeRep.tau);
  const probe: LineIntPointSample = {
    u: probeU,
    tau: probeRep.tau,
    x: probeBase.x,
    y: probeBase.y,
    z: probeBase.z,
    fieldValue: probeBase.fieldValue,
    baseSpeed: probeBase.baseSpeed,
    effectiveSpeed: probeBase.baseSpeed * probeRep.dTauDu,
    cumulativeS: probeS
  };

  const grids = [8, 16, 32, 64] as const;
  const convergenceRows: LineIntConvergenceRow[] = grids.map((seg) => {
    const m = integrateLineMidpoint(spec.id, seg, speedBiasC);
    return {
      segments: seg,
      withDsSum: m.withDsSum,
      withDsErr: Math.abs(m.withDsSum - spec.exactIntegral),
      omitDsSum: m.omitDsSum,
      omitDsErr: Math.abs(m.omitDsSum - spec.exactIntegral)
    };
  });

  return {
    modelId: spec.id,
    segments,
    speedBiasC,
    exactIntegral: spec.exactIntegral,
    exactArcLength: spec.exactArcLength,
    averageField,
    withDsSum,
    withDsAbsError,
    withDsRelErrorPct,
    omitDsSum,
    omitDsAbsError,
    approxArcLength,
    probe,
    samples,
    convergenceRows
  };
}
