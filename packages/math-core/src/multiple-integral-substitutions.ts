export type MultiSubModelId =
  | 'thomas-ex1-linear-parallelogram'
  | 'thomas-ex2-parabolic-warp'
  | 'thomas-ex3-elliptic-polar'
  | 'ai-normalizing-flow-change-of-variables';

export interface MultiSubModelSpec {
  readonly id: MultiSubModelId;
  readonly mapTex: string;
  readonly integrandTex: string;
  readonly jacobianTex: string;
  readonly uMin: number;
  readonly uMax: number;
  readonly vMin: number;
  readonly vMax: number;
  readonly defaultWarpK: number;
  readonly shortLabel: string;
}

export interface MultiSubPointEval {
  readonly u: number;
  readonly v: number;
  readonly x: number;
  readonly y: number;
  readonly xu: number;
  readonly xv: number;
  readonly yu: number;
  readonly yv: number;
  readonly detJ: number;
  readonly absJ: number;
}

export interface MultiSubConvergenceRow {
  readonly gridN: number;
  readonly cells: number;
  readonly withJacobianSum: number;
  readonly withJacobianErr: number;
  readonly omitJacobianSum: number;
  readonly omitJacobianErr: number;
}

export interface MultiSubInput {
  readonly modelId: MultiSubModelId;
  readonly warpK: number;
  readonly gridN: number;
  readonly probeUFrac: number;
  readonly probeVFrac: number;
}

export interface MultiSubResult {
  readonly modelId: MultiSubModelId;
  readonly warpK: number;
  readonly gridN: number;
  readonly exactIntegral: number;
  readonly withJacobianSum: number;
  readonly withJacobianAbsError: number;
  readonly withJacobianRelErrorPct: number;
  readonly omitJacobianSum: number;
  readonly omitJacobianAbsError: number;
  readonly uvDomainArea: number;
  readonly mappedRegionArea: number;
  readonly areaStretchRatio: number;
  readonly probe: MultiSubPointEval;
  readonly convergenceRows: readonly MultiSubConvergenceRow[];
}

const MULTI_SUB_MODELS: readonly MultiSubModelSpec[] = [
  {
    id: 'thomas-ex1-linear-parallelogram',
    mapTex: 'x = u + k\\,v,\\qquad y = 2v \\quad (G = [0,1]\\times[0,2])',
    integrandTex: 'f(x, y) = x - \\tfrac{k}{2}y = u',
    jacobianTex: 'J(u, v) = \\det\\begin{pmatrix}1 & k\\\\ 0 & 2\\end{pmatrix} = 2',
    uMin: 0,
    uMax: 1,
    vMin: 0,
    vMax: 2,
    defaultWarpK: 1,
    shortLabel: 'Paralelkenar Kayma (|J|=2)'
  },
  {
    id: 'thomas-ex2-parabolic-warp',
    mapTex: 'x = k(u^2 - v^2),\\qquad y = 2k\\,uv \\quad (G = [0,1]^2)',
    integrandTex: 'f(x, y) = 1 \\quad (\\text{Eğri Alan } A(R))',
    jacobianTex: 'J(u, v) = 4k^2(u^2 + v^2)',
    uMin: 0,
    uMax: 1,
    vMin: 0,
    vMax: 1,
    defaultWarpK: 1,
    shortLabel: 'Parabolik Bükme (|J|=4k²(u²+v²))'
  },
  {
    id: 'thomas-ex3-elliptic-polar',
    mapTex: 'x = 2k\\,u\\cos v,\\qquad y = 1.5\\,u\\sin v \\quad (G = [0,1]\\times[0,2\\pi])',
    integrandTex: 'f(x, y) = 1 - \\left(\\tfrac{x}{2k}\\right)^2 - \\left(\\tfrac{y}{1.5}\\right)^2 = 1 - u^2',
    jacobianTex: 'J(u, v) = 3k\\,u',
    uMin: 0,
    uMax: 1,
    vMin: 0,
    vMax: 2 * Math.PI,
    defaultWarpK: 1,
    shortLabel: 'Eliptik Kutupsal (|J|=3ku)'
  },
  {
    id: 'ai-normalizing-flow-change-of-variables',
    mapTex: 'x = u,\\qquad y = v\\,e^{ku} + \\tfrac{k}{2}u^2 \\quad (\\text{RealNVP Flow})',
    integrandTex: 'y\\,p_X(x, y) = y\\,e^{-kx},\\quad \\iint_R p_X\\,dA = 1',
    jacobianTex: 'J(u, v) = \\det\\begin{pmatrix}1 & 0\\\\ kve^{ku}+ku & e^{ku}\\end{pmatrix} = e^{ku}',
    uMin: 0,
    uMax: 1,
    vMin: 0,
    vMax: 1,
    defaultWarpK: 1,
    shortLabel: 'AI RealNVP Akış (|J|=e^(ku))'
  }
];

