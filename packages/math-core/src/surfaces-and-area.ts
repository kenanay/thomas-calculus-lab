export type SurfAreaModelId =
  | 'thomas-ex1-cone-frustum'
  | 'thomas-ex2-hemisphere-sphere'
  | 'thomas-ex3-paraboloid-cap'
  | 'ai-torus-mesh-geometry';

export interface SurfAreaModelSpec {
  readonly id: SurfAreaModelId;
  readonly paramTex: string;
  readonly normalMagTex: string;
  readonly domainTex: string;
  readonly uMin: number;
  readonly uMaxFormula: 'scaleA' | 'halfPi' | 'twoPi';
  readonly vMin: number;
  readonly vMax: number;
  readonly shortLabel: string;
}

export interface SurfAreaPointEval {
  readonly u: number;
  readonly v: number;
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly rux: number;
  readonly ruy: number;
  readonly ruz: number;
  readonly rvx: number;
  readonly rvy: number;
  readonly rvz: number;
  readonly nx: number;
  readonly ny: number;
  readonly nz: number;
  readonly normalMag: number;
}

export interface SurfAreaConvergenceRow {
  readonly gridN: number;
  readonly triangles: number;
  readonly parametricArea: number;
  readonly parametricErr: number;
  readonly meshArea: number;
  readonly meshErr: number;
}

export interface SurfAreaInput {
  readonly modelId: SurfAreaModelId;
  readonly scaleA: number;
  readonly gridN: number;
  readonly probeUFrac: number;
  readonly probeVFrac: number;
}

export interface SurfAreaResult {
  readonly modelId: SurfAreaModelId;
  readonly scaleA: number;
  readonly gridN: number;
  readonly exactArea: number;
  readonly parametricArea: number;
  readonly parametricAbsError: number;
  readonly parametricRelErrorPct: number;
  readonly meshTriangleArea: number;
  readonly meshAbsError: number;
  readonly triangleCount: number;
  readonly probe: SurfAreaPointEval;
  readonly convergenceRows: readonly SurfAreaConvergenceRow[];
}

const SURF_AREA_MODELS: readonly SurfAreaModelSpec[] = [
  {
    id: 'thomas-ex1-cone-frustum',
    paramTex: '\\mathbf{r}(u, v) = \\langle u\\cos v,\\; u\\sin v,\\; u \\rangle',
    normalMagTex: '\\|\\mathbf{r}_u \\times \\mathbf{r}_v\\| = \\sqrt{2}\\,u',
    domainTex: '0 \\le u \\le a,\\quad 0 \\le v \\le 2\\pi',
    uMin: 0,
    uMaxFormula: 'scaleA',
    vMin: 0,
    vMax: 2 * Math.PI,
    shortLabel: 'Koni (A = π√2 a²)'
  },
  {
    id: 'thomas-ex2-hemisphere-sphere',
    paramTex:
      '\\mathbf{r}(\\phi, \\theta) = \\langle a\\sin\\phi\\cos\\theta,\\; a\\sin\\phi\\sin\\theta,\\; a\\cos\\phi \\rangle',
    normalMagTex: '\\|\\mathbf{r}_\\phi \\times \\mathbf{r}_\\theta\\| = a^2 \\sin\\phi',
    domainTex: '0 \\le \\phi \\le \\pi/2,\\quad 0 \\le \\theta \\le 2\\pi',
    uMin: 0,
    uMaxFormula: 'halfPi',
    vMin: 0,
    vMax: 2 * Math.PI,
    shortLabel: 'Yarım Küre (A = 2πa²)'
  },
  {
    id: 'thomas-ex3-paraboloid-cap',
    paramTex: '\\mathbf{r}(u, v) = \\langle u\\cos v,\\; u\\sin v,\\; u^2 \\rangle',
    normalMagTex: '\\|\\mathbf{r}_u \\times \\mathbf{r}_v\\| = u\\sqrt{1 + 4u^2}',
    domainTex: '0 \\le u \\le a,\\quad 0 \\le v \\le 2\\pi',
    uMin: 0,
    uMaxFormula: 'scaleA',
    vMin: 0,
    vMax: 2 * Math.PI,
    shortLabel: 'Paraboloid (A = π((1+4a²)^(3/2)−1)/6)'
  },
  {
    id: 'ai-torus-mesh-geometry',
    paramTex:
      '\\mathbf{r}(u, v) = \\langle (2a + 0.75a\\cos u)\\cos v,\\; (2a + 0.75a\\cos u)\\sin v,\\; 0.75a\\sin u \\rangle',
    normalMagTex: '\\|\\mathbf{r}_u \\times \\mathbf{r}_v\\| = 0.75a(2a + 0.75a\\cos u)',
    domainTex: '0 \\le u \\le 2\\pi,\\quad 0 \\le v \\le 2\\pi \\;(\\text{3B Mesh})',
    uMin: 0,
    uMaxFormula: 'twoPi',
    vMin: 0,
    vMax: 2 * Math.PI,
    shortLabel: '3B Torus Mesh (A = 6π²a²)'
  }
];

