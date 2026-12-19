export type PolarKinematicsModelId =
  | 'archimedean-radar-spiral'
  | 'logarithmic-drone-tracker'
  | 'cardioid-lidar-scan'
  | 'kepler-elliptical-orbit';

export interface PolarVector2D {
  readonly x: number;
  readonly y: number;
}

export interface PolarKinematicsModelSpec {
  readonly id: PolarKinematicsModelId;
  readonly formulaLatex: string;
  readonly polarEquationsLatex: string;
  readonly minT: number;
  readonly maxT: number;
  readonly stepT: number;
  readonly defaultT: number;
}

export interface PolarKinematicsSampleRow {
  readonly t: number;
  readonly r: number;
  readonly thetaRad: number;
  readonly vRadial: number;
  readonly vTransverse: number;
  readonly speed: number;
  readonly aRadial: number;
  readonly aTransverse: number;
  readonly accelNorm: number;
  readonly arealVelocityDaDt: number;
}

export interface PolarKinematicsEvaluationInput {
  readonly modelId: PolarKinematicsModelId;
  readonly parameterT: number;
}

export interface PolarKinematicsEvaluationResult {
  readonly modelId: PolarKinematicsModelId;
  readonly formulaLatex: string;
  readonly polarEquationsLatex: string;
  readonly parameterT: number;
  readonly r: number;
  readonly rDot: number;
  readonly rDoubleDot: number;
  readonly thetaRad: number;
  readonly thetaDot: number;
  readonly thetaDoubleDot: number;
  readonly unitRadialUr: PolarVector2D;
  readonly unitTransverseUTheta: PolarVector2D;
  readonly positionXY: PolarVector2D;
  readonly velocityXY: PolarVector2D;
  readonly accelerationXY: PolarVector2D;
  readonly vRadial: number;
  readonly vTransverse: number;
  readonly speed: number;
  readonly centripetalTerm: number;
  readonly coriolisTerm: number;
  readonly aRadial: number;
  readonly aTransverse: number;
  readonly accelNorm: number;
  readonly angularMomentumH: number;
  readonly arealVelocityDaDt: number;
  readonly samples: readonly PolarKinematicsSampleRow[];
}

const POLAR_KINEMATICS_MODELS: Record<
  PolarKinematicsModelId,
  PolarKinematicsModelSpec
> = {
  'archimedean-radar-spiral': {
    id: 'archimedean-radar-spiral',
    formulaLatex:
      'r(t) = 1 + 2t, \\quad \\theta(t) = t \\implies \\dot{r} = 2,\\; \\ddot{r} = 0,\\; \\dot{\\theta} = 1,\\; \\ddot{\\theta} = 0',
    polarEquationsLatex:
      '\\mathbf{v} = 2\\mathbf{u}_r + (1+2t)\\mathbf{u}_\\theta, \\qquad \\mathbf{a} = -(1+2t)\\mathbf{u}_r + 4\\mathbf{u}_\\theta \\; (\\text{Coriolis } 2\\dot{r}\\dot{\\theta} = 4)',
    minT: 0.0,
    maxT: 3.0,
    stepT: 0.25,
    defaultT: 1.0
  },
  'logarithmic-drone-tracker': {
    id: 'logarithmic-drone-tracker',
    formulaLatex:
      'r(t) = 2e^{0.5t}, \\quad \\theta(t) = t \\implies \\dot{r} = e^{0.5t},\\; \\ddot{r} = 0.5e^{0.5t},\\; \\dot{\\theta} = 1',
    polarEquationsLatex:
      '\\mathbf{v} = e^{0.5t}\\mathbf{u}_r + 2e^{0.5t}\\mathbf{u}_\\theta, \\qquad \\mathbf{a} = -1.5e^{0.5t}\\mathbf{u}_r + 2e^{0.5t}\\mathbf{u}_\\theta,\\; |\\mathbf{a}| = 2.5e^{0.5t}',
    minT: 0.0,
    maxT: 2.5,
    stepT: 0.25,
    defaultT: 1.0
  },
  'cardioid-lidar-scan': {
    id: 'cardioid-lidar-scan',
    formulaLatex:
      'r(t) = 2(1 + \\cos t), \\quad \\theta(t) = \\tfrac{1}{2}t^2 \\implies \\dot{\\theta} = t,\\; \\ddot{\\theta} = 1',
    polarEquationsLatex:
      'a_r = -2\\cos t - 2(1+\\cos t)t^2, \\qquad a_\\theta = 2(1+\\cos t) - 4t\\sin t',
    minT: 0.25,
    maxT: 2.5,
    stepT: 0.25,
    defaultT: 1.0
  },
  'kepler-elliptical-orbit': {
    id: 'kepler-elliptical-orbit',
    formulaLatex:
      'r(\\theta) = \\frac{3}{1 + 0.5\\cos\\theta} \\quad (a = 4,\\; e = 0.5,\\; \\mu = 12,\\; h = r^2\\dot{\\theta} = 6)',
    polarEquationsLatex:
      'a_r = -\\frac{\\mu}{r^2} = -\\frac{12}{r^2}, \\qquad a_\\theta = 0, \\qquad \\frac{dA}{dt} = \\frac{1}{2}r^2\\dot{\\theta} = 3.00\\text{ (Kepler II)}',
    minT: 0.0,
    maxT: 4.0,
    stepT: 0.25,
    defaultT: 1.0
  }
};

