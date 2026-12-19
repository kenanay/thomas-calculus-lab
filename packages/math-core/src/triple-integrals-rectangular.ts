export type TripleRectModelId =
  | 'thomas-ex1-tetrahedron-volume'
  | 'thomas-ex2-parabolic-tunnel'
  | 'thomas-ex3-box-quadratic'
  | 'ai-3d-occupancy-dome';

export type TripleRectSliceAxis = 'z' | 'y' | 'x';

export interface TripleRectModelSpec {
  readonly id: TripleRectModelId;
  readonly fieldTex: string;
  readonly boundsTex: string;
  readonly integralTex: string;
  readonly xMin: number;
  readonly xMax: number;
  readonly yMin: number;
  readonly yMax: number;
  readonly zMin: number;
  readonly zMax: number;
  readonly exactVolume: number;
  readonly exactIntegral: number;
  readonly shortLabel: string;
}

export interface TripleRectVoxel {
  readonly i: number;
  readonly j: number;
  readonly k: number;
  readonly cx: number;
  readonly cy: number;
  readonly cz: number;
  readonly occupied: boolean;
  readonly fieldValue: number;
  readonly contribution: number;
}

export interface TripleRectSliceCell {
  readonly uIndex: number;
  readonly vIndex: number;
  readonly uCoord: number;
  readonly vCoord: number;
  readonly occupied: boolean;
  readonly fieldValue: number;
}

export interface TripleRectConvergenceRow {
  readonly gridN: number;
  readonly totalVoxels: number;
  readonly occupiedVoxels: number;
  readonly voxelVolume: number;
  readonly occupiedVolume: number;
  readonly riemannSum: number;
  readonly absError: number;
}

export interface TripleRectInput {
  readonly modelId: TripleRectModelId;
  readonly gridN: number;
  readonly sliceAxis: TripleRectSliceAxis;
  readonly sliceIndex: number;
}

export interface TripleRectResult {
  readonly modelId: TripleRectModelId;
  readonly gridN: number;
  readonly sliceAxis: TripleRectSliceAxis;
  readonly sliceIndex: number;
  readonly sliceCoord: number;
  readonly dx: number;
  readonly dy: number;
  readonly dz: number;
  readonly voxelVolume: number;
  readonly boundingVolume: number;
  readonly exactVolume: number;
  readonly occupiedVolume: number;
  readonly occupancyRatio: number;
  readonly exactIntegral: number;
  readonly riemannSum: number;
  readonly absError: number;
  readonly averageValue: number;
  readonly occupiedVoxels: number;
  readonly totalVoxels: number;
  readonly exactSliceIntegral: number;
  readonly voxelSliceIntegral: number;
  readonly activeSliceOccupiedCount: number;
  readonly maxFieldValue: number;
  readonly voxels: readonly TripleRectVoxel[];
  readonly activeSliceCells: readonly TripleRectSliceCell[];
  readonly convergenceRows: readonly TripleRectConvergenceRow[];
}

const VOXEL_EPS = 1e-12;

