export type DoubleGeneralModelId =
  | 'thomas-ex1-prism-triangle'
  | 'thomas-ex2-parabola-line'
  | 'thomas-ex4-order-reversal'
  | 'ai-irregular-simplex-prob';

export type DoubleGeneralOrder = 'dy-dx' | 'dx-dy';
export type DoubleGeneralMaskRule = 'midpoint-mask' | 'strict-inside' | 'any-overlap';
export type DoubleGeneralTileStatus = 'inside' | 'boundary' | 'outside';

export interface DoubleGeneralModelSpec {
  readonly id: DoubleGeneralModelId;
  readonly formulaTex: string;
  readonly typeIBoundsTex: string;
  readonly typeIIBoundsTex: string;
  readonly typeIIntegralTex: string;
  readonly typeIIIntegralTex: string;
  readonly xMin: number;
  readonly xMax: number;
  readonly yMin: number;
  readonly yMax: number;
  readonly exactArea: number;
  readonly exactIntegral: number;
  readonly nonElementaryInDxDy: boolean;
  readonly shortLabel: string;
}

export interface DoubleGeneralTile {
  readonly i: number;
  readonly j: number;
  readonly x0: number;
  readonly x1: number;
  readonly y0: number;
  readonly y1: number;
  readonly sampleX: number;
  readonly sampleY: number;
  readonly height: number;
  readonly volume: number;
  readonly status: DoubleGeneralTileStatus;
  readonly included: boolean;
}

export interface DoubleGeneralConvergenceRow {
  readonly gridN: number;
  readonly totalTiles: number;
  readonly includedMidpointTiles: number;
  readonly maskedArea: number;
  readonly midpointSum: number;
  readonly strictInsideSum: number;
  readonly anyOverlapSum: number;
  readonly absError: number;
}

export interface DoubleGeneralInput {
  readonly modelId: DoubleGeneralModelId;
  readonly gridN: number;
  readonly order: DoubleGeneralOrder;
  readonly maskRule: DoubleGeneralMaskRule;
  readonly sliceFraction: number;
}

export interface DoubleGeneralResult {
  readonly modelId: DoubleGeneralModelId;
  readonly gridN: number;
  readonly order: DoubleGeneralOrder;
  readonly maskRule: DoubleGeneralMaskRule;
  readonly dx: number;
  readonly dy: number;
  readonly cellArea: number;
  readonly boundingArea: number;
  readonly exactArea: number;
  readonly maskedArea: number;
  readonly areaError: number;
  readonly exactIntegral: number;
  readonly riemannSum: number;
  readonly absError: number;
  readonly signedError: number;
  readonly averageValue: number;
  readonly includedTiles: number;
  readonly insideTiles: number;
  readonly boundaryTiles: number;
  readonly totalTiles: number;
  readonly fubiniDyDxExact: number;
  readonly fubiniDxDyExact: number;
  readonly fubiniDiff: number;
  readonly sliceCoord: number;
  readonly sliceInnerMin: number;
  readonly sliceInnerMax: number;
  readonly sliceLength: number;
  readonly sliceAreaValue: number;
  readonly nonElementaryActiveOrder: boolean;
  readonly minHeight: number;
  readonly maxHeight: number;
  readonly tiles: readonly DoubleGeneralTile[];
  readonly convergenceRows: readonly DoubleGeneralConvergenceRow[];
}

const REGION_EPS = 1e-12;

