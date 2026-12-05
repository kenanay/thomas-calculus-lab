import type { MathResult, Point2D } from './index';

export type ImplicitModelId =
  | 'circle'
  | 'folium-of-descartes'
  | 'ellipse'
  | 'astroid'
  | 'hyperbola';

export type ImplicitPresetPoint = Readonly<{
  label: string;
  x: number;
  y: number;
}>;

export type ImplicitModelMeta = Readonly<{
  id: ImplicitModelId;
  nameTr: string;
  nameEn: string;
  equationLatex: string;
  derivativeFormulaLatex: string;
  descriptionTr: string;
  descriptionEn: string;
  defaultPoint: ImplicitPresetPoint;
  presetPoints: readonly ImplicitPresetPoint[];
  plotBounds: Readonly<{
    xMin: number;
    xMax: number;
    yMin: number;
    yMax: number;
  }>;
}>;

export const IMPLICIT_MODELS: Record<ImplicitModelId, ImplicitModelMeta> = {
  circle: {
    id: 'circle',
    nameTr: 'Çember (Thomas Örnek 1)',
    nameEn: 'Circle (Thomas Ex. 1)',
    equationLatex: 'x^2 + y^2 = 25',
    derivativeFormulaLatex: '\\frac{dy}{dx} = -\\frac{x}{y}',
    descriptionTr: 'Yarıçapı 5 olan çember. (3, 4) noktasında teğet eğimi m = -3/4 = -0.75, normal eğimi ise merkezden geçen m_norm = 4/3 doğrusudur.',
    descriptionEn: 'Circle with radius 5. At (3, 4), tangent slope is -0.75, and the normal line passes through the origin with slope 4/3.',
    defaultPoint: { label: '(3, 4)', x: 3, y: 4 },
    presetPoints: [
      { label: '(3, 4)', x: 3, y: 4 },
      { label: '(4, 3)', x: 4, y: 3 },
      { label: '(-3, 4)', x: -3, y: 4 },
      { label: '(0, 5) [Yatay Teğet]', x: 0, y: 5 },
      { label: '(5, 0) [Düşey Teğet]', x: 5, y: 0 },
    ],
    plotBounds: { xMin: -6, xMax: 6, yMin: -6, yMax: 6 },
  },
  'folium-of-descartes': {
    id: 'folium-of-descartes',
    nameTr: 'Descartes Yaprağı (Thomas Örnek 2)',
    nameEn: 'Folium of Descartes (Thomas Ex. 2)',
    equationLatex: 'x^3 + y^3 - 9xy = 0',
    derivativeFormulaLatex: '\\frac{dy}{dx} = \\frac{3y - x^2}{y^2 - 3x}',
    descriptionTr: 'Thomas s. 172 Örnek 2: Tekil düğüm noktası ve asimptotu olan klasik cebirsel eğri. (4, 2) noktasında teğet eğimi 5/4 = 1.25’tir.',
    descriptionEn: 'Thomas p. 172 Ex. 2: Classic nodal algebraic curve. At (4, 2), tangent slope is 5/4 = 1.25, with normal slope -0.80.',
    defaultPoint: { label: '(4, 2)', x: 4, y: 2 },
    presetPoints: [
      { label: '(4, 2)', x: 4, y: 2 },
      { label: '(2, 4)', x: 2, y: 4 },
      { label: '(4.5, 4.5)', x: 4.5, y: 4.5 },
    ],
    plotBounds: { xMin: -3, xMax: 6.5, yMin: -3, yMax: 6.5 },
  },
  ellipse: {
    id: 'ellipse',
    nameTr: 'Elips Eğrisi',
    nameEn: 'Ellipse',
    equationLatex: 'x^2 + 4y^2 = 16',
    derivativeFormulaLatex: '\\frac{dy}{dx} = -\\frac{x}{4y}',
    descriptionTr: 'Yarı eksenleri a=4, b=2 olan elips. (2, √3) noktasında teğet eğimi -1/(2√3) ≈ -0.2887 olur.',
    descriptionEn: 'Ellipse with semi-axes a=4, b=2. Tangent slope at (2, √3) is -1/(2√3) ≈ -0.2887.',
    defaultPoint: { label: '(2, √3)', x: 2, y: Math.sqrt(3) },
    presetPoints: [
      { label: '(2, √3)', x: 2, y: Math.sqrt(3) },
      { label: '(0, 2) [Yatay]', x: 0, y: 2 },
      { label: '(-2, √3)', x: -2, y: Math.sqrt(3) },
      { label: '(4, 0) [Düşey]', x: 4, y: 0 },
    ],
    plotBounds: { xMin: -5, xMax: 5, yMin: -3, yMax: 3 },
  },
  astroid: {
    id: 'astroid',
    nameTr: 'Astroid (Yıldız Eğrisi)',
    nameEn: 'Astroid (Star Curve)',
    equationLatex: 'x^{2/3} + y^{2/3} = 4',
    derivativeFormulaLatex: '\\frac{dy}{dx} = -\\left(\\frac{y}{x}\\right)^{1/3}',
    descriptionTr: 'Dört sivri ucu (cusp) olan hiposikloid eğrisi. Birinci bölgede simetrik noktada teğet eğimi m = -1.0’dır.',
    descriptionEn: 'Four-cusped hypocycloid curve. In the first quadrant at x=y=2√2, tangent slope is exactly -1.0.',
    defaultPoint: { label: '(2.83, 2.83)', x: 2 * Math.SQRT2, y: 2 * Math.SQRT2 },
    presetPoints: [
      { label: '(2.83, 2.83)', x: 2 * Math.SQRT2, y: 2 * Math.SQRT2 },
      { label: '(-2.83, 2.83)', x: -2 * Math.SQRT2, y: 2 * Math.SQRT2 },
      { label: '(8, 0) [Sivri Uç]', x: 8, y: 0 },
      { label: '(0, 8) [Sivri Uç]', x: 0, y: 8 },
    ],
    plotBounds: { xMin: -9, xMax: 9, yMin: -9, yMax: 9 },
  },
  hyperbola: {
    id: 'hyperbola',
    nameTr: 'Hiperbol Eğrisi',
    nameEn: 'Hyperbola',
    equationLatex: 'x^2 - y^2 = 9',
    derivativeFormulaLatex: '\\frac{dy}{dx} = \\frac{x}{y}',
    descriptionTr: 'İki simetrik kolu olan eşkenar hiperbol. (5, 4) noktasında teğet eğimi m = 5/4 = 1.25’tir.',
    descriptionEn: 'Equilateral hyperbola with two symmetric branches. Tangent slope at (5, 4) is 1.25.',
    defaultPoint: { label: '(5, 4)', x: 5, y: 4 },
    presetPoints: [
      { label: '(5, 4)', x: 5, y: 4 },
      { label: '(5, -4)', x: 5, y: -4 },
      { label: '(-5, 4)', x: -5, y: 4 },
      { label: '(3, 0) [Tepe]', x: 3, y: 0 },
    ],
    plotBounds: { xMin: -7, xMax: 7, yMin: -6, yMax: 6 },
  },
};

