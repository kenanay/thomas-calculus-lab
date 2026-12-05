/**
 * Math Core - Thomas 6.2 Volumes Using Cylindrical Shells (Silindirik Kabuklarla Hacim Hesabı)
 *
 * Implements:
 * 1. Cylindrical Shell Method:
 *    - Rotation about y-axis (or vertical line x = k):
 *      V = \int_a^b 2\pi (shell radius)(shell height) dx = \int_a^b 2\pi |x - k| (f(x) - g(x)) dx
 *    - Rotation about x-axis (or horizontal line y = m):
 *      V = \int_c^d 2\pi (shell radius)(shell height) dy = \int_c^d 2\pi |y - m| (f(y) - g(y)) dy
 * 2. Four Canonical Models:
 *    - Model 1 ('shell-cubic-y-axis'): y = 2x^2 - x^3 on [0, 2] rotated about y-axis (x = 0).
 *      r(x) = x, h(x) = 2x^2 - x^3. V = 16\pi/5 \approx 10.05309649 (Golden Case).
 *    - Model 2 ('shell-sqrt-y-axis'): y = \sqrt{x} on [0, 4] rotated about y-axis (x = 0).
 *      r(x) = x, h(x) = \sqrt{x}. V = 128\pi/5 \approx 80.42477193.
 *    - Model 3 ('shell-shifted-axis'): y = \sqrt{x} on [0, 4] rotated about x = -1.
 *      r(x) = x + 1, h(x) = \sqrt{x}. V = 544\pi/15 \approx 113.93509357.
 *    - Model 4 ('shell-horizontal-dy'): x = y^2 and x = y on [0, 1] rotated about x-axis (y = 0).
 *      r(y) = y, h(y) = y - y^2. V = \pi/6 \approx 0.52359878.
 * 3. Discrete Riemann Cylindrical Shell sum approximation with N concentric shells.
 * 4. 3D LiDAR Radial / Cylindrical Voxel Grid Simulation for Autonomous Driving & GPU Concentric Memory Coalescing.
 *
 * Developer: Kenan AY
 */

export type CylindricalShellModelId =
  | 'shell-cubic-y-axis'
  | 'shell-sqrt-y-axis'
  | 'shell-shifted-axis'
  | 'shell-horizontal-dy';

export interface CylindricalShellModelConfig {
  readonly id: CylindricalShellModelId;
  readonly nameTr: string;
  readonly nameEn: string;
  readonly formulaLatex: string;
  readonly defaultA: number;
  readonly defaultB: number;
  readonly minLimit: number;
  readonly maxLimit: number;
  readonly axisOfRevolution: string;
  readonly axisValue: number;
  readonly variable: 'x' | 'y';
  readonly exactVolumeAnalytical: (a: number, b: number) => number;
  readonly radiusFn: (t: number) => number;
  readonly heightFn: (t: number) => number;
  readonly curveFn: (t: number) => number;
  readonly baselineFn: (t: number) => number;
}

export interface ConcentricShellSlice {
  readonly index: number;
  readonly tMid: number;
  readonly radius: number;
  readonly height: number;
  readonly circumference: number;
  readonly thickness: number;
  readonly surfaceArea: number;
  readonly volume: number;
}

export interface CylindricalShellState {
  readonly modelId: CylindricalShellModelId;
  readonly a: number;
  readonly b: number;
  readonly probeT: number;
  readonly probeRadius: number;
  readonly probeHeight: number;
  readonly probeCircumference: number;
  readonly probeDifferentialVolume: number;
  readonly exactVolume: number;
  readonly numericalVolume: number;
  readonly discreteShellSum: number;
  readonly error: number;
  readonly shellCountN: number;
  readonly slices: readonly ConcentricShellSlice[];
  readonly unrollProgress: number; // 0 (cylinder) to 1 (flat rectangle sheet)
}

