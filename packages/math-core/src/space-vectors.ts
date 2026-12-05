export type SpaceVectorModelId =
  | 'displacement-combination'
  | 'unit-velocity-decomposition'
  | 'planar-force-resultant'
  | 'midpoint-interpolation';

export interface Vector3D {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

export interface SpaceVectorModelSpec {
  readonly id: SpaceVectorModelId;
  readonly formulaLatex: string;
  readonly decompositionLatex: string;
  readonly vectorU: Vector3D;
  readonly vectorV: Vector3D;
  readonly minK: number;
  readonly maxK: number;
  readonly stepK: number;
  readonly defaultK: number;
}

export interface SpaceVectorInput {
  readonly modelId: SpaceVectorModelId;
  readonly k: number;
}

export interface SpaceVectorSampleRow {
  readonly k: number;
  readonly resultantW: Vector3D;
  readonly normW: number;
  readonly unitW: Vector3D;
}

export interface SpaceVectorResult {
  readonly spec: SpaceVectorModelSpec;
  readonly k: number;
  readonly vectorU: Vector3D;
  readonly vectorV: Vector3D;
  readonly scaledV: Vector3D;
  readonly resultantW: Vector3D;
  readonly midpointUV: Vector3D;
  readonly normU: number;
  readonly normV: number;
  readonly normW: number;
  readonly unitU: Vector3D;
  readonly unitW: Vector3D;
  readonly tableRows: readonly SpaceVectorSampleRow[];
}

const SPACE_VECTOR_SPECS: Record<SpaceVectorModelId, SpaceVectorModelSpec> = {
  'displacement-combination': {
    id: 'displacement-combination',
    formulaLatex:
      '\\mathbf{u} = \\overrightarrow{PQ} = \\langle -2, -2, 1 \\rangle, \\quad \\mathbf{v} = \\langle 4, 2, 4 \\rangle, \\quad \\mathbf{w}(k) = \\mathbf{u} + k\\mathbf{v}',
    decompositionLatex:
      '|\\mathbf{u}| = 3, \\quad \\hat{\\mathbf{u}} = \\left\\langle -\\frac{2}{3}, -\\frac{2}{3}, \\frac{1}{3} \\right\\rangle, \\quad |\\mathbf{v}| = 6, \\quad \\mathbf{w} = |\\mathbf{w}|\\,\\hat{\\mathbf{w}}',
    vectorU: { x: -2, y: -2, z: 1 },
    vectorV: { x: 4, y: 2, z: 4 },
    minK: -2.0,
    maxK: 2.5,
    stepK: 0.25,
    defaultK: 1.5
  },
  'unit-velocity-decomposition': {
    id: 'unit-velocity-decomposition',
    formulaLatex:
      '\\mathbf{u} = \\mathbf{i} - 2\\mathbf{j} + 2\\mathbf{k}, \\quad \\mathbf{v} = 2\\mathbf{i} + 2\\mathbf{j} - \\mathbf{k}, \\quad \\mathbf{w}(k) = \\mathbf{u} + k\\mathbf{v}',
    decompositionLatex:
      '|\\mathbf{u}| = 3, \\quad |\\mathbf{v}| = 3, \\quad \\hat{\\mathbf{w}} = \\frac{\\mathbf{w}}{|\\mathbf{w}|} \\; (|\\hat{\\mathbf{w}}| = 1)',
    vectorU: { x: 1, y: -2, z: 2 },
    vectorV: { x: 2, y: 2, z: -1 },
    minK: -2.0,
    maxK: 2.5,
    stepK: 0.25,
    defaultK: 1.5
  },
  'planar-force-resultant': {
    id: 'planar-force-resultant',
    formulaLatex:
      '\\mathbf{F}_1 = \\langle 4, 0, 0 \\rangle, \\quad \\mathbf{F}_2 = \\langle 2, 4, 0 \\rangle, \\quad \\mathbf{F}_{\\text{res}}(k) = \\mathbf{F}_1 + k\\mathbf{F}_2',
    decompositionLatex:
      '|\\mathbf{F}_1| = 4, \\quad |\\mathbf{F}_2| = \\sqrt{20} \\approx 4.4721, \\quad \\hat{\\mathbf{u}}_{\\text{res}} = \\frac{\\mathbf{F}_{\\text{res}}}{|\\mathbf{F}_{\\text{res}}|}',
    vectorU: { x: 4, y: 0, z: 0 },
    vectorV: { x: 2, y: 4, z: 0 },
    minK: -2.0,
    maxK: 2.5,
    stepK: 0.25,
    defaultK: 1.5
  },
  'midpoint-interpolation': {
    id: 'midpoint-interpolation',
    formulaLatex:
      '\\mathbf{u} = \\langle 3, 4, 0 \\rangle, \\quad \\mathbf{v} = \\langle -2, 0, 4 \\rangle, \\quad M = \\frac{1}{2}(\\mathbf{u} + \\mathbf{v}) = \\langle 0.5, 2, 2 \\rangle',
    decompositionLatex:
      '|\\mathbf{u}| = 5, \\quad |\\mathbf{v}| = \\sqrt{20}, \\quad \\mathbf{w}(k) = \\mathbf{u} + k\\mathbf{v}',
    vectorU: { x: 3, y: 4, z: 0 },
    vectorV: { x: -2, y: 0, z: 4 },
    minK: -2.0,
    maxK: 2.5,
    stepK: 0.25,
    defaultK: 1.5
  }
};

export function listSpaceVectorModels(): readonly SpaceVectorModelSpec[] {
  return [
    SPACE_VECTOR_SPECS['displacement-combination'],
    SPACE_VECTOR_SPECS['unit-velocity-decomposition'],
    SPACE_VECTOR_SPECS['planar-force-resultant'],
    SPACE_VECTOR_SPECS['midpoint-interpolation']
  ];
}

export function getSpaceVectorModelSpec(
  modelId: SpaceVectorModelId
): SpaceVectorModelSpec {
  return SPACE_VECTOR_SPECS[modelId];
}

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return min;
  }
  return Math.min(Math.max(value, min), max);
}