const DOUBLE_GENERAL_MODELS: readonly DoubleGeneralModelSpec[] = [
  {
    id: 'thomas-ex1-prism-triangle',
    formulaTex: 'f(x, y) = 4 - x - y',
    typeIBoundsTex: '0 \\le x \\le 2,\\quad 0 \\le y \\le 2 - x',
    typeIIBoundsTex: '0 \\le y \\le 2,\\quad 0 \\le x \\le 2 - y',
    typeIIntegralTex: '\\int_{0}^{2} \\int_{0}^{2-x} (4 - x - y)\\,dy\\,dx = \\frac{16}{3}',
    typeIIIntegralTex: '\\int_{0}^{2} \\int_{0}^{2-y} (4 - x - y)\\,dx\\,dy = \\frac{16}{3}',
    xMin: 0,
    xMax: 2,
    yMin: 0,
    yMax: 2,
    exactArea: 2,
    exactIntegral: 16 / 3,
    nonElementaryInDxDy: false,
    shortLabel: '4 - x - y  |  y ≤ 2 - x'
  },
  {
    id: 'thomas-ex2-parabola-line',
    formulaTex: 'f(x, y) = x + 2y',
    typeIBoundsTex: '0 \\le x \\le 1,\\quad x^2 \\le y \\le x',
    typeIIBoundsTex: '0 \\le y \\le 1,\\quad y \\le x \\le \\sqrt{y}',
    typeIIntegralTex: '\\int_{0}^{1} \\int_{x^2}^{x} (x + 2y)\\,dy\\,dx = \\frac{13}{60}',
    typeIIIntegralTex: '\\int_{0}^{1} \\int_{y}^{\\sqrt{y}} (x + 2y)\\,dx\\,dy = \\frac{13}{60}',
    xMin: 0,
    xMax: 1,
    yMin: 0,
    yMax: 1,
    exactArea: 1 / 6,
    exactIntegral: 13 / 60,
    nonElementaryInDxDy: false,
    shortLabel: 'x + 2y  |  x² ≤ y ≤ x'
  },
  {
    id: 'thomas-ex4-order-reversal',
    formulaTex: 'f(x, y) = \\sin(x^2)',
    typeIBoundsTex: '0 \\le x \\le 1,\\quad 0 \\le y \\le x',
    typeIIBoundsTex: '0 \\le y \\le 1,\\quad y \\le x \\le 1',
    typeIIntegralTex: '\\int_{0}^{1} \\int_{0}^{x} \\sin(x^2)\\,dy\\,dx = \\frac{1 - \\cos 1}{2}',
    typeIIIntegralTex: '\\int_{0}^{1} \\int_{y}^{1} \\sin(x^2)\\,dx\\,dy \\;(\\text{Fresnel})',
    xMin: 0,
    xMax: 1,
    yMin: 0,
    yMax: 1,
    exactArea: 0.5,
    exactIntegral: (1 - Math.cos(1)) / 2,
    nonElementaryInDxDy: true,
    shortLabel: 'sin(x²)  |  0 ≤ y ≤ x'
  },
  {
    id: 'ai-irregular-simplex-prob',
    formulaTex: 'p(x, y) = 4xy',
    typeIBoundsTex: '0 \\le x \\le 1,\\quad 0 \\le y \\le 1 - x^2',
    typeIIBoundsTex: '0 \\le y \\le 1,\\quad 0 \\le x \\le \\sqrt{1 - y}',
    typeIIntegralTex: '\\int_{0}^{1} \\int_{0}^{1-x^2} 4xy\\,dy\\,dx = \\frac{1}{3}',
    typeIIIntegralTex: '\\int_{0}^{1} \\int_{0}^{\\sqrt{1-y}} 4xy\\,dx\\,dy = \\frac{1}{3}',
    xMin: 0,
    xMax: 1,
    yMin: 0,
    yMax: 1,
    exactArea: 2 / 3,
    exactIntegral: 1 / 3,
    nonElementaryInDxDy: false,
    shortLabel: 'p(x,y) = 4xy  |  y ≤ 1 - x²'
  }
];

function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

function clampGridN(value: number): number {
  if (!Number.isFinite(value)) return 8;
  return Math.min(24, Math.max(4, Math.round(value)));
}

function simpson1D(fn: (t: number) => number, a: number, b: number, panels: number): number {
  if (b <= a) return 0;
  const n = panels % 2 === 0 ? panels : panels + 1;
  const h = (b - a) / n;
  let sum = fn(a) + fn(b);
  for (let k = 1; k < n; k += 1) {
    const t = a + k * h;
    sum += (k % 2 === 1 ? 4 : 2) * fn(t);
  }
  return (h / 3) * sum;
}

export function getDoubleGeneralModels(): readonly DoubleGeneralModelSpec[] {
  return DOUBLE_GENERAL_MODELS;
}

export function getDoubleGeneralModel(modelId: DoubleGeneralModelId): DoubleGeneralModelSpec {
  const found = DOUBLE_GENERAL_MODELS.find((m) => m.id === modelId);
  return found ?? DOUBLE_GENERAL_MODELS[0]!;
}

