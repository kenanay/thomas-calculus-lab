import { Vector3D } from './space-vectors';

export type LinesPlanesModelId =
  | 'ray-plane-intersection'
  | 'thomas-line-plane-hit'
  | 'two-planes-intersection-line'
  | 'decision-hyperplane-margin';

export interface LinesPlanesModelSpec {
  readonly id: LinesPlanesModelId;
  readonly formulaLatex: string;
  readonly planeLatex: string;
  readonly linePointP0: Vector3D;
  readonly lineDirectionV: Vector3D;
  readonly queryPointS: Vector3D;
  readonly planeNormalN: Vector3D;
  readonly planeConstantD: number;
  readonly secondPlaneNormalN2: Vector3D;
  readonly minT: number;
  readonly maxT: number;
  readonly stepT: number;
  readonly defaultT: number;
}

export interface LinesPlanesSampleRow {
  readonly t: number;
  readonly pointOnLine: Vector3D;
  readonly distanceToQueryS: number;
  readonly signedPlaneResidual: number;
  readonly distanceToPlane: number;
}

export interface LinesPlanesEvaluationInput {
  readonly modelId: LinesPlanesModelId;
  readonly parameterT: number;
}

export interface LinesPlanesEvaluationResult {
  readonly modelId: LinesPlanesModelId;
  readonly formulaLatex: string;
  readonly planeLatex: string;
  readonly parameterT: number;
  readonly linePointP0: Vector3D;
  readonly lineDirectionV: Vector3D;
  readonly pointOnLine: Vector3D;
  readonly queryPointS: Vector3D;
  readonly displacementP0S: Vector3D;
  readonly crossP0SV: Vector3D;
  readonly pointToLineDistance: number;
  readonly distancePointOnLineToS: number;
  readonly planeNormalN: Vector3D;
  readonly planeConstantD: number;
  readonly planeNormalNorm: number;
  readonly intersectionT: number;
  readonly intersectionPoint: Vector3D;
  readonly pointOnLineToPlaneDistance: number;
  readonly queryPointSToPlaneDistance: number;
  readonly secondPlaneNormalN2: Vector3D;
  readonly planesIntersectionDirection: Vector3D;
  readonly dihedralAngleCosine: number;
  readonly dihedralAngleDeg: number;
  readonly samples: readonly LinesPlanesSampleRow[];
}