export function vectorNorm3D(vec: Vector3D): number {
  return Math.hypot(vec.x, vec.y, vec.z);
}

export function normalizeVector3D(vec: Vector3D): Vector3D {
  const norm = vectorNorm3D(vec);
  if (norm < 1e-9) {
    return { x: 0, y: 0, z: 0 };
  }
  return {
    x: vec.x / norm,
    y: vec.y / norm,
    z: vec.z / norm
  };
}

export function evaluateSpaceVectorSample(
  modelId: SpaceVectorModelId,
  k: number
): SpaceVectorSampleRow {
  const spec = getSpaceVectorModelSpec(modelId);
  const resultantW: Vector3D = {
    x: spec.vectorU.x + k * spec.vectorV.x,
    y: spec.vectorU.y + k * spec.vectorV.y,
    z: spec.vectorU.z + k * spec.vectorV.z
  };
  const normW = vectorNorm3D(resultantW);
  const unitW = normalizeVector3D(resultantW);

  return {
    k,
    resultantW,
    normW,
    unitW
  };
}

export function evaluateSpaceVectorLab(
  input: SpaceVectorInput
): SpaceVectorResult {
  const spec = getSpaceVectorModelSpec(input.modelId);
  const k = clamp(input.k, spec.minK, spec.maxK);
  const current = evaluateSpaceVectorSample(spec.id, k);

  const scaledV: Vector3D = {
    x: k * spec.vectorV.x,
    y: k * spec.vectorV.y,
    z: k * spec.vectorV.z
  };

  const midpointUV: Vector3D = {
    x: 0.5 * (spec.vectorU.x + spec.vectorV.x),
    y: 0.5 * (spec.vectorU.y + spec.vectorV.y),
    z: 0.5 * (spec.vectorU.z + spec.vectorV.z)
  };

  const normU = vectorNorm3D(spec.vectorU);
  const normV = vectorNorm3D(spec.vectorV);
  const unitU = normalizeVector3D(spec.vectorU);

  const sampleKs = [-1.0, -0.5, 0.0, 0.5, 1.0, 1.5, 2.0];
  const tableRows = sampleKs.map((kVal) =>
    evaluateSpaceVectorSample(spec.id, clamp(kVal, spec.minK, spec.maxK))
  );

  return {
    spec,
    k,
    vectorU: spec.vectorU,
    vectorV: spec.vectorV,
    scaledV,
    resultantW: current.resultantW,
    midpointUV,
    normU,
    normV,
    normW: current.normW,
    unitU,
    unitW: current.unitW,
    tableRows
  };
}
