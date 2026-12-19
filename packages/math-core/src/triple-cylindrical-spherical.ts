export type TripleCoordModelId =
  | 'thomas-ex1-ice-cream-cone'
  | 'thomas-ex2-paraboloid-cylinder'
  | 'thomas-ex3-hemisphere-radius'
  | 'ai-spherical-exponential-pdf';

export type TripleCoordSystem = 'cartesian' | 'cylindrical' | 'spherical';

export interface TripleCoordModelSpec {
  readonly id: TripleCoordModelId;
  readonly fieldTex: string;
  readonly cartesianBoundsTex: string;
  readonly cylindricalBoundsTex: string;
  readonly sphericalBoundsTex: string;
  readonly exactIntegral: number;
  readonly recommendedSystem: TripleCoordSystem;
  readonly rMaxCyl: number;
  readonly zMinCyl: number;
  readonly zMaxCyl: number;
  readonly rhoMaxSph: number;
  readonly phiMaxSph: number;
  readonly shortLabel: string;
}

export interface TripleCoordComparisonRow {
  readonly gridN: number;
  readonly cells: number;
  readonly cartesianSum: number;
  readonly cartesianErr: number;
  readonly cylindricalSum: number;
  readonly cylindricalErr: number;
  readonly sphericalSum: number;
  readonly sphericalErr: number;
}

export interface TripleCoordInput {
  readonly modelId: TripleCoordModelId;
  readonly coordSystem: TripleCoordSystem;
  readonly gridN: number;
  readonly probePhiDeg: number;
  readonly probeRadius: number;
}

export interface TripleCoordResult {
  readonly modelId: TripleCoordModelId;
  readonly coordSystem: TripleCoordSystem;
  readonly gridN: number;
  readonly exactIntegral: number;
  readonly activeSum: number;
  readonly activeAbsError: number;
  readonly activeRelErrorPct: number;
  readonly cartesianSum: number;
  readonly cylindricalSum: number;
  readonly sphericalSum: number;
  readonly cartesianAbsError: number;
  readonly cylindricalAbsError: number;
  readonly sphericalAbsError: number;
  readonly probePhiDeg: number;
  readonly probePhiRad: number;
  readonly probeRadius: number;
  readonly probeCartesianJacobian: number;
  readonly probeCylindricalJacobian: number;
  readonly probeSphericalJacobian: number;
  readonly activeJacobianValue: number;
  readonly comparisonRows: readonly TripleCoordComparisonRow[];
}

const COORD_EPS = 1e-12;

