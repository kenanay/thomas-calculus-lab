import type { Vector3D } from './space-vectors';

export type CrossProductModelId =
  | 'surface-normal-area'
  | 'plane-unit-normal'
  | 'mechanical-torque'
  | 'parallelepiped-box-volume';

export interface CrossProductModelSpec {
  readonly id: CrossProductModelId;
  readonly formulaLatex: string;
  readonly boxLatex: string;
  readonly baseUX: number;
  readonly baseUY: number;
  readonly vectorV: Vector3D;
  readonly vectorW: Vector3D;
  readonly minT: number;
  readonly maxT: number;
  readonly stepT: number;
  readonly defaultT: number;
}

export interface CrossProductInput {
  readonly modelId: CrossProductModelId;
  readonly t: number;
}

export interface CrossProductSampleRow {
  readonly t: number;
  readonly vectorU: Vector3D;
  readonly crossUV: Vector3D;
  readonly parallelogramArea: number;
  readonly triangleArea: number;
  readonly boxVolume: number;
}

export interface CrossProductResult {
  readonly spec: CrossProductModelSpec;
  readonly t: number;
  readonly vectorU: Vector3D;
  readonly vectorV: Vector3D;
  readonly vectorW: Vector3D;
  readonly normU: number;
  readonly normV: number;
  readonly crossUV: Vector3D;
  readonly parallelogramArea: number;
  readonly triangleArea: number;
  readonly unitNormal: Vector3D;
  readonly sineTheta: number;
  readonly signedBoxProduct: number;
  readonly boxVolume: number;
  readonly samples: readonly CrossProductSampleRow[];
}

const CROSS_PRODUCT_MODELS: Record<CrossProductModelId, CrossProductModelSpec> =
  {
    'surface-normal-area': {
      id: 'surface-normal-area',
      formulaLatex:
        '\\mathbf{u}(t) = \\langle 2, 1, t \\rangle, \\quad \\mathbf{v} = \\langle -4, 3, 1 \\rangle, \\quad \\mathbf{u}\\times\\mathbf{v} = \\langle 1-3t,\\; -2-4t,\\; 10 \\rangle',
      boxLatex:
        'A_{\\text{para}} = |\\mathbf{u}\\times\\mathbf{v}|, \\quad A_{\\triangle} = \\frac{1}{2}|\\mathbf{u}\\times\\mathbf{v}|, \\quad \\mathbf{w} = \\langle 1, 2, 3 \\rangle',
      baseUX: 2,
      baseUY: 1,
      vectorV: { x: -4, y: 3, z: 1 },
      vectorW: { x: 1, y: 2, z: 3 },
      minT: -3.0,
      maxT: 4.0,
      stepT: 0.5,
      defaultT: 1.0
    },
    'plane-unit-normal': {
      id: 'plane-unit-normal',
      formulaLatex:
        '\\overrightarrow{PQ}(t) = \\langle 1, 2, t \\rangle, \\quad \\overrightarrow{PR} = \\langle -2, 2, -2 \\rangle, \\quad \\hat{\\mathbf{n}} = \\frac{\\mathbf{u}\\times\\mathbf{v}}{|\\mathbf{u}\\times\\mathbf{v}|}',
      boxLatex:
        '\\mathbf{u}(1)\\times\\mathbf{v} = \\langle -6, 0, 6 \\rangle, \\quad |\\mathbf{u}\\times\\mathbf{v}| = 6\\sqrt{2}, \\quad A_{\\triangle} = 3\\sqrt{2}',
      baseUX: 1,
      baseUY: 2,
      vectorV: { x: -2, y: 2, z: -2 },
      vectorW: { x: 1, y: 1, z: 2 },
      minT: -3.0,
      maxT: 4.0,
      stepT: 0.5,
      defaultT: 1.0
    },
    'mechanical-torque': {
      id: 'mechanical-torque',
      formulaLatex:
        '\\mathbf{r}(t) = \\langle 3, 0, t \\rangle\\text{ m}, \\quad \\mathbf{F} = \\langle 0, 4, 2 \\rangle\\text{ N}, \\quad \\boldsymbol{\\tau} = \\mathbf{r}\\times\\mathbf{F} = \\langle -4t,\\; -6,\\; 12 \\rangle',
      boxLatex:
        '|\\boldsymbol{\\tau}(1)| = \\sqrt{(-4)^2 + (-6)^2 + 12^2} = 14\\text{ N}\\cdot\\text{m}, \\quad \\hat{\\mathbf{n}} = \\langle -\\tfrac{2}{7}, -\\tfrac{3}{7}, \\tfrac{6}{7} \\rangle',
      baseUX: 3,
      baseUY: 0,
      vectorV: { x: 0, y: 4, z: 2 },
      vectorW: { x: 1, y: -1, z: 2 },
      minT: -3.0,
      maxT: 4.0,
      stepT: 0.5,
      defaultT: 1.0
    },
    'parallelepiped-box-volume': {
      id: 'parallelepiped-box-volume',
      formulaLatex:
        '\\mathbf{u}(t) = \\langle 1, 2, t \\rangle, \\quad \\mathbf{v} = \\langle -2, 0, -3 \\rangle, \\quad \\mathbf{w} = \\langle 0, 7, 4 \\rangle',
      boxLatex:
        'V_{\\text{box}} = |(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{w}| = |7(3+2t) + 16| = |23 + 14t|',
      baseUX: 1,
      baseUY: 2,
      vectorV: { x: -2, y: 0, z: -3 },
      vectorW: { x: 0, y: 7, z: 4 },
      minT: -3.0,
      maxT: 4.0,
      stepT: 0.5,
      defaultT: 1.0
    }
  };

