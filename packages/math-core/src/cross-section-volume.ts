/**
 * @file cross-section-volume.ts
 * @description Pure TypeScript math engine for Thomas' Calculus 13e Section 6.1:
 * Volumes Using Cross-Sections (Kesitlerle Hacim Hesabı).
 *
 * Implements:
 * 1. General Slicing Method: V = \int_a^b A(x) dx
 * 2. Solids of Revolution - Disk Method: V = \int_a^b \pi [R(x)]^2 dx
 * 3. Solids of Revolution - Washer Method: V = \int_a^b \pi ([R(x)]^2 - [r(x)]^2) dx
 * 4. Non-Rotational Solids with known cross-sections (e.g. square, equilateral triangle, semicircle)
 * 5. Composite Simpson numerical integration & Riemann cylinder sum approximations
 * 6. 3D Voxel / CT-MRI / NeRF Volume Rendering discrete simulation bridge
 *
 * Developer: Kenan AY
 */

export type CrossSectionModelId =
  | 'disk-revolution-sqrt'
  | 'washer-revolution-parabola'
  | 'cross-section-square'
  | 'disk-dy-revolution';

export type CrossSectionType = 'disk' | 'washer' | 'square';

export interface CrossSectionModelConfig {
  readonly id: CrossSectionModelId;
  readonly nameTr: string;
  readonly nameEn: string;
  readonly methodTr: string;
  readonly methodEn: string;
  readonly sectionType: CrossSectionType;
  readonly defaultA: number;
  readonly defaultB: number;
  readonly minBound: number;
  readonly maxBound: number;
  readonly stepBound: number;
  readonly integrationVariable: 'x' | 'y';
  readonly axisOfRotation?: string;
  readonly outerCurveLatex: string;
  readonly innerCurveLatex?: string;
  readonly crossSectionAreaLatex: string;
  readonly volumeIntegralLatex: string;
  readonly exactVolumeFormulaLatex: string;
}

export const CROSS_SECTION_MODELS: Record<CrossSectionModelId, CrossSectionModelConfig> = {
  'disk-revolution-sqrt': {
    id: 'disk-revolution-sqrt',
    nameTr: 'y = √x Dönel Paraboloidi (Disk Yöntemi)',
    nameEn: 'y = √x Paraboloid of Revolution (Disk Method)',
    methodTr: 'Disk Yöntemi (x-ekseni etrafında dönme)',
    methodEn: 'Disk Method (revolved about x-axis)',
    sectionType: 'disk',
    defaultA: 0,
    defaultB: 4,
    minBound: 0,
    maxBound: 6,
    stepBound: 0.1,
    integrationVariable: 'x',
    axisOfRotation: 'y = 0 (x-ekseni)',
    outerCurveLatex: 'y = R(x) = \\sqrt{x}',
    crossSectionAreaLatex: 'A(x) = \\pi [R(x)]^2 = \\pi (\\sqrt{x})^2 = \\pi x',
    volumeIntegralLatex: 'V = \\int_a^b \\pi x\\,dx',
    exactVolumeFormulaLatex: 'V = \\pi \\left[ \\frac{x^2}{2} \\right]_0^4 = 8\\pi \\approx 25.132741',
  },
  'washer-revolution-parabola': {
    id: 'washer-revolution-parabola',
    nameTr: 'Doğru ve Parabol Arası Halka Cisim (Halka Yöntemi)',
    nameEn: 'Line and Parabola Region (Washer Method)',
    methodTr: 'Halka (Washer) Yöntemi (x-ekseni etrafında dönme)',
    methodEn: 'Washer Method (revolved about x-axis)',
    sectionType: 'washer',
    defaultA: -2,
    defaultB: 1,
    minBound: -2.5,
    maxBound: 1.5,
    stepBound: 0.1,
    integrationVariable: 'x',
    axisOfRotation: 'y = 0 (x-ekseni)',
    outerCurveLatex: 'R(x) = -x + 3',
    innerCurveLatex: 'r(x) = x^2 + 1',
    crossSectionAreaLatex: 'A(x) = \\pi \\left((-x+3)^2 - (x^2+1)^2\\right) = \\pi (8 - 6x - x^2 - x^4)',
    volumeIntegralLatex: 'V = \\pi \\int_a^b (8 - 6x - x^2 - x^4)\\,dx',
    exactVolumeFormulaLatex: 'V = \\pi \\left[ 8x - 3x^2 - \\frac{x^3}{3} - \\frac{x^5}{5} \\right]_{-2}^1 = \\frac{117\\pi}{5} = 23.4\\pi \\approx 73.513268',
  },
  'cross-section-square': {
    id: 'cross-section-square',
    nameTr: 'Dairesel Taban Üzerinde Kare Kesitli Katı',
    nameEn: 'Solid with Circular Base and Square Cross-Sections',
    methodTr: 'Genel Dilimleme (x-eksenine dik kare kesitler)',
    methodEn: 'General Slicing (square cross-sections ⊥ x-axis)',
    sectionType: 'square',
    defaultA: -2,
    defaultB: 2,
    minBound: -2,
    maxBound: 2,
    stepBound: 0.1,
    integrationVariable: 'x',
    outerCurveLatex: 'y_{\\text{üst}} = \\sqrt{4 - x^2}',
    innerCurveLatex: 'y_{\\text{alt}} = -\\sqrt{4 - x^2}',
    crossSectionAreaLatex: 'A(x) = [s(x)]^2 = [2\\sqrt{4 - x^2}]^2 = 4(4 - x^2)',
    volumeIntegralLatex: 'V = \\int_a^b 4(4 - x^2)\\,dx',
    exactVolumeFormulaLatex: 'V = \\left[ 16x - \\frac{4x^3}{3} \\right]_{-2}^2 = \\frac{128}{3} \\approx 42.666667',
  },
  'disk-dy-revolution': {
    id: 'disk-dy-revolution',
    nameTr: 'x = √y Eğrisinin y-ekseni Etrafında Dönmesi (dy-Disk)',
    nameEn: 'x = √y Revolved About y-axis (dy-Disk Method)',
    methodTr: 'Disk Yöntemi (y-ekseni etrafında dönme, dy entegrasyonu)',
    methodEn: 'Disk Method (revolved about y-axis, dy integration)',
    sectionType: 'disk',
    defaultA: 0,
    defaultB: 4,
    minBound: 0,
    maxBound: 5,
    stepBound: 0.1,
    integrationVariable: 'y',
    axisOfRotation: 'x = 0 (y-ekseni)',
    outerCurveLatex: 'x = R(y) = \\sqrt{y}',
    crossSectionAreaLatex: 'A(y) = \\pi [R(y)]^2 = \\pi (\\sqrt{y})^2 = \\pi y',
    volumeIntegralLatex: 'V = \\int_c^d \\pi y\\,dy',
    exactVolumeFormulaLatex: 'V = \\pi \\left[ \\frac{y^2}{2} \\right]_0^4 = 8\\pi \\approx 25.132741',
  },
};