export function listPolarKinematicsModels(): readonly PolarKinematicsModelSpec[] {
  return [
    POLAR_KINEMATICS_MODELS['archimedean-radar-spiral'],
    POLAR_KINEMATICS_MODELS['logarithmic-drone-tracker'],
    POLAR_KINEMATICS_MODELS['cardioid-lidar-scan'],
    POLAR_KINEMATICS_MODELS['kepler-elliptical-orbit']
  ];
}

export function getPolarKinematicsModel(
  modelId: PolarKinematicsModelId
): PolarKinematicsModelSpec {
  const spec = POLAR_KINEMATICS_MODELS[modelId];
  if (!spec) {
    throw new Error(`Unknown polar kinematics model: ${String(modelId)}`);
  }
  return spec;
}

function cleanZero(val: number): number {
  return Math.abs(val) < 1e-13 ? 0 : val;
}

function solveKeplerEccentricAnomaly(meanAnomaly: number, ecc: number): number {
  let E = meanAnomaly;
  for (let iter = 0; iter < 8; iter++) {
    const f = E - ecc * Math.sin(E) - meanAnomaly;
    const fp = 1 - ecc * Math.cos(E);
    E -= f / fp;
  }
  return E;
}

function evaluatePolarDerivatives(
  modelId: PolarKinematicsModelId,
  tVal: number
): {
  r: number;
  rDot: number;
  rDoubleDot: number;
  thetaRad: number;
  thetaDot: number;
  thetaDoubleDot: number;
} {
  if (modelId === 'archimedean-radar-spiral') {
    return {
      r: 1 + 2 * tVal,
      rDot: 2,
      rDoubleDot: 0,
      thetaRad: cleanZero(tVal),
      thetaDot: 1,
      thetaDoubleDot: 0
    };
  }

  if (modelId === 'logarithmic-drone-tracker') {
    const eHalf = Math.exp(0.5 * tVal);
    return {
      r: 2 * eHalf,
      rDot: eHalf,
      rDoubleDot: 0.5 * eHalf,
      thetaRad: cleanZero(tVal),
      thetaDot: 1,
      thetaDoubleDot: 0
    };
  }

  if (modelId === 'cardioid-lidar-scan') {
    const ct = Math.cos(tVal);
    const st = Math.sin(tVal);
    return {
      r: cleanZero(2 * (1 + ct)),
      rDot: cleanZero(-2 * st),
      rDoubleDot: cleanZero(-2 * ct),
      thetaRad: cleanZero(0.5 * tVal * tVal),
      thetaDot: cleanZero(tVal),
      thetaDoubleDot: 1
    };
  }

  // Kepler elliptical orbit: a = 4, e = 0.5, mu = 12 => p = 3, h = 6
  const a = 4;
  const e = 0.5;
  const mu = 12;
  const h = 6;
  const meanMotion = Math.sqrt(mu / (a * a * a));
  const meanAnomaly = meanMotion * tVal;
  const E = solveKeplerEccentricAnomaly(meanAnomaly, e);
  const cosE = Math.cos(E);
  const sinE = Math.sin(E);
  const r = a * (1 - e * cosE);
  const thetaRad = cleanZero(
    2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2))
  );
  const eDot = (meanMotion * a) / r;
  const rDot = cleanZero(a * e * sinE * eDot);
  const thetaDot = h / (r * r);
  const rDoubleDot = cleanZero(r * thetaDot * thetaDot - mu / (r * r));
  const thetaDoubleDot = cleanZero((-2 * rDot * thetaDot) / r);

  return {
    r,
    rDot,
    rDoubleDot,
    thetaRad,
    thetaDot,
    thetaDoubleDot
  };
}

