import { Vector3D } from './space-vectors';

export type SpaceCurveModelId =
  | 'circular-helix'
  | 'twisted-cubic-trajectory'
  | 'viviani-glider-curve'
  | 'spherical-constant-length';

export interface SpaceCurveModelSpec {
  readonly id: SpaceCurveModelId;
  readonly formulaLatex: string;
  readonly derivativeLatex: string;
  readonly minT: number;
  readonly maxT: number;
  readonly stepT: number;
  readonly defaultT: number;
}

export interface SpaceCurveSampleRow {
  readonly t: number;
  readonly positionR: Vector3D;
  readonly velocityV: Vector3D;
  readonly speed: number;
  readonly unitTangentT: Vector3D;
  readonly accelerationA: Vector3D;
  readonly accelerationNorm: number;
  readonly dotRV: number;
  readonly dotVA: number;
}

export interface SpaceCurveEvaluationInput {
  readonly modelId: SpaceCurveModelId;
  readonly parameterT: number;
}

export interface SpaceCurveEvaluationResult {
  readonly modelId: SpaceCurveModelId;
  readonly formulaLatex: string;
  readonly derivativeLatex: string;
  readonly parameterT: number;
  readonly positionR: Vector3D;
  readonly positionNorm: number;
  readonly velocityV: Vector3D;
  readonly speed: number;
  readonly unitTangentT: Vector3D;
  readonly accelerationA: Vector3D;
  readonly accelerationNorm: number;
  readonly dotRV: number;
  readonly dotVA: number;
  readonly samples: readonly SpaceCurveSampleRow[];
}

const SPACE_CURVE_MODELS: Record<SpaceCurveModelId, SpaceCurveModelSpec> = {
  'circular-helix': {
    id: 'circular-helix',
    formulaLatex:
      '\\mathbf{r}(t) = \\langle 2\\cos t,\\; 2\\sin t,\\; 1.5t \\rangle, \\quad \\mathbf{v}(t) = \\langle -2\\sin t,\\; 2\\cos t,\\; 1.5 \\rangle',
    derivativeLatex:
      '|\\mathbf{v}(t)| = \\sqrt{4 + 2.25} = 2.50, \\quad \\mathbf{T}(t) = \\frac{\\mathbf{v}(t)}{2.50}, \\quad \\mathbf{a}(t) = \\langle -2\\cos t,\\; -2\\sin t,\\; 0 \\rangle',
    minT: 0.0,
    maxT: 4.0,
    stepT: 0.25,
    defaultT: 1.0
  },
  'twisted-cubic-trajectory': {
    id: 'twisted-cubic-trajectory',
    formulaLatex:
      '\\mathbf{r}(t) = \\left\\langle t,\\; t^2,\\; \\frac{2}{3}t^3 \\right\\rangle, \\quad \\mathbf{v}(t) = \\langle 1,\\; 2t,\\; 2t^2 \\rangle',
    derivativeLatex:
      '|\\mathbf{v}(t)| = 1 + 2t^2, \\quad \\mathbf{T}(1) = \\left\\langle \\frac{1}{3},\\; \\frac{2}{3},\\; \\frac{2}{3} \\right\\rangle, \\quad \\mathbf{a}(t) = \\langle 0,\\; 2,\\; 4t \\rangle',
    minT: 0.0,
    maxT: 4.0,
    stepT: 0.25,
    defaultT: 1.0
  },
  'viviani-glider-curve': {
    id: 'viviani-glider-curve',
    formulaLatex:
      '\\mathbf{r}(t) = \\langle 2\\cos t,\\; 2\\sin t,\\; 0.5t^2 \\rangle, \\quad \\mathbf{v}(t) = \\langle -2\\sin t,\\; 2\\cos t,\\; t \\rangle',
    derivativeLatex:
      '|\\mathbf{v}(t)| = \\sqrt{4 + t^2}, \\quad \\mathbf{a}(t) = \\langle -2\\cos t,\\; -2\\sin t,\\; 1 \\rangle, \\quad \\mathbf{v}(t)\\cdot\\mathbf{a}(t) = t',
    minT: 0.0,
    maxT: 4.0,
    stepT: 0.25,
    defaultT: 1.0
  },
  'spherical-constant-length': {
    id: 'spherical-constant-length',
    formulaLatex:
      '\\mathbf{r}(t) = \\langle 1.8\\cos t,\\; 2.4\\cos t,\\; 3\\sin t \\rangle, \\quad |\\mathbf{r}(t)| = 3',
    derivativeLatex:
      '\\mathbf{r}(t)\\cdot\\mathbf{v}(t) = 0, \\quad |\\mathbf{v}(t)| = 3, \\quad \\mathbf{a}(t) = -\\mathbf{r}(t)',
    minT: 0.0,
    maxT: 4.0,
    stepT: 0.25,
    defaultT: 1.0
  }
};

export function listSpaceCurveModels(): readonly SpaceCurveModelSpec[] {
  return [
    SPACE_CURVE_MODELS['circular-helix'],
    SPACE_CURVE_MODELS['twisted-cubic-trajectory'],
    SPACE_CURVE_MODELS['viviani-glider-curve'],
    SPACE_CURVE_MODELS['spherical-constant-length']
  ];
}

