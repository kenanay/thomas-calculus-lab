export type AreaDoubleModelId =
  | 'thomas-ex1-parabola-lens'
  | 'thomas-ex2-horizontal-strip'
  | 'thomas-ex3-sine-arch'
  | 'ai-area-normalization-ellipse';

export type AreaDoubleOrder = 'dy-dx' | 'dx-dy';
export type AreaDoubleFillMode = 'midpoint' | 'inner-tiles' | 'outer-cover';
export type AreaDoubleTileStatus = 'inside' | 'boundary' | 'outside';

export interface AreaDoubleModelSpec {
  readonly id: AreaDoubleModelId;
  readonly regionTex: string;
  readonly typeIAreaTex: string;
  readonly typeIIAreaTex: string;
  readonly xMin: number;
  readonly xMax: number;
  readonly yMin: number;
  readonly yMax: number;
  readonly exactArea: number;
  readonly uniformDensity: number;
  readonly companionFieldLabel: string;
  readonly companionAverageExact: number;
  readonly splitInDyDx: boolean;
  readonly splitInDxDy: boolean;
  readonly recommendedOrder: AreaDoubleOrder;
  readonly shortLabel: string;
}

export interface AreaDoubleTile {
  readonly i: number;
  readonly j: number;
  readonly x0: number;
  readonly x1: number;
  readonly y0: number;
  readonly y1: number;
  readonly cx: number;
  readonly cy: number;
  readonly status: AreaDoubleTileStatus;
  readonly included: boolean;
}

export interface AreaDoubleConvergenceRow {
  readonly gridN: number;
  readonly totalTiles: number;
  readonly cellArea: number;
  readonly innerArea: number;
  readonly midpointArea: number;
  readonly outerArea: number;
  readonly bracketWidth: number;
  readonly midpointError: number;
  readonly estimatedUniformDensity: number;
}

export interface AreaDoubleInput {
  readonly modelId: AreaDoubleModelId;
  readonly gridN: number;
  readonly order: AreaDoubleOrder;
  readonly fillMode: AreaDoubleFillMode;
  readonly stripFraction: number;
}

export interface AreaDoubleResult {
  readonly modelId: AreaDoubleModelId;
  readonly gridN: number;
  readonly order: AreaDoubleOrder;
  readonly fillMode: AreaDoubleFillMode;
  readonly dx: number;
  readonly dy: number;
  readonly cellArea: number;
  readonly boundingArea: number;
  readonly exactArea: number;
  readonly tiledArea: number;
  readonly innerArea: number;
  readonly midpointArea: number;
  readonly outerArea: number;
  readonly absError: number;
  readonly relativeErrorPct: number;
  readonly fillRatio: number;
  readonly exactUniformDensity: number;
  readonly estimatedUniformDensity: number;
  readonly companionAverageExact: number;
  readonly includedTiles: number;
  readonly insideTiles: number;
  readonly boundaryTiles: number;
  readonly totalTiles: number;
  readonly typeIAreaNumeric: number;
  readonly typeIIAreaNumeric: number;
  readonly orderDiff: number;
  readonly stripCoord: number;
  readonly stripMin: number;
  readonly stripMax: number;
  readonly stripLength: number;
  readonly splitRequiredActiveOrder: boolean;
  readonly tiles: readonly AreaDoubleTile[];
  readonly convergenceRows: readonly AreaDoubleConvergenceRow[];
}

const AREA_EPS = 1e-12;

