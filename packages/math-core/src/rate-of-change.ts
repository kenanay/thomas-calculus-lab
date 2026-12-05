/**
 * Rate of Change - Thomas' Calculus 13e §3.4
 * Position s(t), Velocity v(t), Speed |v(t)|, Acceleration a(t), Jerk j(t).
 * Pure math calculation engine without presentation/DOM dependencies.
 */

export type RateOfChangeModelId =
  | 'cubic-motion'
  | 'vertical-projectile'
  | 'harmonic-oscillator';

export type MotionDirection = 'forward' | 'backward' | 'stationary';

export type MotionState =
  | 'speeding-up'
  | 'slowing-down'
  | 'constant-speed'
  | 'rest';

export interface RateOfChangeModelMeta {
  readonly id: RateOfChangeModelId;
  readonly title: { readonly tr: string; readonly en: string };
  readonly formulaLatex: string;
  readonly velocityLatex: string;
  readonly accelerationLatex: string;
  readonly description: { readonly tr: string; readonly en: string };
  readonly tRange: readonly [number, number];
  readonly defaultT: number;
  readonly tStep: number;
  readonly sUnit: string;
  readonly tUnit: string;
}

export interface RateOfChangeInstantState {
  readonly modelId: RateOfChangeModelId;
  readonly t: number;
  readonly s: number;
  readonly v: number;
  readonly speed: number;
  readonly a: number;
  readonly j: number;
  readonly direction: MotionDirection;
  readonly motionState: MotionState;
  readonly isTurningPoint: boolean;
}

export interface CurveSamplePoint {
  readonly t: number;
  readonly s: number;
  readonly v: number;
  readonly a: number;
}

export const RATE_OF_CHANGE_MODELS: Record<RateOfChangeModelId, RateOfChangeModelMeta> = {
  'cubic-motion': {
    id: 'cubic-motion',
    title: {
      tr: 'Yatay Çizgide Kübik Hareket (Thomas Örnek 2)',
      en: 'Cubic Motion on Horizontal Line (Thomas Example 2)',
    },
    formulaLatex: 's(t) = t^3 - 6t^2 + 9t',
    velocityLatex: "v(t) = 3t^2 - 12t + 9 = 3(t-1)(t-3)",
    accelerationLatex: "a(t) = 6t - 12 = 6(t-2)",
    description: {
      tr: 't=1 ve t=3 anlarında yön değiştirir (v=0). t=2 anında ivme işaret değiştirir (a=0).',
      en: 'Turns around at t=1 and t=3 (v=0). Acceleration flips sign at t=2 (a=0).',
    },
    tRange: [0, 5],
    defaultT: 2.0,
    tStep: 0.1,
    sUnit: 'm',
    tUnit: 's',
  },
  'vertical-projectile': {
    id: 'vertical-projectile',
    title: {
      tr: 'Düşey Atış ve Yerçekimi Hareketi',
      en: 'Vertical Projectile Motion under Gravity',
    },
    formulaLatex: 's(t) = -4.9t^2 + 39.2t',
    velocityLatex: "v(t) = -9.8t + 39.2",
    accelerationLatex: "a(t) = -9.8",
    description: {
      tr: 'İlk hız v₀ = 39.2 m/s. t=4 saniyede en tepe noktaya ulaşır (v=0, s=78.4 m). Yerçekimi ivmesi sabittir (g = -9.8 m/s²).',
      en: 'Initial velocity v₀ = 39.2 m/s. Peak height reached at t=4s (v=0, s=78.4m). Gravity acceleration is constant (-9.8 m/s²).',
    },
    tRange: [0, 8],
    defaultT: 2.0,
    tStep: 0.1,
    sUnit: 'm',
    tUnit: 's',
  },
  'harmonic-oscillator': {
    id: 'harmonic-oscillator',
    title: {
      tr: 'Basit Harmonik Salınım',
      en: 'Simple Harmonic Oscillation',
    },
    formulaLatex: 's(t) = 4\\cos(t)',
    velocityLatex: "v(t) = -4\\sin(t)",
    accelerationLatex: "a(t) = -4\\cos(t) = -s(t)",
    description: {
      tr: 'İvme konuma daima zıt orantılıdır (a = -s). Genlik 4 m, periyot 2π saniyedir.',
      en: 'Acceleration is always restoring opposite to position (a = -s). Amplitude 4m, period 2π seconds.',
    },
    tRange: [0, 6.2831853],
    defaultT: 1.0471975, // π/3
    tStep: 0.05,
    sUnit: 'm',
    tUnit: 's',
  },
};

/**
 * Computes the kinematic state of a model at exact time t.
 */
export function computeRateOfChangeState(
  modelId: RateOfChangeModelId,
  t: number
): RateOfChangeInstantState {
  let s = 0;
  let v = 0;
  let a = 0;
  let j = 0;

  switch (modelId) {
    case 'cubic-motion': {
      s = t * t * t - 6 * t * t + 9 * t;
      v = 3 * t * t - 12 * t + 9;
      a = 6 * t - 12;
      j = 6;
      break;
    }
    case 'vertical-projectile': {
      s = -4.9 * t * t + 39.2 * t;
      v = -9.8 * t + 39.2;
      a = -9.8;
      j = 0;
      break;
    }
    case 'harmonic-oscillator': {
      s = 4 * Math.cos(t);
      v = -4 * Math.sin(t);
      a = -4 * Math.cos(t);
      j = 4 * Math.sin(t);
      break;
    }
  }

  // Normalize -0 to 0
  s = s === 0 ? 0 : s;
  v = v === 0 ? 0 : v;
  a = a === 0 ? 0 : a;
  j = j === 0 ? 0 : j;

  const speed = Math.abs(v);
  const EPSILON = 1e-5;

  let direction: MotionDirection = 'stationary';
  if (v > EPSILON) {
    direction = 'forward';
  } else if (v < -EPSILON) {
    direction = 'backward';
  }

  let motionState: MotionState = 'constant-speed';
  if (speed < EPSILON) {
    motionState = 'rest';
  } else {
    const vaProduct = v * a;
    if (vaProduct > EPSILON) {
      motionState = 'speeding-up';
    } else if (vaProduct < -EPSILON) {
      motionState = 'slowing-down';
    } else {
      motionState = 'constant-speed';
    }
  }

  const isTurningPoint = speed < EPSILON;

  return {
    modelId,
    t,
    s,
    v,
    speed,
    a,
    j,
    direction,
    motionState,
    isTurningPoint,
  };
}

/**
 * Samples synchronized s(t), v(t), a(t) curve points for plotting.
 */
export function sampleRateOfChangeCurves(
  modelId: RateOfChangeModelId,
  steps = 100
): readonly CurveSamplePoint[] {
  const meta = RATE_OF_CHANGE_MODELS[modelId];
  const [tStart, tEnd] = meta.tRange;
  const dt = (tEnd - tStart) / steps;
  const points: CurveSamplePoint[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = tStart + i * dt;
    const state = computeRateOfChangeState(modelId, t);
    points.push({
      t,
      s: state.s,
      v: state.v,
      a: state.a,
    });
  }

  return points;
}