const LINES_PLANES_MODELS: Record<LinesPlanesModelId, LinesPlanesModelSpec> = {
  'ray-plane-intersection': {
    id: 'ray-plane-intersection',
    formulaLatex:
      '\\mathbf{r}(t) = \\langle 1, 3, 0 \\rangle + t\\langle 1, -1, 2 \\rangle, \\quad S(1, 1, 5), \\quad d_{\\text{line}}(S, L) = \\frac{|\\overrightarrow{P_0 S}\\times\\mathbf{v}|}{|\\mathbf{v}|} = \\sqrt{5}',
    planeLatex:
      '\\Pi_1:\\; 2x + y + 2z = 15, \\quad t^* = \\frac{D - \\mathbf{n}\\cdot\\mathbf{r}_0}{\\mathbf{n}\\cdot\\mathbf{v}} = 2, \\quad I = \\langle 3, 1, 4 \\rangle',
    linePointP0: { x: 1, y: 3, z: 0 },
    lineDirectionV: { x: 1, y: -1, z: 2 },
    queryPointS: { x: 1, y: 1, z: 5 },
    planeNormalN: { x: 2, y: 1, z: 2 },
    planeConstantD: 15,
    secondPlaneNormalN2: { x: 2, y: -2, z: 1 },
    minT: -2.0,
    maxT: 4.0,
    stepT: 0.25,
    defaultT: 1.0
  },
  'thomas-line-plane-hit': {
    id: 'thomas-line-plane-hit',
    formulaLatex:
      '\\mathbf{r}(t) = \\langle 0, 2, 0 \\rangle + t\\langle 2, -2, 1 \\rangle, \\quad \\Pi_1:\\; 3x + 2y + 6z = 12, \\quad |\\mathbf{n}| = 7',
    planeLatex:
      't^* = \\frac{12 - 4}{8} = 1, \\quad I = \\mathbf{r}(1) = \\langle 2, 0, 1 \\rangle, \\quad d_{\\text{plane}}(S, \\Pi_1) = \\frac{11}{7}',
    linePointP0: { x: 0, y: 2, z: 0 },
    lineDirectionV: { x: 2, y: -2, z: 1 },
    queryPointS: { x: 1, y: 1, z: 3 },
    planeNormalN: { x: 3, y: 2, z: 6 },
    planeConstantD: 12,
    secondPlaneNormalN2: { x: 6, y: -3, z: 2 },
    minT: -2.0,
    maxT: 4.0,
    stepT: 0.25,
    defaultT: 1.0
  },
  'two-planes-intersection-line': {
    id: 'two-planes-intersection-line',
    formulaLatex:
      '\\Pi_1:\\; 3x - 6y - 2z = 15, \\quad \\Pi_2:\\; 2x + y - 2z = 5, \\quad \\mathbf{n}_1\\times\\mathbf{n}_2 = \\langle 14, 2, 15 \\rangle',
    planeLatex:
      '\\cos\\theta = \\frac{|\\mathbf{n}_1\\cdot\\mathbf{n}_2|}{|\\mathbf{n}_1|\\,|\\mathbf{n}_2|} = \\frac{4}{21}, \\quad \\theta \\approx 79.02^\\circ',
    linePointP0: { x: 3, y: -1, z: 0 },
    lineDirectionV: { x: 1, y: 2, z: 2 },
    queryPointS: { x: 1, y: 3, z: 2 },
    planeNormalN: { x: 3, y: -6, z: -2 },
    planeConstantD: 15,
    secondPlaneNormalN2: { x: 2, y: 1, z: -2 },
    minT: -2.0,
    maxT: 4.0,
    stepT: 0.25,
    defaultT: 1.0
  },
  'decision-hyperplane-margin': {
    id: 'decision-hyperplane-margin',
    formulaLatex:
      '\\mathbf{w}\\cdot\\mathbf{x} = 9, \\quad \\mathbf{w} = \\langle 1, 2, 2 \\rangle, \\quad d_{\\text{margin}}(\\mathbf{x}) = \\frac{|\\mathbf{w}\\cdot\\mathbf{x} - 9|}{|\\mathbf{w}|}',
    planeLatex:
      '\\mathbf{r}(t) = \\langle 0, 1, 1 \\rangle + t\\langle 1, 2, 2 \\rangle, \\quad t^* = \\frac{5}{9} \\approx 0.56, \\quad d_{\\text{plane}}(\\mathbf{r}(1)) = \\frac{4}{3}',
    linePointP0: { x: 0, y: 1, z: 1 },
    lineDirectionV: { x: 1, y: 2, z: 2 },
    queryPointS: { x: 2, y: 5, z: 1 },
    planeNormalN: { x: 1, y: 2, z: 2 },
    planeConstantD: 9,
    secondPlaneNormalN2: { x: 2, y: 1, z: -2 },
    minT: -2.0,
    maxT: 4.0,
    stepT: 0.25,
    defaultT: 1.0
  }
};

export function listLinesPlanesModels(): readonly LinesPlanesModelSpec[] {
  return [
    LINES_PLANES_MODELS['ray-plane-intersection'],
    LINES_PLANES_MODELS['thomas-line-plane-hit'],
    LINES_PLANES_MODELS['two-planes-intersection-line'],
    LINES_PLANES_MODELS['decision-hyperplane-margin']
  ];
}

export function getLinesPlanesModel(
  modelId: LinesPlanesModelId
): LinesPlanesModelSpec {
  const spec = LINES_PLANES_MODELS[modelId];
  if (!spec) {
    throw new Error(`Unknown lines-planes model: ${String(modelId)}`);
  }
  return spec;
}

function cleanZero(val: number): number {
  return Object.is(val, -0) ? 0 : val;
}

function norm3(v: Vector3D): number {
  return Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
}

function dot3(u: Vector3D, v: Vector3D): number {
  return cleanZero(u.x * v.x + u.y * v.y + u.z * v.z);
}

function sub3(a: Vector3D, b: Vector3D): Vector3D {
  return {
    x: cleanZero(a.x - b.x),
    y: cleanZero(a.y - b.y),
    z: cleanZero(a.z - b.z)
  };
}

function cross3(u: Vector3D, v: Vector3D): Vector3D {
  return {
    x: cleanZero(u.y * v.z - u.z * v.y),
    y: cleanZero(u.z * v.x - u.x * v.z),
    z: cleanZero(u.x * v.y - u.y * v.x)
  };
}

