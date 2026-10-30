import type {MathResult, Point2D} from './index';

export type AngleMode = 'radians' | 'degrees';

export type Quadrant = 1 | 2 | 3 | 4;

export type SpecialAngle = Readonly<{
  labelTr: string;
  labelEn: string;
  radians: number;
  degrees: number;
}>;

export const SPECIAL_ANGLES: readonly SpecialAngle[] = [
  {labelTr: '0 (0°)', labelEn: '0 (0°)', radians: 0, degrees: 0},
  {labelTr: 'π/6 (30°)', labelEn: 'π/6 (30°)', radians: Math.PI / 6, degrees: 30},
  {labelTr: 'π/4 (45°)', labelEn: 'π/4 (45°)', radians: Math.PI / 4, degrees: 45},
  {labelTr: 'π/3 (60°)', labelEn: 'π/3 (60°)', radians: Math.PI / 3, degrees: 60},
  {labelTr: 'π/2 (90°)', labelEn: 'π/2 (90°)', radians: Math.PI / 2, degrees: 90},
  {labelTr: 'π (180°)', labelEn: 'π (180°)', radians: Math.PI, degrees: 180},
  {labelTr: '3π/2 (270°)', labelEn: '3π/2 (270°)', radians: (3 * Math.PI) / 2, degrees: 270},
  {labelTr: '2π (360°)', labelEn: '2π (360°)', radians: 2 * Math.PI, degrees: 360}
];

export type UnitCircleState = Readonly<{
  thetaRadians: number;
  thetaDegrees: number;
  cos: number;
  sin: number;
  tan: number | null;
  sec: number | null;
  csc: number | null;
  cot: number | null;
  isTanDefined: boolean;
  pythagoreanSum: number;
  quadrant: Quadrant;
  circlePoint: Point2D;
}>;

export function radiansToDegrees(rad: number): number {
  return (rad * 180) / Math.PI;
}

export function degreesToRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function normalizeRadians(rad: number): number {
  const twoPi = 2 * Math.PI;
  let normalized = rad % twoPi;
  if (normalized < 0) {
    normalized += twoPi;
  }
  return normalized;
}

export function evaluateUnitCircle(thetaRad: number): MathResult<UnitCircleState> {
  if (!Number.isFinite(thetaRad)) {
    return {
      ok: false,
      issues: [{code: 'NON_FINITE', messageKey: 'trig.nonFiniteAngle', details: {theta: thetaRad}}]
    };
  }

  const normalized = normalizeRadians(thetaRad);
  const cos = Math.cos(thetaRad);
  const sin = Math.sin(thetaRad);

  const isCosZero = Math.abs(cos) < 1e-11;
  const isSinZero = Math.abs(sin) < 1e-11;

  const tan = isCosZero ? null : sin / cos;
  const sec = isCosZero ? null : 1 / cos;
  const csc = isSinZero ? null : 1 / sin;
  const cot = isSinZero ? null : cos / sin;

  const pythagoreanSum = cos * cos + sin * sin;

  let quadrant: Quadrant = 1;
  if (normalized >= 0 && normalized < Math.PI / 2) {
    quadrant = 1;
  } else if (normalized >= Math.PI / 2 && normalized < Math.PI) {
    quadrant = 2;
  } else if (normalized >= Math.PI && normalized < (3 * Math.PI) / 2) {
    quadrant = 3;
  } else {
    quadrant = 4;
  }

  return {
    ok: true,
    value: {
      thetaRadians: thetaRad,
      thetaDegrees: radiansToDegrees(thetaRad),
      cos,
      sin,
      tan,
      sec,
      csc,
      cot,
      isTanDefined: !isCosZero,
      pythagoreanSum,
      quadrant,
      circlePoint: {x: cos, y: sin}
    },
    issues: []
  };
}

export type WaveSample = Readonly<{
  theta: number;
  sin: number;
  cos: number;
}>;

export function generateTrigWaveSamples(
  thetaMin = 0,
  thetaMax = 2 * Math.PI,
  count = 120
): readonly WaveSample[] {
  const step = (thetaMax - thetaMin) / count;
  const samples: WaveSample[] = [];

  for (let i = 0; i <= count; i += 1) {
    const theta = thetaMin + i * step;
    samples.push({
      theta,
      sin: Math.sin(theta),
      cos: Math.cos(theta)
    });
  }

  return samples;
}

export type PositionalEncodingVector = Readonly<{
  pos: number;
  dModel: number;
  values: readonly number[];
}>;

export function calculatePositionalEncoding(
  pos: number,
  dModel = 16
): PositionalEncodingVector {
  const values: number[] = [];
  for (let i = 0; i < dModel; i += 2) {
    const denominator = Math.pow(10000, (2 * i) / dModel);
    values.push(Math.sin(pos / denominator));
    if (i + 1 < dModel) {
      values.push(Math.cos(pos / denominator));
    }
  }

  return {pos, dModel, values};
}
