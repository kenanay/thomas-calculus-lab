import { Vector3D } from './space-vectors';

export type SpaceArcLengthModelId =
  | 'helix-345'
  | 'twisted-cubic-exact'
  | 'conical-exponential-spiral'
  | 'lissajous-3d-ribbon';

export interface SpaceArcLengthModelSpec {
  readonly id: SpaceArcLengthModelId;
  readonly formulaLatex: string;
  readonly integralLatex: string;
  readonly minT: number;
  readonly maxT: number;
  readonly stepT: number;
  readonly defaultT: number;
  readonly defaultSegments: number;
}

export interface PolygonalConvergenceRow {
  readonly segments: number;
  readonly polygonalLength: number;
  readonly exactArcLength: number;
  readonly absoluteError: number;
  readonly relativeAccuracyPct: number;
}

export interface SpaceArcLengthEvaluationInput {
  readonly modelId: SpaceArcLengthModelId;
  readonly parameterT: number;
  readonly polygonSegments: number;
}

export interface SpaceArcLengthEvaluationResult {
  readonly modelId: SpaceArcLengthModelId;
  readonly formulaLatex: string;
  readonly integralLatex: string;
  readonly parameterT: number;
  readonly polygonSegments: number;
  readonly positionR: Vector3D;
  readonly velocityV: Vector3D;
  readonly speedDsDt: number;
  readonly unitTangentT: Vector3D;
  readonly exactArcLength: number;
  readonly polygonalLength: number;
  readonly approximationError: number;
  readonly relativeAccuracyPct: number;
  readonly convergenceRows: readonly PolygonalConvergenceRow[];
}

const SPACE_ARC_MODELS: Record<SpaceArcLengthModelId, SpaceArcLengthModelSpec> =
  {
    'helix-345': {
      id: 'helix-345',
      formulaLatex:
        '\\mathbf{r}(t) = \\langle 3\\cos t,\\; 3\\sin t,\\; 4t \\rangle, \\quad \\frac{ds}{dt} = |\\mathbf{v}(t)| = 5',
      integralLatex:
        's(t) = \\int_0^t 5\\,d\\tau = 5t, \\qquad \\mathbf{r}(s) = \\left\\langle 3\\cos\\tfrac{s}{5},\\; 3\\sin\\tfrac{s}{5},\\; \\tfrac{4}{5}s \\right\\rangle',
      minT: 0.25,
      maxT: 4.0,
      stepT: 0.25,
      defaultT: 1.0,
      defaultSegments: 8
    },
    'twisted-cubic-exact': {
      id: 'twisted-cubic-exact',
      formulaLatex:
        '\\mathbf{r}(t) = \\left\\langle t,\\; t^2,\\; \\frac{2}{3}t^3 \\right\\rangle, \\quad \\frac{ds}{dt} = 1 + 2t^2',
      integralLatex:
        's(t) = \\int_0^t (1 + 2\\tau^2)\\,d\\tau = t + \\frac{2}{3}t^3',
      minT: 0.25,
      maxT: 3.0,
      stepT: 0.25,
      defaultT: 1.0,
      defaultSegments: 8
    },
    'conical-exponential-spiral': {
      id: 'conical-exponential-spiral',
      formulaLatex:
        '\\mathbf{r}(t) = \\langle e^t\\cos t,\\; e^t\\sin t,\\; e^t \\rangle, \\quad \\frac{ds}{dt} = \\sqrt{3}\\,e^t',
      integralLatex:
        's(t) = \\int_0^t \\sqrt{3}\\,e^\\tau\\,d\\tau = \\sqrt{3}(e^t - 1)',
      minT: 0.25,
      maxT: 2.0,
      stepT: 0.25,
      defaultT: 1.0,
      defaultSegments: 8
    },
    'lissajous-3d-ribbon': {
      id: 'lissajous-3d-ribbon',
      formulaLatex:
        '\\mathbf{r}(t) = \\langle 2\\cos t,\\; 2\\sin t,\\; \\sin(2t) \\rangle, \\quad |\\mathbf{v}(t)| = \\sqrt{4 + 4\\cos^2(2t)}',
      integralLatex:
        'L = \\int_0^t \\sqrt{4 + 4\\cos^2(2\\tau)}\\,d\\tau \\approx \\sum_{k=1}^n |\\mathbf{r}(t_k) - \\mathbf{r}(t_{k-1})|',
      minT: 0.25,
      maxT: 4.0,
      stepT: 0.25,
      defaultT: 1.0,
      defaultSegments: 8
    }
  };