function clampVal(v: number, lo: number, hi: number): number {
  if (!Number.isFinite(v)) return lo;
  return Math.min(hi, Math.max(lo, v));
}

export function getSurfAreaModels(): readonly SurfAreaModelSpec[] {
  return SURF_AREA_MODELS;
}

export function getSurfAreaModel(modelId: SurfAreaModelId): SurfAreaModelSpec {
  const found = SURF_AREA_MODELS.find((m) => m.id === modelId);
  return found ?? SURF_AREA_MODELS[0]!;
}

export function getSurfAreaUMax(
  spec: SurfAreaModelSpec,
  scaleA: number
): number {
  if (spec.uMaxFormula === 'scaleA') return scaleA;
  if (spec.uMaxFormula === 'halfPi') return Math.PI / 2;
  return 2 * Math.PI;
}

export function evaluateParametricSurface(
  modelId: SurfAreaModelId,
  u: number,
  v: number,
  scaleA: number
): SurfAreaPointEval {
  let x = 0;
  let y = 0;
  let z = 0;
  let rux = 0;
  let ruy = 0;
  let ruz = 0;
  let rvx = 0;
  let rvy = 0;
  let rvz = 0;

  switch (modelId) {
    case 'thomas-ex1-cone-frustum': {
      const cv = Math.cos(v);
      const sv = Math.sin(v);
      x = u * cv;
      y = u * sv;
      z = u;
      rux = cv;
      ruy = sv;
      ruz = 1;
      rvx = -u * sv;
      rvy = u * cv;
      rvz = 0;
      break;
    }
    case 'thomas-ex2-hemisphere-sphere': {
      const su = Math.sin(u);
      const cu = Math.cos(u);
      const cv = Math.cos(v);
      const sv = Math.sin(v);
      x = scaleA * su * cv;
      y = scaleA * su * sv;
      z = scaleA * cu;
      rux = scaleA * cu * cv;
      ruy = scaleA * cu * sv;
      ruz = -scaleA * su;
      rvx = -scaleA * su * sv;
      rvy = scaleA * su * cv;
      rvz = 0;
      break;
    }
    case 'thomas-ex3-paraboloid-cap': {
      const cv = Math.cos(v);
      const sv = Math.sin(v);
      x = u * cv;
      y = u * sv;
      z = u * u;
      rux = cv;
      ruy = sv;
      ruz = 2 * u;
      rvx = -u * sv;
      rvy = u * cv;
      rvz = 0;
      break;
    }
    case 'ai-torus-mesh-geometry': {
      const R = 2 * scaleA;
      const r = 0.75 * scaleA;
      const cu = Math.cos(u);
      const su = Math.sin(u);
      const cv = Math.cos(v);
      const sv = Math.sin(v);
      const ring = R + r * cu;
      x = ring * cv;
      y = ring * sv;
      z = r * su;
      rux = -r * su * cv;
      ruy = -r * su * sv;
      ruz = r * cu;
      rvx = -ring * sv;
      rvy = ring * cv;
      rvz = 0;
      break;
    }
  }

  // Cross product N = r_u x r_v
  const nx = ruy * rvz - ruz * rvy;
  const ny = ruz * rvx - rux * rvz;
  const nz = rux * rvy - ruy * rvx;
  const normalMag = Math.hypot(nx, ny, nz);

  return {
    u,
    v,
    x,
    y,
    z,
    rux,
    ruy,
    ruz,
    rvx,
    rvy,
    rvz,
    nx,
    ny,
    nz,
    normalMag
  };
}

export function exactSurfaceArea(
  modelId: SurfAreaModelId,
  scaleA: number
): number {
  const a2 = scaleA * scaleA;
  switch (modelId) {
    case 'thomas-ex1-cone-frustum':
      return Math.PI * Math.SQRT2 * a2;
    case 'thomas-ex2-hemisphere-sphere':
      return 2 * Math.PI * a2;
    case 'thomas-ex3-paraboloid-cap':
      return (Math.PI / 6) * (Math.pow(1 + 4 * a2, 1.5) - 1);
    case 'ai-torus-mesh-geometry':
      return 6 * Math.PI * Math.PI * a2;
  }
}

