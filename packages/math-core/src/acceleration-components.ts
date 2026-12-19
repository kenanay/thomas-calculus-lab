import { Vector3D } from './space-vectors';

export type AccelerationModelId =
  | 'twisted-cubic-motion'
  | 'helix-345-centripetal'
  | 'planar-quadratic-circle'
  | 'parabolic-helix-climb';

export interface AccelerationModelSpec {
  readonly id: AccelerationModelId;
  readonly formulaLatex: string;
  readonly decompositionLatex: string;
  readonly minT: number;
  readonly maxT: number;
  readonly stepT: number;
  readonly defaultT: number;
}

export interface AccelerationSampleRow {
  readonly t: number;
  readonly speed: number;
  readonly aTangential: number;
  readonly aNormal: number;
  readonly accelNorm: number;
  readonly curvatureKappa: number;
  readonly torsionTau: number;
}

export interface AccelerationEvaluationInput {
  readonly modelId: AccelerationModelId;
  readonly parameterT: number;
}

export interface AccelerationEvaluationResult {
  readonly modelId: AccelerationModelId;
  readonly formulaLatex: string;
  readonly decompositionLatex: string;
  readonly parameterT: number;
  readonly positionR: Vector3D;
  readonly velocityV: Vector3D;
  readonly accelerationA: Vector3D;
  readonly jerkJ: Vector3D;
  readonly speed: number;
  readonly accelNorm: number;
  readonly aTangential: number;
  readonly aNormal: number;
  readonly tangentialVectorAT: Vector3D;
  readonly normalVectorAN: Vector3D;
  readonly unitTangentT: Vector3D;
  readonly unitNormalN: Vector3D;
  readonly unitBinormalB: Vector3D;
  readonly curvatureKappa: number;
  readonly torsionTau: number;
  readonly binormalLeakageAB: number;
  readonly samples: readonly AccelerationSampleRow[];
}

const ACCELERATION_MODELS: Record<
  AccelerationModelId,
  AccelerationModelSpec
> = {
  'twisted-cubic-motion': {
    id: 'twisted-cubic-motion',
    formulaLatex:
      '\\mathbf{r}(t) = \\left\\langle t,\\; t^2,\\; \\frac{2}{3}t^3 \\right\\rangle, \\quad \\mathbf{v}(t) = \\langle 1,\\; 2t,\\; 2t^2 \\rangle, \\quad \\mathbf{a}(t) = \\langle 0,\\; 2,\\; 4t \\rangle',
    decompositionLatex:
      'a_T(t) = 4t, \\quad a_N(t) = 2, \\quad \\kappa(t) = \\frac{2}{(1+2t^2)^2}, \\quad \\tau(t) = \\frac{2}{(1+2t^2)^2}',
    minT: -2.0,
    maxT: 2.0,
    stepT: 0.25,
    defaultT: 1.0
  },
  'helix-345-centripetal': {
    id: 'helix-345-centripetal',
    formulaLatex:
      '\\mathbf{r}(t) = \\langle 3\\cos t,\\; 3\\sin t,\\; 4t \\rangle, \\quad |\\mathbf{v}(t)| = 5, \\quad \\mathbf{a}(t) = \\langle -3\\cos t,\\; -3\\sin t,\\; 0 \\rangle',
    decompositionLatex:
      'a_T = 0, \\quad a_N = 3, \\quad \\kappa = \\frac{3}{25} = 0.12, \\quad \\tau = \\frac{4}{25} = 0.16',
    minT: 0.0,
    maxT: 4.0,
    stepT: 0.25,
    defaultT: 1.0
  },
  'planar-quadratic-circle': {
    id: 'planar-quadratic-circle',
    formulaLatex:
      '\\mathbf{r}(t) = \\langle \\cos(t^2),\\; \\sin(t^2),\\; 0 \\rangle, \\quad |\\mathbf{v}(t)| = 2t \\quad (t > 0)',
    decompositionLatex:
      'a_T = \\frac{d}{dt}(2t) = 2, \\quad a_N = \\kappa |\\mathbf{v}|^2 = 4t^2, \\quad \\kappa = 1, \\quad \\tau = 0',
    minT: 0.25,
    maxT: 2.25,
    stepT: 0.25,
    defaultT: 1.0
  },
  'parabolic-helix-climb': {
    id: 'parabolic-helix-climb',
    formulaLatex:
      '\\mathbf{r}(t) = \\langle 2\\cos t,\\; 2\\sin t,\\; t^2 \\rangle, \\quad \\mathbf{v}(t) = \\langle -2\\sin t,\\; 2\\cos t,\\; 2t \\rangle',
    decompositionLatex:
      'a_T(t) = \\frac{2t}{\\sqrt{1+t^2}}, \\quad a_N(t) = \\sqrt{\\frac{4(t^2+2)}{t^2+1}}, \\quad \\tau(t) = \\frac{t}{2(t^2+2)}',
    minT: 0.0,
    maxT: 3.0,
    stepT: 0.25,
    defaultT: 1.0
  }
};

