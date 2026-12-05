import { Vector3D } from './space-vectors';

export type ProjectileModelId =
  | 'ideal-projectile-45'
  | 'elevated-launch-cliff'
  | 'crosswind-3d-projectile'
  | 'vector-ivp-antiderivative';

export interface ProjectileModelSpec {
  readonly id: ProjectileModelId;
  readonly positionIntegralLatex: string;
  readonly velocityIntegralLatex: string;
  readonly isLaunchConfigurable: boolean;
  readonly defaultSpeed: number;
  readonly defaultAngleDeg: number;
  readonly initialHeightZ0: number;
  readonly crosswindAccelY: number;
  readonly gravity: number;
  readonly defaultT: number;
  readonly maxTimeBound: number;
}

export interface ProjectileSampleRow {
  readonly t: number;
  readonly positionR: Vector3D;
  readonly velocityV: Vector3D;
  readonly speed: number;
  readonly accelerationA: Vector3D;
}

export interface ProjectileMotionEvaluationInput {
  readonly modelId: ProjectileModelId;
  readonly parameterT: number;
  readonly initialSpeed?: number;
  readonly launchAngleDeg?: number;
}

export interface ProjectileMotionEvaluationResult {
  readonly modelId: ProjectileModelId;
  readonly isLaunchConfigurable: boolean;
  readonly positionIntegralLatex: string;
  readonly velocityIntegralLatex: string;
  readonly parameterT: number;
  readonly initialSpeed: number;
  readonly launchAngleDeg: number;
  readonly gravity: number;
  readonly initialHeightZ0: number;
  readonly crosswindAccelY: number;
  readonly positionR: Vector3D;
  readonly velocityV: Vector3D;
  readonly speed: number;
  readonly accelerationA: Vector3D;
  readonly deltaVelocityIntegral: Vector3D;
  readonly deltaPositionIntegral: Vector3D;
  readonly peakTime: number;
  readonly maxHeight: number;
  readonly flightTime: number;
  readonly horizontalRange: number;
  readonly impactCrosswindDrift: number;
  readonly samples: readonly ProjectileSampleRow[];
}

const DEG_TO_RAD = Math.PI / 180;

const PROJECTILE_MODELS: Record<ProjectileModelId, ProjectileModelSpec> = {
  'ideal-projectile-45': {
    id: 'ideal-projectile-45',
    positionIntegralLatex:
      '\\mathbf{r}(t) = \\mathbf{r}_0 + \\int_0^t \\mathbf{v}(\\tau)\\,d\\tau = \\langle (v_0\\cos\\alpha)t,\\; 0,\\; (v_0\\sin\\alpha)t - \\tfrac{1}{2}gt^2 \\rangle',
    velocityIntegralLatex:
      '\\mathbf{v}(t) = \\mathbf{v}_0 + \\int_0^t (-g\\mathbf{k})\\,d\\tau = \\langle v_0\\cos\\alpha,\\; 0,\\; v_0\\sin\\alpha - gt \\rangle',
    isLaunchConfigurable: true,
    defaultSpeed: 20,
    defaultAngleDeg: 45,
    initialHeightZ0: 0,
    crosswindAccelY: 0,
    gravity: 9.8,
    defaultT: 1.0,
    maxTimeBound: 6.0
  },
  'elevated-launch-cliff': {
    id: 'elevated-launch-cliff',
    positionIntegralLatex:
      '\\mathbf{r}(t) = \\langle (v_0\\cos\\alpha)t,\\; 0,\\; z_0 + (v_0\\sin\\alpha)t - \\tfrac{1}{2}gt^2 \\rangle \\quad (z_0 = 15\\text{ m})',
    velocityIntegralLatex:
      '\\mathbf{v}(t) = \\langle v_0\\cos\\alpha,\\; 0,\\; v_0\\sin\\alpha - gt \\rangle, \\quad t_{\\text{flight}} = \\frac{v_0\\sin\\alpha + \\sqrt{(v_0\\sin\\alpha)^2 + 2gz_0}}{g}',
    isLaunchConfigurable: true,
    defaultSpeed: 25,
    defaultAngleDeg: 30,
    initialHeightZ0: 15,
    crosswindAccelY: 0,
    gravity: 9.8,
    defaultT: 1.0,
    maxTimeBound: 6.0
  },
  'crosswind-3d-projectile': {
    id: 'crosswind-3d-projectile',
    positionIntegralLatex:
      '\\mathbf{r}(t) = \\langle (v_0\\cos\\alpha)t,\\; \\tfrac{1}{2}a_y t^2,\\; (v_0\\sin\\alpha)t - \\tfrac{1}{2}gt^2 \\rangle',
    velocityIntegralLatex:
      '\\mathbf{a}(t) = \\langle 0,\\; 2.0,\\; -g \\rangle \\implies \\mathbf{v}(t) = \\langle v_0\\cos\\alpha,\\; a_y t,\\; v_0\\sin\\alpha - gt \\rangle',
    isLaunchConfigurable: true,
    defaultSpeed: 20,
    defaultAngleDeg: 45,
    initialHeightZ0: 0,
    crosswindAccelY: 2.0,
    gravity: 9.8,
    defaultT: 1.0,
    maxTimeBound: 6.0
  },
  'vector-ivp-antiderivative': {
    id: 'vector-ivp-antiderivative',
    positionIntegralLatex:
      '\\mathbf{r}(t) = \\langle 2t + t^3,\\; 4(1 - \\cos t),\\; 14.7t - 4.9t^2 \\rangle \\quad (\\mathbf{r}(0) = \\mathbf{0})',
    velocityIntegralLatex:
      '\\mathbf{a}(t) = \\langle 6t,\\; 4\\cos t,\\; -9.8 \\rangle,\\; \\mathbf{v}(0) = \\langle 2, 0, 14.7 \\rangle \\implies \\mathbf{v}(t) = \\langle 2 + 3t^2,\\; 4\\sin t,\\; 14.7 - 9.8t \\rangle',
    isLaunchConfigurable: false,
    defaultSpeed: Math.hypot(2, 14.7),
    defaultAngleDeg: (Math.atan2(14.7, 2) * 180) / Math.PI,
    initialHeightZ0: 0,
    crosswindAccelY: 0,
    gravity: 9.8,
    defaultT: 1.0,
    maxTimeBound: 3.0
  }
};