export function listCrossProductModels(): readonly CrossProductModelSpec[] {
  return [
    CROSS_PRODUCT_MODELS['surface-normal-area'],
    CROSS_PRODUCT_MODELS['plane-unit-normal'],
    CROSS_PRODUCT_MODELS['mechanical-torque'],
    CROSS_PRODUCT_MODELS['parallelepiped-box-volume']
  ];
}

export function getCrossProductModel(
  modelId: CrossProductModelId
): CrossProductModelSpec {
  const spec = CROSS_PRODUCT_MODELS[modelId];
  if (!spec) {
    throw new Error(`Unknown cross product model: ${String(modelId)}`);
  }
  return spec;
}

function norm3(v: Vector3D): number {
  return Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
}

function dot3(u: Vector3D, v: Vector3D): number {
  return u.x * v.x + u.y * v.y + u.z * v.z;
}

function cleanZero(val: number): number {
  return Object.is(val, -0) ? 0 : val;
}

function cross3(u: Vector3D, v: Vector3D): Vector3D {
  return {
    x: cleanZero(u.y * v.z - u.z * v.y),
    y: cleanZero(u.z * v.x - u.x * v.z),
    z: cleanZero(u.x * v.y - u.y * v.x)
  };
}

function computeRowForT(
  spec: CrossProductModelSpec,
  tVal: number
): CrossProductSampleRow {
  const vectorU: Vector3D = {
    x: spec.baseUX,
    y: spec.baseUY,
    z: tVal
  };
  const crossUV = cross3(vectorU, spec.vectorV);
  const parallelogramArea = norm3(crossUV);
  const triangleArea = 0.5 * parallelogramArea;
  const signedBox = dot3(crossUV, spec.vectorW);
  const boxVolume = Math.abs(signedBox);

  return {
    t: tVal,
    vectorU,
    crossUV,
    parallelogramArea,
    triangleArea,
    boxVolume
  };
}

export function evaluateCrossProduct(
  input: CrossProductInput
): CrossProductResult {
  const spec = getCrossProductModel(input.modelId);
  if (!Number.isFinite(input.t)) {
    throw new Error('Component parameter t must be a finite number.');
  }

  const clampedT = Math.min(Math.max(input.t, spec.minT), spec.maxT);
  const activeRow = computeRowForT(spec, clampedT);
  const normU = norm3(activeRow.vectorU);
  const normV = norm3(spec.vectorV);
  const area = activeRow.parallelogramArea;
  const unitNormal: Vector3D =
    area > 1e-12
      ? {
          x: activeRow.crossUV.x / area,
          y: activeRow.crossUV.y / area,
          z: activeRow.crossUV.z / area
        }
      : { x: 0, y: 0, z: 0 };

  const sineTheta =
    normU > 1e-12 && normV > 1e-12
      ? Math.min(Math.max(area / (normU * normV), 0), 1)
      : 0;
  const signedBoxProduct = dot3(activeRow.crossUV, spec.vectorW);

  const sampleTs = [-2.0, -0.5, 1.0, 2.5, 4.0];
  const samples = sampleTs.map((val) => computeRowForT(spec, val));

  return {
    spec,
    t: clampedT,
    vectorU: activeRow.vectorU,
    vectorV: spec.vectorV,
    vectorW: spec.vectorW,
    normU,
    normV,
    crossUV: activeRow.crossUV,
    parallelogramArea: area,
    triangleArea: activeRow.triangleArea,
    unitNormal,
    sineTheta,
    signedBoxProduct,
    boxVolume: activeRow.boxVolume,
    samples
  };
}
