/**
 * curvature.ts
 * Thomas' Calculus 13e §13.4: Curvature and Normal Vectors of a Curve
 * Developer: Kenan AY
 */

export interface CurvatureModel {
  readonly id: string;
  readonly nameEn: string;
  readonly nameTr: string;
  readonly descriptionEn: string;
  readonly descriptionTr: string;
  readonly position: (t: number) => [number, number, number];
  readonly velocity: (t: number) => [number, number, number];
  readonly acceleration: (t: number) => [number, number, number];
  readonly exactCurvature?: (t: number) => number;
  readonly minT: number;
  readonly maxT: number;
}

export interface CurvatureResult {
  readonly modelId: string;
  readonly t: number;
  readonly position: [number, number, number];
  readonly velocity: [number, number, number];
  readonly acceleration: [number, number, number];
  readonly speed: number;
  readonly unitTangent: [number, number, number];
  readonly tangentDerivative: [number, number, number];
  readonly curvature: number;
  readonly unitNormal: [number, number, number];
  readonly radiusOfCurvature: number;
  readonly osculatingCircleCenter: [number, number, number];
  readonly exactCurvature?: number;
}

const MODELS: Record<string, CurvatureModel> = {
  'helix-345': {
    id: 'helix-345',
    nameEn: '3-4-5 Helix',
    nameTr: '3-4-5 Helis',
    descriptionEn: 'r(t) = ⟨3cos t, 3sin t, 4t⟩, constant curvature κ = 3/25',
    descriptionTr: 'r(t) = ⟨3cos t, 3sin t, 4t⟩, sabit eğrilik κ = 3/25',
    position: (t) => [3 * Math.cos(t), 3 * Math.sin(t), 4 * t],
    velocity: (t) => [-3 * Math.sin(t), 3 * Math.cos(t), 4],
    acceleration: (t) => [-3 * Math.cos(t), -3 * Math.sin(t), 0],
    exactCurvature: () => 3 / 25, // κ = 3/25 = 0.12
    minT: 0,
    maxT: 4 * Math.PI
  },
  circle: {
    id: 'circle',
    nameEn: 'Circle (R=5)',
    nameTr: 'Daire (R=5)',
    descriptionEn: 'r(t) = ⟨5cos t, 5sin t, 0⟩, constant curvature κ = 1/5',
    descriptionTr: 'r(t) = ⟨5cos t, 5sin t, 0⟩, sabit eğrilik κ = 1/5',
    position: (t) => [5 * Math.cos(t), 5 * Math.sin(t), 0],
    velocity: (t) => [-5 * Math.sin(t), 5 * Math.cos(t), 0],
    acceleration: (t) => [-5 * Math.cos(t), -5 * Math.sin(t), 0],
    exactCurvature: () => 1 / 5, // κ = 1/R = 0.2
    minT: 0,
    maxT: 2 * Math.PI
  },
  'twisted-cubic': {
    id: 'twisted-cubic',
    nameEn: 'Twisted Cubic',
    nameTr: 'Bükümlü Kübik',
    descriptionEn: 'r(t) = ⟨t, t², (2/3)t³⟩, variable curvature',
    descriptionTr: 'r(t) = ⟨t, t², (2/3)t³⟩, değişken eğrilik',
    position: (t) => [t, t * t, (2 / 3) * t * t * t],
    velocity: (t) => [1, 2 * t, 2 * t * t],
    acceleration: (t) => [0, 2, 4 * t],
    minT: -2,
    maxT: 2
  },
  'conical-spiral': {
    id: 'conical-spiral',
    nameEn: 'Conical Exponential Spiral',
    nameTr: 'Konik Üstel Sarmal',
    descriptionEn: 'r(t) = ⟨eᵗcos t, eᵗsin t, eᵗ⟩, variable curvature',
    descriptionTr: 'r(t) = ⟨eᵗcos t, eᵗsin t, eᵗ⟩, değişken eğrilik',
    position: (t) => {
      const et = Math.exp(t);
      return [et * Math.cos(t), et * Math.sin(t), et];
    },
    velocity: (t) => {
      const et = Math.exp(t);
      const ct = Math.cos(t);
      const st = Math.sin(t);
      return [et * (ct - st), et * (st + ct), et];
    },
    acceleration: (t) => {
      const et = Math.exp(t);
      const ct = Math.cos(t);
      const st = Math.sin(t);
      return [et * (-2 * st), et * (2 * ct), et];
    },
    minT: 0,
    maxT: 2
  }
};