export interface LidarCylindricalSimulation {
  readonly beamCountR: number;
  readonly angularSectorsTheta: number;
  readonly verticalLayersZ: number;
  readonly totalCylindricalCells: number;
  readonly equivalentCartesianCells: number;
  readonly memorySavingRatio: number;
  readonly angularResolutionDeg: number;
  readonly concentricRings: readonly {
    readonly ringIndex: number;
    readonly radiusMeters: number;
    readonly circumferenceMeters: number;
    readonly voxelVolumeM3: number;
  }[];
}

export const CYLINDRICAL_SHELL_MODELS: Record<
  CylindricalShellModelId,
  CylindricalShellModelConfig
> = {
  'shell-cubic-y-axis': {
    id: 'shell-cubic-y-axis',
    nameTr: '1. y = 2x² - x³ Eğrisi (y-Ekseni Etrafında Dönme - Altın Durum)',
    nameEn: '1. y = 2x² - x³ Curve (Revolved About y-Axis - Golden Case)',
    formulaLatex: 'y = 2x^2 - x^3, \\quad x \\in [0, 2], \\quad \\text{Eksen: } x = 0',
    defaultA: 0,
    defaultB: 2,
    minLimit: 0,
    maxLimit: 2,
    axisOfRevolution: 'x = 0 (y-ekseni)',
    axisValue: 0,
    variable: 'x',
    exactVolumeAnalytical: (a: number, b: number) => {
      // \int_a^b 2\pi x(2x^2 - x^3) dx = 2\pi [ x^4/2 - x^5/5 ]_a^b
      const F = (x: number) => 2 * Math.PI * ((Math.pow(x, 4) / 2) - (Math.pow(x, 5) / 5));
      return F(b) - F(a);
    },
    radiusFn: (x: number) => Math.max(0, x),
    heightFn: (x: number) => Math.max(0, 2 * x * x - Math.pow(x, 3)),
    curveFn: (x: number) => 2 * x * x - Math.pow(x, 3),
    baselineFn: () => 0,
  },
  'shell-sqrt-y-axis': {
    id: 'shell-sqrt-y-axis',
    nameTr: '2. y = √x Eğrisi (y-Ekseni Etrafında Dönme)',
    nameEn: '2. y = √x Curve (Revolved About y-Axis)',
    formulaLatex: 'y = \\sqrt{x}, \\quad x \\in [0, 4], \\quad \\text{Eksen: } x = 0',
    defaultA: 0,
    defaultB: 4,
    minLimit: 0,
    maxLimit: 4,
    axisOfRevolution: 'x = 0 (y-ekseni)',
    axisValue: 0,
    variable: 'x',
    exactVolumeAnalytical: (a: number, b: number) => {
      // \int_a^b 2\pi x^{3/2} dx = 2\pi [ (2/5) x^{5/2} ]_a^b
      const F = (x: number) => 2 * Math.PI * (2 / 5) * Math.pow(Math.max(0, x), 2.5);
      return F(b) - F(a);
    },
    radiusFn: (x: number) => Math.max(0, x),
    heightFn: (x: number) => Math.sqrt(Math.max(0, x)),
    curveFn: (x: number) => Math.sqrt(Math.max(0, x)),
    baselineFn: () => 0,
  },
  'shell-shifted-axis': {
    id: 'shell-shifted-axis',
    nameTr: '3. y = √x Eğrisi (x = -1 Kaydırılmış Düşey Eksen Etrafında Dönme)',
    nameEn: '3. y = √x Curve (Revolved About Shifted Vertical Axis x = -1)',
    formulaLatex: 'y = \\sqrt{x}, \\quad x \\in [0, 4], \\quad \\text{Eksen: } x = -1',
    defaultA: 0,
    defaultB: 4,
    minLimit: 0,
    maxLimit: 4,
    axisOfRevolution: 'x = -1',
    axisValue: -1,
    variable: 'x',
    exactVolumeAnalytical: (a: number, b: number) => {
      // \int_a^b 2\pi (x + 1)\sqrt{x} dx = 2\pi [ (2/5)x^{5/2} + (2/3)x^{3/2} ]_a^b
      const F = (x: number) => {
        const nonNeg = Math.max(0, x);
        return 2 * Math.PI * ((2 / 5) * Math.pow(nonNeg, 2.5) + (2 / 3) * Math.pow(nonNeg, 1.5));
      };
      return F(b) - F(a);
    },
    radiusFn: (x: number) => Math.max(0, x - (-1)),
    heightFn: (x: number) => Math.sqrt(Math.max(0, x)),
    curveFn: (x: number) => Math.sqrt(Math.max(0, x)),
    baselineFn: () => 0,
  },
  'shell-horizontal-dy': {
    id: 'shell-horizontal-dy',
    nameTr: '4. x = y ve x = y² Arasındaki Bölge (x-Ekseni Etrafında Dönme / dy-Kabuk)',
    nameEn: '4. Region Between x = y and x = y² (Revolved About x-Axis / dy-Shell)',
    formulaLatex: 'x = y - y^2, \\quad y \\in [0, 1], \\quad \\text{Eksen: } y = 0',
    defaultA: 0,
    defaultB: 1,
    minLimit: 0,
    maxLimit: 1,
    axisOfRevolution: 'y = 0 (x-ekseni)',
    axisValue: 0,
    variable: 'y',
    exactVolumeAnalytical: (a: number, b: number) => {
      // \int_a^b 2\pi y (y - y^2) dy = 2\pi [ y^3/3 - y^4/4 ]_a^b
      const F = (y: number) => 2 * Math.PI * ((Math.pow(y, 3) / 3) - (Math.pow(y, 4) / 4));
      return F(b) - F(a);
    },
    radiusFn: (y: number) => Math.max(0, y),
    heightFn: (y: number) => Math.max(0, y - y * y),
    curveFn: (y: number) => y,
    baselineFn: (y: number) => y * y,
  },
};