export function evaluatePolarTrajectoryXY(
  modelId: PolarKinematicsModelId,
  tVal: number
): PolarVector2D {
  const { r, thetaRad } = evaluatePolarDerivatives(modelId, tVal);
  return {
    x: cleanZero(r * Math.cos(thetaRad)),
    y: cleanZero(r * Math.sin(thetaRad))
  };
}

function computePolarState(modelId: PolarKinematicsModelId, tVal: number) {
  const { r, rDot, rDoubleDot, thetaRad, thetaDot, thetaDoubleDot } =
    evaluatePolarDerivatives(modelId, tVal);

  const cosTh = Math.cos(thetaRad);
  const sinTh = Math.sin(thetaRad);

  const unitRadialUr: PolarVector2D = {
    x: cleanZero(cosTh),
    y: cleanZero(sinTh)
  };
  const unitTransverseUTheta: PolarVector2D = {
    x: cleanZero(-sinTh),
    y: cleanZero(cosTh)
  };

  const vRadial = cleanZero(rDot);
  const vTransverse = cleanZero(r * thetaDot);
  const speed = Math.hypot(vRadial, vTransverse);

  const centripetalTerm = cleanZero(-r * thetaDot * thetaDot);
  const coriolisTerm = cleanZero(2 * rDot * thetaDot);
  const aRadial = cleanZero(rDoubleDot + centripetalTerm);
  const aTransverse = cleanZero(r * thetaDoubleDot + coriolisTerm);
  const accelNorm = Math.hypot(aRadial, aTransverse);

  const angularMomentumH = cleanZero(r * r * thetaDot);
  const arealVelocityDaDt = cleanZero(0.5 * angularMomentumH);

  const positionXY: PolarVector2D = {
    x: cleanZero(r * unitRadialUr.x),
    y: cleanZero(r * unitRadialUr.y)
  };
  const velocityXY: PolarVector2D = {
    x: cleanZero(vRadial * unitRadialUr.x + vTransverse * unitTransverseUTheta.x),
    y: cleanZero(vRadial * unitRadialUr.y + vTransverse * unitTransverseUTheta.y)
  };
  const accelerationXY: PolarVector2D = {
    x: cleanZero(aRadial * unitRadialUr.x + aTransverse * unitTransverseUTheta.x),
    y: cleanZero(aRadial * unitRadialUr.y + aTransverse * unitTransverseUTheta.y)
  };

  return {
    r,
    rDot,
    rDoubleDot,
    thetaRad,
    thetaDot,
    thetaDoubleDot,
    unitRadialUr,
    unitTransverseUTheta,
    positionXY,
    velocityXY,
    accelerationXY,
    vRadial,
    vTransverse,
    speed,
    centripetalTerm,
    coriolisTerm,
    aRadial,
    aTransverse,
    accelNorm,
    angularMomentumH,
    arealVelocityDaDt
  };
}

export function evaluatePolarKinematics(
  input: PolarKinematicsEvaluationInput
): PolarKinematicsEvaluationResult {
  const spec = getPolarKinematicsModel(input.modelId);
  if (!Number.isFinite(input.parameterT)) {
    throw new Error('Time parameter t must be a finite number.');
  }

  const clampedT = Math.min(spec.maxT, Math.max(spec.minT, input.parameterT));
  const current = computePolarState(spec.id, clampedT);

  const sampleFractions = [0, 0.25, 0.5, 0.75, 1.0];
  const samples: PolarKinematicsSampleRow[] = sampleFractions.map((frac) => {
    const tSample = spec.minT + (spec.maxT - spec.minT) * frac;
    const st = computePolarState(spec.id, tSample);
    return {
      t: cleanZero(tSample),
      r: st.r,
      thetaRad: st.thetaRad,
      vRadial: st.vRadial,
      vTransverse: st.vTransverse,
      speed: st.speed,
      aRadial: st.aRadial,
      aTransverse: st.aTransverse,
      accelNorm: st.accelNorm,
      arealVelocityDaDt: st.arealVelocityDaDt
    };
  });

  return {
    modelId: spec.id,
    formulaLatex: spec.formulaLatex,
    polarEquationsLatex: spec.polarEquationsLatex,
    parameterT: cleanZero(clampedT),
    ...current,
    samples
  };
}
