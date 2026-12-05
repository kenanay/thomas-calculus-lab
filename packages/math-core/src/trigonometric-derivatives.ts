import type { Point2D } from './index';

export type TrigFunctionId = 'sin' | 'cos' | 'tan' | 'cot' | 'sec' | 'csc';

export type TrigFunctionMeta = Readonly<{
  id: TrigFunctionId;
  nameTr: string;
  nameEn: string;
  latexExpr: string;
  latexDerivative: string;
  descriptionTr: string;
  descriptionEn: string;
  hasAsymptotes: boolean;
  period: number; // e.g. 2*PI or PI
}>;

export const TRIG_FUNCTIONS: Record<TrigFunctionId, TrigFunctionMeta> = {
  sin: {
    id: 'sin',
    nameTr: 'Sinüs f(x) = sin(x)',
    nameEn: 'Sine f(x) = sin(x)',
    latexExpr: '\\sin(x)',
    latexDerivative: '\\cos(x)',
    descriptionTr: 'Sinüs fonksiyonunun türevi kosinüstür: d/dx[sin(x)] = cos(x)',
    descriptionEn: 'The derivative of sine is cosine: d/dx[sin(x)] = cos(x)',
    hasAsymptotes: false,
    period: 2 * Math.PI,
  },
  cos: {
    id: 'cos',
    nameTr: 'Kosinüs f(x) = cos(x)',
    nameEn: 'Cosine f(x) = cos(x)',
    latexExpr: '\\cos(x)',
    latexDerivative: '-\\sin(x)',
    descriptionTr: 'Kosinüs fonksiyonunun türevi eksi sinüstür: d/dx[cos(x)] = -sin(x)',
    descriptionEn: 'The derivative of cosine is negative sine: d/dx[cos(x)] = -sin(x)',
    hasAsymptotes: false,
    period: 2 * Math.PI,
  },
  tan: {
    id: 'tan',
    nameTr: 'Tanjant f(x) = tan(x)',
    nameEn: 'Tangent f(x) = tan(x)',
    latexExpr: '\\tan(x)',
    latexDerivative: '\\sec^2(x)',
    descriptionTr: 'Tanjantın türevi sekant karedir: d/dx[tan(x)] = sec²(x)',
    descriptionEn: 'The derivative of tangent is secant squared: d/dx[tan(x)] = sec²(x)',
    hasAsymptotes: true,
    period: Math.PI,
  },
  sec: {
    id: 'sec',
    nameTr: 'Sekant f(x) = sec(x)',
    nameEn: 'Secant f(x) = sec(x)',
    latexExpr: '\\sec(x)',
    latexDerivative: '\\sec(x)\\tan(x)',
    descriptionTr: 'Sekantın türevi sekant çarpı tanjanttır: d/dx[sec(x)] = sec(x) tan(x)',
    descriptionEn: 'The derivative of secant is secant times tangent: d/dx[sec(x)] = sec(x) tan(x)',
    hasAsymptotes: true,
    period: 2 * Math.PI,
  },
  csc: {
    id: 'csc',
    nameTr: 'Kosekant f(x) = csc(x)',
    nameEn: 'Cosecant f(x) = csc(x)',
    latexExpr: '\\csc(x)',
    latexDerivative: '-\\csc(x)\\cot(x)',
    descriptionTr: 'Kosekantın türevi eksi kosekant çarpı kotanjanttır: d/dx[csc(x)] = -csc(x) cot(x)',
    descriptionEn: 'The derivative of cosecant is -csc(x) cot(x)',
    hasAsymptotes: true,
    period: 2 * Math.PI,
  },
  cot: {
    id: 'cot',
    nameTr: 'Kotanjant f(x) = cot(x)',
    nameEn: 'Cotangent f(x) = cot(x)',
    latexExpr: '\\cot(x)',
    latexDerivative: '-\\csc^2(x)',
    descriptionTr: 'Kotanjantın türevi eksi kosekant karedir: d/dx[cot(x)] = -csc²(x)',
    descriptionEn: 'The derivative of cotangent is -csc²(x)',
    hasAsymptotes: true,
    period: Math.PI,
  },
};

export type TrigPointEvaluation = Readonly<{
  x: number;
  y: number | null;
  derivative: number | null;
  isDefined: boolean;
  isAsymptote: boolean;
  tangentSlope: number | null;
  tangentAngleRad: number | null;
}>;