const AREA_DOUBLE_MODELS: readonly AreaDoubleModelSpec[] = [
  {
    id: 'thomas-ex1-parabola-lens',
    regionTex: '-1 \\le x \\le 1,\\quad x^2 \\le y \\le 2 - x^2',
    typeIAreaTex: 'A = \\int_{-1}^{1} \\int_{x^2}^{2-x^2} 1\\,dy\\,dx = \\frac{8}{3}',
    typeIIAreaTex:
      'A = \\int_{0}^{1} \\int_{-\\sqrt{y}}^{\\sqrt{y}} dx\\,dy + \\int_{1}^{2} \\int_{-\\sqrt{2-y}}^{\\sqrt{2-y}} dx\\,dy = \\frac{8}{3}',
    xMin: -1,
    xMax: 1,
    yMin: 0,
    yMax: 2,
    exactArea: 8 / 3,
    uniformDensity: 3 / 8,
    companionFieldLabel: 'g(x, y) = y',
    companionAverageExact: 1,
    splitInDyDx: false,
    splitInDxDy: true,
    recommendedOrder: 'dy-dx',
    shortLabel: 'x² ≤ y ≤ 2 - x²  |  A = 8/3'
  },
  {
    id: 'thomas-ex2-horizontal-strip',
    regionTex: '-1 \\le y \\le 2,\\quad y^2 \\le x \\le y + 2',
    typeIAreaTex:
      'A = \\int_{0}^{1} \\int_{-\\sqrt{x}}^{\\sqrt{x}} dy\\,dx + \\int_{1}^{4} \\int_{x-2}^{\\sqrt{x}} dy\\,dx = \\frac{9}{2}',
    typeIIAreaTex: 'A = \\int_{-1}^{2} \\int_{y^2}^{y+2} 1\\,dx\\,dy = \\frac{9}{2}',
    xMin: 0,
    xMax: 4,
    yMin: -1,
    yMax: 2,
    exactArea: 4.5,
    uniformDensity: 2 / 9,
    companionFieldLabel: 'g(x, y) = y',
    companionAverageExact: 0.5,
    splitInDyDx: true,
    splitInDxDy: false,
    recommendedOrder: 'dx-dy',
    shortLabel: 'y² ≤ x ≤ y + 2  |  A = 9/2'
  },
  {
    id: 'thomas-ex3-sine-arch',
    regionTex: '0 \\le x \\le \\pi,\\quad 0 \\le y \\le \\sin(x)',
    typeIAreaTex: 'A = \\int_{0}^{\\pi} \\int_{0}^{\\sin x} 1\\,dy\\,dx = 2',
    typeIIAreaTex:
      'A = \\int_{0}^{1} \\int_{\\arcsin y}^{\\pi - \\arcsin y} 1\\,dx\\,dy = 2',
    xMin: 0,
    xMax: Math.PI,
    yMin: 0,
    yMax: 1,
    exactArea: 2,
    uniformDensity: 0.5,
    companionFieldLabel: 'g(x, y) = y',
    companionAverageExact: Math.PI / 8,
    splitInDyDx: false,
    splitInDxDy: false,
    recommendedOrder: 'dy-dx',
    shortLabel: '0 ≤ y ≤ sin(x)  |  A = 2'
  },
  {
    id: 'ai-area-normalization-ellipse',
    regionTex: 'x \\ge 0,\\; y \\ge 0,\\; \\frac{x^2}{4} + y^2 \\le 1',
    typeIAreaTex:
      'A = \\int_{0}^{2} \\int_{0}^{\\sqrt{1 - x^2/4}} 1\\,dy\\,dx = \\frac{\\pi}{2}',
    typeIIAreaTex:
      'A = \\int_{0}^{1} \\int_{0}^{2\\sqrt{1 - y^2}} 1\\,dx\\,dy = \\frac{\\pi}{2}',
    xMin: 0,
    xMax: 2,
    yMin: 0,
    yMax: 1,
    exactArea: Math.PI / 2,
    uniformDensity: 2 / Math.PI,
    companionFieldLabel: 'g(x, y) = x',
    companionAverageExact: 8 / (3 * Math.PI),
    splitInDyDx: false,
    splitInDxDy: false,
    recommendedOrder: 'dy-dx',
    shortLabel: 'x²/4 + y² ≤ 1 (Q1)  |  A = π/2'
  }
];

function clampVal(v: number, lo: number, hi: number): number {
  if (!Number.isFinite(v)) return lo;
  return Math.min(hi, Math.max(lo, v));
}

function clampGrid(n: number): number {
  if (!Number.isFinite(n)) return 12;
  return Math.min(28, Math.max(4, Math.round(n)));
}

function simpsonIntegral(
  fn: (t: number) => number,
  a: number,
  b: number,
  panels: number
): number {
  if (b <= a) return 0;
  const n = panels % 2 === 0 ? panels : panels + 1;
  const h = (b - a) / n;
  let sum = fn(a) + fn(b);
  for (let k = 1; k < n; k += 1) {
    sum += (k % 2 === 1 ? 4 : 2) * fn(a + k * h);
  }
  return (h / 3) * sum;
}

