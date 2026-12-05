import type { Vector3D } from './space-vectors';

export type DotProductModelId =
  | 'angle-projection-3d'
  | 'orthogonal-decomposition'
  | 'orthogonal-test-plane'
  | 'mechanical-work-transfer';

export type DotProductAngleRegime = 'acute' | 'orthogonal' | 'obtuse';

export interface DotProductModelSpec {
  readonly id: DotProductModelId;
  readonly formulaLatex: string;
  readonly projectionLatex: string;
  readonly baseUX: number;
  readonly baseUY: number;
  readonly vectorV: Vector3D;
  readonly minT: number;
  readonly maxT: number;
  readonly stepT: number;
  readonly defaultT: number;
}

export interface DotProductInput {
  readonly modelId: DotProductModelId;
  readonly t: number;
}

export interface DotProductSampleRow {
  readonly t: number;
  readonly vectorU: Vector3D;
  readonly dotProduct: number;
  readonly cosineTheta: number;
  readonly angleDegrees: number;
  readonly scalarComp: number;
  readonly projectionP: Vector3D;
}

export interface DotProductResult {
  readonly spec: DotProductModelSpec;
  readonly t: number;
  readonly vectorU: Vector3D;
  readonly vectorV: Vector3D;
  readonly normU: number;
  readonly normV: number;
  readonly dotProduct: number;
  readonly cosineTheta: number;
  readonly angleRadians: number;
  readonly angleDegrees: number;
  readonly angleRegime: DotProductAngleRegime;
  readonly scalarComp: number;
  readonly projectionP: Vector3D;
  readonly orthogonalN: Vector3D;
  readonly normN: number;
  readonly samples: readonly DotProductSampleRow[];
}

const DOT_PRODUCT_MODELS: Record<DotProductModelId, DotProductModelSpec> = {
  'angle-projection-3d': {
    id: 'angle-projection-3d',
    formulaLatex:
      '\\mathbf{u}(t) = \\langle 1, -2, t \\rangle, \\quad \\mathbf{v} = \\langle 3, 0, 4 \\rangle, \\quad \\mathbf{u}\\cdot\\mathbf{v} = 3 + 4t',
    projectionLatex:
      '\\theta = \\arccos\\!\\left(\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{|\\mathbf{u}|\\,|\\mathbf{v}|}\\right), \\quad \\text{proj}_{\\mathbf{v}}\\mathbf{u} = \\left(\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{|\\mathbf{v}|^2}\\right)\\mathbf{v}',
    baseUX: 1,
    baseUY: -2,
    vectorV: { x: 3, y: 0, z: 4 },
    minT: -4.0,
    maxT: 4.0,
    stepT: 0.5,
    defaultT: 2.0
  },
  'orthogonal-decomposition': {
    id: 'orthogonal-decomposition',
    formulaLatex:
      '\\mathbf{u}(t) = \\langle 6, 3, t \\rangle, \\quad \\mathbf{v} = \\langle 1, -2, -2 \\rangle, \\quad \\mathbf{u} = \\text{proj}_{\\mathbf{v}}\\mathbf{u} + \\mathbf{n}',
    projectionLatex:
      '\\mathbf{p} = \\text{proj}_{\\mathbf{v}}\\mathbf{u} = \\frac{-2t}{9}\\langle 1, -2, -2 \\rangle, \\quad \\mathbf{n} = \\mathbf{u} - \\mathbf{p} \\;(\\mathbf{p}\\perp\\mathbf{n})',
    baseUX: 6,
    baseUY: 3,
    vectorV: { x: 1, y: -2, z: -2 },
    minT: -4.0,
    maxT: 4.0,
    stepT: 0.5,
    defaultT: 2.0
  },
  'orthogonal-test-plane': {
    id: 'orthogonal-test-plane',
    formulaLatex:
      '\\mathbf{u}(t) = \\langle 3, 2, t \\rangle, \\quad \\mathbf{v} = \\langle 2, 1, -4 \\rangle, \\quad \\mathbf{u}\\cdot\\mathbf{v} = 8 - 4t',
    projectionLatex:
      '\\mathbf{u} \\perp \\mathbf{v} \\iff \\mathbf{u}\\cdot\\mathbf{v} = 0 \\iff t = 2 \\;(\\theta = 90^\\circ)',
    baseUX: 3,
    baseUY: 2,
    vectorV: { x: 2, y: 1, z: -4 },
    minT: -4.0,
    maxT: 4.0,
    stepT: 0.5,
    defaultT: 2.0
  },
  'mechanical-work-transfer': {
    id: 'mechanical-work-transfer',
    formulaLatex:
      '\\mathbf{F}(t) = \\langle 5, 4, t \\rangle\\text{ N}, \\quad \\overrightarrow{PQ} = \\langle 4, 0, 3 \\rangle\\text{ m}, \\quad W = \\mathbf{F}\\cdot\\overrightarrow{PQ} = 20 + 3t',
    projectionLatex:
      'W = (|\\mathbf{F}|\\cos\\theta)\\,|\\overrightarrow{PQ}| = \\text{comp}_{\\overrightarrow{PQ}}\\mathbf{F} \\cdot |\\overrightarrow{PQ}|',
    baseUX: 5,
    baseUY: 4,
    vectorV: { x: 4, y: 0, z: 3 },
    minT: -4.0,
    maxT: 4.0,
    stepT: 0.5,
    defaultT: 2.0
  }
};