function clampVal(v: number, lo: number, hi: number): number {
  if (!Number.isFinite(v)) return lo;
  return Math.min(hi, Math.max(lo, v));
}

export function getMultiSubModels(): readonly MultiSubModelSpec[] {
  return MULTI_SUB_MODELS;
}

export function getMultiSubModel(modelId: MultiSubModelId): MultiSubModelSpec {
  const found = MULTI_SUB_MODELS.find((m) => m.id === modelId);
  return found ?? MULTI_SUB_MODELS[0]!;
}

export function evaluateMultiSubTransform(
  modelId: MultiSubModelId,
  u: number,
  v: number,
  warpK: number
): MultiSubPointEval {
  switch (modelId) {
    case 'thomas-ex1-linear-parallelogram': {
      const x = u + warpK * v;
      const y = 2 * v;
      const xu = 1;
      const xv = warpK;
      const yu = 0;
      const yv = 2;
      const detJ = xu * yv - xv * yu;
      return { u, v, x, y, xu, xv, yu, yv, detJ, absJ: Math.abs(detJ) };
    }
    case 'thomas-ex2-parabolic-warp': {
      const x = warpK * (u * u - v * v);
      const y = 2 * warpK * u * v;
      const xu = 2 * warpK * u;
      const xv = -2 * warpK * v;
      const yu = 2 * warpK * v;
      const yv = 2 * warpK * u;
      const detJ = xu * yv - xv * yu;
      return { u, v, x, y, xu, xv, yu, yv, detJ, absJ: Math.abs(detJ) };
    }
    case 'thomas-ex3-elliptic-polar': {
      const cv = Math.cos(v);
      const sv = Math.sin(v);
      const a = 2 * warpK;
      const b = 1.5;
      const x = a * u * cv;
      const y = b * u * sv;
      const xu = a * cv;
      const xv = -a * u * sv;
      const yu = b * sv;
      const yv = b * u * cv;
      const detJ = xu * yv - xv * yu;
      return { u, v, x, y, xu, xv, yu, yv, detJ, absJ: Math.abs(detJ) };
    }
    case 'ai-normalizing-flow-change-of-variables': {
      const ek = Math.exp(warpK * u);
      const x = u;
      const y = v * ek + 0.5 * warpK * u * u;
      const xu = 1;
      const xv = 0;
      const yu = warpK * v * ek + warpK * u;
      const yv = ek;
      const detJ = xu * yv - xv * yu;
      return { u, v, x, y, xu, xv, yu, yv, detJ, absJ: Math.abs(detJ) };
    }
  }
}

export function evaluateMultiSubIntegrand(
  modelId: MultiSubModelId,
  pt: MultiSubPointEval,
  warpK: number
): number {
  switch (modelId) {
    case 'thomas-ex1-linear-parallelogram':
      return pt.x - 0.5 * warpK * pt.y;
    case 'thomas-ex2-parabolic-warp':
      return 1;
    case 'thomas-ex3-elliptic-polar':
      return 1 - pt.u * pt.u;
    case 'ai-normalizing-flow-change-of-variables':
      return pt.y * Math.exp(-warpK * pt.x);
  }
}

export function exactMultiSubIntegral(
  modelId: MultiSubModelId,
  warpK: number
): number {
  switch (modelId) {
    case 'thomas-ex1-linear-parallelogram':
      return 2;
    case 'thomas-ex2-parabolic-warp':
      return (8 / 3) * warpK * warpK;
    case 'thomas-ex3-elliptic-polar':
      return 1.5 * Math.PI * warpK;
    case 'ai-normalizing-flow-change-of-variables':
      return (Math.exp(warpK) - 1) / (2 * warpK) + warpK / 6;
  }
}