export function listAccelerationModels(): readonly AccelerationModelSpec[] {
  return [
    ACCELERATION_MODELS['twisted-cubic-motion'],
    ACCELERATION_MODELS['helix-345-centripetal'],
    ACCELERATION_MODELS['planar-quadratic-circle'],
    ACCELERATION_MODELS['parabolic-helix-climb']
  ];
}

export function getAccelerationModel(
  modelId: AccelerationModelId
): AccelerationModelSpec {
  const spec = ACCELERATION_MODELS[modelId];
  if (!spec) {
    throw new Error(`Unknown acceleration model: ${String(modelId)}`);
  }
  return spec;
}

function cleanZero(val: number): number {
  return Math.abs(val) < 1e-13 ? 0 : val;
}

function norm3(v: Vector3D): number {
  return Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
}

function dot3(u: Vector3D, v: Vector3D): number {
  return cleanZero(u.x * v.x + u.y * v.y + u.z * v.z);
}

function cross3(u: Vector3D, v: Vector3D): Vector3D {
  return {
    x: cleanZero(u.y * v.z - u.z * v.y),
    y: cleanZero(u.z * v.x - u.x * v.z),
    z: cleanZero(u.x * v.y - u.y * v.x)
  };
}

function scale3(v: Vector3D, s: number): Vector3D {
  return {
    x: cleanZero(v.x * s),
    y: cleanZero(v.y * s),
    z: cleanZero(v.z * s)
  };
}

export function evaluateAccelerationTrajectoryPoint(
  modelId: AccelerationModelId,
  tVal: number
): Vector3D {
  if (modelId === 'twisted-cubic-motion') {
    return {
      x: cleanZero(tVal),
      y: cleanZero(tVal * tVal),
      z: cleanZero((2 / 3) * tVal * tVal * tVal)
    };
  }
  if (modelId === 'helix-345-centripetal') {
    return {
      x: cleanZero(3 * Math.cos(tVal)),
      y: cleanZero(3 * Math.sin(tVal)),
      z: cleanZero(4 * tVal)
    };
  }
  if (modelId === 'planar-quadratic-circle') {
    const u = tVal * tVal;
    return {
      x: cleanZero(Math.cos(u)),
      y: cleanZero(Math.sin(u)),
      z: 0
    };
  }
  return {
    x: cleanZero(2 * Math.cos(tVal)),
    y: cleanZero(2 * Math.sin(tVal)),
    z: cleanZero(tVal * tVal)
  };
}

function evaluateKinematicsAt(
  modelId: AccelerationModelId,
  tVal: number
): {
  positionR: Vector3D;
  velocityV: Vector3D;
  accelerationA: Vector3D;
  jerkJ: Vector3D;
} {
  const positionR = evaluateAccelerationTrajectoryPoint(modelId, tVal);

  if (modelId === 'twisted-cubic-motion') {
    return {
      positionR,
      velocityV: {
        x: 1,
        y: cleanZero(2 * tVal),
        z: cleanZero(2 * tVal * tVal)
      },
      accelerationA: {
        x: 0,
        y: 2,
        z: cleanZero(4 * tVal)
      },
      jerkJ: {
        x: 0,
        y: 0,
        z: 4
      }
    };
  }

  if (modelId === 'helix-345-centripetal') {
    const ct = Math.cos(tVal);
    const st = Math.sin(tVal);
    return {
      positionR,
      velocityV: {
        x: cleanZero(-3 * st),
        y: cleanZero(3 * ct),
        z: 4
      },
      accelerationA: {
        x: cleanZero(-3 * ct),
        y: cleanZero(-3 * st),
        z: 0
      },
      jerkJ: {
        x: cleanZero(3 * st),
        y: cleanZero(-3 * ct),
        z: 0
      }
    };
  }

  if (modelId === 'planar-quadratic-circle') {
    const u = tVal * tVal;
    const cu = Math.cos(u);
    const su = Math.sin(u);
    return {
      positionR,
      velocityV: {
        x: cleanZero(-2 * tVal * su),
        y: cleanZero(2 * tVal * cu),
        z: 0
      },
      accelerationA: {
        x: cleanZero(-2 * su - 4 * tVal * tVal * cu),
        y: cleanZero(2 * cu - 4 * tVal * tVal * su),
        z: 0
      },
      jerkJ: {
        x: cleanZero(-12 * tVal * cu + 8 * tVal * tVal * tVal * su),
        y: cleanZero(-12 * tVal * su - 8 * tVal * tVal * tVal * cu),
        z: 0
      }
    };
  }

  const ct = Math.cos(tVal);
  const st = Math.sin(tVal);
  return {
    positionR,
    velocityV: {
      x: cleanZero(-2 * st),
      y: cleanZero(2 * ct),
      z: cleanZero(2 * tVal)
    },
    accelerationA: {
      x: cleanZero(-2 * ct),
      y: cleanZero(-2 * st),
      z: 2
    },
    jerkJ: {
      x: cleanZero(2 * st),
      y: cleanZero(-2 * ct),
      z: 0
    }
  };
}