const TRIPLE_COORD_MODELS: readonly TripleCoordModelSpec[] = [
  {
    id: 'thomas-ex1-ice-cream-cone',
    fieldTex: 'F(x, y, z) = 1 \\quad (\\text{Ice-Cream Cone Volume})',
    cartesianBoundsTex:
      '-\\sqrt{2} \\le x \\le \\sqrt{2},\\; \\sqrt{x^2+y^2} \\le z \\le \\sqrt{4-x^2-y^2}',
    cylindricalBoundsTex:
      '0 \\le \\theta \\le 2\\pi,\\; 0 \\le r \\le \\sqrt{2},\\; r \\le z \\le \\sqrt{4-r^2}',
    sphericalBoundsTex:
      '0 \\le \\theta \\le 2\\pi,\\; 0 \\le \\phi \\le \\pi/4,\\; 0 \\le \\rho \\le 2',
    exactIntegral: ((8 * Math.PI) / 3) * (2 - Math.SQRT2),
    recommendedSystem: 'spherical',
    rMaxCyl: Math.SQRT2,
    zMinCyl: 0,
    zMaxCyl: 2,
    rhoMaxSph: 2,
    phiMaxSph: Math.PI / 4,
    shortLabel: 'Koni + Küre (ρ≤2, φ≤π/4)'
  },
  {
    id: 'thomas-ex2-paraboloid-cylinder',
    fieldTex: 'F(x, y, z) = z',
    cartesianBoundsTex:
      'x^2 + y^2 \\le 4,\\quad 0 \\le z \\le 4 - x^2 - y^2',
    cylindricalBoundsTex:
      '0 \\le \\theta \\le 2\\pi,\\; 0 \\le r \\le 2,\\; 0 \\le z \\le 4 - r^2',
    sphericalBoundsTex:
      '0 \\le \\theta \\le 2\\pi,\\; 0 \\le \\phi \\le \\pi/2,\\; 0 \\le \\rho \\le \\rho_{\\text{parab}}(\\phi)',
    exactIntegral: (32 * Math.PI) / 3,
    recommendedSystem: 'cylindrical',
    rMaxCyl: 2,
    zMinCyl: 0,
    zMaxCyl: 4,
    rhoMaxSph: 4,
    phiMaxSph: Math.PI / 2,
    shortLabel: 'z | z ≤ 4 - r² (32π/3)'
  },
  {
    id: 'thomas-ex3-hemisphere-radius',
    fieldTex: 'F(x, y, z) = \\sqrt{x^2 + y^2 + z^2} = \\rho',
    cartesianBoundsTex:
      'x^2 + y^2 + z^2 \\le 4,\\quad z \\ge 0',
    cylindricalBoundsTex:
      '0 \\le \\theta \\le 2\\pi,\\; 0 \\le r \\le 2,\\; 0 \\le z \\le \\sqrt{4-r^2}',
    sphericalBoundsTex:
      '0 \\le \\theta \\le 2\\pi,\\; 0 \\le \\phi \\le \\pi/2,\\; 0 \\le \\rho \\le 2',
    exactIntegral: 8 * Math.PI,
    recommendedSystem: 'spherical',
    rMaxCyl: 2,
    zMinCyl: 0,
    zMaxCyl: 2,
    rhoMaxSph: 2,
    phiMaxSph: Math.PI / 2,
    shortLabel: 'ρ | Yarım Küre ρ≤2 (8π)'
  },
  {
    id: 'ai-spherical-exponential-pdf',
    fieldTex: 'p(\\rho) = \\frac{1}{8\\pi} e^{-\\rho}',
    cartesianBoundsTex:
      'x^2 + y^2 + z^2 \\le 4 \\quad (\\text{3D Ball})',
    cylindricalBoundsTex:
      '0 \\le \\theta \\le 2\\pi,\\; 0 \\le r \\le 2,\\; |z| \\le \\sqrt{4-r^2}',
    sphericalBoundsTex:
      '0 \\le \\theta \\le 2\\pi,\\; 0 \\le \\phi \\le \\pi,\\; 0 \\le \\rho \\le 2',
    exactIntegral: 1 - 5 * Math.exp(-2),
    recommendedSystem: 'spherical',
    rMaxCyl: 2,
    zMinCyl: -2,
    zMaxCyl: 2,
    rhoMaxSph: 2,
    phiMaxSph: Math.PI,
    shortLabel: '(1/8π)e^(-ρ) | ρ≤2 (1-5e⁻²)'
  }
];

function clampVal(v: number, lo: number, hi: number): number {
  if (!Number.isFinite(v)) return lo;
  return Math.min(hi, Math.max(lo, v));
}

export function getTripleCoordModels(): readonly TripleCoordModelSpec[] {
  return TRIPLE_COORD_MODELS;
}

export function getTripleCoordModel(
  modelId: TripleCoordModelId
): TripleCoordModelSpec {
  const found = TRIPLE_COORD_MODELS.find((m) => m.id === modelId);
  return found ?? TRIPLE_COORD_MODELS[0]!;
}

export function isPointInTripleCoordRegion(
  modelId: TripleCoordModelId,
  x: number,
  y: number,
  z: number
): boolean {
  const r2 = x * x + y * y;
  const rho2 = r2 + z * z;
  switch (modelId) {
    case 'thomas-ex1-ice-cream-cone':
      return z >= Math.sqrt(r2) - COORD_EPS && rho2 <= 4 + COORD_EPS;
    case 'thomas-ex2-paraboloid-cylinder':
      return r2 <= 4 + COORD_EPS && z >= -COORD_EPS && z <= 4 - r2 + COORD_EPS;
    case 'thomas-ex3-hemisphere-radius':
      return z >= -COORD_EPS && rho2 <= 4 + COORD_EPS;
    case 'ai-spherical-exponential-pdf':
      return rho2 <= 4 + COORD_EPS;
  }
}