/**
 * Composite Simpson's 1/3 Rule for numerical integration of 2\pi * r(t) * h(t).
 */
export function numericalIntegrateShellVolume(
  radiusFn: (t: number) => number,
  heightFn: (t: number) => number,
  a: number,
  b: number,
  intervals = 200
): number {
  if (a >= b) return 0;
  const n = intervals % 2 === 0 ? intervals : intervals + 1;
  const dt = (b - a) / n;

  const integrand = (t: number) => 2 * Math.PI * radiusFn(t) * heightFn(t);

  let sum = integrand(a) + integrand(b);
  for (let i = 1; i < n; i++) {
    const t = a + i * dt;
    sum += (i % 2 === 0 ? 2 : 4) * integrand(t);
  }

  return (dt / 3) * sum;
}

/**
 * Generates discrete concentric cylindrical shell slices using Midpoint Rule.
 */
export function generateCylindricalShellSlices(
  radiusFn: (t: number) => number,
  heightFn: (t: number) => number,
  a: number,
  b: number,
  n: number
): readonly ConcentricShellSlice[] {
  if (a >= b || n <= 0) return [];
  const dt = (b - a) / n;
  const slices: ConcentricShellSlice[] = [];

  for (let i = 0; i < n; i++) {
    const tMid = a + (i + 0.5) * dt;
    const radius = radiusFn(tMid);
    const height = heightFn(tMid);
    const circumference = 2 * Math.PI * radius;
    const surfaceArea = circumference * height;
    const volume = surfaceArea * dt;

    slices.push({
      index: i + 1,
      tMid,
      radius,
      height,
      circumference,
      thickness: dt,
      surfaceArea,
      volume,
    });
  }

  return slices;
}

/**
 * Computes full state for the Cylindrical Shell Lab.
 */