export function getAreaDoubleModels(): readonly AreaDoubleModelSpec[] {
  return AREA_DOUBLE_MODELS;
}

export function getAreaDoubleModel(modelId: AreaDoubleModelId): AreaDoubleModelSpec {
  const found = AREA_DOUBLE_MODELS.find((m) => m.id === modelId);
  return found ?? AREA_DOUBLE_MODELS[0]!;
}

export function evaluateAreaDoubleTypeIBounds(
  modelId: AreaDoubleModelId,
  x: number
): {readonly lower: number; readonly upper: number} {
  switch (modelId) {
    case 'thomas-ex1-parabola-lens': {
      const xc = clampVal(x, -1, 1);
      return {lower: xc * xc, upper: 2 - xc * xc};
    }
    case 'thomas-ex2-horizontal-strip': {
      const xc = clampVal(x, 0, 4);
      const upper = Math.sqrt(Math.max(0, xc));
      const lower = xc <= 1 ? -Math.sqrt(Math.max(0, xc)) : xc - 2;
      return {lower, upper};
    }
    case 'thomas-ex3-sine-arch': {
      const xc = clampVal(x, 0, Math.PI);
      return {lower: 0, upper: Math.max(0, Math.sin(xc))};
    }
    case 'ai-area-normalization-ellipse': {
      const xc = clampVal(x, 0, 2);
      return {lower: 0, upper: Math.sqrt(Math.max(0, 1 - (xc * xc) / 4))};
    }
  }
}

export function evaluateAreaDoubleTypeIIBounds(
  modelId: AreaDoubleModelId,
  y: number
): {readonly lower: number; readonly upper: number} {
  switch (modelId) {
    case 'thomas-ex1-parabola-lens': {
      const yc = clampVal(y, 0, 2);
      const half = yc <= 1 ? Math.sqrt(Math.max(0, yc)) : Math.sqrt(Math.max(0, 2 - yc));
      return {lower: -half, upper: half};
    }
    case 'thomas-ex2-horizontal-strip': {
      const yc = clampVal(y, -1, 2);
      return {lower: yc * yc, upper: yc + 2};
    }
    case 'thomas-ex3-sine-arch': {
      const yc = clampVal(y, 0, 1);
      const a = Math.asin(yc);
      return {lower: a, upper: Math.PI - a};
    }
    case 'ai-area-normalization-ellipse': {
      const yc = clampVal(y, 0, 1);
      return {lower: 0, upper: 2 * Math.sqrt(Math.max(0, 1 - yc * yc))};
    }
  }
}

export function isPointInAreaDoubleRegion(
  modelId: AreaDoubleModelId,
  x: number,
  y: number
): boolean {
  const spec = getAreaDoubleModel(modelId);
  if (x < spec.xMin - AREA_EPS || x > spec.xMax + AREA_EPS) return false;
  if (y < spec.yMin - AREA_EPS || y > spec.yMax + AREA_EPS) return false;

  switch (modelId) {
    case 'thomas-ex1-parabola-lens':
      return y >= x * x - AREA_EPS && y <= 2 - x * x + AREA_EPS;
    case 'thomas-ex2-horizontal-strip':
      return x >= y * y - AREA_EPS && x <= y + 2 + AREA_EPS;
    case 'thomas-ex3-sine-arch':
      return y >= -AREA_EPS && y <= Math.sin(clampVal(x, 0, Math.PI)) + AREA_EPS;
    case 'ai-area-normalization-ellipse':
      return x >= -AREA_EPS && y >= -AREA_EPS && (x * x) / 4 + y * y <= 1 + AREA_EPS;
  }
}

export function evaluateAreaDoubleStripLength(
  modelId: AreaDoubleModelId,
  order: AreaDoubleOrder,
  coord: number
): number {
  const bounds =
    order === 'dy-dx'
      ? evaluateAreaDoubleTypeIBounds(modelId, coord)
      : evaluateAreaDoubleTypeIIBounds(modelId, coord);
  return Math.max(0, bounds.upper - bounds.lower);
}