export interface CurvePoint {
  readonly t: number;
  readonly yOuter: number;
  readonly yInner?: number;
  readonly area: number;
}

export interface CylinderSlice {
  readonly index: number;
  readonly tStart: number;
  readonly tEnd: number;
  readonly tMid: number;
  readonly dt: number;
  readonly outerRadius: number;
  readonly innerRadius: number;
  readonly crossArea: number;
  readonly sliceVolume: number;
  readonly cumulativeVolume: number;
}

export interface CrossSectionVolumeState {
  readonly modelId: CrossSectionModelId;
  readonly a: number;
  readonly b: number;
  readonly numSlices: number;
  readonly slicePosition: number;
  readonly activeSliceArea: number;
  readonly activeSliceOuterR: number;
  readonly activeSliceInnerR: number;
  readonly analyticalVolume: number;
  readonly numericalVolume: number;
  readonly riemannSumVolume: number;
  readonly absoluteError: number;
  readonly relativeErrorPercent: number;
  readonly curvePoints: readonly CurvePoint[];
  readonly slices: readonly CylinderSlice[];
}

/**
 * Evaluates outer radius R(t) at variable coordinate t
 */
export function getOuterRadius(modelId: CrossSectionModelId, t: number): number {
  switch (modelId) {
    case 'disk-revolution-sqrt':
      return t >= 0 ? Math.sqrt(t) : 0;
    case 'washer-revolution-parabola':
      return -t + 3;
    case 'cross-section-square': {
      const radSq = 4 - t * t;
      return radSq > 0 ? Math.sqrt(radSq) : 0;
    }
    case 'disk-dy-revolution':
      return t >= 0 ? Math.sqrt(t) : 0;
  }
}

/**
 * Evaluates inner radius r(t) at coordinate t (if applicable)
 */
export function getInnerRadius(modelId: CrossSectionModelId, t: number): number {
  switch (modelId) {
    case 'disk-revolution-sqrt':
    case 'disk-dy-revolution':
      return 0;
    case 'washer-revolution-parabola':
      return t * t + 1;
    case 'cross-section-square': {
      // In square cross section, s(t) = 2 * sqrt(4 - t^2)
      // We return -sqrt(4 - t^2) as the lower boundary on the base
      const radSq = 4 - t * t;
      return radSq > 0 ? -Math.sqrt(radSq) : 0;
    }
  }
}

