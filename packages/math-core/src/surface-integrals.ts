export type SurfIntModelId =
  | 'thomas-ex1-cone-scalar'
  | 'thomas-ex2-paraboloid-flux'
  | 'thomas-ex3-hemisphere-radial'
  | 'ai-cfd-cylinder-flux';

export type SurfIntOrientation = 'outward' | 'inward';

export interface SurfIntModelSpec {
  readonly id: SurfIntModelId;
  readonly paramTex: string;
  readonly scalarFieldTex: string;
  readonly vectorFieldTex: string;
  readonly normalTex: string;
  readonly domainTex: string;
  readonly uMin: number;
  readonly uMaxFormula: 'scaleA' | 'halfPi' | 'twoScaleA';
  readonly vMin: number;
  readonly vMax: number;
  readonly shortLabel: string;
}

export interface SurfIntPointEval {
  readonly u: number;
  readonly v: number;
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly nx: number;
  readonly ny: number;
  readonly nz: number;
  readonly unitNx: number;
  readonly unitNy: number;
  readonly unitNz: number;
  readonly normalMag: number;
  readonly fx: number;
  readonly fy: number;
  readonly fz: number;
  readonly scalarVal: number;
  readonly fluxDensity: number;
  readonly localNormalFlux: number;
}

export interface SurfIntConvergenceRow {
  readonly gridN: number;
  readonly cells: number;
  readonly numericalScalar: number;
  readonly scalarErr: number;
  readonly numericalFlux: number;
  readonly fluxErr: number;
}

export interface SurfIntInput {
  readonly modelId: SurfIntModelId;
  readonly scaleA: number;
  readonly gridN: number;
  readonly orientation: SurfIntOrientation;
  readonly probeUFrac: number;
  readonly probeVFrac: number;
}

export interface SurfIntResult {
  readonly modelId: SurfIntModelId;
  readonly scaleA: number;
  readonly gridN: number;
  readonly orientation: SurfIntOrientation;
  readonly orientationSign: 1 | -1;
  readonly exactScalar: number;
  readonly numericalScalar: number;
  readonly scalarAbsError: number;
  readonly scalarRelErrorPct: number;
  readonly exactFlux: number;
  readonly numericalFlux: number;
  readonly fluxAbsError: number;
  readonly fluxRelErrorPct: number;
  readonly cellCount: number;
  readonly probe: SurfIntPointEval;
  readonly convergenceRows: readonly SurfIntConvergenceRow[];
}