const TRIPLE_RECT_MODELS: readonly TripleRectModelSpec[] = [
  {
    id: 'thomas-ex1-tetrahedron-volume',
    fieldTex: 'F(x, y, z) = 1 \\quad (\\text{3D Volume})',
    boundsTex: 'x, y, z \\ge 0,\\quad x + y + z \\le 2',
    integralTex:
      '\\int_{0}^{2} \\int_{0}^{2-x} \\int_{0}^{2-x-y} 1\\,dz\\,dy\\,dx = \\frac{4}{3}',
    xMin: 0,
    xMax: 2,
    yMin: 0,
    yMax: 2,
    zMin: 0,
    zMax: 2,
    exactVolume: 4 / 3,
    exactIntegral: 4 / 3,
    shortLabel: 'x + y + z ≤ 2  |  Vol = 4/3'
  },
  {
    id: 'thomas-ex2-parabolic-tunnel',
    fieldTex: 'F(x, y, z) = 1 + y',
    boundsTex: '0 \\le x \\le 2,\\; 0 \\le y \\le 2,\\; 0 \\le z \\le 4 - x^2',
    integralTex:
      '\\int_{0}^{2} \\int_{0}^{2} \\int_{0}^{4-x^2} (1 + y)\\,dz\\,dy\\,dx = \\frac{64}{3}',
    xMin: 0,
    xMax: 2,
    yMin: 0,
    yMax: 2,
    zMin: 0,
    zMax: 4,
    exactVolume: 32 / 3,
    exactIntegral: 64 / 3,
    shortLabel: '1 + y  |  z ≤ 4 - x²  (64/3)'
  },
  {
    id: 'thomas-ex3-box-quadratic',
    fieldTex: 'F(x, y, z) = x^2 + y^2 + z^2',
    boundsTex: 'D = [0, 2] \\times [0, 2] \\times [0, 2]',
    integralTex:
      '\\int_{0}^{2} \\int_{0}^{2} \\int_{0}^{2} (x^2 + y^2 + z^2)\\,dz\\,dy\\,dx = 32',
    xMin: 0,
    xMax: 2,
    yMin: 0,
    yMax: 2,
    zMin: 0,
    zMax: 2,
    exactVolume: 8,
    exactIntegral: 32,
    shortLabel: 'x² + y² + z²  |  [0,2]³ (32)'
  },
  {
    id: 'ai-3d-occupancy-dome',
    fieldTex: '\\sigma(x, y, z) = \\mathbb{1}_{x^2 + y^2 + z^2 \\le 1}',
    boundsTex: 'x, y, z \\ge 0,\\quad x^2 + y^2 + z^2 \\le 1',
    integralTex:
      '\\iiint_{D} 1\\,dV = \\frac{1}{8}\\cdot\\frac{4}{3}\\pi = \\frac{\\pi}{6}',
    xMin: 0,
    xMax: 1,
    yMin: 0,
    yMax: 1,
    zMin: 0,
    zMax: 1,
    exactVolume: Math.PI / 6,
    exactIntegral: Math.PI / 6,
    shortLabel: 'x² + y² + z² ≤ 1 (Q1) | π/6'
  }
];

function clampVal(v: number, lo: number, hi: number): number {
  if (!Number.isFinite(v)) return lo;
  return Math.min(hi, Math.max(lo, v));
}

export function getTripleRectModels(): readonly TripleRectModelSpec[] {
  return TRIPLE_RECT_MODELS;
}

export function getTripleRectModel(
  modelId: TripleRectModelId
): TripleRectModelSpec {
  const found = TRIPLE_RECT_MODELS.find((m) => m.id === modelId);
  return found ?? TRIPLE_RECT_MODELS[0]!;
}

export function isPointInTripleRectRegion(
  modelId: TripleRectModelId,
  x: number,
  y: number,
  z: number
): boolean {
  switch (modelId) {
    case 'thomas-ex1-tetrahedron-volume':
      return (
        x >= -VOXEL_EPS &&
        y >= -VOXEL_EPS &&
        z >= -VOXEL_EPS &&
        x + y + z <= 2 + VOXEL_EPS
      );
    case 'thomas-ex2-parabolic-tunnel':
      return (
        x >= -VOXEL_EPS &&
        x <= 2 + VOXEL_EPS &&
        y >= -VOXEL_EPS &&
        y <= 2 + VOXEL_EPS &&
        z >= -VOXEL_EPS &&
        z <= 4 - x * x + VOXEL_EPS
      );
    case 'thomas-ex3-box-quadratic':
      return (
        x >= -VOXEL_EPS &&
        x <= 2 + VOXEL_EPS &&
        y >= -VOXEL_EPS &&
        y <= 2 + VOXEL_EPS &&
        z >= -VOXEL_EPS &&
        z <= 2 + VOXEL_EPS
      );
    case 'ai-3d-occupancy-dome':
      return (
        x >= -VOXEL_EPS &&
        y >= -VOXEL_EPS &&
        z >= -VOXEL_EPS &&
        x * x + y * y + z * z <= 1 + VOXEL_EPS
      );
  }
}

export function evaluateTripleRectField(
  modelId: TripleRectModelId,
  x: number,
  y: number,
  z: number
): number {
  switch (modelId) {
    case 'thomas-ex1-tetrahedron-volume':
      return 1;
    case 'thomas-ex2-parabolic-tunnel':
      return 1 + y;
    case 'thomas-ex3-box-quadratic':
      return x * x + y * y + z * z;
    case 'ai-3d-occupancy-dome':
      return 1;
  }
}