interface AreaGridStats {
  readonly cellArea: number;
  readonly innerArea: number;
  readonly midpointArea: number;
  readonly outerArea: number;
}

function measureAreaGrid(modelId: AreaDoubleModelId, gridN: number): AreaGridStats {
  const spec = getAreaDoubleModel(modelId);
  const dx = (spec.xMax - spec.xMin) / gridN;
  const dy = (spec.yMax - spec.yMin) / gridN;
  const cellArea = dx * dy;

  let innerCount = 0;
  let midCount = 0;
  let outerCount = 0;

  for (let i = 0; i < gridN; i += 1) {
    const x0 = spec.xMin + i * dx;
    const x1 = x0 + dx;
    const cx = x0 + 0.5 * dx;

    for (let j = 0; j < gridN; j += 1) {
      const y0 = spec.yMin + j * dy;
      const y1 = y0 + dy;
      const cy = y0 + 0.5 * dy;

      const cIn = isPointInAreaDoubleRegion(modelId, cx, cy);
      const p00 = isPointInAreaDoubleRegion(modelId, x0, y0);
      const p10 = isPointInAreaDoubleRegion(modelId, x1, y0);
      const p01 = isPointInAreaDoubleRegion(modelId, x0, y1);
      const p11 = isPointInAreaDoubleRegion(modelId, x1, y1);

      const strictIn = cIn && p00 && p10 && p01 && p11;
      const anyIn = cIn || p00 || p10 || p01 || p11;

      if (strictIn) innerCount += 1;
      if (cIn) midCount += 1;
      if (anyIn) outerCount += 1;
    }
  }

  return {
    cellArea,
    innerArea: innerCount * cellArea,
    midpointArea: midCount * cellArea,
    outerArea: outerCount * cellArea
  };
}