export function listSpaceArcLengthModels(): readonly SpaceArcLengthModelSpec[] {
  return [
    SPACE_ARC_MODELS['helix-345'],
    SPACE_ARC_MODELS['twisted-cubic-exact'],
    SPACE_ARC_MODELS['conical-exponential-spiral'],
    SPACE_ARC_MODELS['lissajous-3d-ribbon']
  ];
}

export function getSpaceArcLengthModel(
  modelId: SpaceArcLengthModelId
): SpaceArcLengthModelSpec {
  const spec = SPACE_ARC_MODELS[modelId];
  if (!spec) {
    throw new Error(`Unknown space arc length model: ${String(modelId)}`);
  }
  return spec;
}

function cleanZero(val: number): number {
  return Math.abs(val) < 1e-13 ? 0 : val;
}

function norm3(v: Vector3D): number {
  return Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
}

export function evaluateSpaceCurvePosition(
  modelId: SpaceArcLengthModelId,
  tVal: number
): Vector3D {
  if (modelId === 'helix-345') {
    return {
      x: cleanZero(3 * Math.cos(tVal)),
      y: cleanZero(3 * Math.sin(tVal)),
      z: cleanZero(4 * tVal)
    };
  }
  if (modelId === 'twisted-cubic-exact') {
    return {
      x: cleanZero(tVal),
      y: cleanZero(tVal * tVal),
      z: cleanZero((2 / 3) * tVal * tVal * tVal)
    };
  }
  if (modelId === 'conical-exponential-spiral') {
    const e = Math.exp(tVal);
    return {
      x: cleanZero(e * Math.cos(tVal)),
      y: cleanZero(e * Math.sin(tVal)),
      z: cleanZero(e)
    };
  }
  return {
    x: cleanZero(2 * Math.cos(tVal)),
    y: cleanZero(2 * Math.sin(tVal)),
    z: cleanZero(Math.sin(2 * tVal))
  };
}

function evaluateSpaceCurveVelocity(
  modelId: SpaceArcLengthModelId,
  tVal: number
): Vector3D {
  if (modelId === 'helix-345') {
    return {
      x: cleanZero(-3 * Math.sin(tVal)),
      y: cleanZero(3 * Math.cos(tVal)),
      z: 4
    };
  }
  if (modelId === 'twisted-cubic-exact') {
    return {
      x: 1,
      y: cleanZero(2 * tVal),
      z: cleanZero(2 * tVal * tVal)
    };
  }
  if (modelId === 'conical-exponential-spiral') {
    const e = Math.exp(tVal);
    return {
      x: cleanZero(e * (Math.cos(tVal) - Math.sin(tVal))),
      y: cleanZero(e * (Math.sin(tVal) + Math.cos(tVal))),
      z: cleanZero(e)
    };
  }
  return {
    x: cleanZero(-2 * Math.sin(tVal)),
    y: cleanZero(2 * Math.cos(tVal)),
    z: cleanZero(2 * Math.cos(2 * tVal))
  };
}