export function exactMultiSubMappedArea(
  modelId: MultiSubModelId,
  warpK: number
): number {
  switch (modelId) {
    case 'thomas-ex1-linear-parallelogram':
      return 4;
    case 'thomas-ex2-parabolic-warp':
      return (8 / 3) * warpK * warpK;
    case 'thomas-ex3-elliptic-polar':
      return 3 * Math.PI * warpK;
    case 'ai-normalizing-flow-change-of-variables':
      return (Math.exp(warpK) - 1) / warpK;
  }
}

export function integrateMultiSubMidpoint(
  modelId: MultiSubModelId,
  warpK: number,
  n: number,
  includeJacobian: boolean
): number {
  const spec = getMultiSubModel(modelId);
  const du = (spec.uMax - spec.uMin) / n;
  const dv = (spec.vMax - spec.vMin) / n;
  const dUdV = du * dv;
  let sum = 0;

  for (let i = 0; i < n; i += 1) {
    const u = spec.uMin + (i + 0.5) * du;
    for (let j = 0; j < n; j += 1) {
      const v = spec.vMin + (j + 0.5) * dv;
      const pt = evaluateMultiSubTransform(modelId, u, v, warpK);
      const val = evaluateMultiSubIntegrand(modelId, pt, warpK);
      const weight = includeJacobian ? pt.absJ : 1;
      sum += val * weight * dUdV;
    }
  }
  return sum;
}

export function evaluateMultipleIntegralSubstitution(
  input: MultiSubInput
): MultiSubResult {
  const spec = getMultiSubModel(input.modelId);
  const warpK = clampVal(input.warpK, 0.25, 2.0);
  const gridN = Math.min(
    24,
    Math.max(4, Math.round(Number.isFinite(input.gridN) ? input.gridN : 10))
  );
  const probeUFrac = clampVal(input.probeUFrac, 0.1, 0.9);
  const probeVFrac = clampVal(input.probeVFrac, 0.1, 0.9);

  const probeU = spec.uMin + probeUFrac * (spec.uMax - spec.uMin);
  const probeV = spec.vMin + probeVFrac * (spec.vMax - spec.vMin);
  const probe = evaluateMultiSubTransform(spec.id, probeU, probeV, warpK);

  const exactIntegral = exactMultiSubIntegral(spec.id, warpK);
  const withJacobianSum = integrateMultiSubMidpoint(spec.id, warpK, gridN, true);
  const omitJacobianSum = integrateMultiSubMidpoint(spec.id, warpK, gridN, false);

  const withJacobianAbsError = Math.abs(withJacobianSum - exactIntegral);
  const withJacobianRelErrorPct =
    (withJacobianAbsError / Math.max(1e-12, Math.abs(exactIntegral))) * 100;
  const omitJacobianAbsError = Math.abs(omitJacobianSum - exactIntegral);

  const uvDomainArea = (spec.uMax - spec.uMin) * (spec.vMax - spec.vMin);
  const mappedRegionArea = exactMultiSubMappedArea(spec.id, warpK);
  const areaStretchRatio = mappedRegionArea / uvDomainArea;

  const grids = [4, 8, 12, 16] as const;
  const convergenceRows: MultiSubConvergenceRow[] = grids.map((n) => {
    const withJ = integrateMultiSubMidpoint(spec.id, warpK, n, true);
    const omitJ = integrateMultiSubMidpoint(spec.id, warpK, n, false);
    return {
      gridN: n,
      cells: n * n,
      withJacobianSum: withJ,
      withJacobianErr: Math.abs(withJ - exactIntegral),
      omitJacobianSum: omitJ,
      omitJacobianErr: Math.abs(omitJ - exactIntegral)
    };
  });

  return {
    modelId: spec.id,
    warpK,
    gridN,
    exactIntegral,
    withJacobianSum,
    withJacobianAbsError,
    withJacobianRelErrorPct,
    omitJacobianSum,
    omitJacobianAbsError,
    uvDomainArea,
    mappedRegionArea,
    areaStretchRatio,
    probe,
    convergenceRows
  };
}