export function evaluateDoubleGeneralIntegrand(
  modelId: DoubleGeneralModelId,
  x: number,
  y: number
): number {
  switch (modelId) {
    case 'thomas-ex1-prism-triangle':
      return 4 - x - y;
    case 'thomas-ex2-parabola-line':
      return x + 2 * y;
    case 'thomas-ex4-order-reversal':
      return Math.sin(x * x);
    case 'ai-irregular-simplex-prob':
      return 4 * x * y;
  }
}

export function evaluateDoubleGeneralTypeIBounds(
  modelId: DoubleGeneralModelId,
  x: number
): {readonly lower: number; readonly upper: number} {
  switch (modelId) {
    case 'thomas-ex1-prism-triangle': {
      const xc = clampNumber(x, 0, 2);
      return {lower: 0, upper: Math.max(0, 2 - xc)};
    }
    case 'thomas-ex2-parabola-line': {
      const xc = clampNumber(x, 0, 1);
      return {lower: xc * xc, upper: xc};
    }
    case 'thomas-ex4-order-reversal': {
      const xc = clampNumber(x, 0, 1);
      return {lower: 0, upper: xc};
    }
    case 'ai-irregular-simplex-prob': {
      const xc = clampNumber(x, 0, 1);
      return {lower: 0, upper: Math.max(0, 1 - xc * xc)};
    }
  }
}

export function evaluateDoubleGeneralTypeIIBounds(
  modelId: DoubleGeneralModelId,
  y: number
): {readonly lower: number; readonly upper: number} {
  switch (modelId) {
    case 'thomas-ex1-prism-triangle': {
      const yc = clampNumber(y, 0, 2);
      return {lower: 0, upper: Math.max(0, 2 - yc)};
    }
    case 'thomas-ex2-parabola-line': {
      const yc = clampNumber(y, 0, 1);
      return {lower: yc, upper: Math.sqrt(Math.max(0, yc))};
    }
    case 'thomas-ex4-order-reversal': {
      const yc = clampNumber(y, 0, 1);
      return {lower: yc, upper: 1};
    }
    case 'ai-irregular-simplex-prob': {
      const yc = clampNumber(y, 0, 1);
      return {lower: 0, upper: Math.sqrt(Math.max(0, 1 - yc))};
    }
  }
}

export function isPointInDoubleGeneralRegion(
  modelId: DoubleGeneralModelId,
  x: number,
  y: number
): boolean {
  const model = getDoubleGeneralModel(modelId);
  if (x < model.xMin - REGION_EPS || x > model.xMax + REGION_EPS) return false;
  if (y < model.yMin - REGION_EPS || y > model.yMax + REGION_EPS) return false;
  const bounds = evaluateDoubleGeneralTypeIBounds(modelId, x);
  return y >= bounds.lower - REGION_EPS && y <= bounds.upper + REGION_EPS;
}

export function evaluateDoubleGeneralSliceArea(
  modelId: DoubleGeneralModelId,
  order: DoubleGeneralOrder,
  coord: number
): number {
  switch (modelId) {
    case 'thomas-ex1-prism-triangle': {
      const t = clampNumber(coord, 0, 2);
      // Both dy-dx and dx-dy yield symmetric slice integral (2-t)(3 - t/2) = 6 - 4t + t^2/2
      return 6 - 4 * t + 0.5 * t * t;
    }
    case 'thomas-ex2-parabola-line': {
      if (order === 'dy-dx') {
        const x = clampNumber(coord, 0, 1);
        return 2 * x * x - x * x * x - x * x * x * x;
      }
      const y = clampNumber(coord, 0, 1);
      return 0.5 * y + 2 * Math.pow(Math.max(0, y), 1.5) - 2.5 * y * y;
    }
    case 'thomas-ex4-order-reversal': {
      if (order === 'dy-dx') {
        const x = clampNumber(coord, 0, 1);
        return x * Math.sin(x * x);
      }
      const y = clampNumber(coord, 0, 1);
      return simpson1D((x) => Math.sin(x * x), y, 1, 64);
    }
    case 'ai-irregular-simplex-prob': {
      if (order === 'dy-dx') {
        const x = clampNumber(coord, 0, 1);
        const factor = 1 - x * x;
        return 2 * x * factor * factor;
      }
      const y = clampNumber(coord, 0, 1);
      return 2 * y * (1 - y);
    }
  }
}

