export type QuadricSurfaceModelId =
  | 'ellipsoid-level-surface'
  | 'elliptic-paraboloid-bowl'
  | 'hyperbolic-paraboloid-saddle'
  | 'hyperboloid-one-sheet';

export type QuadricCurvatureClass =
  | 'elliptic-closed'
  | 'convex-bowl'
  | 'hyperbolic-saddle'
  | 'hyperboloid-waist';

export interface QuadricSurfaceModelSpec {
  readonly id: QuadricSurfaceModelId;
  readonly curvatureClass: QuadricCurvatureClass;
  readonly formulaLatex: string;
  readonly traceLatex: string;
  readonly semiAxisA: number;
  readonly semiAxisB: number;
  readonly semiAxisC: number;
  readonly eigenvalueLambdaX: number;
  readonly eigenvalueLambdaY: number;
  readonly minS: number;
  readonly maxS: number;
  readonly stepS: number;
  readonly defaultS: number;
}

export interface QuadricSurfaceSampleRow {
  readonly s: number;
  readonly surfaceZ: number;
  readonly traceScaleK: number;
  readonly traceSemiAxisA: number;
  readonly traceSemiAxisB: number;
  readonly traceArea: number;
}

export interface QuadricSurfaceEvaluationInput {
  readonly modelId: QuadricSurfaceModelId;
  readonly parameterS: number;
}

export interface QuadricSurfaceEvaluationResult {
  readonly modelId: QuadricSurfaceModelId;
  readonly curvatureClass: QuadricCurvatureClass;
  readonly formulaLatex: string;
  readonly traceLatex: string;
  readonly parameterS: number;
  readonly semiAxisA: number;
  readonly semiAxisB: number;
  readonly semiAxisC: number;
  readonly surfaceZ: number;
  readonly traceScaleK: number;
  readonly traceSemiAxisA: number;
  readonly traceSemiAxisB: number;
  readonly traceArea: number;
  readonly eigenvalueLambdaX: number;
  readonly eigenvalueLambdaY: number;
  readonly gaussianCurvatureProduct: number;
  readonly samples: readonly QuadricSurfaceSampleRow[];
}

const QUADRIC_SURFACE_MODELS: Record<
  QuadricSurfaceModelId,
  QuadricSurfaceModelSpec
> = {
  'ellipsoid-level-surface': {
    id: 'ellipsoid-level-surface',
    curvatureClass: 'elliptic-closed',
    formulaLatex:
      '\\frac{x^2}{2^2} + \\frac{y^2}{3^2} + \\frac{z^2}{4^2} = 1, \\quad a=2,\\; b=3,\\; c=4',
    traceLatex:
      'z = s:\\quad \\frac{x^2}{a^2(1 - s^2/c^2)} + \\frac{y^2}{b^2(1 - s^2/c^2)} = 1, \\quad A(s) = \\pi a b\\!\\left(1 - \\frac{s^2}{c^2}\\right)',
    semiAxisA: 2.0,
    semiAxisB: 3.0,
    semiAxisC: 4.0,
    eigenvalueLambdaX: 0.5,
    eigenvalueLambdaY: 2 / 9,
    minS: -3.0,
    maxS: 3.0,
    stepS: 0.25,
    defaultS: 1.0
  },
  'elliptic-paraboloid-bowl': {
    id: 'elliptic-paraboloid-bowl',
    curvatureClass: 'convex-bowl',
    formulaLatex:
      'z = \\frac{x^2}{2^2} + \\frac{y^2}{3^2}, \\quad \\lambda_x = +\\frac{1}{2} > 0, \\quad \\lambda_y = +\\frac{2}{9} > 0',
    traceLatex:
      'z(s, 1.5) = \\frac{s^2}{4} + 0.25, \\quad a(z) = 2\\sqrt{z}, \\quad b(z) = 3\\sqrt{z}, \\quad A(z) = 6\\pi z',
    semiAxisA: 2.0,
    semiAxisB: 3.0,
    semiAxisC: 1.0,
    eigenvalueLambdaX: 0.5,
    eigenvalueLambdaY: 2 / 9,
    minS: -3.0,
    maxS: 3.0,
    stepS: 0.25,
    defaultS: 1.0
  },
  'hyperbolic-paraboloid-saddle': {
    id: 'hyperbolic-paraboloid-saddle',
    curvatureClass: 'hyperbolic-saddle',
    formulaLatex:
      'z = \\frac{y^2}{2^2} - \\frac{x^2}{2^2}, \\quad \\lambda_x = -0.50 < 0 < \\lambda_y = +0.50 \\;(\\text{Eyer / Saddle})',
    traceLatex:
      'z(s, 2) = 1 - \\frac{s^2}{4}, \\quad a_{\\text{hyp}}(s) = 2\\sqrt{|z|}, \\quad K = \\lambda_x\\lambda_y = -0.25 < 0',
    semiAxisA: 2.0,
    semiAxisB: 2.0,
    semiAxisC: 1.0,
    eigenvalueLambdaX: -0.5,
    eigenvalueLambdaY: 0.5,
    minS: -3.0,
    maxS: 3.0,
    stepS: 0.25,
    defaultS: 1.0
  },
  'hyperboloid-one-sheet': {
    id: 'hyperboloid-one-sheet',
    curvatureClass: 'hyperboloid-waist',
    formulaLatex:
      '\\frac{x^2}{2^2} + \\frac{y^2}{3^2} - \\frac{z^2}{2^2} = 1 \\Longleftrightarrow \\frac{x^2}{4} + \\frac{y^2}{9} = 1 + \\frac{z^2}{4}',
    traceLatex:
      'z = s:\\quad a(s) = 2\\sqrt{1 + s^2/4}, \\quad b(s) = 3\\sqrt{1 + s^2/4}, \\quad A(s) = 6\\pi\\!\\left(1 + \\frac{s^2}{4}\\right)',
    semiAxisA: 2.0,
    semiAxisB: 3.0,
    semiAxisC: 2.0,
    eigenvalueLambdaX: 0.5,
    eigenvalueLambdaY: 2 / 9,
    minS: -3.0,
    maxS: 3.0,
    stepS: 0.25,
    defaultS: 1.0
  }
};