const SURF_INT_MODELS: readonly SurfIntModelSpec[] = [
  {
    id: 'thomas-ex1-cone-scalar',
    paramTex: '\\mathbf{r}(u, v) = \\langle u\\cos v,\\; u\\sin v,\\; u \\rangle',
    scalarFieldTex: 'G(x, y, z) = z',
    vectorFieldTex: '\\mathbf{F}(x, y, z) = \\langle 0,\\; 0,\\; z \\rangle',
    normalTex: '\\mathbf{N} = \\pm(\\mathbf{r}_u \\times \\mathbf{r}_v) = \\pm\\langle -u\\cos v,\\; -u\\sin v,\\; u \\rangle',
    domainTex: '0 \\le u \\le a,\\quad 0 \\le v \\le 2\\pi',
    uMin: 0,
    uMaxFormula: 'scaleA',
    vMin: 0,
    vMax: 2 * Math.PI,
    shortLabel: 'Koni (Skaler & Dikey Akı)'
  },
  {
    id: 'thomas-ex2-paraboloid-flux',
    paramTex: '\\mathbf{r}(u, v) = \\langle u\\cos v,\\; u\\sin v,\\; a^2 - u^2 \\rangle',
    scalarFieldTex: 'G(x, y, z) = 1',
    vectorFieldTex: '\\mathbf{F}(x, y, z) = \\langle x,\\; y,\\; z \\rangle',
    normalTex: '\\mathbf{N} = \\pm(\\mathbf{r}_u \\times \\mathbf{r}_v) = \\pm\\langle 2u^2\\cos v,\\; 2u^2\\sin v,\\; u \\rangle',
    domainTex: '0 \\le u \\le a,\\quad 0 \\le v \\le 2\\pi',
    uMin: 0,
    uMaxFormula: 'scaleA',
    vMin: 0,
    vMax: 2 * Math.PI,
    shortLabel: 'Paraboloid Kubbe Akısı'
  },
  {
    id: 'thomas-ex3-hemisphere-radial',
    paramTex:
      '\\mathbf{r}(\\phi, \\theta) = \\langle a\\sin\\phi\\cos\\theta,\\; a\\sin\\phi\\sin\\theta,\\; a\\cos\\phi \\rangle',
    scalarFieldTex: 'G(x, y, z) = z',
    vectorFieldTex: '\\mathbf{F}(x, y, z) = \\langle x,\\; y,\\; z \\rangle',
    normalTex: '\\mathbf{N} = \\pm(\\mathbf{r}_\\phi \\times \\mathbf{r}_\\theta) = \\pm a\\sin\\phi\\,\\mathbf{r}',
    domainTex: '0 \\le \\phi \\le \\pi/2,\\quad 0 \\le \\theta \\le 2\\pi',
    uMin: 0,
    uMaxFormula: 'halfPi',
    vMin: 0,
    vMax: 2 * Math.PI,
    shortLabel: 'Yarım Küre Radyal Akı'
  },
  {
    id: 'ai-cfd-cylinder-flux',
    paramTex: '\\mathbf{r}(u, v) = \\langle a\\cos v,\\; a\\sin v,\\; u \\rangle',
    scalarFieldTex: 'G(x, y, z) = 1 + z/a',
    vectorFieldTex:
      '\\mathbf{F}(x, y, z) = \\langle x(1+z/a)-y,\\; y(1+z/a)+x,\\; 0 \\rangle',
    normalTex: '\\mathbf{N} = \\pm(\\mathbf{r}_v \\times \\mathbf{r}_u) = \\pm\\langle a\\cos v,\\; a\\sin v,\\; 0 \\rangle',
    domainTex: '0 \\le u \\le 2a,\\quad 0 \\le v \\le 2\\pi \\;(\\text{CFD Kontrol Yüzeyi})',
    uMin: 0,
    uMaxFormula: 'twoScaleA',
    vMin: 0,
    vMax: 2 * Math.PI,
    shortLabel: 'CFD Silindir Kontrol Akısı'
  }
];

function clampVal(v: number, lo: number, hi: number): number {
  if (!Number.isFinite(v)) return lo;
  return Math.min(hi, Math.max(lo, v));
}

export function getSurfIntModels(): readonly SurfIntModelSpec[] {
  return SURF_INT_MODELS;
}

export function getSurfIntModel(modelId: SurfIntModelId): SurfIntModelSpec {
  const found = SURF_INT_MODELS.find((m) => m.id === modelId);
  return found ?? SURF_INT_MODELS[0]!;
}

export function getSurfIntUMax(spec: SurfIntModelSpec, scaleA: number): number {
  if (spec.uMaxFormula === 'scaleA') return scaleA;
  if (spec.uMaxFormula === 'halfPi') return Math.PI / 2;
  return 2 * scaleA;
}