interface GridPassSummary {
  readonly includedMidpointTiles: number;
  readonly maskedMidpointArea: number;
  readonly midpointSum: number;
  readonly strictInsideSum: number;
  readonly anyOverlapSum: number;
}

function evaluateGridSummary(modelId: DoubleGeneralModelId, gridN: number): GridPassSummary {
  const model = getDoubleGeneralModel(modelId);
  const dx = (model.xMax - model.xMin) / gridN;
  const dy = (model.yMax - model.yMin) / gridN;
  const cellArea = dx * dy;

  let includedMidpointTiles = 0;
  let midpointSum = 0;
  let strictInsideSum = 0;
  let anyOverlapSum = 0;

  for (let i = 0; i < gridN; i += 1) {
    const x0 = model.xMin + i * dx;
    const x1 = x0 + dx;
    const xc = x0 + 0.5 * dx;

    for (let j = 0; j < gridN; j += 1) {
      const y0 = model.yMin + j * dy;
      const y1 = y0 + dy;
      const yc = y0 + 0.5 * dy;

      const centerIn = isPointInDoubleGeneralRegion(modelId, xc, yc);
      const c00 = isPointInDoubleGeneralRegion(modelId, x0, y0);
      const c10 = isPointInDoubleGeneralRegion(modelId, x1, y0);
      const c01 = isPointInDoubleGeneralRegion(modelId, x0, y1);
      const c11 = isPointInDoubleGeneralRegion(modelId, x1, y1);
      const strictInside = centerIn && c00 && c10 && c01 && c11;
      const anyOverlap = centerIn || c00 || c10 || c01 || c11;

      if (!anyOverlap) continue;
      const vol = evaluateDoubleGeneralIntegrand(modelId, xc, yc) * cellArea;
      anyOverlapSum += vol;
      if (centerIn) {
        includedMidpointTiles += 1;
        midpointSum += vol;
      }
      if (strictInside) {
        strictInsideSum += vol;
      }
    }
  }

  return {
    includedMidpointTiles,
    maskedMidpointArea: includedMidpointTiles * cellArea,
    midpointSum,
    strictInsideSum,
    anyOverlapSum
  };
}

