export type DoublePolarModelId =
  | 'thomas-ex1-disk-gaussian'
  | 'thomas-ex2-annulus-paraboloid'
  | 'thomas-ex3-cardioid-area'
  | 'ai-radial-gaussian-pdf';

export interface DoublePolarModelSpec {
  readonly id: DoublePolarModelId;
  readonly cartesianFormulaTex: string;
  readonly polarIntegralTex: string;
  readonly boundsTex: string;
  readonly thetaMin: number;
  readonly thetaMax: number;
  readonly rMaxDisplay: number;
  readonly exactIntegral: number;
  readonly exactArea: number;
  readonly shortLabel: string;
}

export interface DoublePolarSectorPatch {
  readonly i: number;
  readonly j: number;
  readonly r0: number;
  readonly r1: number;
  readonly theta0: number;
  readonly theta1: number;
  readonly rMid: number;
  readonly thetaMid: number;
  readonly fVal: number;
  readonly exactPatchArea: number;
  readonly omittedRPatchArea: number;
  readonly contribution: number;
}

export interface DoublePolarConvergenceRow {
  readonly nr: number;
  readonly nTheta: number;
  readonly totalSectors: number;
  readonly polarSumWithR: number;
  readonly absErrorWithR: number;
  readonly polarSumWithoutR: number;
  readonly omitRError: number;
}

export interface DoublePolarInput {
  readonly modelId: DoublePolarModelId;
  readonly nr: number;
  readonly nTheta: number;
  readonly includeJacobianR: boolean;
  readonly rayAngleDeg: number;
}

export interface DoublePolarResult {
  readonly modelId: DoublePolarModelId;
  readonly nr: number;
  readonly nTheta: number;
  readonly includeJacobianR: boolean;
  readonly exactIntegral: number;
  readonly exactArea: number;
  readonly polarSum: number;
  readonly polarSumWithR: number;
  readonly polarSumWithoutR: number;
  readonly absError: number;
  readonly omitRErrorPct: number;
  readonly rayAngleDeg: number;
  readonly rayAngleRad: number;
  readonly rayRMin: number;
  readonly rayRMax: number;
  readonly rayIntegralValue: number;
  readonly innerMostPatchArea: number;
  readonly outerMostPatchArea: number;
  readonly outerToInnerAreaRatio: number;
  readonly maxWeightedVal: number;
  readonly patches: readonly DoublePolarSectorPatch[];
  readonly convergenceRows: readonly DoublePolarConvergenceRow[];
}

const DOUBLE_POLAR_MODELS: readonly DoublePolarModelSpec[] = [
  {
    id: 'thomas-ex1-disk-gaussian',
    cartesianFormulaTex: 'f(x, y) = e^{-(x^2 + y^2)} = e^{-r^2}',
    polarIntegralTex:
      '\\int_{0}^{2\\pi} \\int_{0}^{2} e^{-r^2}\\,r\\,dr\\,d\\theta = \\pi(1 - e^{-4})',
    boundsTex: '0 \\le \\theta \\le 2\\pi,\\quad 0 \\le r \\le 2',
    thetaMin: 0,
    thetaMax: 2 * Math.PI,
    rMaxDisplay: 2,
    exactIntegral: Math.PI * (1 - Math.exp(-4)),
    exactArea: 4 * Math.PI,
    shortLabel: 'e^(-r²)  |  0 ≤ r ≤ 2'
  },
  {
    id: 'thomas-ex2-annulus-paraboloid',
    cartesianFormulaTex: 'f(x, y) = 1 + x^2 + y^2 = 1 + r^2',
    polarIntegralTex:
      '\\int_{0}^{\\pi} \\int_{1}^{2} (1 + r^2)\\,r\\,dr\\,d\\theta = \\frac{21\\pi}{4}',
    boundsTex: '0 \\le \\theta \\le \\pi,\\quad 1 \\le r \\le 2',
    thetaMin: 0,
    thetaMax: Math.PI,
    rMaxDisplay: 2,
    exactIntegral: (21 * Math.PI) / 4,
    exactArea: (3 * Math.PI) / 2,
    shortLabel: '1 + r²  |  1 ≤ r ≤ 2, y ≥ 0'
  },
  {
    id: 'thomas-ex3-cardioid-area',
    cartesianFormulaTex: 'f(r, \\theta) = 1 \\quad (\\text{Cardioid Area})',
    polarIntegralTex:
      '\\int_{0}^{2\\pi} \\int_{0}^{1 + \\cos\\theta} 1\\,r\\,dr\\,d\\theta = \\frac{3\\pi}{2}',
    boundsTex: '0 \\le \\theta \\le 2\\pi,\\quad 0 \\le r \\le 1 + \\cos\\theta',
    thetaMin: 0,
    thetaMax: 2 * Math.PI,
    rMaxDisplay: 2,
    exactIntegral: (3 * Math.PI) / 2,
    exactArea: (3 * Math.PI) / 2,
    shortLabel: '1 · r dr dθ  |  r ≤ 1 + cos θ'
  },
  {
    id: 'ai-radial-gaussian-pdf',
    cartesianFormulaTex: 'p(x, y) = \\frac{1}{2\\pi} e^{-(x^2+y^2)/2}',
    polarIntegralTex:
      '\\int_{0}^{2\\pi} \\int_{0}^{2} \\frac{1}{2\\pi} e^{-r^2/2}\\,r\\,dr\\,d\\theta = 1 - e^{-2}',
    boundsTex: '0 \\le \\theta \\le 2\\pi,\\quad 0 \\le r \\le 2 \\;(2\\sigma)',
    thetaMin: 0,
    thetaMax: 2 * Math.PI,
    rMaxDisplay: 2,
    exactIntegral: 1 - Math.exp(-2),
    exactArea: 4 * Math.PI,
    shortLabel: '(1/2π)e^(-r²/2)  |  Rayleigh'
  }
];