export function calculateCylindricalShellState(
  modelId: CylindricalShellModelId,
  a: number,
  b: number,
  probeT: number,
  shellCountN = 16,
  unrollProgress = 0
): CylindricalShellState {
  const model = CYLINDRICAL_SHELL_MODELS[modelId];
  const validA = Math.max(model.minLimit, Math.min(a, model.maxLimit));
  const validB = Math.max(validA + 0.01, Math.min(b, model.maxLimit));
  const validProbe = Math.max(validA, Math.min(probeT, validB));
  const validN = Math.max(4, Math.min(shellCountN, 64));
  const validUnroll = Math.max(0, Math.min(1, unrollProgress));

  const probeRadius = model.radiusFn(validProbe);
  const probeHeight = model.heightFn(validProbe);
  const probeCircumference = 2 * Math.PI * probeRadius;
  const probeDifferentialVolume = probeCircumference * probeHeight;

  const exactVolume = model.exactVolumeAnalytical(validA, validB);
  const numericalVolume = numericalIntegrateShellVolume(
    model.radiusFn,
    model.heightFn,
    validA,
    validB,
    200
  );

  const slices = generateCylindricalShellSlices(
    model.radiusFn,
    model.heightFn,
    validA,
    validB,
    validN
  );

  const discreteShellSum = slices.reduce((acc, s) => acc + s.volume, 0);
  const error = Math.abs(discreteShellSum - exactVolume);

  return {
    modelId,
    a: validA,
    b: validB,
    probeT: validProbe,
    probeRadius,
    probeHeight,
    probeCircumference,
    probeDifferentialVolume,
    exactVolume,
    numericalVolume,
    discreteShellSum,
    error,
    shellCountN: validN,
    slices,
    unrollProgress: validUnroll,
  };
}

/**
 * Simulates autonomous vehicle 3D LiDAR concentric cylindrical voxel grid vs Cartesian grid.
 */
export function simulateLidarCylindricalGrid(
  beamCountR = 8,
  angularSectorsTheta = 36,
  verticalLayersZ = 16
): LidarCylindricalSimulation {
  const totalCylindricalCells = beamCountR * angularSectorsTheta * verticalLayersZ;
  // An equivalent Cartesian bounding box covering [-R, R] x [-R, R] x [0, H]
  // with uniform voxel size matching the finest inner shell requires ~ (2*R/dr)^2 * (H/dz) cells
  const equivalentCartesianCells = Math.round(
    Math.PI * Math.pow(beamCountR, 2) * verticalLayersZ * 1.8
  );
  const memorySavingRatio = Math.max(
    1,
    Number((equivalentCartesianCells / Math.max(1, totalCylindricalCells)).toFixed(2))
  );
  const angularResolutionDeg = Number((360 / angularSectorsTheta).toFixed(1));

  const maxRangeMeters = 50;
  const dr = maxRangeMeters / beamCountR;
  const dz = 4 / verticalLayersZ; // 4 meters vertical range
  const dThetaRad = (2 * Math.PI) / angularSectorsTheta;

  const concentricRings = [];
  for (let r = 1; r <= beamCountR; r++) {
    const radiusMeters = r * dr;
    const circumferenceMeters = 2 * Math.PI * radiusMeters;
    // Voxel volume in cylindrical coords: r * dr * dTheta * dz
    const voxelVolumeM3 = radiusMeters * dr * dThetaRad * dz;

    concentricRings.push({
      ringIndex: r,
      radiusMeters: Number(radiusMeters.toFixed(1)),
      circumferenceMeters: Number(circumferenceMeters.toFixed(2)),
      voxelVolumeM3: Number(voxelVolumeM3.toFixed(4)),
    });
  }

  return {
    beamCountR,
    angularSectorsTheta,
    verticalLayersZ,
    totalCylindricalCells,
    equivalentCartesianCells,
    memorySavingRatio,
    angularResolutionDeg,
    concentricRings,
  };
}
