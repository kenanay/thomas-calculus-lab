/**
 * Math Core - Thomas 6.4 Areas of Surfaces of Revolution (Dönel Yüzeylerin Alanları)
 *
 * Implements:
 * 1. Surface Area Differential Form:
 *    - Rotation about x-axis:
 *      r(x) = y = f(x)
 *      dS = 2\pi y dL = 2\pi f(x) \sqrt{1 + [f'(x)]^2} dx
 *      S = \int_a^b 2\pi f(x) \sqrt{1 + [f'(x)]^2} dx
 *    - Rotation about y-axis:
 *      r(x) = x
 *      dS = 2\pi x dL = 2\pi x \sqrt{1 + [f'(x)]^2} dx
 *      S = \int_a^b 2\pi x \sqrt{1 + [f'(x)]^2} dx
 * 2. Four Canonical Models:
 *    - Model 1 ('surface-sqrt-x-axis'): y = 2\sqrt{x} on [1, 2] rotated about x-axis (Thomas 6.4 Example 1 - Golden Case).
 *      y' = 1/\sqrt{x}, \sqrt{1 + (y')^2} = \sqrt{(x+1)/x}.
 *      S = \int_1^2 2\pi (2\sqrt{x}) \sqrt{(x+1)/x} dx = 4\pi \int_1^2 \sqrt{x+1} dx
 *        = (8\pi/3)(3\sqrt{3} - 2\sqrt{2}) \approx 19.83707718.
 *    - Model 2 ('surface-line-cone'): y = x on [0, 2] rotated about x-axis (Cone lateral area \pi R L).
 *      y' = 1, \sqrt{1 + 1} = \sqrt{2}. S = 4\sqrt{2}\pi \approx 17.77153175.
 *    - Model 3 ('surface-parabola-y-axis'): y = x^2 on [0, 1] rotated about y-axis (Thomas 6.4 Example 3).
 *      r = x, y' = 2x. S = \int_0^1 2\pi x \sqrt{1 + 4x^2} dx = (\pi/6)(5\sqrt{5} - 1) \approx 5.33041382.
 *    - Model 4 ('surface-gabriel-horn'): y = 1/x on [1, 4] rotated about x-axis (Torricelli's Trumpet Paradox).
 *      Finite volume V = \pi(1 - 1/M) vs divergent surface area S > 2\pi ln(M).
 * 3. Discrete Frustum Band Approximation (conical bands):
 *    - Area of k-th frustum band: \Delta S_k = 2\pi r_k^* \Delta L_k
 * 4. 3D Computer Graphics / AI Neural Surface Mesh Bridge:
 *    - Triangle mesh area, UV texture unwrapping area preservation, and radiometric energy flux.
 *
 * Developer: Kenan AY
 */

export type SurfaceAreaModelId =
  | 'surface-sqrt-x-axis'
  | 'surface-line-cone'
  | 'surface-parabola-y-axis'
  | 'surface-gabriel-horn';

export interface SurfaceAreaModelConfig {
  readonly id: SurfaceAreaModelId;
  readonly nameTr: string;
  readonly nameEn: string;
  readonly shortLabelTr: string;
  readonly shortLabelEn: string;
  readonly formulaLatex: string;
  readonly derivativeLatex: string;
  readonly integrandLatex: string;
  readonly axisOfRevolution: 'x-axis' | 'y-axis';
  readonly defaultA: number;
  readonly defaultB: number;
  readonly minLimit: number;
  readonly maxLimit: number;
  readonly curveFn: (x: number) => number;
  readonly derivativeFn: (x: number) => number;
  readonly radiusFn: (x: number) => number;
  readonly integrandFn: (x: number) => number;
  readonly exactSurfaceAnalytical: (a: number, b: number) => number;
}

export interface FrustumBandSegment {
  readonly index: number;
  readonly xStart: number;
  readonly yStart: number;
  readonly xEnd: number;
  readonly yEnd: number;
  readonly slantHeight: number; // \Delta L_k
  readonly rStart: number;
  readonly rEnd: number;
  readonly rAverage: number; // r_k^*
  readonly bandArea: number; // 2\pi r^* \Delta L
}