function clampVal(v: number, lo: number, hi: number): number {
  if (!Number.isFinite(v)) return lo;
  return Math.min(hi, Math.max(lo, v));
}

export function getDoublePolarModels(): readonly DoublePolarModelSpec[] {
  return DOUBLE_POLAR_MODELS;
}

export function getDoublePolarModel(
  modelId: DoublePolarModelId
): DoublePolarModelSpec {
  const found = DOUBLE_POLAR_MODELS.find((m) => m.id === modelId);
  return found ?? DOUBLE_POLAR_MODELS[0]!;
}

export function evaluateDoublePolarIntegrand(
  modelId: DoublePolarModelId,
  r: number
): number {
  switch (modelId) {
    case 'thomas-ex1-disk-gaussian':
      return Math.exp(-(r * r));
    case 'thomas-ex2-annulus-paraboloid':
      return 1 + r * r;
    case 'thomas-ex3-cardioid-area':
      return 1;
    case 'ai-radial-gaussian-pdf':
      return Math.exp(-(r * r) / 2) / (2 * Math.PI);
  }
}

export function evaluateDoublePolarRadialBounds(
  modelId: DoublePolarModelId,
  theta: number
): {readonly rMin: number; readonly rMax: number} {
  switch (modelId) {
    case 'thomas-ex1-disk-gaussian':
      return {rMin: 0, rMax: 2};
    case 'thomas-ex2-annulus-paraboloid':
      return {rMin: 1, rMax: 2};
    case 'thomas-ex3-cardioid-area':
      return {rMin: 0, rMax: Math.max(0, 1 + Math.cos(theta))};
    case 'ai-radial-gaussian-pdf':
      return {rMin: 0, rMax: 2};
  }
}

export function evaluateDoublePolarRayIntegral(
  modelId: DoublePolarModelId,
  theta: number
): number {
  switch (modelId) {
    case 'thomas-ex1-disk-gaussian':
      return 0.5 * (1 - Math.exp(-4));
    case 'thomas-ex2-annulus-paraboloid':
      return 21 / 4;
    case 'thomas-ex3-cardioid-area': {
      const rMax = Math.max(0, 1 + Math.cos(theta));
      return 0.5 * rMax * rMax;
    }
    case 'ai-radial-gaussian-pdf':
      return (1 - Math.exp(-2)) / (2 * Math.PI);
  }
}

function sumPolarGrid(
  modelId: DoublePolarModelId,
  nr: number,
  nTheta: number
): {readonly withR: number; readonly withoutR: number} {
  const spec = getDoublePolarModel(modelId);
  const dTheta = (spec.thetaMax - spec.thetaMin) / nTheta;
  let withR = 0;
  let withoutR = 0;

  for (let j = 0; j < nTheta; j += 1) {
    const thetaMid = spec.thetaMin + (j + 0.5) * dTheta;
    const {rMin, rMax} = evaluateDoublePolarRadialBounds(modelId, thetaMid);
    const dr = (rMax - rMin) / nr;
    if (dr <= 0) continue;

    for (let i = 0; i < nr; i += 1) {
      const rMid = rMin + (i + 0.5) * dr;
      const fVal = evaluateDoublePolarIntegrand(modelId, rMid);
      withR += fVal * rMid * dr * dTheta;
      withoutR += fVal * dr * dTheta;
    }
  }

  return {withR, withoutR};
}

