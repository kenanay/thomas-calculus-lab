export type StokesModelId =
  | 'thomas-ex1-hemisphere-swirl'
  | 'thomas-ex2-paraboloid-cap'
  | 'thomas-ex3-tilted-plane-disk'
  | 'ai-3d-vortex-coil';

export type StokesOrientation = 'ccw-up' | 'cw-down';

export interface StokesModelSpec {
  readonly id: StokesModelId;
  readonly surfaceTex: string;
  readonly fieldTex: string;
  readonly curlTex: string;
  readonly boundaryTex: string;
  readonly uMin: number;
  readonly uMaxFormula: 'scaleA' | 'halfPi';
  readonly vMin: number;
  readonly vMax: number;
  readonly shortLabel: string;
}

export interface StokesSurfacePoint {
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
  readonly curlX: number;
  readonly curlY: number;
  readonly curlZ: number;
  readonly curlFluxDensity: number;
  readonly localCurlNormal: number;
}

export interface StokesBoundaryPoint {
  readonly t: number;
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly tx: number;
  readonly ty: number;
  readonly tz: number;
  readonly fx: number;
  readonly fy: number;
  readonly fz: number;
  readonly dotTangent: number;
}

export interface StokesConvergenceRow {
  readonly gridN: number;
  readonly boundarySegments: number;
  readonly boundaryCirculation: number;
  readonly boundaryErr: number;
  readonly surfaceCurlFlux: number;
  readonly surfaceErr: number;
  readonly stokesGap: number;
}

export interface StokesInput {
  readonly modelId: StokesModelId;
  readonly scaleA: number;
  readonly gridN: number;
  readonly orientation: StokesOrientation;
  readonly probeUFrac: number;
  readonly probeVFrac: number;
}

export interface StokesResult {
  readonly modelId: StokesModelId;
  readonly scaleA: number;
  readonly gridN: number;
  readonly boundarySegments: number;
  readonly orientation: StokesOrientation;
  readonly orientationSign: 1 | -1;
  readonly exactValue: number;
  readonly boundaryCirculation: number;
  readonly boundaryAbsError: number;
  readonly surfaceCurlFlux: number;
  readonly surfaceAbsError: number;
  readonly stokesGap: number;
  readonly probeSurface: StokesSurfacePoint;
  readonly probeBoundary: StokesBoundaryPoint;
  readonly convergenceRows: readonly StokesConvergenceRow[];
}

const STOKES_MODELS: readonly StokesModelSpec[] = [
  {
    id: 'thomas-ex1-hemisphere-swirl',
    surfaceTex: 'x^2 + y^2 + z^2 = a^2,\\; z \\ge 0',
    fieldTex: '\\mathbf{F} = \\langle -y,\\; x,\\; x^2 + y^2 \\rangle',
    curlTex: '\\nabla \\times \\mathbf{F} = \\langle 2y,\\; -2x,\\; 2 \\rangle',
    boundaryTex: 'C:\\; x^2 + y^2 = a^2,\\; z = 0',
    uMin: 0,
    uMaxFormula: 'halfPi',
    vMin: 0,
    vMax: 2 * Math.PI,
    shortLabel: 'Yarım Küre (2πa²)'
  },
  {
    id: 'thomas-ex2-paraboloid-cap',
    surfaceTex: 'z = a^2 - x^2 - y^2,\\; z \\ge 0',
    fieldTex: '\\mathbf{F} = \\langle -y^3 + yz,\\; x^3 - xz,\\; z^2 \\rangle',
    curlTex:
      '\\nabla \\times \\mathbf{F} = \\langle x,\\; y,\\; 3(x^2+y^2) - 2z \\rangle',
    boundaryTex: 'C:\\; x^2 + y^2 = a^2,\\; z = 0',
    uMin: 0,
    uMaxFormula: 'scaleA',
    vMin: 0,
    vMax: 2 * Math.PI,
    shortLabel: 'Paraboloid Kubbe (3πa⁴/2)'
  },
  {
    id: 'thomas-ex3-tilted-plane-disk',
    surfaceTex: 'z = x + a,\\; x^2 + y^2 \\le a^2',
    fieldTex: '\\mathbf{F} = \\langle -y,\\; 2x + z,\\; -y \\rangle',
    curlTex: '\\nabla \\times \\mathbf{F} = \\langle -2,\\; 0,\\; 3 \\rangle',
    boundaryTex: 'C:\\; (a\\cos t,\\; a\\sin t,\\; a\\cos t + a)',
    uMin: 0,
    uMaxFormula: 'scaleA',
    vMin: 0,
    vMax: 2 * Math.PI,
    shortLabel: 'Eğik Düzlem Elips (5πa²)'
  },
  {
    id: 'ai-3d-vortex-coil',
    surfaceTex: 'z = a - \\sqrt{x^2 + y^2},\\; z \\ge 0',
    fieldTex:
      '\\mathbf{F} = \\langle -1.5y(1+z/a),\\; 1.5x(1+z/a),\\; 0 \\rangle',
    curlTex:
      '\\nabla \\times \\mathbf{F} = \\langle -1.5x/a,\\; -1.5y/a,\\; 3(1+z/a) \\rangle',
    boundaryTex: 'C:\\; x^2 + y^2 = a^2,\\; z = 0 \\;(\\text{Bobin / Vortisite})',
    uMin: 0,
    uMaxFormula: 'scaleA',
    vMin: 0,
    vMax: 2 * Math.PI,
    shortLabel: '3B Vortisite Kubbesi (3πa²)'
  }
];

