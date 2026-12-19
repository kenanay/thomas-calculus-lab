export type DoubleRectModelId =
  | 'thomas-ex1-paraboloid-volume'
  | 'thomas-ex2-fubini-signed'
  | 'thomas-trig-product'
  | 'ai-2d-density-marginal';

export type DoubleRectOrder = 'dy-dx' | 'dx-dy';
export type DoubleRectSampleRule = 'midpoint' | 'lower-left' | 'upper-right';

export interface DoubleRectModelSpec {
  readonly id: DoubleRectModelId;
  readonly formulaTex: string;
  readonly boundsTex: string;
  readonly xMin: number;
  readonly xMax: number;
  readonly yMin: number;
  readonly yMax: number;
  readonly exactIntegral: number;
  readonly shortLabel: string;
}

export interface DoubleRectTile {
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
}

export interface DoubleRectConvergenceRow {
  readonly gridN: number;
  readonly cellArea: number;
  readonly midpointSum: number;
  readonly absError: number;
  readonly lowerLeftSum: number;
  readonly upperRightSum: number;
}

export interface DoubleRectInput {
  readonly modelId: DoubleRectModelId;
  readonly gridX: number;
  readonly gridY: number;
  readonly order: DoubleRectOrder;
  readonly sampleRule: DoubleRectSampleRule;
  readonly sliceFraction: number;
}

export interface DoubleRectResult {
  readonly modelId: DoubleRectModelId;
  readonly gridX: number;
  readonly gridY: number;
  readonly order: DoubleRectOrder;
  readonly sampleRule: DoubleRectSampleRule;
  readonly dx: number;
  readonly dy: number;
  readonly cellArea: number;
  readonly totalArea: number;
  readonly exactIntegral: number;
  readonly riemannSum: number;
  readonly absError: number;
  readonly signedError: number;
  readonly averageValue: number;
  readonly fubiniDyDxExact: number;
  readonly fubiniDxDyExact: number;
  readonly fubiniDiff: number;
  readonly sliceCoord: number;
  readonly sliceAreaValue: number;
  readonly minHeight: number;
  readonly maxHeight: number;
  readonly tiles: readonly DoubleRectTile[];
  readonly convergenceRows: readonly DoubleRectConvergenceRow[];
}

const DOUBLE_RECT_MODELS: readonly DoubleRectModelSpec[] = [
  {
    id: 'thomas-ex1-paraboloid-volume',
    formulaTex: 'f(x, y) = 16 - x^2 - 2y^2',
    boundsTex: 'R = [0, 2] \\times [0, 2]',
    xMin: 0,
    xMax: 2,
    yMin: 0,
    yMax: 2,
    exactIntegral: 48,
    shortLabel: '16 - x² - 2y²  |  [0,2]×[0,2]'
  },
  {
    id: 'thomas-ex2-fubini-signed',
    formulaTex: 'f(x, y) = 1 - 6x^2 y',
    boundsTex: 'R = [0, 2] \\times [-1, 1]',
    xMin: 0,
    xMax: 2,
    yMin: -1,
    yMax: 1,
    exactIntegral: 4,
    shortLabel: '1 - 6x²y  |  [0,2]×[-1,1]'
  },
  {
    id: 'thomas-trig-product',
    formulaTex: 'f(x, y) = \\sin(x)\\cos(y) + 1',
    boundsTex: 'R = [0, \\pi] \\times [0, \\pi/2]',
    xMin: 0,
    xMax: Math.PI,
    yMin: 0,
    yMax: Math.PI / 2,
    exactIntegral: 2 + (Math.PI * Math.PI) / 2,
    shortLabel: 'sin(x)cos(y) + 1  |  [0,π]×[0,π/2]'
  },
  {
    id: 'ai-2d-density-marginal',
    formulaTex: '\\tilde{p}(x, y) = e^{-x - 2y}',
    boundsTex: 'R = [0, 2] \\times [0, 1]',
    xMin: 0,
    xMax: 2,
    yMin: 0,
    yMax: 1,
    exactIntegral: 0.5 * Math.pow(1 - Math.exp(-2), 2),
    shortLabel: 'e^(-x-2y)  |  [0,2]×[0,1]'
  }
];