export type UnitCircleKinematics = Readonly<{
  theta: number; // in radians
  position: Point2D; // (cos(theta), sin(theta))
  velocity: Point2D; // (-sin(theta), cos(theta)) = d/dtheta [r(theta)]
  acceleration: Point2D; // (-cos(theta), -sin(theta)) = centripetal
  speed: number; // ||v|| = 1
  dotProductPosVel: number; // r . v = 0 (orthogonality proof)
  isOrthogonal: boolean;
}>;

export type TrigCurvePoint = Readonly<{
  x: number;
  y: number | null;
  dy: number | null;
  isDefined: boolean;
}>;

const EPSILON = 1e-7;

function cleanZero(val: number): number {
  return Math.abs(val) < 1e-12 ? 0 : val;
}

/**
 * Evaluates a trigonometric function and its analytical first derivative at x.
 */
export function evaluateTrigFunction(id: TrigFunctionId, x: number): TrigPointEvaluation {
  const sinVal = Math.sin(x);
  const cosVal = Math.cos(x);

  switch (id) {
    case 'sin': {
      const y = cleanZero(sinVal);
      const dy = cleanZero(cosVal);
      return {
        x,
        y,
        derivative: dy,
        isDefined: true,
        isAsymptote: false,
        tangentSlope: dy,
        tangentAngleRad: Math.atan(dy),
      };
    }
    case 'cos': {
      const y = cleanZero(cosVal);
      const dy = cleanZero(-sinVal);
      return {
        x,
        y,
        derivative: dy,
        isDefined: true,
        isAsymptote: false,
        tangentSlope: dy,
        tangentAngleRad: Math.atan(dy),
      };
    }
    case 'tan': {
      if (Math.abs(cosVal) < EPSILON) {
        return {
          x,
          y: null,
          derivative: null,
          isDefined: false,
          isAsymptote: true,
          tangentSlope: null,
          tangentAngleRad: null,
        };
      }
      const y = cleanZero(sinVal / cosVal);
      const dy = cleanZero(1 / (cosVal * cosVal));
      return {
        x,
        y,
        derivative: dy,
        isDefined: true,
        isAsymptote: false,
        tangentSlope: dy,
        tangentAngleRad: Math.atan(dy),
      };
    }
    case 'sec': {
      if (Math.abs(cosVal) < EPSILON) {
        return {
          x,
          y: null,
          derivative: null,
          isDefined: false,
          isAsymptote: true,
          tangentSlope: null,
          tangentAngleRad: null,
        };
      }
      const secVal = 1 / cosVal;
      const tanVal = sinVal / cosVal;
      const y = cleanZero(secVal);
      const dy = cleanZero(secVal * tanVal);
      return {
        x,
        y,
        derivative: dy,
        isDefined: true,
        isAsymptote: false,
        tangentSlope: dy,
        tangentAngleRad: Math.atan(dy),
      };
    }
    case 'csc': {
      if (Math.abs(sinVal) < EPSILON) {
        return {
          x,
          y: null,
          derivative: null,
          isDefined: false,
          isAsymptote: true,
          tangentSlope: null,
          tangentAngleRad: null,
        };
      }
      const cscVal = 1 / sinVal;
      const cotVal = cosVal / sinVal;
      const y = cleanZero(cscVal);
      const dy = cleanZero(-cscVal * cotVal);
      return {
        x,
        y,
        derivative: dy,
        isDefined: true,
        isAsymptote: false,
        tangentSlope: dy,
        tangentAngleRad: Math.atan(dy),
      };
    }
    case 'cot': {
      if (Math.abs(sinVal) < EPSILON) {
        return {
          x,
          y: null,
          derivative: null,
          isDefined: false,
          isAsymptote: true,
          tangentSlope: null,
          tangentAngleRad: null,
        };
      }
      const y = cleanZero(cosVal / sinVal);
      const dy = cleanZero(-1 / (sinVal * sinVal));
      return {
        x,
        y,
        derivative: dy,
        isDefined: true,
        isAsymptote: false,
        tangentSlope: dy,
        tangentAngleRad: Math.atan(dy),
      };
    }
  }
}

/**
 * Computes the n-th derivative of sine or cosine at x.
 * Periodic with order 4:
 * n % 4 == 0 -> f(x)
 * n % 4 == 1 -> f'(x)
 * n % 4 == 2 -> f''(x)
 * n % 4 == 3 -> f'''(x)
 */