export function evaluateAreaDoubleIntegration(input: AreaDoubleInput): AreaDoubleResult {
  const spec = getAreaDoubleModel(input.modelId);
  const gridN = clampGrid(input.gridN);
  const order: AreaDoubleOrder = input.order === 'dx-dy' ? 'dx-dy' : 'dy-dx';
  const fillMode: AreaDoubleFillMode =
    input.fillMode === 'inner-tiles' || input.fillMode === 'outer-cover'
      ? input.fillMode
      : 'midpoint';
  const stripFraction = clampVal(input.stripFraction, 0.05, 0.95);

  const dx = (spec.xMax - spec.xMin) / gridN;
  const dy = (spec.yMax - spec.yMin) / gridN;
  const cellArea = dx * dy;
  const boundingArea = (spec.xMax - spec.xMin) * (spec.yMax - spec.yMin);

  const tiles: AreaDoubleTile[] = [];
  let insideTiles = 0;
  let boundaryTiles = 0;
  let midpointCount = 0;
  let includedTiles = 0;

  for (let i = 0; i < gridN; i += 1) {
    const x0 = spec.xMin + i * dx;
    const x1 = x0 + dx;
    const cx = x0 + 0.5 * dx;

    for (let j = 0; j < gridN; j += 1) {
      const y0 = spec.yMin + j * dy;
      const y1 = y0 + dy;
      const cy = y0 + 0.5 * dy;

      const cIn = isPointInAreaDoubleRegion(spec.id, cx, cy);
      const p00 = isPointInAreaDoubleRegion(spec.id, x0, y0);
      const p10 = isPointInAreaDoubleRegion(spec.id, x1, y0);
      const p01 = isPointInAreaDoubleRegion(spec.id, x0, y1);
      const p11 = isPointInAreaDoubleRegion(spec.id, x1, y1);

      const strictIn = cIn && p00 && p10 && p01 && p11;
      const anyIn = cIn || p00 || p10 || p01 || p11;

      const status: AreaDoubleTileStatus = strictIn
        ? 'inside'
        : anyIn
          ? 'boundary'
          : 'outside';

      if (status === 'inside') insideTiles += 1;
      else if (status === 'boundary') boundaryTiles += 1;
      if (cIn) midpointCount += 1;

      const included =
        fillMode === 'inner-tiles'
          ? strictIn
          : fillMode === 'outer-cover'
            ? anyIn
            : cIn;
      if (included) includedTiles += 1;

      tiles.push({
        i,
        j,
        x0,
        x1,
        y0,
        y1,
        cx,
        cy,
        status,
        included
      });
    }
  }

  const innerArea = insideTiles * cellArea;
  const midpointArea = midpointCount * cellArea;
  const outerArea = (insideTiles + boundaryTiles) * cellArea;
  const tiledArea = includedTiles * cellArea;
  const absError = Math.abs(tiledArea - spec.exactArea);
  const relativeErrorPct = (absError / spec.exactArea) * 100;
  const fillRatio = spec.exactArea / boundingArea;
  const estimatedUniformDensity = tiledArea > 1e-12 ? 1 / tiledArea : 0;

  // Verify both iterated integral orders numerically (split cleanly at cusps where needed)
  let typeIAreaNumeric: number;
  if (spec.id === 'thomas-ex2-horizontal-strip') {
    typeIAreaNumeric =
      simpsonIntegral((x) => evaluateAreaDoubleStripLength(spec.id, 'dy-dx', x), 0, 1, 256) +
      simpsonIntegral((x) => evaluateAreaDoubleStripLength(spec.id, 'dy-dx', x), 1, 4, 256);
  } else {
    typeIAreaNumeric = simpsonIntegral(
      (x) => evaluateAreaDoubleStripLength(spec.id, 'dy-dx', x),
      spec.xMin,
      spec.xMax,
      256
    );
  }

  let typeIIAreaNumeric: number;
  if (spec.id === 'thomas-ex1-parabola-lens') {
    typeIIAreaNumeric =
      simpsonIntegral((y) => evaluateAreaDoubleStripLength(spec.id, 'dx-dy', y), 0, 1, 256) +
      simpsonIntegral((y) => evaluateAreaDoubleStripLength(spec.id, 'dx-dy', y), 1, 2, 256);
  } else {
    typeIIAreaNumeric = simpsonIntegral(
      (y) => evaluateAreaDoubleStripLength(spec.id, 'dx-dy', y),
      spec.yMin,
      spec.yMax,
      256
    );
  }
  const orderDiff = Math.abs(typeIAreaNumeric - typeIIAreaNumeric);

  const stripCoord =
    order === 'dy-dx'
      ? spec.xMin + stripFraction * (spec.xMax - spec.xMin)
      : spec.yMin + stripFraction * (spec.yMax - spec.yMin);
  const stripBounds =
    order === 'dy-dx'
      ? evaluateAreaDoubleTypeIBounds(spec.id, stripCoord)
      : evaluateAreaDoubleTypeIIBounds(spec.id, stripCoord);
  const stripLength = Math.max(0, stripBounds.upper - stripBounds.lower);
  const splitRequiredActiveOrder =
    order === 'dy-dx' ? spec.splitInDyDx : spec.splitInDxDy;

  const grids = [4, 8, 16, 32] as const;
  const convergenceRows: AreaDoubleConvergenceRow[] = grids.map((n) => {
    const s = measureAreaGrid(spec.id, n);
    return {
      gridN: n,
      totalTiles: n * n,
      cellArea: s.cellArea,
      innerArea: s.innerArea,
      midpointArea: s.midpointArea,
      outerArea: s.outerArea,
      bracketWidth: s.outerArea - s.innerArea,
      midpointError: Math.abs(s.midpointArea - spec.exactArea),
      estimatedUniformDensity: s.midpointArea > 1e-12 ? 1 / s.midpointArea : 0
    };
  });

  return {
    modelId: spec.id,
    gridN,
    order,
    fillMode,
    dx,
    dy,
    cellArea,
    boundingArea,
    exactArea: spec.exactArea,
    tiledArea,
    innerArea,
    midpointArea,
    outerArea,
    absError,
    relativeErrorPct,
    fillRatio,
    exactUniformDensity: spec.uniformDensity,
    estimatedUniformDensity,
    companionAverageExact: spec.companionAverageExact,
    includedTiles,
    insideTiles,
    boundaryTiles,
    totalTiles: gridN * gridN,
    typeIAreaNumeric,
    typeIIAreaNumeric,
    orderDiff,
    stripCoord,
    stripMin: stripBounds.lower,
    stripMax: stripBounds.upper,
    stripLength,
    splitRequiredActiveOrder,
    tiles,
    convergenceRows
  };
}