function evalPointOnLine(
  p0: Vector3D,
  v: Vector3D,
  tVal: number
): Vector3D {
  return {
    x: cleanZero(p0.x + tVal * v.x),
    y: cleanZero(p0.y + tVal * v.y),
    z: cleanZero(p0.z + tVal * v.z)
  };
}

function computeSampleRow(
  spec: LinesPlanesModelSpec,
  tVal: number
): LinesPlanesSampleRow {
  const pointOnLine = evalPointOnLine(
    spec.linePointP0,
    spec.lineDirectionV,
    tVal
  );
  const distanceToQueryS = norm3(sub3(spec.queryPointS, pointOnLine));
  const nNorm = norm3(spec.planeNormalN);
  const signedPlaneResidual = cleanZero(
    dot3(spec.planeNormalN, pointOnLine) - spec.planeConstantD
  );
  const distanceToPlane =
    nNorm > 1e-12 ? Math.abs(signedPlaneResidual) / nNorm : 0;

  return {
    t: tVal,
    pointOnLine,
    distanceToQueryS,
    signedPlaneResidual,
    distanceToPlane
  };
}

export function evaluateLinesPlanes(
  input: LinesPlanesEvaluationInput
): LinesPlanesEvaluationResult {
  const spec = getLinesPlanesModel(input.modelId);
  if (!Number.isFinite(input.parameterT)) {
    throw new Error('Line parameter t must be a finite number.');
  }

  const clampedT = Math.min(
    spec.maxT,
    Math.max(spec.minT, input.parameterT)
  );
  const currentRow = computeSampleRow(spec, clampedT);

  const displacementP0S = sub3(spec.queryPointS, spec.linePointP0);
  const crossP0SV = cross3(displacementP0S, spec.lineDirectionV);
  const vNorm = norm3(spec.lineDirectionV);
  const pointToLineDistance =
    vNorm > 1e-12 ? norm3(crossP0SV) / vNorm : 0;

  const planeNormalNorm = norm3(spec.planeNormalN);
  const nDotV = dot3(spec.planeNormalN, spec.lineDirectionV);
  const nDotP0 = dot3(spec.planeNormalN, spec.linePointP0);
  const intersectionT =
    Math.abs(nDotV) > 1e-12
      ? cleanZero((spec.planeConstantD - nDotP0) / nDotV)
      : 0;
  const intersectionPoint = evalPointOnLine(
    spec.linePointP0,
    spec.lineDirectionV,
    intersectionT
  );

  const queryPointSToPlaneDistance =
    planeNormalNorm > 1e-12
      ? Math.abs(dot3(spec.planeNormalN, spec.queryPointS) - spec.planeConstantD) /
        planeNormalNorm
      : 0;

  const planesIntersectionDirection = cross3(
    spec.planeNormalN,
    spec.secondPlaneNormalN2
  );
  const n2Norm = norm3(spec.secondPlaneNormalN2);
  const denomNormals = planeNormalNorm * n2Norm;
  const dihedralAngleCosine =
    denomNormals > 1e-12
      ? Math.min(
          1,
          Math.max(
            0,
            Math.abs(dot3(spec.planeNormalN, spec.secondPlaneNormalN2)) /
              denomNormals
          )
        )
      : 0;
  const dihedralAngleDeg =
    (Math.acos(dihedralAngleCosine) * 180) / Math.PI;

  const sampleTs = [-1.0, 0.0, 1.0, 2.0, 3.0];
  const samples = sampleTs.map((tVal) => computeSampleRow(spec, tVal));

  return {
    modelId: spec.id,
    formulaLatex: spec.formulaLatex,
    planeLatex: spec.planeLatex,
    parameterT: clampedT,
    linePointP0: spec.linePointP0,
    lineDirectionV: spec.lineDirectionV,
    pointOnLine: currentRow.pointOnLine,
    queryPointS: spec.queryPointS,
    displacementP0S,
    crossP0SV,
    pointToLineDistance,
    distancePointOnLineToS: currentRow.distanceToQueryS,
    planeNormalN: spec.planeNormalN,
    planeConstantD: spec.planeConstantD,
    planeNormalNorm,
    intersectionT,
    intersectionPoint,
    pointOnLineToPlaneDistance: currentRow.distanceToPlane,
    queryPointSToPlaneDistance,
    secondPlaneNormalN2: spec.secondPlaneNormalN2,
    planesIntersectionDirection,
    dihedralAngleCosine,
    dihedralAngleDeg,
    samples
  };
}