export function evaluateTripleCoordField(
  modelId: TripleCoordModelId,
  x: number,
  y: number,
  z: number
): number {
  const rho = Math.sqrt(x * x + y * y + z * z);
  switch (modelId) {
    case 'thomas-ex1-ice-cream-cone':
      return 1;
    case 'thomas-ex2-paraboloid-cylinder':
      return z;
    case 'thomas-ex3-hemisphere-radius':
      return rho;
    case 'ai-spherical-exponential-pdf':
      return Math.exp(-rho) / (8 * Math.PI);
  }
}

export function integrateTripleCartesian(
  modelId: TripleCoordModelId,
  n: number
): number {
  const spec = getTripleCoordModel(modelId);
  const rLim = spec.rMaxCyl;
  const xMin = -rLim;
  const xMax = rLim;
  const yMin = -rLim;
  const yMax = rLim;
  const zMin = spec.zMinCyl;
  const zMax = spec.zMaxCyl;

  const dx = (xMax - xMin) / n;
  const dy = (yMax - yMin) / n;
  const dz = (zMax - zMin) / n;
  const dV = dx * dy * dz;
  let sum = 0;

  for (let i = 0; i < n; i += 1) {
    const x = xMin + (i + 0.5) * dx;
    for (let j = 0; j < n; j += 1) {
      const y = yMin + (j + 0.5) * dy;
      for (let k = 0; k < n; k += 1) {
        const z = zMin + (k + 0.5) * dz;
        if (!isPointInTripleCoordRegion(modelId, x, y, z)) continue;
        sum += evaluateTripleCoordField(modelId, x, y, z) * dV;
      }
    }
  }
  return sum;
}

function cylindricalZBounds(
  modelId: TripleCoordModelId,
  r: number
): {readonly zLo: number; readonly zHi: number} {
  const r2 = r * r;
  switch (modelId) {
    case 'thomas-ex1-ice-cream-cone':
      return {zLo: r, zHi: Math.sqrt(Math.max(0, 4 - r2))};
    case 'thomas-ex2-paraboloid-cylinder':
      return {zLo: 0, zHi: Math.max(0, 4 - r2)};
    case 'thomas-ex3-hemisphere-radius':
      return {zLo: 0, zHi: Math.sqrt(Math.max(0, 4 - r2))};
    case 'ai-spherical-exponential-pdf': {
      const h = Math.sqrt(Math.max(0, 4 - r2));
      return {zLo: -h, zHi: h};
    }
  }
}

export function integrateTripleCylindrical(
  modelId: TripleCoordModelId,
  n: number
): number {
  const spec = getTripleCoordModel(modelId);
  const dr = spec.rMaxCyl / n;
  const dTheta = (2 * Math.PI) / n;
  let sum = 0;

  for (let i = 0; i < n; i += 1) {
    const r = (i + 0.5) * dr;
    const {zLo, zHi} = cylindricalZBounds(modelId, r);
    const dz = (zHi - zLo) / n;
    if (dz <= 0) continue;
    for (let j = 0; j < n; j += 1) {
      const th = (j + 0.5) * dTheta;
      const x = r * Math.cos(th);
      const y = r * Math.sin(th);
      for (let k = 0; k < n; k += 1) {
        const z = zLo + (k + 0.5) * dz;
        sum += evaluateTripleCoordField(modelId, x, y, z) * r * dr * dTheta * dz;
      }
    }
  }
  return sum;
}

