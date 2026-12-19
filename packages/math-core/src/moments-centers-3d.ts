export type Moments3DModelId =
  | 'thomas-ex1-cube-z-gradient'
  | 'thomas-ex2-prism-wedge'
  | 'thomas-ex3-tetrahedron-density'
  | 'ai-weighted-spatial-attention';

export interface Moments3DModelSpec {
  readonly id: Moments3DModelId;
  readonly densityTex: string;
  readonly domainTex: string;
  readonly xMin: number;
  readonly xMax: number;
  readonly yMin: number;
  readonly yMax: number;
  readonly zMin: number;
  readonly zMax: number;
  readonly volume: number;
  readonly centroid: readonly [number, number, number];
  readonly shortLabel: string;
}

export interface Moments3DVoxel {
  readonly i: number;
  readonly j: number;
  readonly k: number;
  readonly cx: number;
  readonly cy: number;
  readonly cz: number;
  readonly occupied: boolean;
  readonly density: number;
}

export interface Moments3DAlphaRow {
  readonly alpha: number;
  readonly mass: number;
  readonly xBar: number;
  readonly yBar: number;
  readonly zBar: number;
  readonly shiftFromCentroid: number;
  readonly iz: number;
  readonly radiusGyrationZ: number;
}

export interface Moments3DInput {
  readonly modelId: Moments3DModelId;
  readonly alpha: number;
  readonly gridN: number;
}

export interface Moments3DResult {
  readonly modelId: Moments3DModelId;
  readonly alpha: number;
  readonly gridN: number;
  readonly exactMass: number;
  readonly exactMyz: number;
  readonly exactMxz: number;
  readonly exactMxy: number;
  readonly exactXBar: number;
  readonly exactYBar: number;
  readonly exactZBar: number;
  readonly centroidX: number;
  readonly centroidY: number;
  readonly centroidZ: number;
  readonly shiftFromCentroid: number;
  readonly exactIx: number;
  readonly exactIy: number;
  readonly exactIz: number;
  readonly radiusGyrationZ: number;
  readonly voxelMass: number;
  readonly voxelXBar: number;
  readonly voxelYBar: number;
  readonly voxelZBar: number;
  readonly voxelIz: number;
  readonly comAbsError: number;
  readonly maxDensity: number;
  readonly voxels: readonly Moments3DVoxel[];
  readonly alphaRows: readonly Moments3DAlphaRow[];
}

const MOMENTS_EPS = 1e-12;

const MOMENTS_3D_MODELS: readonly Moments3DModelSpec[] = [
  {
    id: 'thomas-ex1-cube-z-gradient',
    densityTex: '\\delta(x, y, z) = 1 + \\alpha z',
    domainTex: 'D = [0, 2] \\times [0, 2] \\times [0, 2]',
    xMin: 0,
    xMax: 2,
    yMin: 0,
    yMax: 2,
    zMin: 0,
    zMax: 2,
    volume: 8,
    centroid: [1, 1, 1],
    shortLabel: 'δ = 1 + αz  |  [0,2]³'
  },
  {
    id: 'thomas-ex2-prism-wedge',
    densityTex: '\\delta(x, y, z) = 1 + \\alpha x',
    domainTex: '0 \\le x \\le 2,\\; 0 \\le y \\le 2 - x,\\; 0 \\le z \\le 2',
    xMin: 0,
    xMax: 2,
    yMin: 0,
    yMax: 2,
    zMin: 0,
    zMax: 2,
    volume: 4,
    centroid: [2 / 3, 2 / 3, 1],
    shortLabel: 'δ = 1 + αx  |  y ≤ 2 - x'
  },
  {
    id: 'thomas-ex3-tetrahedron-density',
    densityTex: '\\delta(x, y, z) = 1 + \\alpha z',
    domainTex: 'x, y, z \\ge 0,\\quad x + y + z \\le 2',
    xMin: 0,
    xMax: 2,
    yMin: 0,
    yMax: 2,
    zMin: 0,
    zMax: 2,
    volume: 4 / 3,
    centroid: [0.5, 0.5, 0.5],
    shortLabel: 'δ = 1 + αz  |  x+y+z ≤ 2'
  },
  {
    id: 'ai-weighted-spatial-attention',
    densityTex: 'w(x, y, z) = 1 + \\alpha x + 0.5\\alpha y + 2\\alpha z',
    domainTex: 'D = [0, 1] \\times [0, 1] \\times [0, 1]',
    xMin: 0,
    xMax: 1,
    yMin: 0,
    yMax: 1,
    zMin: 0,
    zMax: 1,
    volume: 1,
    centroid: [0.5, 0.5, 0.5],
    shortLabel: 'w = 1+α(x+0.5y+2z) | [0,1]³'
  }
];

function clampVal(v: number, lo: number, hi: number): number {
  if (!Number.isFinite(v)) return lo;
  return Math.min(hi, Math.max(lo, v));
}