function computeFrameAndComponents(
  modelId: AccelerationModelId,
  tVal: number
) {
  const { positionR, velocityV, accelerationA, jerkJ } = evaluateKinematicsAt(
    modelId,
    tVal
  );
  const speed = norm3(velocityV);
  const accelNorm = norm3(accelerationA);

  const unitTangentT: Vector3D =
    speed > 1e-12 ? scale3(velocityV, 1 / speed) : { x: 1, y: 0, z: 0 };

  const vCrossA = cross3(velocityV, accelerationA);
  const vCrossANorm = norm3(vCrossA);

  const aTangential = speed > 1e-12 ? cleanZero(dot3(velocityV, accelerationA) / speed) : 0;
  const aNormal = speed > 1e-12 ? cleanZero(vCrossANorm / speed) : 0;

  const unitBinormalB: Vector3D =
    vCrossANorm > 1e-12 ? scale3(vCrossA, 1 / vCrossANorm) : { x: 0, y: 0, z: 1 };
  const unitNormalN: Vector3D =
    vCrossANorm > 1e-12
      ? cross3(unitBinormalB, unitTangentT)
      : { x: -unitTangentT.y, y: unitTangentT.x, z: 0 };

  const tangentialVectorAT = scale3(unitTangentT, aTangential);
  const normalVectorAN = scale3(unitNormalN, aNormal);

  const curvatureKappa =
    speed > 1e-12 ? cleanZero(vCrossANorm / (speed * speed * speed)) : 0;
  const torsionTau =
    vCrossANorm > 1e-12
      ? cleanZero(dot3(vCrossA, jerkJ) / (vCrossANorm * vCrossANorm))
      : 0;
  const binormalLeakageAB = dot3(accelerationA, unitBinormalB);

  return {
    positionR,
    velocityV,
    accelerationA,
    jerkJ,
    speed,
    accelNorm,
    aTangential,
    aNormal,
    tangentialVectorAT,
    normalVectorAN,
    unitTangentT,
    unitNormalN,
    unitBinormalB,
    curvatureKappa,
    torsionTau,
    binormalLeakageAB
  };
}

export function evaluateAccelerationComponents(
  input: AccelerationEvaluationInput
): AccelerationEvaluationResult {
  const spec = getAccelerationModel(input.modelId);
  if (!Number.isFinite(input.parameterT)) {
    throw new Error('Time parameter t must be a finite number.');
  }

  const clampedT = Math.min(spec.maxT, Math.max(spec.minT, input.parameterT));
  const current = computeFrameAndComponents(spec.id, clampedT);

  const sampleFractions = [0, 0.25, 0.5, 0.75, 1.0];
  const samples: AccelerationSampleRow[] = sampleFractions.map((frac) => {
    const tSample = spec.minT + (spec.maxT - spec.minT) * frac;
    const ev = computeFrameAndComponents(spec.id, tSample);
    return {
      t: cleanZero(tSample),
      speed: ev.speed,
      aTangential: ev.aTangential,
      aNormal: ev.aNormal,
      accelNorm: ev.accelNorm,
      curvatureKappa: ev.curvatureKappa,
      torsionTau: ev.torsionTau
    };
  });

  return {
    modelId: spec.id,
    formulaLatex: spec.formulaLatex,
    decompositionLatex: spec.decompositionLatex,
    parameterT: cleanZero(clampedT),
    ...current,
    samples
  };
}