export function listDotProductModels(): readonly DotProductModelSpec[] {
  return [
    DOT_PRODUCT_MODELS['angle-projection-3d'],
    DOT_PRODUCT_MODELS['orthogonal-decomposition'],
    DOT_PRODUCT_MODELS['orthogonal-test-plane'],
    DOT_PRODUCT_MODELS['mechanical-work-transfer']
  ];
}

export function getDotProductModel(
  modelId: DotProductModelId
): DotProductModelSpec {
  const spec = DOT_PRODUCT_MODELS[modelId];
  if (!spec) {
    throw new Error(`Unknown dot product model: ${String(modelId)}`);
  }
  return spec;
}

function norm3(v: Vector3D): number {
  return Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
}

function dot3(u: Vector3D, v: Vector3D): number {
  return u.x * v.x + u.y * v.y + u.z * v.z;
}

function classifyAngleRegime(dotProduct: number): DotProductAngleRegime {
  if (Math.abs(dotProduct) <= 1e-9) {
    return 'orthogonal';
  }
  return dotProduct > 0 ? 'acute' : 'obtuse';
}

function computeRowForT(
  spec: DotProductModelSpec,
  tVal: number
): DotProductSampleRow {
  const vectorU: Vector3D = {
    x: spec.baseUX,
    y: spec.baseUY,
    z: tVal
  };
  const v = spec.vectorV;
  const nU = norm3(vectorU);
  const nV = norm3(v);
  const dot = dot3(vectorU, v);
  const rawCos = nU > 1e-12 && nV > 1e-12 ? dot / (nU * nV) : 0;
  const cosineTheta = Math.min(Math.max(rawCos, -1), 1);
  const angleRadians = Math.acos(cosineTheta);
  const angleDegrees = (angleRadians * 180) / Math.PI;
  const scalarComp = nV > 1e-12 ? dot / nV : 0;
  const scaleP = nV > 1e-12 ? dot / (nV * nV) : 0;
  const projectionP: Vector3D = {
    x: scaleP * v.x,
    y: scaleP * v.y,
    z: scaleP * v.z
  };

  return {
    t: tVal,
    vectorU,
    dotProduct: dot,
    cosineTheta,
    angleDegrees,
    scalarComp,
    projectionP
  };
}

export function evaluateDotProduct(input: DotProductInput): DotProductResult {
  const spec = getDotProductModel(input.modelId);
  if (!Number.isFinite(input.t)) {
    throw new Error('Component parameter t must be a finite number.');
  }

  const clampedT = Math.min(Math.max(input.t, spec.minT), spec.maxT);
  const activeRow = computeRowForT(spec, clampedT);
  const normU = norm3(activeRow.vectorU);
  const normV = norm3(spec.vectorV);
  const angleRadians = Math.acos(activeRow.cosineTheta);
  const angleRegime = classifyAngleRegime(activeRow.dotProduct);
  const orthogonalN: Vector3D = {
    x: activeRow.vectorU.x - activeRow.projectionP.x,
    y: activeRow.vectorU.y - activeRow.projectionP.y,
    z: activeRow.vectorU.z - activeRow.projectionP.z
  };
  const normN = norm3(orthogonalN);

  const sampleTs = [-2.0, 0.0, 1.0, 2.0, 4.0];
  const samples = sampleTs.map((val) => computeRowForT(spec, val));

  return {
    spec,
    t: clampedT,
    vectorU: activeRow.vectorU,
    vectorV: spec.vectorV,
    normU,
    normV,
    dotProduct: activeRow.dotProduct,
    cosineTheta: activeRow.cosineTheta,
    angleRadians,
    angleDegrees: activeRow.angleDegrees,
    angleRegime,
    scalarComp: activeRow.scalarComp,
    projectionP: activeRow.projectionP,
    orthogonalN,
    normN,
    samples
  };
}