export type ImplicitEvaluation = Readonly<{
  modelId: ImplicitModelId;
  x: number;
  y: number;
  residual: number;
  isExactOrClose: boolean;
  isVerticalTangent: boolean;
  slope: number | null;
  normalSlope: number | null;
  tangentEquation: string;
  normalEquation: string;
  secondDerivative: number | null;
}>;

export function evaluateImplicitFunction(
  modelId: ImplicitModelId,
  x: number,
  y: number,
): MathResult<ImplicitEvaluation> {
  if (!Number.isFinite(x) || !Number.isFinite(y)) {
    return {
      ok: false,
      issues: [{ code: 'NON_FINITE', messageKey: 'implicit.nonFiniteCoords', details: { x, y } }],
    };
  }

  let residual = 0;
  let slope: number | null = null;
  let isVerticalTangent = false;
  let secondDerivative: number | null = null;

  switch (modelId) {
    case 'circle': {
      // x^2 + y^2 = 25
      residual = x * x + y * y - 25;
      if (Math.abs(y) < 1e-10) {
        isVerticalTangent = true;
        slope = null;
      } else {
        slope = -x / y;
        // y'' = -25 / y^3
        secondDerivative = -25 / Math.pow(y, 3);
      }
      break;
    }
    case 'folium-of-descartes': {
      // x^3 + y^3 - 9xy = 0
      residual = Math.pow(x, 3) + Math.pow(y, 3) - 9 * x * y;
      const num = 3 * y - x * x;
      const den = y * y - 3 * x;
      if (Math.abs(den) < 1e-10) {
        isVerticalTangent = true;
        slope = null;
      } else {
        slope = num / den;
      }
      break;
    }
    case 'ellipse': {
      // x^2 + 4y^2 = 16
      residual = x * x + 4 * y * y - 16;
      if (Math.abs(y) < 1e-10) {
        isVerticalTangent = true;
        slope = null;
      } else {
        slope = -x / (4 * y);
        // y'' = -1 / (4y) - x(-x / (4y)) / (4y^2) = -1/(4y) - x^2/(16y^3) = -(4y^2 + x^2)/(16y^3) = -16/(16y^3) = -1/y^3
        secondDerivative = -1 / Math.pow(y, 3);
      }
      break;
    }
    case 'astroid': {
      // x^(2/3) + y^(2/3) = 4
      const absX = Math.abs(x);
      const absY = Math.abs(y);
      residual = Math.pow(absX, 2 / 3) + Math.pow(absY, 2 / 3) - 4;
      if (absX < 1e-10) {
        isVerticalTangent = true;
        slope = null;
      } else if (absY < 1e-10) {
        slope = 0;
      } else {
        const sign = Math.sign(x) * Math.sign(y);
        slope = -sign * Math.pow(absY / absX, 1 / 3);
      }
      break;
    }
    case 'hyperbola': {
      // x^2 - y^2 = 9
      residual = x * x - y * y - 9;
      if (Math.abs(y) < 1e-10) {
        isVerticalTangent = true;
        slope = null;
      } else {
        slope = x / y;
        // y'' = (y - x(x/y))/y^2 = (y^2 - x^2)/y^3 = -9 / y^3
        secondDerivative = -9 / Math.pow(y, 3);
      }
      break;
    }
  }

  // Normalize -0 to 0
  if (slope !== null && Object.is(slope, -0)) slope = 0;

  const isExactOrClose = Math.abs(residual) < 0.2;

  let normalSlope: number | null = null;
  let tangentEquation = '';
  let normalEquation = '';

  if (isVerticalTangent) {
    tangentEquation = `x = ${x.toFixed(3)}`;
    normalEquation = `y = ${y.toFixed(3)}`;
  } else if (slope !== null) {
    // Tangent: y - y0 = m(x - x0) -> y = m*x + (y0 - m*x0)
    const intercept = y - slope * x;
    const sign = intercept >= 0 ? '+' : '-';
    tangentEquation = `y = ${slope.toFixed(3)}x ${sign} ${Math.abs(intercept).toFixed(3)}`;

    if (Math.abs(slope) < 1e-10) {
      normalSlope = null; // vertical normal line
      normalEquation = `x = ${x.toFixed(3)}`;
    } else {
      normalSlope = -1 / slope;
      if (Object.is(normalSlope, -0)) normalSlope = 0;
      const normIntercept = y - normalSlope * x;
      const normSign = normIntercept >= 0 ? '+' : '-';
      normalEquation = `y = ${normalSlope.toFixed(3)}x ${normSign} ${Math.abs(normIntercept).toFixed(3)}`;
    }
  }

  return {
    ok: true,
    value: {
      modelId,
      x,
      y,
      residual,
      isExactOrClose,
      isVerticalTangent,
      slope,
      normalSlope,
      tangentEquation,
      normalEquation,
      secondDerivative,
    },
    issues: [],
  };
}