export function evaluateHigherTrigDerivative(
  base: 'sin' | 'cos',
  order: number,
  x: number
): { value: number; labelLatex: string } {
  const normOrder = ((order % 4) + 4) % 4;

  if (base === 'sin') {
    switch (normOrder) {
      case 0:
        return { value: cleanZero(Math.sin(x)), labelLatex: '\\sin(x)' };
      case 1:
        return { value: cleanZero(Math.cos(x)), labelLatex: '\\cos(x)' };
      case 2:
        return { value: cleanZero(-Math.sin(x)), labelLatex: '-\\sin(x)' };
      case 3:
        return { value: cleanZero(-Math.cos(x)), labelLatex: '-\\cos(x)' };
    }
  } else {
    switch (normOrder) {
      case 0:
        return { value: cleanZero(Math.cos(x)), labelLatex: '\\cos(x)' };
      case 1:
        return { value: cleanZero(-Math.sin(x)), labelLatex: '-\\sin(x)' };
      case 2:
        return { value: cleanZero(-Math.cos(x)), labelLatex: '-\\cos(x)' };
      case 3:
        return { value: cleanZero(Math.sin(x)), labelLatex: '\\sin(x)' };
    }
  }
  return { value: 0, labelLatex: '0' };
}

/**
 * Evaluates the unit circle kinematics: position r(theta), velocity v(theta) = r'(theta),
 * speed ||v|| = 1, and the dot product r . v = 0 confirming perpendicularity.
 */
export function evaluateUnitCircleKinematics(theta: number): UnitCircleKinematics {
  const cosT = cleanZero(Math.cos(theta));
  const sinT = cleanZero(Math.sin(theta));

  const position: Point2D = { x: cosT, y: sinT };
  const velocity: Point2D = { x: cleanZero(-sinT), y: cleanZero(cosT) };
  const acceleration: Point2D = { x: cleanZero(-cosT), y: cleanZero(-sinT) };

  const speed = Math.sqrt(velocity.x * velocity.x + velocity.y * velocity.y);
  const dotProduct = cleanZero(position.x * velocity.x + position.y * velocity.y);

  return {
    theta,
    position,
    velocity,
    acceleration,
    speed: cleanZero(speed),
    dotProductPosVel: dotProduct,
    isOrthogonal: Math.abs(dotProduct) < 1e-9,
  };
}

/**
 * Computes difference quotient steps for sin(x):
 * [sin(x + h) - sin(x)] / h
 * = sin(x) * [(cos(h) - 1) / h] + cos(x) * [sin(h) / h]
 */
export function computeSineDifferenceQuotient(
  x: number,
  h: number
): {
  h: number;
  quotient: number;
  termCosHMinus1OverH: number;
  termSinHOverH: number;
  analyticalLimit: number;
  error: number;
} {
  const sinX = Math.sin(x);
  const cosX = Math.cos(x);

  const cosHMinus1OverH = (Math.cos(h) - 1) / h;
  const sinHOverH = Math.sin(h) / h;

  const quotient = (Math.sin(x + h) - sinX) / h;
  const analyticalLimit = cosX;

  return {
    h,
    quotient,
    termCosHMinus1OverH: cosHMinus1OverH,
    termSinHOverH: sinHOverH,
    analyticalLimit,
    error: Math.abs(quotient - analyticalLimit),
  };
}

/**
 * Samples curve points for f(x) and f'(x) across [xMin, xMax].
 */
export function sampleTrigCurves(
  id: TrigFunctionId,
  xMin: number,
  xMax: number,
  samples = 120
): readonly TrigCurvePoint[] {
  const points: TrigCurvePoint[] = [];
  const step = (xMax - xMin) / (samples - 1);

  for (let i = 0; i < samples; i++) {
    const x = xMin + i * step;
    const res = evaluateTrigFunction(id, x);

    // Filter extreme values around asymptotes to keep plots clean
    const maxY = 6;
    let safeY: number | null = res.y;
    let safeDy: number | null = res.derivative;

    if (safeY !== null && Math.abs(safeY) > maxY) {
      safeY = null;
    }
    if (safeDy !== null && Math.abs(safeDy) > maxY * 2) {
      safeDy = null;
    }

    points.push({
      x,
      y: safeY,
      dy: safeDy,
      isDefined: res.isDefined && safeY !== null,
    });
  }

  return points;
}