export function listQuadricSurfaceModels(): readonly QuadricSurfaceModelSpec[] {
  return [
    QUADRIC_SURFACE_MODELS['ellipsoid-level-surface'],
    QUADRIC_SURFACE_MODELS['elliptic-paraboloid-bowl'],
    QUADRIC_SURFACE_MODELS['hyperbolic-paraboloid-saddle'],
    QUADRIC_SURFACE_MODELS['hyperboloid-one-sheet']
  ];
}

export function getQuadricSurfaceModel(
  modelId: QuadricSurfaceModelId
): QuadricSurfaceModelSpec {
  const spec = QUADRIC_SURFACE_MODELS[modelId];
  if (!spec) {
    throw new Error(`Unknown quadric surface model: ${String(modelId)}`);
  }
  return spec;
}

function cleanZero(val: number): number {
  return Object.is(val, -0) ? 0 : val;
}

function computeQuadricRow(
  spec: QuadricSurfaceModelSpec,
  sVal: number
): QuadricSurfaceSampleRow {
  const a = spec.semiAxisA;
  const b = spec.semiAxisB;
  const c = spec.semiAxisC;

  let surfaceZ = sVal;
  let traceScaleK = 1.0;

  if (spec.id === 'ellipsoid-level-surface') {
    surfaceZ = cleanZero(sVal);
    traceScaleK = Math.max(0, 1 - (sVal * sVal) / (c * c));
  } else if (spec.id === 'elliptic-paraboloid-bowl') {
    surfaceZ = cleanZero((sVal * sVal) / (a * a) + (1.5 * 1.5) / (b * b));
    traceScaleK = Math.max(0, surfaceZ / c);
  } else if (spec.id === 'hyperbolic-paraboloid-saddle') {
    surfaceZ = cleanZero((2.0 * 2.0) / (b * b) - (sVal * sVal) / (a * a));
    traceScaleK = Math.abs(surfaceZ) / c;
  } else {
    surfaceZ = cleanZero(sVal);
    traceScaleK = 1 + (sVal * sVal) / (c * c);
  }

  const rootK = Math.sqrt(traceScaleK);
  const traceSemiAxisA = cleanZero(a * rootK);
  const traceSemiAxisB = cleanZero(b * rootK);
  const traceArea = cleanZero(Math.PI * traceSemiAxisA * traceSemiAxisB);

  return {
    s: cleanZero(sVal),
    surfaceZ,
    traceScaleK: cleanZero(traceScaleK),
    traceSemiAxisA,
    traceSemiAxisB,
    traceArea
  };
}

export function evaluateQuadricSurface(
  input: QuadricSurfaceEvaluationInput
): QuadricSurfaceEvaluationResult {
  const spec = getQuadricSurfaceModel(input.modelId);
  if (!Number.isFinite(input.parameterS)) {
    throw new Error('Slice parameter s must be a finite number.');
  }

  const clampedS = Math.min(
    spec.maxS,
    Math.max(spec.minS, input.parameterS)
  );
  const currentRow = computeQuadricRow(spec, clampedS);
  const gaussianCurvatureProduct = cleanZero(
    spec.eigenvalueLambdaX * spec.eigenvalueLambdaY
  );

  const sampleSs = [-2.0, -1.0, 0.0, 1.0, 2.0];
  const samples = sampleSs.map((sVal) => computeQuadricRow(spec, sVal));

  return {
    modelId: spec.id,
    curvatureClass: spec.curvatureClass,
    formulaLatex: spec.formulaLatex,
    traceLatex: spec.traceLatex,
    parameterS: clampedS,
    semiAxisA: spec.semiAxisA,
    semiAxisB: spec.semiAxisB,
    semiAxisC: spec.semiAxisC,
    surfaceZ: currentRow.surfaceZ,
    traceScaleK: currentRow.traceScaleK,
    traceSemiAxisA: currentRow.traceSemiAxisA,
    traceSemiAxisB: currentRow.traceSemiAxisB,
    traceArea: currentRow.traceArea,
    eigenvalueLambdaX: spec.eigenvalueLambdaX,
    eigenvalueLambdaY: spec.eigenvalueLambdaY,
    gaussianCurvatureProduct,
    samples
  };
}