function vec3Add(a: [number, number, number], b: [number, number, number]): [number, number, number] {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
}

function vec3Scale(v: [number, number, number], s: number): [number, number, number] {
  return [v[0] * s, v[1] * s, v[2] * s];
}

function vec3Norm(v: [number, number, number]): number {
  return Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
}

function vec3Normalize(v: [number, number, number]): [number, number, number] {
  const n = vec3Norm(v);
  if (n < 1e-12) return [0, 0, 0];
  return [v[0] / n, v[1] / n, v[2] / n];
}

function vec3Cross(a: [number, number, number], b: [number, number, number]): [number, number, number] {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0]
  ];
}

function numericalDerivative(
  fn: (t: number) => [number, number, number],
  t: number,
  h = 1e-6
): [number, number, number] {
  const fPlus = fn(t + h);
  const fMinus = fn(t - h);
  return [(fPlus[0] - fMinus[0]) / (2 * h), (fPlus[1] - fMinus[1]) / (2 * h), (fPlus[2] - fMinus[2]) / (2 * h)];
}

export function getCurvatureModel(modelId: string): CurvatureModel {
  const model = MODELS[modelId];
  if (!model) {
    throw new Error(`Unknown curvature model: ${modelId}`);
  }
  return model;
}

export function listCurvatureModels(): CurvatureModel[] {
  return Object.values(MODELS);
}

export function evaluateCurvature(modelId: string, t: number): CurvatureResult {
  const model = getCurvatureModel(modelId);

  if (!Number.isFinite(t)) {
    throw new Error('Parameter t must be finite');
  }

  // Clamp t
  const tClamped = Math.max(model.minT, Math.min(model.maxT, t));

  const r = model.position(tClamped);
  const v = model.velocity(tClamped);
  const a = model.acceleration(tClamped);

  const speed = vec3Norm(v);

  if (speed < 1e-12) {
    // Degenerate case: zero velocity
    return {
      modelId,
      t: tClamped,
      position: r,
      velocity: v,
      acceleration: a,
      speed: 0,
      unitTangent: [0, 0, 0],
      tangentDerivative: [0, 0, 0],
      curvature: 0,
      unitNormal: [0, 0, 0],
      radiusOfCurvature: Infinity,
      osculatingCircleCenter: [NaN, NaN, NaN],
      exactCurvature: model.exactCurvature?.(tClamped)
    };
  }

  const T = vec3Normalize(v);

  // dT/dt via numerical differentiation of T(t)
  const tangentFn = (tau: number): [number, number, number] => {
    const vTau = model.velocity(tau);
    return vec3Normalize(vTau);
  };
  const dTdt = numericalDerivative(tangentFn, tClamped);

  const dTdtNorm = vec3Norm(dTdt);

  // Curvature: κ = |dT/dt| / |v|  or  κ = |v × a| / |v|³
  // We use the cross-product formula for numerical stability
  const vCrossA = vec3Cross(v, a);
  const vCrossANorm = vec3Norm(vCrossA);
  const curvature = vCrossANorm / (speed * speed * speed);

  let N: [number, number, number] = [0, 0, 0];
  if (dTdtNorm > 1e-12) {
    N = vec3Normalize(dTdt);
  }

  const rho = curvature > 1e-12 ? 1 / curvature : Infinity;
  const osculatingCenter = vec3Add(r, vec3Scale(N, rho));

  return {
    modelId,
    t: tClamped,
    position: r,
    velocity: v,
    acceleration: a,
    speed,
    unitTangent: T,
    tangentDerivative: dTdt,
    curvature,
    unitNormal: N,
    radiusOfCurvature: rho,
    osculatingCircleCenter: osculatingCenter,
    exactCurvature: model.exactCurvature?.(tClamped)
  };
}