export function evaluateSurfaceIntegralPoint(
  modelId: SurfIntModelId,
  u: number,
  v: number,
  scaleA: number,
  orientationSign: 1 | -1
): SurfIntPointEval {
  let x = 0;
  let y = 0;
  let z = 0;
  let baseNx = 0;
  let baseNy = 0;
  let baseNz = 0;
  let fx = 0;
  let fy = 0;
  let fz = 0;
  let scalarVal = 0;

  switch (modelId) {
    case 'thomas-ex1-cone-scalar': {
      const cv = Math.cos(v);
      const sv = Math.sin(v);
      x = u * cv;
      y = u * sv;
      z = u;
      // r_u = (cv, sv, 1), r_v = (-u sv, u cv, 0) => r_u x r_v = (-u cv, -u sv, u)
      baseNx = -u * cv;
      baseNy = -u * sv;
      baseNz = u;
      fx = 0;
      fy = 0;
      fz = z;
      scalarVal = z;
      break;
    }
    case 'thomas-ex2-paraboloid-flux': {
      const cv = Math.cos(v);
      const sv = Math.sin(v);
      x = u * cv;
      y = u * sv;
      z = scaleA * scaleA - u * u;
      // r_u = (cv, sv, -2u), r_v = (-u sv, u cv, 0) => r_u x r_v = (2u^2 cv, 2u^2 sv, u)
      baseNx = 2 * u * u * cv;
      baseNy = 2 * u * u * sv;
      baseNz = u;
      fx = x;
      fy = y;
      fz = z;
      scalarVal = 1;
      break;
    }
    case 'thomas-ex3-hemisphere-radial': {
      const su = Math.sin(u);
      const cu = Math.cos(u);
      const cv = Math.cos(v);
      const sv = Math.sin(v);
      x = scaleA * su * cv;
      y = scaleA * su * sv;
      z = scaleA * cu;
      // r_phi x r_theta = a*sin(phi) * r(phi, theta) (outward)
      baseNx = scaleA * scaleA * su * su * cv;
      baseNy = scaleA * scaleA * su * su * sv;
      baseNz = scaleA * scaleA * su * cu;
      fx = x;
      fy = y;
      fz = z;
      scalarVal = z;
      break;
    }
    case 'ai-cfd-cylinder-flux': {
      const cv = Math.cos(v);
      const sv = Math.sin(v);
      x = scaleA * cv;
      y = scaleA * sv;
      z = u;
      // Outward normal: r_v x r_u = (a cos v, a sin v, 0)
      baseNx = scaleA * cv;
      baseNy = scaleA * sv;
      baseNz = 0;
      const radialFactor = 1 + z / scaleA;
      fx = x * radialFactor - y;
      fy = y * radialFactor + x;
      fz = 0;
      scalarVal = radialFactor;
      break;
    }
  }

  const nx = orientationSign * baseNx;
  const ny = orientationSign * baseNy;
  const nz = orientationSign * baseNz;
  const normalMag = Math.hypot(nx, ny, nz);

  const unitNx = normalMag > 1e-12 ? nx / normalMag : 0;
  const unitNy = normalMag > 1e-12 ? ny / normalMag : 0;
  const unitNz = normalMag > 1e-12 ? nz / normalMag : 0;

  const fluxDensity = fx * nx + fy * ny + fz * nz;
  const localNormalFlux = fx * unitNx + fy * unitNy + fz * unitNz;

  return {
    u,
    v,
    x,
    y,
    z,
    nx,
    ny,
    nz,
    unitNx,
    unitNy,
    unitNz,
    normalMag,
    fx,
    fy,
    fz,
    scalarVal,
    fluxDensity,
    localNormalFlux
  };
}

export function exactScalarSurfaceIntegral(
  modelId: SurfIntModelId,
  scaleA: number
): number {
  const a2 = scaleA * scaleA;
  const a3 = a2 * scaleA;
  switch (modelId) {
    case 'thomas-ex1-cone-scalar':
      return ((2 * Math.PI * Math.SQRT2) / 3) * a3;
    case 'thomas-ex2-paraboloid-flux':
      return (Math.PI / 6) * (Math.pow(1 + 4 * a2, 1.5) - 1);
    case 'thomas-ex3-hemisphere-radial':
      return Math.PI * a3;
    case 'ai-cfd-cylinder-flux':
      return 8 * Math.PI * a2;
  }
}

export function exactFluxSurfaceIntegral(
  modelId: SurfIntModelId,
  scaleA: number,
  orientationSign: 1 | -1
): number {
  const a2 = scaleA * scaleA;
  const a3 = a2 * scaleA;
  const a4 = a2 * a2;
  let outward = 0;
  switch (modelId) {
    case 'thomas-ex1-cone-scalar':
      outward = ((2 * Math.PI) / 3) * a3;
      break;
    case 'thomas-ex2-paraboloid-flux':
      outward = 1.5 * Math.PI * a4;
      break;
    case 'thomas-ex3-hemisphere-radial':
      outward = 2 * Math.PI * a3;
      break;
    case 'ai-cfd-cylinder-flux':
      outward = 8 * Math.PI * a3;
      break;
  }
  return orientationSign * outward;
}