export type ImplicitCurveSegment = readonly Point2D[];

export function sampleImplicitCurve(modelId: ImplicitModelId): readonly ImplicitCurveSegment[] {
  const segments: Point2D[][] = [];

  switch (modelId) {
    case 'circle': {
      // Circle R = 5
      const pts: Point2D[] = [];
      const N = 120;
      for (let i = 0; i <= N; i++) {
        const theta = (i / N) * 2 * Math.PI;
        pts.push({ x: 5 * Math.cos(theta), y: 5 * Math.sin(theta) });
      }
      segments.push(pts);
      break;
    }
    case 'ellipse': {
      // x = 4 cos(t), y = 2 sin(t)
      const pts: Point2D[] = [];
      const N = 120;
      for (let i = 0; i <= N; i++) {
        const theta = (i / N) * 2 * Math.PI;
        pts.push({ x: 4 * Math.cos(theta), y: 2 * Math.sin(theta) });
      }
      segments.push(pts);
      break;
    }
    case 'astroid': {
      // x = 8 cos^3(t), y = 8 sin^3(t)
      const pts: Point2D[] = [];
      const N = 140;
      for (let i = 0; i <= N; i++) {
        const theta = (i / N) * 2 * Math.PI;
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);
        pts.push({ x: 8 * Math.pow(cosT, 3), y: 8 * Math.pow(sinT, 3) });
      }
      segments.push(pts);
      break;
    }
    case 'folium-of-descartes': {
      // Parametric form: x(t) = 3 a t / (1 + t^3), y(t) = 3 a t^2 / (1 + t^3), where 3a = 9 => a = 3
      // loop is t in (-1, inf), branch 2 in (-inf, -1)
      const a = 3;
      const ptsLoop: Point2D[] = [];
      // Loop region t from -0.85 to 15
      for (let i = 0; i <= 150; i++) {
        const t = -0.85 + (i / 150) * 12;
        const den = 1 + Math.pow(t, 3);
        if (Math.abs(den) > 1e-4) {
          const x = (3 * a * t) / den;
          const y = (3 * a * t * t) / den;
          if (x >= -4 && x <= 8 && y >= -4 && y <= 8) {
            ptsLoop.push({ x, y });
          }
        }
      }
      segments.push(ptsLoop);
      break;
    }
    case 'hyperbola': {
      // x^2 - y^2 = 9 => x = +- 3 cosh(t), y = 3 sinh(t)
      const rightBranch: Point2D[] = [];
      const leftBranch: Point2D[] = [];
      const N = 60;
      for (let i = 0; i <= N; i++) {
        const t = -1.6 + (i / N) * 3.2;
        const y = 3 * Math.sinh(t);
        const xRight = 3 * Math.cosh(t);
        const xLeft = -3 * Math.cosh(t);
        rightBranch.push({ x: xRight, y });
        leftBranch.push({ x: xLeft, y });
      }
      segments.push(rightBranch);
      segments.push(leftBranch);
      break;
    }
  }

  return segments;
}