export function getMoments3DModels(): readonly Moments3DModelSpec[] {
  return MOMENTS_3D_MODELS;
}

export function getMoments3DModel(modelId: Moments3DModelId): Moments3DModelSpec {
  const found = MOMENTS_3D_MODELS.find((m) => m.id === modelId);
  return found ?? MOMENTS_3D_MODELS[0]!;
}

export function isPointInMoments3DRegion(
  modelId: Moments3DModelId,
  x: number,
  y: number,
  z: number
): boolean {
  switch (modelId) {
    case 'thomas-ex1-cube-z-gradient':
      return (
        x >= -MOMENTS_EPS &&
        x <= 2 + MOMENTS_EPS &&
        y >= -MOMENTS_EPS &&
        y <= 2 + MOMENTS_EPS &&
        z >= -MOMENTS_EPS &&
        z <= 2 + MOMENTS_EPS
      );
    case 'thomas-ex2-prism-wedge':
      return (
        x >= -MOMENTS_EPS &&
        y >= -MOMENTS_EPS &&
        x + y <= 2 + MOMENTS_EPS &&
        z >= -MOMENTS_EPS &&
        z <= 2 + MOMENTS_EPS
      );
    case 'thomas-ex3-tetrahedron-density':
      return (
        x >= -MOMENTS_EPS &&
        y >= -MOMENTS_EPS &&
        z >= -MOMENTS_EPS &&
        x + y + z <= 2 + MOMENTS_EPS
      );
    case 'ai-weighted-spatial-attention':
      return (
        x >= -MOMENTS_EPS &&
        x <= 1 + MOMENTS_EPS &&
        y >= -MOMENTS_EPS &&
        y <= 1 + MOMENTS_EPS &&
        z >= -MOMENTS_EPS &&
        z <= 1 + MOMENTS_EPS
      );
  }
}

export function evaluateMoments3DDensity(
  modelId: Moments3DModelId,
  x: number,
  y: number,
  z: number,
  alpha: number
): number {
  switch (modelId) {
    case 'thomas-ex1-cube-z-gradient':
      return 1 + alpha * z;
    case 'thomas-ex2-prism-wedge':
      return 1 + alpha * x;
    case 'thomas-ex3-tetrahedron-density':
      return 1 + alpha * z;
    case 'ai-weighted-spatial-attention':
      return 1 + alpha * x + 0.5 * alpha * y + 2 * alpha * z;
  }
}

interface ExactMoments {
  readonly mass: number;
  readonly myz: number;
  readonly mxz: number;
  readonly mxy: number;
  readonly xBar: number;
  readonly yBar: number;
  readonly zBar: number;
  readonly ix: number;
  readonly iy: number;
  readonly iz: number;
}

export function computeExactMoments3D(
  modelId: Moments3DModelId,
  alpha: number
): ExactMoments {
  switch (modelId) {
    case 'thomas-ex1-cube-z-gradient': {
      const mass = 8 * (1 + alpha);
      const myz = mass;
      const mxz = mass;
      const mxy = 8 + (32 * alpha) / 3;
      const ix = 64 / 3 + (80 * alpha) / 3;
      const iy = ix;
      const iz = (64 / 3) * (1 + alpha);
      return {
        mass,
        myz,
        mxz,
        mxy,
        xBar: myz / mass,
        yBar: mxz / mass,
        zBar: mxy / mass,
        ix,
        iy,
        iz
      };
    }
    case 'thomas-ex2-prism-wedge': {
      const mass = 4 + (8 * alpha) / 3;
      const myz = (8 / 3) * (1 + alpha);
      const mxz = 8 / 3 + (4 * alpha) / 3;
      const mxy = mass;
      const sumX2 = 8 / 3 + (16 * alpha) / 5;
      const sumY2 = 8 / 3 + (16 * alpha) / 15;
      const sumZ2 = 16 / 3 + (32 * alpha) / 9;
      return {
        mass,
        myz,
        mxz,
        mxy,
        xBar: myz / mass,
        yBar: mxz / mass,
        zBar: mxy / mass,
        ix: sumY2 + sumZ2,
        iy: sumX2 + sumZ2,
        iz: sumX2 + sumY2
      };
    }
    case 'thomas-ex3-tetrahedron-density': {
      const mass = 4 / 3 + (2 * alpha) / 3;
      const myz = 2 / 3 + (4 * alpha) / 15;
      const mxz = myz;
      const mxy = 2 / 3 + (8 * alpha) / 15;
      const sumX2 = 8 / 15 + (8 * alpha) / 45;
      const sumY2 = sumX2;
      const sumZ2 = 8 / 15 + (8 * alpha) / 15;
      return {
        mass,
        myz,
        mxz,
        mxy,
        xBar: myz / mass,
        yBar: mxz / mass,
        zBar: mxy / mass,
        ix: sumY2 + sumZ2,
        iy: sumX2 + sumZ2,
        iz: sumX2 + sumY2
      };
    }
    case 'ai-weighted-spatial-attention': {
      const mass = 1 + 1.75 * alpha;
      const myz = 0.5 + (23 * alpha) / 24;
      const mxz = 0.5 + (11 * alpha) / 12;
      const mxy = 0.5 + (25 * alpha) / 24;
      const sumX2 = 1 / 3 + (2 * alpha) / 3;
      const sumY2 = 1 / 3 + (5 * alpha) / 8;
      const sumZ2 = 1 / 3 + (3 * alpha) / 4;
      return {
        mass,
        myz,
        mxz,
        mxy,
        xBar: myz / mass,
        yBar: mxz / mass,
        zBar: mxy / mass,
        ix: sumY2 + sumZ2,
        iy: sumX2 + sumZ2,
        iz: sumX2 + sumY2
      };
    }
  }
}