/**
 * Computes exact cross-sectional area A(t) at coordinate t
 */
export function getCrossSectionArea(modelId: CrossSectionModelId, t: number): number {
  switch (modelId) {
    case 'disk-revolution-sqrt': {
      if (t < 0) return 0;
      return Math.PI * t;
    }
    case 'washer-revolution-parabola': {
      const R = -t + 3;
      const r = t * t + 1;
      if (R <= r) return 0;
      return Math.PI * (R * R - r * r);
    }
    case 'cross-section-square': {
      const radSq = 4 - t * t;
      if (radSq <= 0) return 0;
      const side = 2 * Math.sqrt(radSq);
      return side * side; // 4 * (4 - t^2)
    }
    case 'disk-dy-revolution': {
      if (t < 0) return 0;
      return Math.PI * t;
    }
  }
}

/**
 * Antiderivative of A(t) for exact volume computation
 */
function antiderivativeArea(modelId: CrossSectionModelId, t: number): number {
  switch (modelId) {
    case 'disk-revolution-sqrt': {
      // \int \pi t dt = \pi t^2 / 2
      return (Math.PI * t * t) / 2;
    }
    case 'washer-revolution-parabola': {
      // A(t) = \pi (8 - 6t - t^2 - t^4)
      // F(t) = \pi (8t - 3t^2 - t^3 / 3 - t^5 / 5)
      return Math.PI * (8 * t - 3 * t * t - (t * t * t) / 3 - Math.pow(t, 5) / 5);
    }
    case 'cross-section-square': {
      // A(t) = 16 - 4t^2
      // F(t) = 16t - 4t^3 / 3
      return 16 * t - (4 * t * t * t) / 3;
    }
    case 'disk-dy-revolution': {
      // \int \pi y dy = \pi y^2 / 2
      return (Math.PI * t * t) / 2;
    }
  }
}

/**
 * Calculates exact analytical volume over [a, b]
 */
export function calculateAnalyticalVolume(modelId: CrossSectionModelId, a: number, b: number): number {
  if (a >= b) return 0;
  return Math.max(0, antiderivativeArea(modelId, b) - antiderivativeArea(modelId, a));
}

/**
 * Numerical integration using Composite Simpson's Rule (n = 200)
 */
export function numericalIntegrateVolume(
  modelId: CrossSectionModelId,
  a: number,
  b: number,
  n: number = 200
): number {
  if (a >= b) return 0;
  const steps = n % 2 === 0 ? n : n + 1;
  const h = (b - a) / steps;

  let sum = getCrossSectionArea(modelId, a) + getCrossSectionArea(modelId, b);
  for (let i = 1; i < steps; i++) {
    const t = a + i * h;
    const factor = i % 2 === 0 ? 2 : 4;
    sum += factor * getCrossSectionArea(modelId, t);
  }

  return (h / 3) * sum;
}

/**
 * Generates discrete cylinder slices approximating the volume
 */
export function generateCylinderSlices(
  modelId: CrossSectionModelId,
  a: number,
  b: number,
  numSlices: number
): readonly CylinderSlice[] {
  if (a >= b || numSlices <= 0) return [];
  const dt = (b - a) / numSlices;
  const slices: CylinderSlice[] = [];
  let cumulative = 0;

  for (let i = 0; i < numSlices; i++) {
    const tStart = a + i * dt;
    const tEnd = tStart + dt;
    const tMid = tStart + dt / 2;
    const outerR = Math.max(0, getOuterRadius(modelId, tMid));
    const innerR = Math.max(0, getInnerRadius(modelId, tMid));
    const crossArea = getCrossSectionArea(modelId, tMid);
    const sliceVol = crossArea * dt;
    cumulative += sliceVol;

    slices.push({
      index: i + 1,
      tStart,
      tEnd,
      tMid,
      dt,
      outerRadius: outerR,
      innerRadius: innerR,
      crossArea,
      sliceVolume: sliceVol,
      cumulativeVolume: cumulative,
    });
  }

  return slices;
}

/**
 * Samples the 2D curve and area profile for charting
 */
export function sampleCurvePoints(
  modelId: CrossSectionModelId,
  minT: number,
  maxT: number,
  numPoints: number = 60
): readonly CurvePoint[] {
  const points: CurvePoint[] = [];
  const step = (maxT - minT) / (numPoints - 1);

  for (let i = 0; i < numPoints; i++) {
    const t = minT + i * step;
    const yOuter = getOuterRadius(modelId, t);
    const hasInner = modelId === 'washer-revolution-parabola' || modelId === 'cross-section-square';
    const yInner = hasInner ? getInnerRadius(modelId, t) : undefined;
    const area = getCrossSectionArea(modelId, t);

    points.push({
      t,
      yOuter,
      yInner,
      area,
    });
  }

  return points;
}