export interface SurfaceAreaState {
  readonly modelId: SurfaceAreaModelId;
  readonly a: number;
  readonly b: number;
  readonly probeX: number;
  readonly probeY: number;
  readonly probeRadius: number;
  readonly probeSlantSlope: number;
  readonly probeDifferentialArea: number; // 2\pi r \sqrt{1 + (y')^2}
  readonly exactSurfaceArea: number;
  readonly numericalSurfaceArea: number;
  readonly frustumSumArea: number;
  readonly frustumError: number;
  readonly bandCountN: number;
  readonly bands: readonly FrustumBandSegment[];
}

export interface MeshUvSimulation {
  readonly faceCount: number;
  readonly totalMeshArea: number;
  readonly uvDistortionMetric: number; // Relative stretch [0 - 100%]
  readonly radianceFluxWatts: number; // Simulated photometric flux
  readonly vertexRings: readonly {
    readonly ringIndex: number;
    readonly xPos: number;
    readonly radius: number;
    readonly perimeter: number;
  }[];
}

export const SURFACE_AREA_GOLDEN_CASE = {
  modelId: 'surface-sqrt-x-axis' as const,
  a: 1,
  b: 2,
  // (8*pi/3)*(3*sqrt(3) - 2*sqrt(2))
  exactArea: ((8 * Math.PI) / 3) * (3 * Math.sqrt(3) - 2 * Math.SQRT2), // ~19.83707718
};

export const SURFACE_AREA_MODELS: Record<SurfaceAreaModelId, SurfaceAreaModelConfig> = {
  'surface-sqrt-x-axis': {
    id: 'surface-sqrt-x-axis',
    nameTr: 'y = 2√x [1, 2] (x-Ekseni, Thomas 6.4 Örnek 1 - Altın Durum)',
    nameEn: 'y = 2√x [1, 2] (x-Axis, Thomas 6.4 Example 1 - Golden Case)',
    shortLabelTr: '1. y = 2√x [1, 2] (x-ekseni)',
    shortLabelEn: '1. y = 2√x [1, 2] (x-axis)',
    formulaLatex: 'y = 2\\sqrt{x}',
    derivativeLatex: '\\frac{dy}{dx} = \\frac{1}{\\sqrt{x}}',
    integrandLatex: '4\\pi \\sqrt{x+1}',
    axisOfRevolution: 'x-axis',
    defaultA: 1,
    defaultB: 2,
    minLimit: 0.2,
    maxLimit: 4,
    curveFn: (x: number) => 2 * Math.sqrt(Math.max(0.001, x)),
    derivativeFn: (x: number) => 1 / Math.sqrt(Math.max(0.001, x)),
    radiusFn: (x: number) => 2 * Math.sqrt(Math.max(0.001, x)),
    integrandFn: (x: number) => 4 * Math.PI * Math.sqrt(Math.max(0, x + 1)),
    exactSurfaceAnalytical: (a: number, b: number) => {
      const f = (t: number) => ((8 * Math.PI) / 3) * Math.pow(Math.max(0, t + 1), 1.5);
      return f(b) - f(a);
    },
  },

  'surface-line-cone': {
    id: 'surface-line-cone',
    nameTr: 'y = x [0, 2] (x-Ekseni, Konik Yanal Alan π R L)',
    nameEn: 'y = x [0, 2] (x-Axis, Cone Lateral Area π R L)',
    shortLabelTr: '2. y = x [0, 2] (Koni)',
    shortLabelEn: '2. y = x [0, 2] (Cone)',
    formulaLatex: 'y = x',
    derivativeLatex: '\\frac{dy}{dx} = 1',
    integrandLatex: '2\\sqrt{2}\\pi x',
    axisOfRevolution: 'x-axis',
    defaultA: 0,
    defaultB: 2,
    minLimit: 0,
    maxLimit: 3,
    curveFn: (x: number) => x,
    derivativeFn: () => 1,
    radiusFn: (x: number) => x,
    integrandFn: (x: number) => 2 * Math.PI * x * Math.SQRT2,
    exactSurfaceAnalytical: (a: number, b: number) => {
      const f = (t: number) => Math.SQRT2 * Math.PI * t * t;
      return f(b) - f(a);
    },
  },

  'surface-parabola-y-axis': {
    id: 'surface-parabola-y-axis',
    nameTr: 'y = x² [0, 1] (y-Ekseni Etrafında Dönme, Thomas 6.4 Örnek 3)',
    nameEn: 'y = x² [0, 1] (y-Axis Revolution, Thomas 6.4 Example 3)',
    shortLabelTr: '3. y = x² [0, 1] (y-ekseni)',
    shortLabelEn: '3. y = x² [0, 1] (y-axis)',
    formulaLatex: 'y = x^2',
    derivativeLatex: '\\frac{dy}{dx} = 2x',
    integrandLatex: '2\\pi x \\sqrt{1 + 4x^2}',
    axisOfRevolution: 'y-axis',
    defaultA: 0,
    defaultB: 1,
    minLimit: 0,
    maxLimit: 2,
    curveFn: (x: number) => x * x,
    derivativeFn: (x: number) => 2 * x,
    radiusFn: (x: number) => x, // Radius to y-axis is x
    integrandFn: (x: number) => 2 * Math.PI * x * Math.sqrt(1 + 4 * x * x),
    exactSurfaceAnalytical: (a: number, b: number) => {
      const f = (t: number) => (Math.PI / 6) * Math.pow(1 + 4 * t * t, 1.5);
      return f(b) - f(a);
    },
  },

  'surface-gabriel-horn': {
    id: 'surface-gabriel-horn',
    nameTr: 'y = 1/x [1, 4] (Cebrail\'in Borusu / Torricelli Trompeti)',
    nameEn: 'y = 1/x [1, 4] (Gabriel\'s Horn / Torricelli\'s Trumpet)',
    shortLabelTr: '4. y = 1/x [1, 4] (Cebrail Borusu)',
    shortLabelEn: '4. y = 1/x [1, 4] (Gabriel\'s Horn)',
    formulaLatex: 'y = \\frac{1}{x}',
    derivativeLatex: '\\frac{dy}{dx} = -\\frac{1}{x^2}',
    integrandLatex: '2\\pi \\frac{1}{x} \\sqrt{1 + \\frac{1}{x^4}}',
    axisOfRevolution: 'x-axis',
    defaultA: 1,
    defaultB: 4,
    minLimit: 0.8,
    maxLimit: 6,
    curveFn: (x: number) => 1 / Math.max(0.2, x),
    derivativeFn: (x: number) => -1 / Math.pow(Math.max(0.2, x), 2),
    radiusFn: (x: number) => 1 / Math.max(0.2, x),
    integrandFn: (x: number) => {
      const safeX = Math.max(0.2, x);
      const dy = -1 / (safeX * safeX);
      return 2 * Math.PI * (1 / safeX) * Math.sqrt(1 + dy * dy);
    },
    exactSurfaceAnalytical: (a: number, b: number) => {
      // Numerical quadrature as baseline for Gabriel's horn
      return numericalIntegrateSurfaceArea(
        (x) => {
          const safeX = Math.max(0.2, x);
          const dy = -1 / (safeX * safeX);
          return 2 * Math.PI * (1 / safeX) * Math.sqrt(1 + dy * dy);
        },
        a,
        b,
        400
      );
    },
  },
};