function clampVal(v: number, lo: number, hi: number): number {
  if (!Number.isFinite(v)) return lo;
  return Math.min(hi, Math.max(lo, v));
}

export function getStokesModels(): readonly StokesModelSpec[] {
  return STOKES_MODELS;
}

export function getStokesModel(modelId: StokesModelId): StokesModelSpec {
  const found = STOKES_MODELS.find((m) => m.id === modelId);
  return found ?? STOKES_MODELS[0]!;
}

export function getStokesUMax(spec: StokesModelSpec, scaleA: number): number {
  return spec.uMaxFormula === 'halfPi' ? Math.PI / 2 : scaleA;
}

function evalFieldAndCurl(
  modelId: StokesModelId,
  x: number,
  y: number,
  z: number,
  scaleA: number
): {
  readonly fx: number;
  readonly fy: number;
  readonly fz: number;
  readonly curlX: number;
  readonly curlY: number;
  readonly curlZ: number;
} {
  switch (modelId) {
    case 'thomas-ex1-hemisphere-swirl':
      return {
        fx: -y,
        fy: x,
        fz: x * x + y * y,
        curlX: 2 * y,
        curlY: -2 * x,
        curlZ: 2
      };
    case 'thomas-ex2-paraboloid-cap':
      return {
        fx: -y * y * y + y * z,
        fy: x * x * x - x * z,
        fz: z * z,
        curlX: x,
        curlY: y,
        curlZ: 3 * (x * x + y * y) - 2 * z
      };
    case 'thomas-ex3-tilted-plane-disk':
      return {
        fx: -y,
        fy: 2 * x + z,
        fz: -y,
        curlX: -2,
        curlY: 0,
        curlZ: 3
      };
    case 'ai-3d-vortex-coil': {
      const factor = 1 + z / scaleA;
      return {
        fx: -1.5 * y * factor,
        fy: 1.5 * x * factor,
        fz: 0,
        curlX: (-1.5 * x) / scaleA,
        curlY: (-1.5 * y) / scaleA,
        curlZ: 3 * factor
      };
    }
  }
}