function computeReferenceArcLength(
  modelId: SpaceArcLengthModelId,
  tVal: number
): number {
  if (modelId === 'helix-345') {
    return 5 * tVal;
  }
  if (modelId === 'twisted-cubic-exact') {
    return tVal + (2 / 3) * tVal * tVal * tVal;
  }
  if (modelId === 'conical-exponential-spiral') {
    return Math.sqrt(3) * (Math.exp(tVal) - 1);
  }

  // Composite Simpson's rule (256 subintervals) for the non-elementary integral
  const panels = 256;
  const h = tVal / panels;
  let sum =
    norm3(evaluateSpaceCurveVelocity(modelId, 0)) +
    norm3(evaluateSpaceCurveVelocity(modelId, tVal));
  for (let i = 1; i < panels; i++) {
    const tau = i * h;
    const w = i % 2 === 0 ? 2 : 4;
    sum += w * norm3(evaluateSpaceCurveVelocity(modelId, tau));
  }
  return (h / 3) * sum;
}

function computePolygonalChordLength(
  modelId: SpaceArcLengthModelId,
  tVal: number,
  segments: number
): number {
  let total = 0;
  let prev = evaluateSpaceCurvePosition(modelId, 0);
  for (let k = 1; k <= segments; k++) {
    const tk = (tVal * k) / segments;
    const curr = evaluateSpaceCurvePosition(modelId, tk);
    total += norm3({
      x: curr.x - prev.x,
      y: curr.y - prev.y,
      z: curr.z - prev.z
    });
    prev = curr;
  }
  return cleanZero(total);
}

export function evaluateSpaceArcLength(
  input: SpaceArcLengthEvaluationInput
): SpaceArcLengthEvaluationResult {
  const spec = getSpaceArcLengthModel(input.modelId);
  if (!Number.isFinite(input.parameterT)) {
    throw new Error('Time parameter t must be a finite number.');
  }
  if (!Number.isFinite(input.polygonSegments)) {
    throw new Error('Polygon segment count must be a finite number.');
  }

  const clampedT = Math.min(spec.maxT, Math.max(spec.minT, input.parameterT));
  const clampedSegments = Math.min(
    64,
    Math.max(2, Math.round(input.polygonSegments))
  );

  const positionR = evaluateSpaceCurvePosition(spec.id, clampedT);
  const velocityV = evaluateSpaceCurveVelocity(spec.id, clampedT);
  const speedDsDt = norm3(velocityV);
  const unitTangentT: Vector3D =
    speedDsDt > 1e-12
      ? {
          x: cleanZero(velocityV.x / speedDsDt),
          y: cleanZero(velocityV.y / speedDsDt),
          z: cleanZero(velocityV.z / speedDsDt)
        }
      : { x: 1, y: 0, z: 0 };

  const exactArcLength = computeReferenceArcLength(spec.id, clampedT);
  const polygonalLength = computePolygonalChordLength(
    spec.id,
    clampedT,
    clampedSegments
  );
  const approximationError = cleanZero(Math.abs(exactArcLength - polygonalLength));
  const relativeAccuracyPct =
    exactArcLength > 1e-12 ? (polygonalLength / exactArcLength) * 100 : 100;

  const convergenceRows = [2, 4, 8, 16, 32].map((seg) => {
    const poly = computePolygonalChordLength(spec.id, clampedT, seg);
    const err = cleanZero(Math.abs(exactArcLength - poly));
    const acc = exactArcLength > 1e-12 ? (poly / exactArcLength) * 100 : 100;
    return {
      segments: seg,
      polygonalLength: poly,
      exactArcLength,
      absoluteError: err,
      relativeAccuracyPct: acc
    };
  });

  return {
    modelId: spec.id,
    formulaLatex: spec.formulaLatex,
    integralLatex: spec.integralLatex,
    parameterT: cleanZero(clampedT),
    polygonSegments: clampedSegments,
    positionR,
    velocityV,
    speedDsDt,
    unitTangentT,
    exactArcLength,
    polygonalLength,
    approximationError,
    relativeAccuracyPct,
    convergenceRows
  };
}