export function listProjectileModels(): readonly ProjectileModelSpec[] {
  return [
    PROJECTILE_MODELS['ideal-projectile-45'],
    PROJECTILE_MODELS['elevated-launch-cliff'],
    PROJECTILE_MODELS['crosswind-3d-projectile'],
    PROJECTILE_MODELS['vector-ivp-antiderivative']
  ];
}

export function getProjectileModel(
  modelId: ProjectileModelId
): ProjectileModelSpec {
  const spec = PROJECTILE_MODELS[modelId];
  if (!spec) {
    throw new Error(`Unknown projectile model: ${String(modelId)}`);
  }
  return spec;
}

function cleanZero(val: number): number {
  return Math.abs(val) < 1e-13 ? 0 : val;
}

function norm3(v: Vector3D): number {
  return Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

function evaluateStateAt(
  spec: ProjectileModelSpec,
  tVal: number,
  speed0: number,
  angleDeg: number
): ProjectileSampleRow {
  if (spec.id === 'vector-ivp-antiderivative') {
    const positionR: Vector3D = {
      x: cleanZero(2 * tVal + tVal * tVal * tVal),
      y: cleanZero(4 * (1 - Math.cos(tVal))),
      z: cleanZero(14.7 * tVal - 4.9 * tVal * tVal)
    };
    const velocityV: Vector3D = {
      x: cleanZero(2 + 3 * tVal * tVal),
      y: cleanZero(4 * Math.sin(tVal)),
      z: cleanZero(14.7 - 9.8 * tVal)
    };
    const accelerationA: Vector3D = {
      x: cleanZero(6 * tVal),
      y: cleanZero(4 * Math.cos(tVal)),
      z: -9.8
    };
    return {
      t: cleanZero(tVal),
      positionR,
      velocityV,
      speed: norm3(velocityV),
      accelerationA
    };
  }

  const rad = angleDeg * DEG_TO_RAD;
  const vx0 = speed0 * Math.cos(rad);
  const vz0 = speed0 * Math.sin(rad);
  const ay = spec.crosswindAccelY;
  const g = spec.gravity;
  const z0 = spec.initialHeightZ0;

  const positionR: Vector3D = {
    x: cleanZero(vx0 * tVal),
    y: cleanZero(0.5 * ay * tVal * tVal),
    z: cleanZero(z0 + vz0 * tVal - 0.5 * g * tVal * tVal)
  };
  const velocityV: Vector3D = {
    x: cleanZero(vx0),
    y: cleanZero(ay * tVal),
    z: cleanZero(vz0 - g * tVal)
  };
  const accelerationA: Vector3D = {
    x: 0,
    y: cleanZero(ay),
    z: -g
  };

  return {
    t: cleanZero(tVal),
    positionR,
    velocityV,
    speed: norm3(velocityV),
    accelerationA
  };
}

export function evaluateProjectileMotion(
  input: ProjectileMotionEvaluationInput
): ProjectileMotionEvaluationResult {
  const spec = getProjectileModel(input.modelId);

  if (!Number.isFinite(input.parameterT)) {
    throw new Error('Time parameter t must be a finite number.');
  }

  const speed0 =
    spec.isLaunchConfigurable && input.initialSpeed !== undefined
      ? (() => {
          if (!Number.isFinite(input.initialSpeed)) {
            throw new Error('Initial speed v0 must be a finite number.');
          }
          return clamp(input.initialSpeed, 10, 40);
        })()
      : spec.defaultSpeed;

  const angleDeg =
    spec.isLaunchConfigurable && input.launchAngleDeg !== undefined
      ? (() => {
          if (!Number.isFinite(input.launchAngleDeg)) {
            throw new Error('Launch angle must be a finite number.');
          }
          return clamp(input.launchAngleDeg, 15, 80);
        })()
      : spec.defaultAngleDeg;

  const g = spec.gravity;
  let peakTime: number;
  let maxHeight: number;
  let flightTime: number;

  if (spec.id === 'vector-ivp-antiderivative') {
    peakTime = 14.7 / 9.8;
    maxHeight = 14.7 * peakTime - 4.9 * peakTime * peakTime;
    flightTime = 3.0;
  } else {
    const rad = angleDeg * DEG_TO_RAD;
    const vz0 = speed0 * Math.sin(rad);
    peakTime = vz0 / g;
    maxHeight = spec.initialHeightZ0 + (vz0 * vz0) / (2 * g);
    flightTime =
      (vz0 + Math.sqrt(vz0 * vz0 + 2 * g * spec.initialHeightZ0)) / g;
  }

  const clampedT = clamp(input.parameterT, 0, flightTime);
  const current = evaluateStateAt(spec, clampedT, speed0, angleDeg);
  const initialState = evaluateStateAt(spec, 0, speed0, angleDeg);
  const impactState = evaluateStateAt(spec, flightTime, speed0, angleDeg);

  const deltaVelocityIntegral: Vector3D = {
    x: cleanZero(current.velocityV.x - initialState.velocityV.x),
    y: cleanZero(current.velocityV.y - initialState.velocityV.y),
    z: cleanZero(current.velocityV.z - initialState.velocityV.z)
  };
  const deltaPositionIntegral: Vector3D = {
    x: cleanZero(current.positionR.x - initialState.positionR.x),
    y: cleanZero(current.positionR.y - initialState.positionR.y),
    z: cleanZero(current.positionR.z - initialState.positionR.z)
  };

  const sampleFractions = [0, 0.25, 0.5, 0.75, 1.0];
  const samples = sampleFractions.map((frac) =>
    evaluateStateAt(spec, flightTime * frac, speed0, angleDeg)
  );

  return {
    modelId: spec.id,
    isLaunchConfigurable: spec.isLaunchConfigurable,
    positionIntegralLatex: spec.positionIntegralLatex,
    velocityIntegralLatex: spec.velocityIntegralLatex,
    parameterT: current.t,
    initialSpeed: speed0,
    launchAngleDeg: angleDeg,
    gravity: g,
    initialHeightZ0: spec.initialHeightZ0,
    crosswindAccelY: spec.crosswindAccelY,
    positionR: current.positionR,
    velocityV: current.velocityV,
    speed: current.speed,
    accelerationA: current.accelerationA,
    deltaVelocityIntegral,
    deltaPositionIntegral,
    peakTime: cleanZero(peakTime),
    maxHeight: cleanZero(maxHeight),
    flightTime: cleanZero(flightTime),
    horizontalRange: cleanZero(impactState.positionR.x),
    impactCrosswindDrift: cleanZero(impactState.positionR.y),
    samples
  };
}