function cleanZero(val: number): number {
  return Math.abs(val) < 1e-12 ? 0 : val;
}

function clampInt(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.min(max, Math.max(min, Math.round(val)));
}

export function listDoubleRectModels(): readonly DoubleRectModelSpec[] {
  return DOUBLE_RECT_MODELS;
}

export function getDoubleRectModel(
  modelId: DoubleRectModelId
): DoubleRectModelSpec {
  const found = DOUBLE_RECT_MODELS.find((m) => m.id === modelId);
  return found ?? DOUBLE_RECT_MODELS[0]!;
}

export function evaluateDoubleRectF(
  modelId: DoubleRectModelId,
  x: number,
  y: number
): number {
  switch (modelId) {
    case 'thomas-ex1-paraboloid-volume':
      return 16 - x * x - 2 * y * y;
    case 'thomas-ex2-fubini-signed':
      return 1 - 6 * x * x * y;
    case 'thomas-trig-product':
      return Math.sin(x) * Math.cos(y) + 1;
    case 'ai-2d-density-marginal':
      return Math.exp(-x - 2 * y);
  }
}

export function evaluateInnerSliceArea(
  modelId: DoubleRectModelId,
  order: DoubleRectOrder,
  coord: number
): number {
  if (order === 'dy-dx') {
    // A(x) = integral_{yMin}^{yMax} f(x, y) dy
    switch (modelId) {
      case 'thomas-ex1-paraboloid-volume':
        return 80 / 3 - 2 * coord * coord;
      case 'thomas-ex2-fubini-signed':
        return 2;
      case 'thomas-trig-product':
        return Math.sin(coord) + Math.PI / 2;
      case 'ai-2d-density-marginal':
        return Math.exp(-coord) * 0.5 * (1 - Math.exp(-2));
    }
  }
  // dx-dy: B(y) = integral_{xMin}^{xMax} f(x, y) dx
  switch (modelId) {
    case 'thomas-ex1-paraboloid-volume':
      return 88 / 3 - 4 * coord * coord;
    case 'thomas-ex2-fubini-signed':
      return 2 - 16 * coord;
    case 'thomas-trig-product':
      return 2 * Math.cos(coord) + Math.PI;
    case 'ai-2d-density-marginal':
      return Math.exp(-2 * coord) * (1 - Math.exp(-2));
  }
}

function sampleOffset(rule: DoubleRectSampleRule): number {
  switch (rule) {
    case 'lower-left':
      return 0;
    case 'midpoint':
      return 0.5;
    case 'upper-right':
      return 1;
  }
}

function computeRiemannSum(
  spec: DoubleRectModelSpec,
  nx: number,
  ny: number,
  rule: DoubleRectSampleRule
): number {
  const dx = (spec.xMax - spec.xMin) / nx;
  const dy = (spec.yMax - spec.yMin) / ny;
  const off = sampleOffset(rule);
  let sum = 0;
  for (let i = 0; i < nx; i++) {
    const sx = spec.xMin + (i + off) * dx;
    for (let j = 0; j < ny; j++) {
      const sy = spec.yMin + (j + off) * dy;
      sum += evaluateDoubleRectF(spec.id, sx, sy);
    }
  }
  return cleanZero(sum * dx * dy);
}

function simpson1D(fn: (u: number) => number, a: number, b: number, n = 64): number {
  const h = (b - a) / n;
  let total = fn(a) + fn(b);
  for (let i = 1; i < n; i++) {
    total += (i % 2 === 0 ? 2 : 4) * fn(a + i * h);
  }
  return (total * h) / 3;
}