export function evaluateStokesSurfacePoint(
  modelId: StokesModelId,
  u: number,
  v: number,
  scaleA: number,
  orientationSign: 1 | -1
): StokesSurfacePoint {
  let x = 0;
  let y = 0;
  let z = 0;
  let baseNx = 0;
  let baseNy = 0;
  let baseNz = 0;

  switch (modelId) {
    case 'thomas-ex1-hemisphere-swirl': {
      const su = Math.sin(u);
      const cu = Math.cos(u);
      const cv = Math.cos(v);
      const sv = Math.sin(v);
      x = scaleA * su * cv;
      y = scaleA * su * sv;
      z = scaleA * cu;
      baseNx = scaleA * scaleA * su * su * cv;
      baseNy = scaleA * scaleA * su * su * sv;
      baseNz = scaleA * scaleA * su * cu;
      break;
    }
    case 'thomas-ex2-paraboloid-cap': {
      const cv = Math.cos(v);
      const sv = Math.sin(v);
      x = u * cv;
      y = u * sv;
      z = scaleA * scaleA - u * u;
      baseNx = 2 * u * u * cv;
      baseNy = 2 * u * u * sv;
      baseNz = u;
      break;
    }
    case 'thomas-ex3-tilted-plane-disk': {
      const cv = Math.cos(v);
      const sv = Math.sin(v);
      x = u * cv;
      y = u * sv;
      z = x + scaleA;
      baseNx = -u;
      baseNy = 0;
      baseNz = u;
      break;
    }
    case 'ai-3d-vortex-coil': {
      const cv = Math.cos(v);
      const sv = Math.sin(v);
      x = u * cv;
      y = u * sv;
      z = scaleA - u;
      baseNx = u * cv;
      baseNy = u * sv;
      baseNz = u;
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

  const {curlX, curlY, curlZ} = evalFieldAndCurl(modelId, x, y, z, scaleA);
  const curlFluxDensity = curlX * nx + curlY * ny + curlZ * nz;
  const localCurlNormal = curlX * unitNx + curlY * unitNy + curlZ * unitNz;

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
    curlX,
    curlY,
    curlZ,
    curlFluxDensity,
    localCurlNormal
  };
}

export function evaluateStokesBoundaryPoint(
  modelId: StokesModelId,
  t: number,
  scaleA: number,
  orientationSign: 1 | -1
): StokesBoundaryPoint {
  const ct = Math.cos(t);
  const st = Math.sin(t);
  const x = scaleA * ct;
  const y = scaleA * st;
  const z = modelId === 'thomas-ex3-tilted-plane-disk' ? x + scaleA : 0;

  // Tangent c'(t) scaled by orientationSign (+1 CCW, -1 CW)
  const tx = orientationSign * (-scaleA * st);
  const ty = orientationSign * (scaleA * ct);
  const tz =
    modelId === 'thomas-ex3-tilted-plane-disk'
      ? orientationSign * (-scaleA * st)
      : 0;

  const {fx, fy, fz} = evalFieldAndCurl(modelId, x, y, z, scaleA);
  const dotTangent = fx * tx + fy * ty + fz * tz;

  return {t, x, y, z, tx, ty, tz, fx, fy, fz, dotTangent};
}

export function exactStokesValue(
  modelId: StokesModelId,
  scaleA: number,
  orientationSign: 1 | -1
): number {
  const a2 = scaleA * scaleA;
  const a4 = a2 * a2;
  let ccwVal = 0;
  switch (modelId) {
    case 'thomas-ex1-hemisphere-swirl':
      ccwVal = 2 * Math.PI * a2;
      break;
    case 'thomas-ex2-paraboloid-cap':
      ccwVal = 1.5 * Math.PI * a4;
      break;
    case 'thomas-ex3-tilted-plane-disk':
      ccwVal = 5 * Math.PI * a2;
      break;
    case 'ai-3d-vortex-coil':
      ccwVal = 3 * Math.PI * a2;
      break;
  }
  return orientationSign * ccwVal;
}

export function integrateStokesPair(
  modelId: StokesModelId,
  scaleA: number,
  gridN: number,
  orientationSign: 1 | -1
): {
  readonly boundaryCirculation: number;
  readonly surfaceCurlFlux: number;
  readonly boundarySegments: number;
} {
  const spec = getStokesModel(modelId);
  const uMax = getStokesUMax(spec, scaleA);
  const du = (uMax - spec.uMin) / gridN;
  const dv = (spec.vMax - spec.vMin) / gridN;
  const dUdV = du * dv;

  let surfaceCurlFlux = 0;
  for (let i = 0; i < gridN; i += 1) {
    const uMid = spec.uMin + (i + 0.5) * du;
    for (let j = 0; j < gridN; j += 1) {
      const vMid = spec.vMin + (j + 0.5) * dv;
      const pt = evaluateStokesSurfacePoint(
        modelId,
        uMid,
        vMid,
        scaleA,
        orientationSign
      );
      surfaceCurlFlux += pt.curlFluxDensity * dUdV;
    }
  }

  const boundarySegments = 4 * gridN;
  const dt = (2 * Math.PI) / boundarySegments;
  let boundaryCirculation = 0;
  for (let k = 0; k < boundarySegments; k += 1) {
    const tMid = (k + 0.5) * dt;
    const bp = evaluateStokesBoundaryPoint(
      modelId,
      tMid,
      scaleA,
      orientationSign
    );
    boundaryCirculation += bp.dotTangent * dt;
  }

  return {boundaryCirculation, surfaceCurlFlux, boundarySegments};
}

export function evaluateStokesTheorem(input: StokesInput): StokesResult {
  const spec = getStokesModel(input.modelId);
  const scaleA = clampVal(input.scaleA, 0.5, 2.5);
  const gridN = Math.min(
    24,
    Math.max(4, Math.round(Number.isFinite(input.gridN) ? input.gridN : 12))
  );
  const orientation: StokesOrientation =
    input.orientation === 'cw-down' ? 'cw-down' : 'ccw-up';
  const orientationSign: 1 | -1 = orientation === 'cw-down' ? -1 : 1;
  const probeUFrac = clampVal(input.probeUFrac, 0.15, 0.9);
  const probeVFrac = clampVal(input.probeVFrac, 0.05, 0.95);

  const uMax = getStokesUMax(spec, scaleA);
  const probeU = spec.uMin + probeUFrac * (uMax - spec.uMin);
  const probeV = spec.vMin + probeVFrac * (spec.vMax - spec.vMin);

  const probeSurface = evaluateStokesSurfacePoint(
    spec.id,
    probeU,
    probeV,
    scaleA,
    orientationSign
  );
  const probeBoundary = evaluateStokesBoundaryPoint(
    spec.id,
    probeV,
    scaleA,
    orientationSign
  );

  const exactValue = exactStokesValue(spec.id, scaleA, orientationSign);
  const {boundaryCirculation, surfaceCurlFlux, boundarySegments} =
    integrateStokesPair(spec.id, scaleA, gridN, orientationSign);

  const boundaryAbsError = Math.abs(boundaryCirculation - exactValue);
  const surfaceAbsError = Math.abs(surfaceCurlFlux - exactValue);
  const stokesGap = Math.abs(boundaryCirculation - surfaceCurlFlux);

  const grids = [6, 10, 14, 18] as const;
  const convergenceRows: StokesConvergenceRow[] = grids.map((n) => {
    const pair = integrateStokesPair(spec.id, scaleA, n, orientationSign);
    return {
      gridN: n,
      boundarySegments: pair.boundarySegments,
      boundaryCirculation: pair.boundaryCirculation,
      boundaryErr: Math.abs(pair.boundaryCirculation - exactValue),
      surfaceCurlFlux: pair.surfaceCurlFlux,
      surfaceErr: Math.abs(pair.surfaceCurlFlux - exactValue),
      stokesGap: Math.abs(pair.boundaryCirculation - pair.surfaceCurlFlux)
    };
  });

  return {
    modelId: spec.id,
    scaleA,
    gridN,
    boundarySegments,
    orientation,
    orientationSign,
    exactValue,
    boundaryCirculation,
    boundaryAbsError,
    surfaceCurlFlux,
    surfaceAbsError,
    stokesGap,
    probeSurface,
    probeBoundary,
    convergenceRows
  };
}