export function evaluateDoubleIntegralPolar(
  input: DoublePolarInput
): DoublePolarResult {
  const spec = getDoublePolarModel(input.modelId);
  const nr = Math.min(16, Math.max(3, Math.round(Number.isFinite(input.nr) ? input.nr : 6)));
  const nTheta = Math.min(
    36,
    Math.max(6, Math.round(Number.isFinite(input.nTheta) ? input.nTheta : 12))
  );
  const includeJacobianR = input.includeJacobianR;

  const maxDeg = (spec.thetaMax * 180) / Math.PI;
  const minDeg = (spec.thetaMin * 180) / Math.PI;
  const rayAngleDeg = clampVal(input.rayAngleDeg, minDeg, maxDeg);
  const rayAngleRad = (rayAngleDeg * Math.PI) / 180;

  const dTheta = (spec.thetaMax - spec.thetaMin) / nTheta;
  const patches: DoublePolarSectorPatch[] = [];
  let polarSumWithR = 0;
  let polarSumWithoutR = 0;
  let maxWeightedVal = 1e-6;

  for (let j = 0; j < nTheta; j += 1) {
    const theta0 = spec.thetaMin + j * dTheta;
    const theta1 = theta0 + dTheta;
    const thetaMid = theta0 + 0.5 * dTheta;
    const {rMin, rMax} = evaluateDoublePolarRadialBounds(spec.id, thetaMid);
    const dr = (rMax - rMin) / nr;

    for (let i = 0; i < nr; i += 1) {
      const r0 = rMin + i * dr;
      const r1 = r0 + dr;
      const rMid = r0 + 0.5 * dr;
      const fVal = evaluateDoublePolarIntegrand(spec.id, rMid);
      const exactPatchArea = rMid * dr * dTheta;
      const omittedRPatchArea = dr * dTheta;

      const withRContrib = fVal * exactPatchArea;
      const withoutRContrib = fVal * omittedRPatchArea;
      polarSumWithR += withRContrib;
      polarSumWithoutR += withoutRContrib;

      const weighted = includeJacobianR ? fVal * rMid : fVal;
      if (weighted > maxWeightedVal) maxWeightedVal = weighted;

      patches.push({
        i,
        j,
        r0,
        r1,
        theta0,
        theta1,
        rMid,
        thetaMid,
        fVal,
        exactPatchArea,
        omittedRPatchArea,
        contribution: includeJacobianR ? withRContrib : withoutRContrib
      });
    }
  }

  const polarSum = includeJacobianR ? polarSumWithR : polarSumWithoutR;
  const absError = Math.abs(polarSum - spec.exactIntegral);
  const omitRErrorPct =
    (Math.abs(polarSumWithoutR - spec.exactIntegral) / spec.exactIntegral) * 100;

  const rayBounds = evaluateDoublePolarRadialBounds(spec.id, rayAngleRad);
  const rayIntegralValue = evaluateDoublePolarRayIntegral(spec.id, rayAngleRad);

  // Compare innermost vs outermost sector area along the active ray (or ray at theta=0 if rayRMax==0)
  const sampleBounds =
    rayBounds.rMax - rayBounds.rMin > 1e-6
      ? rayBounds
      : evaluateDoublePolarRadialBounds(spec.id, 0);
  const drSample = (sampleBounds.rMax - sampleBounds.rMin) / nr;
  const innerRMid = sampleBounds.rMin + 0.5 * drSample;
  const outerRMid = sampleBounds.rMax - 0.5 * drSample;
  const innerMostPatchArea = innerRMid * drSample * dTheta;
  const outerMostPatchArea = outerRMid * drSample * dTheta;
  const outerToInnerAreaRatio =
    innerMostPatchArea > 1e-12 ? outerMostPatchArea / innerMostPatchArea : 1;

  const convergencePairs: readonly (readonly [number, number])[] = [
    [4, 8],
    [8, 16],
    [16, 32],
    [32, 64]
  ];
  const convergenceRows: DoublePolarConvergenceRow[] = convergencePairs.map(
    ([cnr, cnt]) => {
      const sums = sumPolarGrid(spec.id, cnr, cnt);
      return {
        nr: cnr,
        nTheta: cnt,
        totalSectors: cnr * cnt,
        polarSumWithR: sums.withR,
        absErrorWithR: Math.abs(sums.withR - spec.exactIntegral),
        polarSumWithoutR: sums.withoutR,
        omitRError: Math.abs(sums.withoutR - spec.exactIntegral)
      };
    }
  );

  return {
    modelId: spec.id,
    nr,
    nTheta,
    includeJacobianR,
    exactIntegral: spec.exactIntegral,
    exactArea: spec.exactArea,
    polarSum,
    polarSumWithR,
    polarSumWithoutR,
    absError,
    omitRErrorPct,
    rayAngleDeg,
    rayAngleRad,
    rayRMin: rayBounds.rMin,
    rayRMax: rayBounds.rMax,
    rayIntegralValue,
    innerMostPatchArea,
    outerMostPatchArea,
    outerToInnerAreaRatio,
    maxWeightedVal,
    patches,
    convergenceRows
  };
}