function triangleArea3D(
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
  cx: number,
  cy: number,
  cz: number
): number {
  const ux = bx - ax;
  const uy = by - ay;
  const uz = bz - az;
  const vx = cx - ax;
  const vy = cy - ay;
  const vz = cz - az;
  const nx = uy * vz - uz * vy;
  const ny = uz * vx - ux * vz;
  const nz = ux * vy - uy * vx;
  return 0.5 * Math.hypot(nx, ny, nz);
}

export function integrateSurfaceArea(
  modelId: SurfAreaModelId,
  scaleA: number,
  n: number
): {readonly parametricArea: number; readonly meshTriangleArea: number} {
  const spec = getSurfAreaModel(modelId);
  const uMax = getSurfAreaUMax(spec, scaleA);
  const du = (uMax - spec.uMin) / n;
  const dv = (spec.vMax - spec.vMin) / n;
  const dUdV = du * dv;

  let parametricArea = 0;
  let meshTriangleArea = 0;

  for (let i = 0; i < n; i += 1) {
    const u0 = spec.uMin + i * du;
    const u1 = u0 + du;
    const uMid = u0 + 0.5 * du;
    for (let j = 0; j < n; j += 1) {
      const v0 = spec.vMin + j * dv;
      const v1 = v0 + dv;
      const vMid = v0 + 0.5 * dv;

      const mid = evaluateParametricSurface(modelId, uMid, vMid, scaleA);
      parametricArea += mid.normalMag * dUdV;

      const p00 = evaluateParametricSurface(modelId, u0, v0, scaleA);
      const p10 = evaluateParametricSurface(modelId, u1, v0, scaleA);
      const p01 = evaluateParametricSurface(modelId, u0, v1, scaleA);
      const p11 = evaluateParametricSurface(modelId, u1, v1, scaleA);

      meshTriangleArea +=
        triangleArea3D(
          p00.x,
          p00.y,
          p00.z,
          p10.x,
          p10.y,
          p10.z,
          p01.x,
          p01.y,
          p01.z
        ) +
        triangleArea3D(
          p11.x,
          p11.y,
          p11.z,
          p01.x,
          p01.y,
          p01.z,
          p10.x,
          p10.y,
          p10.z
        );
    }
  }

  return {parametricArea, meshTriangleArea};
}

export function evaluateSurfacesAndArea(input: SurfAreaInput): SurfAreaResult {
  const spec = getSurfAreaModel(input.modelId);
  const scaleA = clampVal(input.scaleA, 0.5, 2.5);
  const gridN = Math.min(
    24,
    Math.max(4, Math.round(Number.isFinite(input.gridN) ? input.gridN : 12))
  );
  const probeUFrac = clampVal(input.probeUFrac, 0.15, 0.9);
  const probeVFrac = clampVal(input.probeVFrac, 0.05, 0.95);

  const uMax = getSurfAreaUMax(spec, scaleA);
  const probeU = spec.uMin + probeUFrac * (uMax - spec.uMin);
  const probeV = spec.vMin + probeVFrac * (spec.vMax - spec.vMin);
  const probe = evaluateParametricSurface(spec.id, probeU, probeV, scaleA);

  const exactArea = exactSurfaceArea(spec.id, scaleA);
  const {parametricArea, meshTriangleArea} = integrateSurfaceArea(
    spec.id,
    scaleA,
    gridN
  );

  const parametricAbsError = Math.abs(parametricArea - exactArea);
  const parametricRelErrorPct = (parametricAbsError / exactArea) * 100;
  const meshAbsError = Math.abs(meshTriangleArea - exactArea);

  const grids = [6, 10, 14, 18] as const;
  const convergenceRows: SurfAreaConvergenceRow[] = grids.map((n) => {
    const res = integrateSurfaceArea(spec.id, scaleA, n);
    return {
      gridN: n,
      triangles: 2 * n * n,
      parametricArea: res.parametricArea,
      parametricErr: Math.abs(res.parametricArea - exactArea),
      meshArea: res.meshTriangleArea,
      meshErr: Math.abs(res.meshTriangleArea - exactArea)
    };
  });

  return {
    modelId: spec.id,
    scaleA,
    gridN,
    exactArea,
    parametricArea,
    parametricAbsError,
    parametricRelErrorPct,
    meshTriangleArea,
    meshAbsError,
    triangleCount: 2 * gridN * gridN,
    probe,
    convergenceRows
  };
}