export function getSpaceCurveModel(
  modelId: SpaceCurveModelId
): SpaceCurveModelSpec {
  const spec = SPACE_CURVE_MODELS[modelId];
  if (!spec) {
    throw new Error(`Unknown space curve model: ${String(modelId)}`);
  }
  return spec;
}

function cleanZero(val: number): number {
  return Math.abs(val) < 1e-14 ? 0 : val;
}

function norm3(v: Vector3D): number {
  return Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
}

function dot3(u: Vector3D, v: Vector3D): number {
  return cleanZero(u.x * v.x + u.y * v.y + u.z * v.z);
}

function computeSpaceCurveRow(
  modelId: SpaceCurveModelId,
  tVal: number
): SpaceCurveSampleRow {
  let positionR: Vector3D;
  let velocityV: Vector3D;
  let accelerationA: Vector3D;

  if (modelId === 'circular-helix') {
    positionR = {
      x: cleanZero(2 * Math.cos(tVal)),
      y: cleanZero(2 * Math.sin(tVal)),
      z: cleanZero(1.5 * tVal)
    };
    velocityV = {
      x: cleanZero(-2 * Math.sin(tVal)),
      y: cleanZero(2 * Math.cos(tVal)),
      z: 1.5
    };
    accelerationA = {
      x: cleanZero(-2 * Math.cos(tVal)),
      y: cleanZero(-2 * Math.sin(tVal)),
      z: 0
    };
  } else if (modelId === 'twisted-cubic-trajectory') {
    positionR = {
      x: cleanZero(tVal),
      y: cleanZero(tVal * tVal),
      z: cleanZero((2 / 3) * tVal * tVal * tVal)
    };
    velocityV = {
      x: 1,
      y: cleanZero(2 * tVal),
      z: cleanZero(2 * tVal * tVal)
    };
    accelerationA = {
      x: 0,
      y: 2,
      z: cleanZero(4 * tVal)
    };
  } else if (modelId === 'viviani-glider-curve') {
    positionR = {
      x: cleanZero(2 * Math.cos(tVal)),
      y: cleanZero(2 * Math.sin(tVal)),
      z: cleanZero(0.5 * tVal * tVal)
    };
    velocityV = {
      x: cleanZero(-2 * Math.sin(tVal)),
      y: cleanZero(2 * Math.cos(tVal)),
      z: cleanZero(tVal)
    };
    accelerationA = {
      x: cleanZero(-2 * Math.cos(tVal)),
      y: cleanZero(-2 * Math.sin(tVal)),
      z: 1
    };
  } else {
    positionR = {
      x: cleanZero(1.8 * Math.cos(tVal)),
      y: cleanZero(2.4 * Math.cos(tVal)),
      z: cleanZero(3 * Math.sin(tVal))
    };
    velocityV = {
      x: cleanZero(-1.8 * Math.sin(tVal)),
      y: cleanZero(-2.4 * Math.sin(tVal)),
      z: cleanZero(3 * Math.cos(tVal))
    };
    accelerationA = {
      x: cleanZero(-1.8 * Math.cos(tVal)),
      y: cleanZero(-2.4 * Math.cos(tVal)),
      z: cleanZero(-3 * Math.sin(tVal))
    };
  }

  const speed = norm3(velocityV);
  const unitTangentT: Vector3D =
    speed > 1e-12
      ? {
          x: cleanZero(velocityV.x / speed),
          y: cleanZero(velocityV.y / speed),
          z: cleanZero(velocityV.z / speed)
        }
      : { x: 1, y: 0, z: 0 };

  const accelerationNorm = norm3(accelerationA);
  const dotRV = dot3(positionR, velocityV);
  const dotVA = dot3(velocityV, accelerationA);

  return {
    t: cleanZero(tVal),
    positionR,
    velocityV,
    speed,
    unitTangentT,
    accelerationA,
    accelerationNorm,
    dotRV,
    dotVA
  };
}

export function evaluateSpaceCurve(
  input: SpaceCurveEvaluationInput
): SpaceCurveEvaluationResult {
  const spec = getSpaceCurveModel(input.modelId);
  if (!Number.isFinite(input.parameterT)) {
    throw new Error('Time parameter t must be a finite number.');
  }

  const clampedT = Math.min(
    spec.maxT,
    Math.max(spec.minT, input.parameterT)
  );
  const currentRow = computeSpaceCurveRow(spec.id, clampedT);
  const positionNorm = norm3(currentRow.positionR);

  const sampleTs = [0.0, 0.5, 1.0, 2.0, 3.0];
  const samples = sampleTs.map((tVal) => computeSpaceCurveRow(spec.id, tVal));

  return {
    modelId: spec.id,
    formulaLatex: spec.formulaLatex,
    derivativeLatex: spec.derivativeLatex,
    parameterT: clampedT,
    positionR: currentRow.positionR,
    positionNorm,
    velocityV: currentRow.velocityV,
    speed: currentRow.speed,
    unitTangentT: currentRow.unitTangentT,
    accelerationA: currentRow.accelerationA,
    accelerationNorm: currentRow.accelerationNorm,
    dotRV: currentRow.dotRV,
    dotVA: currentRow.dotVA,
    samples
  };
}