/**
 * Composite Simpson's 1/3 Rule for surface area numerical integration
 */
export function numericalIntegrateSurfaceArea(
  integrandFn: (x: number) => number,
  a: number,
  b: number,
  intervals = 200
): number {
  if (Math.abs(b - a) < 1e-12) return 0;
  const n = intervals % 2 === 0 ? intervals : intervals + 1;
  const h = (b - a) / n;

  let sum = integrandFn(a) + integrandFn(b);
  for (let i = 1; i < n; i++) {
    const x = a + i * h;
    const weight = i % 2 === 0 ? 2 : 4;
    sum += weight * integrandFn(x);
  }

  return (sum * h) / 3;
}

/**
 * Generates discrete frustum bands (conical frustums) along the curve
 */
export function generateFrustumBands(
  modelConfig: SurfaceAreaModelConfig,
  a: number,
  b: number,
  bandCountN: number
): readonly FrustumBandSegment[] {
  const n = Math.max(1, Math.min(100, Math.round(bandCountN)));
  const dx = (b - a) / n;
  const bands: FrustumBandSegment[] = [];

  for (let i = 0; i < n; i++) {
    const xStart = a + i * dx;
    const xEnd = a + (i + 1) * dx;
    const yStart = modelConfig.curveFn(xStart);
    const yEnd = modelConfig.curveFn(xEnd);

    const slantHeight = Math.hypot(xEnd - xStart, yEnd - yStart);

    let rStart: number;
    let rEnd: number;

    if (modelConfig.axisOfRevolution === 'x-axis') {
      rStart = yStart;
      rEnd = yEnd;
    } else {
      rStart = xStart;
      rEnd = xEnd;
    }

    const rAverage = (rStart + rEnd) / 2;
    // Frustum lateral area: 2 * pi * r_avg * slant_height
    const bandArea = 2 * Math.PI * rAverage * slantHeight;

    bands.push({
      index: i,
      xStart,
      yStart,
      xEnd,
      yEnd,
      slantHeight,
      rStart,
      rEnd,
      rAverage,
      bandArea,
    });
  }

  return bands;
}