export function evaluateTripleRectSliceIntegral(
  modelId: TripleRectModelId,
  axis: TripleRectSliceAxis,
  coord: number
): number {
  switch (modelId) {
    case 'thomas-ex1-tetrahedron-volume': {
      const t = clampVal(coord, 0, 2);
      return 0.5 * (2 - t) * (2 - t);
    }
    case 'thomas-ex2-parabolic-tunnel': {
      if (axis === 'z') {
        const z = clampVal(coord, 0, 4);
        return 4 * Math.sqrt(Math.max(0, 4 - z));
      }
      if (axis === 'y') {
        const y = clampVal(coord, 0, 2);
        return (16 / 3) * (1 + y);
      }
      const x = clampVal(coord, 0, 2);
      return 4 * Math.max(0, 4 - x * x);
    }
    case 'thomas-ex3-box-quadratic': {
      const t = clampVal(coord, 0, 2);
      return 4 * t * t + 32 / 3;
    }
    case 'ai-3d-occupancy-dome': {
      const t = clampVal(coord, 0, 1);
      return (Math.PI / 4) * Math.max(0, 1 - t * t);
    }
  }
}

function runVoxelPass(
  modelId: TripleRectModelId,
  gridN: number
): {
  readonly occupiedVoxels: number;
  readonly voxelVolume: number;
  readonly occupiedVolume: number;
  readonly riemannSum: number;
} {
  const spec = getTripleRectModel(modelId);
  const dx = (spec.xMax - spec.xMin) / gridN;
  const dy = (spec.yMax - spec.yMin) / gridN;
  const dz = (spec.zMax - spec.zMin) / gridN;
  const dV = dx * dy * dz;

  let occupiedVoxels = 0;
  let riemannSum = 0;

  for (let i = 0; i < gridN; i += 1) {
    const cx = spec.xMin + (i + 0.5) * dx;
    for (let j = 0; j < gridN; j += 1) {
      const cy = spec.yMin + (j + 0.5) * dy;
      for (let k = 0; k < gridN; k += 1) {
        const cz = spec.zMin + (k + 0.5) * dz;
        if (!isPointInTripleRectRegion(modelId, cx, cy, cz)) continue;
        occupiedVoxels += 1;
        riemannSum += evaluateTripleRectField(modelId, cx, cy, cz) * dV;
      }
    }
  }

  return {
    occupiedVoxels,
    voxelVolume: dV,
    occupiedVolume: occupiedVoxels * dV,
    riemannSum
  };
}