export function evaluateMomentsCenters3D(
  input: Moments3DInput
): Moments3DResult {
  const spec = getMoments3DModel(input.modelId);
  const alpha = clampVal(input.alpha, 0, 4);
  const gridN = Math.min(
    10,
    Math.max(4, Math.round(Number.isFinite(input.gridN) ? input.gridN : 6))
  );

  const exact = computeExactMoments3D(spec.id, alpha);
  const [centroidX, centroidY, centroidZ] = spec.centroid;
  const shiftFromCentroid = Math.hypot(
    exact.xBar - centroidX,
    exact.yBar - centroidY,
    exact.zBar - centroidZ
  );
  const radiusGyrationZ = Math.sqrt(exact.iz / exact.mass);

  const dx = (spec.xMax - spec.xMin) / gridN;
  const dy = (spec.yMax - spec.yMin) / gridN;
  const dz = (spec.zMax - spec.zMin) / gridN;
  const dV = dx * dy * dz;

  const voxels: Moments3DVoxel[] = [];
  let voxelMass = 0;
  let vMyz = 0;
  let vMxz = 0;
  let vMxy = 0;
  let voxelIz = 0;
  let maxDensity = 1;

  for (let i = 0; i < gridN; i += 1) {
    const cx = spec.xMin + (i + 0.5) * dx;
    for (let j = 0; j < gridN; j += 1) {
      const cy = spec.yMin + (j + 0.5) * dy;
      for (let k = 0; k < gridN; k += 1) {
        const cz = spec.zMin + (k + 0.5) * dz;
        const occupied = isPointInMoments3DRegion(spec.id, cx, cy, cz);
        const density = evaluateMoments3DDensity(spec.id, cx, cy, cz, alpha);
        if (occupied) {
          const dm = density * dV;
          voxelMass += dm;
          vMyz += cx * dm;
          vMxz += cy * dm;
          vMxy += cz * dm;
          voxelIz += (cx * cx + cy * cy) * dm;
          if (density > maxDensity) maxDensity = density;
        }
        voxels.push({i, j, k, cx, cy, cz, occupied, density});
      }
    }
  }

  const voxelXBar = voxelMass > 0 ? vMyz / voxelMass : centroidX;
  const voxelYBar = voxelMass > 0 ? vMxz / voxelMass : centroidY;
  const voxelZBar = voxelMass > 0 ? vMxy / voxelMass : centroidZ;
  const comAbsError = Math.hypot(
    voxelXBar - exact.xBar,
    voxelYBar - exact.yBar,
    voxelZBar - exact.zBar
  );

  const alphaSamples = [0, 1, 2, 4] as const;
  const alphaRows: Moments3DAlphaRow[] = alphaSamples.map((a) => {
    const m = computeExactMoments3D(spec.id, a);
    return {
      alpha: a,
      mass: m.mass,
      xBar: m.xBar,
      yBar: m.yBar,
      zBar: m.zBar,
      shiftFromCentroid: Math.hypot(
        m.xBar - centroidX,
        m.yBar - centroidY,
        m.zBar - centroidZ
      ),
      iz: m.iz,
      radiusGyrationZ: Math.sqrt(m.iz / m.mass)
    };
  });

  return {
    modelId: spec.id,
    alpha,
    gridN,
    exactMass: exact.mass,
    exactMyz: exact.myz,
    exactMxz: exact.mxz,
    exactMxy: exact.mxy,
    exactXBar: exact.xBar,
    exactYBar: exact.yBar,
    exactZBar: exact.zBar,
    centroidX,
    centroidY,
    centroidZ,
    shiftFromCentroid,
    exactIx: exact.ix,
    exactIy: exact.iy,
    exactIz: exact.iz,
    radiusGyrationZ,
    voxelMass,
    voxelXBar,
    voxelYBar,
    voxelZBar,
    voxelIz,
    comAbsError,
    maxDensity,
    voxels,
    alphaRows
  };
}