export function evaluateDoubleIntegralGeneral(
  input: DoubleGeneralInput
): DoubleGeneralResult {
  const model = getDoubleGeneralModel(input.modelId);
  const gridN = clampGridN(input.gridN);
  const order: DoubleGeneralOrder = input.order === 'dx-dy' ? 'dx-dy' : 'dy-dx';
  const maskRule: DoubleGeneralMaskRule =
    input.maskRule === 'strict-inside' || input.maskRule === 'any-overlap'
      ? input.maskRule
      : 'midpoint-mask';
  const sliceFraction = clampNumber(input.sliceFraction, 0.05, 0.95);

  const dx = (model.xMax - model.xMin) / gridN;
  const dy = (model.yMax - model.yMin) / gridN;
  const cellArea = dx * dy;
  const boundingArea = (model.xMax - model.xMin) * (model.yMax - model.yMin);

  const tiles: DoubleGeneralTile[] = [];
  let riemannSum = 0;
  let includedTiles = 0;
  let insideTiles = 0;
  let boundaryTiles = 0;
  let minHeight = Number.POSITIVE_INFINITY;
  let maxHeight = Number.NEGATIVE_INFINITY;

  for (let i = 0; i < gridN; i += 1) {
    const x0 = model.xMin + i * dx;
    const x1 = x0 + dx;
    const sampleX = x0 + 0.5 * dx;

    for (let j = 0; j < gridN; j += 1) {
      const y0 = model.yMin + j * dy;
      const y1 = y0 + dy;
      const sampleY = y0 + 0.5 * dy;

      const centerIn = isPointInDoubleGeneralRegion(model.id, sampleX, sampleY);
      const c00 = isPointInDoubleGeneralRegion(model.id, x0, y0);
      const c10 = isPointInDoubleGeneralRegion(model.id, x1, y0);
      const c01 = isPointInDoubleGeneralRegion(model.id, x0, y1);
      const c11 = isPointInDoubleGeneralRegion(model.id, x1, y1);
      const strictInside = centerIn && c00 && c10 && c01 && c11;
      const anyOverlap = centerIn || c00 || c10 || c01 || c11;

      const status: DoubleGeneralTileStatus = strictInside
        ? 'inside'
        : anyOverlap
          ? 'boundary'
          : 'outside';

      if (status === 'inside') insideTiles += 1;
      else if (status === 'boundary') boundaryTiles += 1;

      const included =
        maskRule === 'strict-inside'
          ? strictInside
          : maskRule === 'any-overlap'
            ? anyOverlap
            : centerIn;

      const height = evaluateDoubleGeneralIntegrand(model.id, sampleX, sampleY);
      const volume = included ? height * cellArea : 0;

      if (included) {
        includedTiles += 1;
        riemannSum += volume;
        if (height < minHeight) minHeight = height;
        if (height > maxHeight) maxHeight = height;
      }

      tiles.push({
        i,
        j,
        x0,
        x1,
        y0,
        y1,
        sampleX,
        sampleY,
        height,
        volume,
        status,
        included
      });
    }
  }

  if (!Number.isFinite(minHeight) || !Number.isFinite(maxHeight)) {
    minHeight = 0;
    maxHeight = 1;
  }

  const maskedArea = includedTiles * cellArea;
  const areaError = Math.abs(maskedArea - model.exactArea);
  const signedError = riemannSum - model.exactIntegral;
  const absError = Math.abs(signedError);
  const averageValue = model.exactIntegral / model.exactArea;

  const fubiniDyDxExact = simpson1D(
    (x) => evaluateDoubleGeneralSliceArea(model.id, 'dy-dx', x),
    model.xMin,
    model.xMax,
    128
  );
  const fubiniDxDyExact = simpson1D(
    (y) => evaluateDoubleGeneralSliceArea(model.id, 'dx-dy', y),
    model.yMin,
    model.yMax,
    256
  );
  const fubiniDiff = Math.abs(fubiniDyDxExact - fubiniDxDyExact);

  const sliceCoord =
    order === 'dy-dx'
      ? model.xMin + sliceFraction * (model.xMax - model.xMin)
      : model.yMin + sliceFraction * (model.yMax - model.yMin);

  const sliceBounds =
    order === 'dy-dx'
      ? evaluateDoubleGeneralTypeIBounds(model.id, sliceCoord)
      : evaluateDoubleGeneralTypeIIBounds(model.id, sliceCoord);

  const sliceLength = Math.max(0, sliceBounds.upper - sliceBounds.lower);
  const sliceAreaValue = evaluateDoubleGeneralSliceArea(model.id, order, sliceCoord);

  const convergenceGrids = [4, 8, 16, 32] as const;
  const convergenceRows: DoubleGeneralConvergenceRow[] = convergenceGrids.map((n) => {
    const pass = evaluateGridSummary(model.id, n);
    return {
      gridN: n,
      totalTiles: n * n,
      includedMidpointTiles: pass.includedMidpointTiles,
      maskedArea: pass.maskedMidpointArea,
      midpointSum: pass.midpointSum,
      strictInsideSum: pass.strictInsideSum,
      anyOverlapSum: pass.anyOverlapSum,
      absError: Math.abs(pass.midpointSum - model.exactIntegral)
    };
  });

  return {
    modelId: model.id,
    gridN,
    order,
    maskRule,
    dx,
    dy,
    cellArea,
    boundingArea,
    exactArea: model.exactArea,
    maskedArea,
    areaError,
    exactIntegral: model.exactIntegral,
    riemannSum,
    absError,
    signedError,
    averageValue,
    includedTiles,
    insideTiles,
    boundaryTiles,
    totalTiles: gridN * gridN,
    fubiniDyDxExact,
    fubiniDxDyExact,
    fubiniDiff,
    sliceCoord,
    sliceInnerMin: sliceBounds.lower,
    sliceInnerMax: sliceBounds.upper,
    sliceLength,
    sliceAreaValue,
    nonElementaryActiveOrder: model.nonElementaryInDxDy && order === 'dx-dy',
    minHeight,
    maxHeight,
    tiles,
    convergenceRows
  };
}