export function evaluateTripleIntegralRectangular(
  input: TripleRectInput
): TripleRectResult {
  const spec = getTripleRectModel(input.modelId);
  const gridN = Math.min(
    10,
    Math.max(4, Math.round(Number.isFinite(input.gridN) ? input.gridN : 6))
  );
  const sliceAxis: TripleRectSliceAxis =
    input.sliceAxis === 'x' || input.sliceAxis === 'y' ? input.sliceAxis : 'z';
  const sliceIndex = Math.min(
    gridN - 1,
    Math.max(0, Math.round(Number.isFinite(input.sliceIndex) ? input.sliceIndex : 1))
  );

  const dx = (spec.xMax - spec.xMin) / gridN;
  const dy = (spec.yMax - spec.yMin) / gridN;
  const dz = (spec.zMax - spec.zMin) / gridN;
  const voxelVolume = dx * dy * dz;
  const boundingVolume =
    (spec.xMax - spec.xMin) * (spec.yMax - spec.yMin) * (spec.zMax - spec.zMin);

  const voxels: TripleRectVoxel[] = [];
  let occupiedVoxels = 0;
  let riemannSum = 0;
  let maxFieldValue = 1e-6;

  for (let i = 0; i < gridN; i += 1) {
    const cx = spec.xMin + (i + 0.5) * dx;
    for (let j = 0; j < gridN; j += 1) {
      const cy = spec.yMin + (j + 0.5) * dy;
      for (let k = 0; k < gridN; k += 1) {
        const cz = spec.zMin + (k + 0.5) * dz;
        const occupied = isPointInTripleRectRegion(spec.id, cx, cy, cz);
        const fieldValue = evaluateTripleRectField(spec.id, cx, cy, cz);
        const contribution = occupied ? fieldValue * voxelVolume : 0;
        if (occupied) {
          occupiedVoxels += 1;
          riemannSum += contribution;
          if (fieldValue > maxFieldValue) maxFieldValue = fieldValue;
        }
        voxels.push({
          i,
          j,
          k,
          cx,
          cy,
          cz,
          occupied,
          fieldValue,
          contribution
        });
      }
    }
  }

  // Extract 2D active slice grid & compute voxel slice integral (F * dArea_slice)
  const sliceCoord =
    sliceAxis === 'z'
      ? spec.zMin + (sliceIndex + 0.5) * dz
      : sliceAxis === 'y'
        ? spec.yMin + (sliceIndex + 0.5) * dy
        : spec.xMin + (sliceIndex + 0.5) * dx;

  const sliceCellArea =
    sliceAxis === 'z' ? dx * dy : sliceAxis === 'y' ? dx * dz : dy * dz;

  const activeSliceCells: TripleRectSliceCell[] = [];
  let voxelSliceIntegral = 0;
  let activeSliceOccupiedCount = 0;

  for (let u = 0; u < gridN; u += 1) {
    for (let v = 0; v < gridN; v += 1) {
      let cx: number;
      let cy: number;
      let cz: number;
      let uCoord: number;
      let vCoord: number;

      if (sliceAxis === 'z') {
        cx = spec.xMin + (u + 0.5) * dx;
        cy = spec.yMin + (v + 0.5) * dy;
        cz = sliceCoord;
        uCoord = cx;
        vCoord = cy;
      } else if (sliceAxis === 'y') {
        cx = spec.xMin + (u + 0.5) * dx;
        cy = sliceCoord;
        cz = spec.zMin + (v + 0.5) * dz;
        uCoord = cx;
        vCoord = cz;
      } else {
        cx = sliceCoord;
        cy = spec.yMin + (u + 0.5) * dy;
        cz = spec.zMin + (v + 0.5) * dz;
        uCoord = cy;
        vCoord = cz;
      }

      const occupied = isPointInTripleRectRegion(spec.id, cx, cy, cz);
      const fieldValue = evaluateTripleRectField(spec.id, cx, cy, cz);
      if (occupied) {
        activeSliceOccupiedCount += 1;
        voxelSliceIntegral += fieldValue * sliceCellArea;
      }
      activeSliceCells.push({
        uIndex: u,
        vIndex: v,
        uCoord,
        vCoord,
        occupied,
        fieldValue
      });
    }
  }

  const occupiedVolume = occupiedVoxels * voxelVolume;
  const occupancyRatio = spec.exactVolume / boundingVolume;
  const absError = Math.abs(riemannSum - spec.exactIntegral);
  const averageValue = spec.exactIntegral / spec.exactVolume;
  const exactSliceIntegral = evaluateTripleRectSliceIntegral(
    spec.id,
    sliceAxis,
    sliceCoord
  );

  const grids = [4, 8, 12, 16] as const;
  const convergenceRows: TripleRectConvergenceRow[] = grids.map((n) => {
    const pass = runVoxelPass(spec.id, n);
    return {
      gridN: n,
      totalVoxels: n * n * n,
      occupiedVoxels: pass.occupiedVoxels,
      voxelVolume: pass.voxelVolume,
      occupiedVolume: pass.occupiedVolume,
      riemannSum: pass.riemannSum,
      absError: Math.abs(pass.riemannSum - spec.exactIntegral)
    };
  });

  return {
    modelId: spec.id,
    gridN,
    sliceAxis,
    sliceIndex,
    sliceCoord,
    dx,
    dy,
    dz,
    voxelVolume,
    boundingVolume,
    exactVolume: spec.exactVolume,
    occupiedVolume,
    occupancyRatio,
    exactIntegral: spec.exactIntegral,
    riemannSum,
    absError,
    averageValue,
    occupiedVoxels,
    totalVoxels: gridN * gridN * gridN,
    exactSliceIntegral,
    voxelSliceIntegral,
    activeSliceOccupiedCount,
    maxFieldValue,
    voxels,
    activeSliceCells,
    convergenceRows
  };
}