/**
 * Calculates complete state for Surface Area studio and visualizers
 */
export function calculateSurfaceAreaState(
  modelId: SurfaceAreaModelId,
  a: number,
  b: number,
  probeX: number,
  bandCountN = 12
): SurfaceAreaState {
  const modelConfig = SURFACE_AREA_MODELS[modelId] || SURFACE_AREA_MODELS['surface-sqrt-x-axis'];
  const start = Math.min(a, b);
  const end = Math.max(a, b);
  const clampedProbe = Math.max(start, Math.min(end, probeX));

  const probeY = modelConfig.curveFn(clampedProbe);
  const probeRadius = modelConfig.radiusFn(clampedProbe);
  const probeSlantSlope = modelConfig.derivativeFn(clampedProbe);
  const probeDifferentialArea = modelConfig.integrandFn(clampedProbe);

  const exactSurfaceArea = modelConfig.exactSurfaceAnalytical(start, end);
  const numericalSurfaceArea = numericalIntegrateSurfaceArea(
    modelConfig.integrandFn,
    start,
    end,
    200
  );

  const bands = generateFrustumBands(modelConfig, start, end, bandCountN);
  const frustumSumArea = bands.reduce((acc, band) => acc + band.bandArea, 0);
  const frustumError = Math.abs(exactSurfaceArea - frustumSumArea);

  return {
    modelId,
    a: start,
    b: end,
    probeX: clampedProbe,
    probeY,
    probeRadius,
    probeSlantSlope,
    probeDifferentialArea,
    exactSurfaceArea,
    numericalSurfaceArea,
    frustumSumArea,
    frustumError,
    bandCountN,
    bands,
  };
}

/**
 * Simulates 3D computer graphics mesh polygon area, UV parameterization, and radiance flux
 */
export function simulateMeshUvReconstruction(
  ringCount = 16,
  angularSegments = 24
): MeshUvSimulation {
  const rings = Math.max(6, Math.min(40, ringCount));
  const segments = Math.max(8, Math.min(48, angularSegments));

  const vertexRings: { ringIndex: number; xPos: number; radius: number; perimeter: number }[] = [];
  let totalMeshArea = 0;

  // Let's use canonical sqrt model y = 2*sqrt(x) on [1, 2]
  const a = 1.0;
  const b = 2.0;
  const dx = (b - a) / rings;

  for (let i = 0; i <= rings; i++) {
    const x = a + i * dx;
    const r = 2 * Math.sqrt(x);
    vertexRings.push({
      ringIndex: i,
      xPos: x,
      radius: r,
      perimeter: 2 * Math.PI * r,
    });
  }

  // Calculate triangular face areas (2 triangles per quad on the mesh)
  for (let i = 0; i < rings; i++) {
    const r0 = vertexRings[i]?.radius ?? 0;
    const r1 = vertexRings[i + 1]?.radius ?? 0;
    const slant = Math.hypot(dx, r1 - r0);
    const frustumBandArea = 2 * Math.PI * ((r0 + r1) / 2) * slant;
    totalMeshArea += frustumBandArea;
  }

  const faceCount = rings * segments * 2;

  // UV distortion is proportional to the radius gradient (curvature deviation)
  const uvDistortionMetric = Math.min(
    25,
    Number((((vertexRings[rings]?.radius ?? 2) / (vertexRings[0]?.radius ?? 1) - 1) * 15).toFixed(1))
  );

  // Simulated optical radiance: 50 W/m² ambient irradiance
  const radianceFluxWatts = totalMeshArea * 50.0;

  return {
    faceCount,
    totalMeshArea,
    uvDistortionMetric,
    radianceFluxWatts,
    vertexRings,
  };
}