export function integrateTripleSpherical(
  modelId: TripleCoordModelId,
  n: number
): number {
  const spec = getTripleCoordModel(modelId);
  const dRho = spec.rhoMaxSph / n;
  const dPhi = spec.phiMaxSph / n;
  const dTheta = (2 * Math.PI) / n;
  let sum = 0;

  for (let i = 0; i < n; i += 1) {
    const rho = (i + 0.5) * dRho;
    for (let j = 0; j < n; j += 1) {
      const phi = (j + 0.5) * dPhi;
      const sinPhi = Math.sin(phi);
      const cosPhi = Math.cos(phi);
      const jac = rho * rho * sinPhi;
      for (let k = 0; k < n; k += 1) {
        const th = (k + 0.5) * dTheta;
        const x = rho * sinPhi * Math.cos(th);
        const y = rho * sinPhi * Math.sin(th);
        const z = rho * cosPhi;
        if (!isPointInTripleCoordRegion(modelId, x, y, z)) continue;
        sum += evaluateTripleCoordField(modelId, x, y, z) * jac * dRho * dPhi * dTheta;
      }
    }
  }
  return sum;
}

export function evaluateTripleCylindricalSpherical(
  input: TripleCoordInput
): TripleCoordResult {
  const spec = getTripleCoordModel(input.modelId);
  const coordSystem: TripleCoordSystem =
    input.coordSystem === 'cartesian' || input.coordSystem === 'cylindrical'
      ? input.coordSystem
      : 'spherical';
  const gridN = Math.min(
    20,
    Math.max(4, Math.round(Number.isFinite(input.gridN) ? input.gridN : 10))
  );
  const probePhiDeg = clampVal(input.probePhiDeg, 5, 175);
  const probePhiRad = (probePhiDeg * Math.PI) / 180;
  const probeRadius = clampVal(input.probeRadius, 0.25, 2.0);

  const cartesianSum = integrateTripleCartesian(spec.id, gridN);
  const cylindricalSum = integrateTripleCylindrical(spec.id, gridN);
  const sphericalSum = integrateTripleSpherical(spec.id, gridN);

  const cartesianAbsError = Math.abs(cartesianSum - spec.exactIntegral);
  const cylindricalAbsError = Math.abs(cylindricalSum - spec.exactIntegral);
  const sphericalAbsError = Math.abs(sphericalSum - spec.exactIntegral);

  const activeSum =
    coordSystem === 'cartesian'
      ? cartesianSum
      : coordSystem === 'cylindrical'
        ? cylindricalSum
        : sphericalSum;
  const activeAbsError = Math.abs(activeSum - spec.exactIntegral);
  const activeRelErrorPct = (activeAbsError / spec.exactIntegral) * 100;

  const probeCartesianJacobian = 1;
  const probeCylindricalJacobian = probeRadius * Math.sin(probePhiRad);
  const probeSphericalJacobian =
    probeRadius * probeRadius * Math.sin(probePhiRad);
  const activeJacobianValue =
    coordSystem === 'cartesian'
      ? probeCartesianJacobian
      : coordSystem === 'cylindrical'
        ? probeCylindricalJacobian
        : probeSphericalJacobian;

  const grids = [4, 8, 12, 16] as const;
  const comparisonRows: TripleCoordComparisonRow[] = grids.map((n) => {
    const c = integrateTripleCartesian(spec.id, n);
    const cy = integrateTripleCylindrical(spec.id, n);
    const s = integrateTripleSpherical(spec.id, n);
    return {
      gridN: n,
      cells: n * n * n,
      cartesianSum: c,
      cartesianErr: Math.abs(c - spec.exactIntegral),
      cylindricalSum: cy,
      cylindricalErr: Math.abs(cy - spec.exactIntegral),
      sphericalSum: s,
      sphericalErr: Math.abs(s - spec.exactIntegral)
    };
  });

  return {
    modelId: spec.id,
    coordSystem,
    gridN,
    exactIntegral: spec.exactIntegral,
    activeSum,
    activeAbsError,
    activeRelErrorPct,
    cartesianSum,
    cylindricalSum,
    sphericalSum,
    cartesianAbsError,
    cylindricalAbsError,
    sphericalAbsError,
    probePhiDeg,
    probePhiRad,
    probeRadius,
    probeCartesianJacobian,
    probeCylindricalJacobian,
    probeSphericalJacobian,
    activeJacobianValue,
    comparisonRows
  };
}