export function integrateSurfaceMidpoint(
  modelId: SurfIntModelId,
  scaleA: number,
  n: number,
  orientationSign: 1 | -1
): {readonly numericalScalar: number; readonly numericalFlux: number} {
  const spec = getSurfIntModel(modelId);
  const uMax = getSurfIntUMax(spec, scaleA);
  const du = (uMax - spec.uMin) / n;
  const dv = (spec.vMax - spec.vMin) / n;
  const dUdV = du * dv;

  let numericalScalar = 0;
  let numericalFlux = 0;

  for (let i = 0; i < n; i += 1) {
    const uMid = spec.uMin + (i + 0.5) * du;
    for (let j = 0; j < n; j += 1) {
      const vMid = spec.vMin + (j + 0.5) * dv;
      const pt = evaluateSurfaceIntegralPoint(
        modelId,
        uMid,
        vMid,
        scaleA,
        orientationSign
      );
      numericalScalar += pt.scalarVal * pt.normalMag * dUdV;
      numericalFlux += pt.fluxDensity * dUdV;
    }
  }

  return {numericalScalar, numericalFlux};
}

export function evaluateSurfaceIntegrals(input: SurfIntInput): SurfIntResult {
  const spec = getSurfIntModel(input.modelId);
  const scaleA = clampVal(input.scaleA, 0.5, 2.5);
  const gridN = Math.min(
    24,
    Math.max(4, Math.round(Number.isFinite(input.gridN) ? input.gridN : 12))
  );
  const orientation: SurfIntOrientation =
    input.orientation === 'inward' ? 'inward' : 'outward';
  const orientationSign: 1 | -1 = orientation === 'inward' ? -1 : 1;
  const probeUFrac = clampVal(input.probeUFrac, 0.15, 0.9);
  const probeVFrac = clampVal(input.probeVFrac, 0.05, 0.95);

  const uMax = getSurfIntUMax(spec, scaleA);
  const probeU = spec.uMin + probeUFrac * (uMax - spec.uMin);
  const probeV = spec.vMin + probeVFrac * (spec.vMax - spec.vMin);
  const probe = evaluateSurfaceIntegralPoint(
    spec.id,
    probeU,
    probeV,
    scaleA,
    orientationSign
  );

  const exactScalar = exactScalarSurfaceIntegral(spec.id, scaleA);
  const exactFlux = exactFluxSurfaceIntegral(spec.id, scaleA, orientationSign);
  const {numericalScalar, numericalFlux} = integrateSurfaceMidpoint(
    spec.id,
    scaleA,
    gridN,
    orientationSign
  );

  const scalarAbsError = Math.abs(numericalScalar - exactScalar);
  const scalarRelErrorPct =
    Math.abs(exactScalar) > 1e-12
      ? (scalarAbsError / Math.abs(exactScalar)) * 100
      : 0;
  const fluxAbsError = Math.abs(numericalFlux - exactFlux);
  const fluxRelErrorPct =
    Math.abs(exactFlux) > 1e-12 ? (fluxAbsError / Math.abs(exactFlux)) * 100 : 0;

  const grids = [6, 10, 14, 18] as const;
  const convergenceRows: SurfIntConvergenceRow[] = grids.map((n) => {
    const res = integrateSurfaceMidpoint(spec.id, scaleA, n, orientationSign);
    return {
      gridN: n,
      cells: n * n,
      numericalScalar: res.numericalScalar,
      scalarErr: Math.abs(res.numericalScalar - exactScalar),
      numericalFlux: res.numericalFlux,
      fluxErr: Math.abs(res.numericalFlux - exactFlux)
    };
  });

  return {
    modelId: spec.id,
    scaleA,
    gridN,
    orientation,
    orientationSign,
    exactScalar,
    numericalScalar,
    scalarAbsError,
    scalarRelErrorPct,
    exactFlux,
    numericalFlux,
    fluxAbsError,
    fluxRelErrorPct,
    cellCount: gridN * gridN,
    probe,
    convergenceRows
  };
}