/**
 * Main simulation function for Section 6.1
 */
export function calculateCrossSectionVolumeState(
  modelId: CrossSectionModelId,
  a: number,
  b: number,
  numSlices: number = 10,
  slicePosition?: number
): CrossSectionVolumeState {
  const validA = Math.min(a, b);
  const validB = Math.max(a, b);
  const clampedSlices = Math.max(2, Math.min(60, numSlices));

  // Determine slice probe position
  const activeT = slicePosition !== undefined
    ? Math.max(validA, Math.min(validB, slicePosition))
    : validA + (validB - validA) * 0.5;

  const activeSliceArea = getCrossSectionArea(modelId, activeT);
  const activeSliceOuterR = getOuterRadius(modelId, activeT);
  const activeSliceInnerR = getInnerRadius(modelId, activeT);

  const analyticalVolume = calculateAnalyticalVolume(modelId, validA, validB);
  const numericalVolume = numericalIntegrateVolume(modelId, validA, validB, 200);

  const slices = generateCylinderSlices(modelId, validA, validB, clampedSlices);
  const lastSlice = slices.length > 0 ? slices[slices.length - 1] : undefined;
  const riemannSumVolume = lastSlice !== undefined ? lastSlice.cumulativeVolume : 0;

  const absoluteError = Math.abs(riemannSumVolume - analyticalVolume);
  const relativeErrorPercent = analyticalVolume > 1e-9 ? (absoluteError / analyticalVolume) * 100 : 0;

  const config = CROSS_SECTION_MODELS[modelId];
  const curvePoints = sampleCurvePoints(modelId, config.minBound, config.maxBound, 80);

  return {
    modelId,
    a: validA,
    b: validB,
    numSlices: clampedSlices,
    slicePosition: activeT,
    activeSliceArea,
    activeSliceOuterR,
    activeSliceInnerR,
    analyticalVolume,
    numericalVolume,
    riemannSumVolume,
    absoluteError,
    relativeErrorPercent,
    curvePoints,
    slices,
  };
}

/**
 * AI Bridge Simulation:
 * Simulates volumetric CT/MRI voxel accumulation and NeRF transmittance rendering.
 */
export interface VolumetricAiLayer {
  readonly layerIndex: number;
  readonly zDepth: number;
  readonly sliceArea: number;
  readonly voxelCount: number;
  readonly opacity: number;
  readonly accumulatedTransmittance: number;
  readonly emittedRadiance: number;
}

export interface VolumetricAiSimulation {
  readonly totalVolume: number;
  readonly totalVoxels: number;
  readonly finalRenderedIntensity: number;
  readonly layers: readonly VolumetricAiLayer[];
}

export function simulateVolumetricAiBridge(
  height: number = 4.0,
  numLayers: number = 8,
  voxelResolution: number = 64
): VolumetricAiSimulation {
  const dz = height / numLayers;
  const layers: VolumetricAiLayer[] = [];
  let totalVolume = 0;
  let totalVoxels = 0;
  let transmittance = 1.0;
  let finalIntensity = 0;

  for (let i = 0; i < numLayers; i++) {
    const z = (i + 0.5) * dz;
    // Parabolic solid cross-section profile: r(z) = sqrt(z)
    const radius = Math.sqrt(z);
    const area = Math.PI * radius * radius; // \pi z
    const layerVolume = area * dz;
    totalVolume += layerVolume;

    // Voxel discretization: voxels on a grid proportional to area
    const voxelsInLayer = Math.round(area * (voxelResolution * voxelResolution / 16));
    totalVoxels += voxelsInLayer;

    // NeRF volumetric rendering analogy:
    // \sigma(z) is density, \Delta z is step size
    const density = 0.3 * (1 + Math.sin(z));
    const alpha = 1.0 - Math.exp(-density * dz);
    const weight = transmittance * alpha;
    const layerColor = 0.2 + 0.8 * (z / height);
    finalIntensity += weight * layerColor;
    transmittance *= 1.0 - alpha;

    layers.push({
      layerIndex: i + 1,
      zDepth: z,
      sliceArea: area,
      voxelCount: voxelsInLayer,
      opacity: alpha,
      accumulatedTransmittance: transmittance,
      emittedRadiance: finalIntensity,
    });
  }

  return {
    totalVolume,
    totalVoxels,
    finalRenderedIntensity: finalIntensity,
    layers,
  };
}