export function evaluateDoubleRectIntegral(
  input: DoubleRectInput
): DoubleRectResult {
  const spec = getDoubleRectModel(input.modelId);
  const gridX = clampInt(input.gridX, 2, 12);
  const gridY = clampInt(input.gridY, 2, 12);
  const frac = Math.min(1, Math.max(0, Number.isFinite(input.sliceFraction) ? input.sliceFraction : 0.5));

  const dx = (spec.xMax - spec.xMin) / gridX;
  const dy = (spec.yMax - spec.yMin) / gridY;
  const cellArea = dx * dy;
  const totalArea = (spec.xMax - spec.xMin) * (spec.yMax - spec.yMin);
  const off = sampleOffset(input.sampleRule);

  const tiles: DoubleRectTile[] = [];
  let sum = 0;
  let minHeight = Infinity;
  let maxHeight = -Infinity;

  for (let i = 0; i < gridX; i++) {
    const x0 = spec.xMin + i * dx;
    const x1 = x0 + dx;
    const sx = x0 + off * dx;
    for (let j = 0; j < gridY; j++) {
      const y0 = spec.yMin + j * dy;
      const y1 = y0 + dy;
      const sy = y0 + off * dy;
      const h = cleanZero(evaluateDoubleRectF(spec.id, sx, sy));
      const vol = cleanZero(h * cellArea);
      tiles.push({
        i,
        j,
        x0,
        x1,
        y0,
        y1,
        sampleX: sx,
        sampleY: sy,
        height: h,
        volume: vol
      });
      sum += vol;
      if (h < minHeight) minHeight = h;
      if (h > maxHeight) maxHeight = h;
    }
  }

  const riemannSum = cleanZero(sum);
  const signedError = cleanZero(riemannSum - spec.exactIntegral);
  const absError = Math.abs(signedError);
  const averageValue = cleanZero(spec.exactIntegral / totalArea);

  const fubiniDyDxExact = cleanZero(
    simpson1D(
      (x) => evaluateInnerSliceArea(spec.id, 'dy-dx', x),
      spec.xMin,
      spec.xMax
    )
  );
  const fubiniDxDyExact = cleanZero(
    simpson1D(
      (y) => evaluateInnerSliceArea(spec.id, 'dx-dy', y),
      spec.yMin,
      spec.yMax
    )
  );
  const fubiniDiff = Math.abs(fubiniDyDxExact - fubiniDxDyExact);

  const sliceCoord =
    input.order === 'dy-dx'
      ? spec.xMin + frac * (spec.xMax - spec.xMin)
      : spec.yMin + frac * (spec.yMax - spec.yMin);
  const sliceAreaValue = cleanZero(
    evaluateInnerSliceArea(spec.id, input.order, sliceCoord)
  );

  const gridSizes = [2, 4, 8, 16] as const;
  const convergenceRows: DoubleRectConvergenceRow[] = gridSizes.map((g) => {
    const mid = computeRiemannSum(spec, g, g, 'midpoint');
    const ll = computeRiemannSum(spec, g, g, 'lower-left');
    const ur = computeRiemannSum(spec, g, g, 'upper-right');
    return {
      gridN: g,
      cellArea: totalArea / (g * g),
      midpointSum: mid,
      absError: Math.abs(mid - spec.exactIntegral),
      lowerLeftSum: ll,
      upperRightSum: ur
    };
  });

  return {
    modelId: spec.id,
    gridX,
    gridY,
    order: input.order,
    sampleRule: input.sampleRule,
    dx,
    dy,
    cellArea,
    totalArea,
    exactIntegral: spec.exactIntegral,
    riemannSum,
    absError,
    signedError,
    averageValue,
    fubiniDyDxExact,
    fubiniDxDyExact,
    fubiniDiff,
    sliceCoord,
    sliceAreaValue,
    minHeight,
    maxHeight,
    tiles,
    convergenceRows
  };
}
