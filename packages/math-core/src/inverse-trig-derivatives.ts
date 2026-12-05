/**
 * @file inverse-trig-derivatives.ts
 * Pure TypeScript mathematics engine for Thomas' Calculus 13e Section 3.9:
 * "Inverse Trigonometric Functions" (Ters Trigonometrik Fonksiyonlar, s. 187–193).
 *
 * Covers:
 * - Principal restricted domains and ranges for arcsin, arccos, arctan, arcsec
 * - Analytic derivative evaluation:
 *     d/dx[arcsin x] = 1 / sqrt(1 - x^2)
 *     d/dx[arccos x] = -1 / sqrt(1 - x^2)
 *     d/dx[arctan x] = 1 / (1 + x^2)
 *     d/dx[arcsec x] = 1 / (|x| * sqrt(x^2 - 1))
 * - Singularity checks at boundary points (|x| = 1 for arcsin/arccos, |x| <= 1 for arcsec)
 * - Reference right triangle trigonometry data
 * - AI Bridge: Robot pose recovery via atan2(y, x) and Extended Kalman Filter (EKF) Jacobian gradients
 */

import type { MathResult, Point2D } from './index';

export type InverseTrigModelId =
  | 'arcsin'
  | 'arccos'
  | 'arctan'
  | 'arcsec'
  | 'arctan-composite';

export type InverseTrigTangentData = Readonly<{
  slope: number;
  intercept: number;
  point: Point2D;
  equationLatex: string;
  isVertical: boolean;
}>;

export type RightTriangleGeometry = Readonly<{
  opposite: number;
  adjacent: number;
  hypotenuse: number;
  angleRad: number;
  angleDeg: number;
  latexLabel: string;
}>;

export type InverseTrigEvalResult = Readonly<{
  modelId: InverseTrigModelId;
  x: number;
  y: number;
  derivative: number;
  isDerivativeDefined: boolean;
  tangent: InverseTrigTangentData;
  triangle: RightTriangleGeometry;
  domainInterval: string;
  rangeInterval: string;
  explanationTr: string;
  explanationEn: string;
}>;

export type RobotPoseJacobianResult = Readonly<{
  dx: number;
  dy: number;
  distance: number;
  headingRad: number;
  headingDeg: number;
  gradWrtX: number;
  gradWrtY: number;
  angularRateForUnitVx: number;
  angularRateForUnitVy: number;
  explanationTr: string;
  explanationEn: string;
}>;

export type InverseTrigModelMeta = Readonly<{
  id: InverseTrigModelId;
  nameTr: string;
  nameEn: string;
  fLatex: string;
  derivativeLatex: string;
  domainLatex: string;
  rangeLatex: string;
  descriptionTr: string;
  descriptionEn: string;
  domainRange: readonly [number, number];
  defaultX: number;
  minX: number;
  maxX: number;
  stepX: number;
}>;

export const INVERSE_TRIG_MODELS: Record<InverseTrigModelId, InverseTrigModelMeta> = {
  arcsin: {
    id: 'arcsin',
    nameTr: 'Ters Sinüs: arcsin(x) / sin⁻¹(x)',
    nameEn: 'Inverse Sine: arcsin(x) / sin⁻¹(x)',
    fLatex: 'y = \\arcsin(x)',
    derivativeLatex: '\\frac{dy}{dx} = \\frac{1}{\\sqrt{1 - x^2}} \\quad (-1 < x < 1)',
    domainLatex: '-1 \\le x \\le 1',
    rangeLatex: '-\\frac{\\pi}{2} \\le y \\le \\frac{\\pi}{2}',
    descriptionTr: "[-π/2, π/2] esas değer aralığında sinüsün tersidir. x = 0.5 için y = π/6 rad (30°) ve teğet eğimi 2/√3 ≈ 1.1547'dir.",
    descriptionEn: "Inverse of sine on principal interval [-π/2, π/2]. At x = 0.5, y = π/6 rad (30°) with tangent slope 2/√3 ≈ 1.1547.",
    domainRange: [-1.0, 1.0],
    defaultX: 0.5,
    minX: -0.98,
    maxX: 0.98,
    stepX: 0.02,
  },
  arccos: {
    id: 'arccos',
    nameTr: 'Ters Kosinüs: arccos(x) / cos⁻¹(x)',
    nameEn: 'Inverse Cosine: arccos(x) / cos⁻¹(x)',
    fLatex: 'y = \\arccos(x)',
    derivativeLatex: '\\frac{dy}{dx} = -\\frac{1}{\\sqrt{1 - x^2}} \\quad (-1 < x < 1)',
    domainLatex: '-1 \\le x \\le 1',
    rangeLatex: '0 \\le y \\le \\pi',
    descriptionTr: "arcsin(x) + arccos(x) = π/2 özdeşliği gereği türevi arcsin türevinin tam zıt işaretlisidir. x = 0.5 için y = π/3 ve eğim -2/√3'tür.",
    descriptionEn: "Due to arcsin(x) + arccos(x) = π/2, its derivative is the negative of arcsin. At x = 0.5, y = π/3 with slope -2/√3.",
    domainRange: [-1.0, 1.0],
    defaultX: 0.5,
    minX: -0.98,
    maxX: 0.98,
    stepX: 0.02,
  },
  arctan: {
    id: 'arctan',
    nameTr: 'Ters Tanjant: arctan(x) / tan⁻¹(x)',
    nameEn: 'Inverse Tangent: arctan(x) / tan⁻¹(x)',
    fLatex: 'y = \\arctan(x)',
    derivativeLatex: '\\frac{dy}{dx} = \\frac{1}{1 + x^2} \\quad (-\\infty < x < \\infty)',
    domainLatex: '-\\infty < x < \\infty',
    rangeLatex: '-\\frac{\\pi}{2} < y < \\frac{\\pi}{2}',
    descriptionTr: "Tüm reel eksende tanımlı ve pürüzsüzdür; türevi köklü terim içermeyen rasyonel cebirsel bir fonksiyondur: 1 / (1 + x²).",
    descriptionEn: "Defined and smooth across all real numbers; its derivative is a rational algebraic expression: 1 / (1 + x²).",
    domainRange: [-4.0, 4.0],
    defaultX: 1.0,
    minX: -3.5,
    maxX: 3.5,
    stepX: 0.1,
  },
  arcsec: {
    id: 'arcsec',
    nameTr: 'Ters Sekant: arcsec(x) / sec⁻¹(x)',
    nameEn: 'Inverse Secant: arcsec(x) / sec⁻¹(x)',
    fLatex: 'y = \\operatorname{arcsec}(x)',
    derivativeLatex: '\\frac{dy}{dx} = \\frac{1}{|x|\\sqrt{x^2 - 1}} \\quad (|x| > 1)',
    domainLatex: '|x| \\ge 1',
    rangeLatex: '[0, \\frac{\\pi}{2}) \\cup (\\frac{\\pi}{2}, \\pi]',
    descriptionTr: "Thomas s. 190: Tanım kümesi |x| ≥ 1'dir. Mutlak değer terimi türevin her iki dalda da pozitif kalmasını sağlar.",
    descriptionEn: "Thomas p. 190: Domain is |x| ≥ 1. The absolute value term guarantees the derivative remains strictly positive on both branches.",
    domainRange: [1.0, 5.0],
    defaultX: 2.0,
    minX: 1.05,
    maxX: 4.5,
    stepX: 0.05,
  },
  'arctan-composite': {
    id: 'arctan-composite',
    nameTr: 'Bileşke Ters Tanjant: arctan(2x)',
    nameEn: 'Composite Inverse Tangent: arctan(2x)',
    fLatex: 'y = \\arctan(2x)',
    derivativeLatex: '\\frac{dy}{dx} = \\frac{2}{1 + 4x^2}',
    domainLatex: '-\\infty < x < \\infty',
    rangeLatex: '-\\frac{\\pi}{2} < y < \\frac{\\pi}{2}',
    descriptionTr: "Zincir kuralı uygulaması: d/dx[arctan(u)] = (1 / (1 + u²)) · du/dx. İç türev 2 katsayısı türevi ikiye katlar.",
    descriptionEn: "Chain rule demonstration: d/dx[arctan(u)] = (1 / (1 + u²)) · du/dx. The inner derivative 2 doubles the rate of change.",
    domainRange: [-3.0, 3.0],
    defaultX: 0.5,
    minX: -2.5,
    maxX: 2.5,
    stepX: 0.05,
  },
};

/**
 * Evaluates f(x) for the given inverse trigonometric model
 */
export function evaluateInverseTrigF(modelId: InverseTrigModelId, x: number): number {
  switch (modelId) {
    case 'arcsin':
      return Math.asin(Math.max(-1, Math.min(1, x)));
    case 'arccos':
      return Math.acos(Math.max(-1, Math.min(1, x)));
    case 'arctan':
      return Math.atan(x);
    case 'arcsec': {
      if (Math.abs(x) < 1.0) return NaN;
      return Math.acos(1 / x);
    }
    case 'arctan-composite':
      return Math.atan(2 * x);
  }
}

/**
 * Evaluates f'(x) analytically for the given inverse trigonometric model
 */
export function evaluateInverseTrigDerivative(modelId: InverseTrigModelId, x: number): number {
  switch (modelId) {
    case 'arcsin': {
      const denomSq = 1 - x * x;
      if (denomSq <= 1e-12) return Infinity;
      return 1 / Math.sqrt(denomSq);
    }
    case 'arccos': {
      const denomSq = 1 - x * x;
      if (denomSq <= 1e-12) return -Infinity;
      return -1 / Math.sqrt(denomSq);
    }
    case 'arctan':
      return 1 / (1 + x * x);
    case 'arcsec': {
      const denomSq = x * x - 1;
      if (denomSq <= 1e-12 || Math.abs(x) < 1) return Infinity;
      return 1 / (Math.abs(x) * Math.sqrt(denomSq));
    }
    case 'arctan-composite':
      return 2 / (1 + 4 * x * x);
  }
}

/**
 * Constructs right triangle geometry corresponding to the inverse trig evaluation
 */
function buildRightTriangle(modelId: InverseTrigModelId, x: number, angleRad: number): RightTriangleGeometry {
  const angleDeg = (angleRad * 180) / Math.PI;
  switch (modelId) {
    case 'arcsin': {
      const clampedX = Math.max(-0.999, Math.min(0.999, x));
      const opp = Math.abs(clampedX);
      const hyp = 1.0;
      const adj = Math.sqrt(Math.max(0, 1 - clampedX * clampedX));
      return {
        opposite: opp,
        adjacent: adj,
        hypotenuse: hyp,
        angleRad,
        angleDeg,
        latexLabel: `\\sin(y) = ${clampedX.toFixed(2)}, \\cos(y) = \\sqrt{1 - x^2} = ${adj.toFixed(3)}`,
      };
    }
    case 'arccos': {
      const clampedX = Math.max(-0.999, Math.min(0.999, x));
      const adj = Math.abs(clampedX);
      const hyp = 1.0;
      const opp = Math.sqrt(Math.max(0, 1 - clampedX * clampedX));
      return {
        opposite: opp,
        adjacent: adj,
        hypotenuse: hyp,
        angleRad,
        angleDeg,
        latexLabel: `\\cos(y) = ${clampedX.toFixed(2)}, \\sin(y) = \\sqrt{1 - x^2} = ${opp.toFixed(3)}`,
      };
    }
    case 'arctan':
    case 'arctan-composite': {
      const u = modelId === 'arctan-composite' ? 2 * x : x;
      const opp = Math.abs(u);
      const adj = 1.0;
      const hyp = Math.sqrt(1 + u * u);
      return {
        opposite: opp,
        adjacent: adj,
        hypotenuse: hyp,
        angleRad,
        angleDeg,
        latexLabel: `\\tan(y) = ${u.toFixed(2)}, \\sec^2(y) = 1 + x^2 = ${(hyp * hyp).toFixed(3)}`,
      };
    }
    case 'arcsec': {
      const hyp = Math.abs(x);
      const adj = 1.0;
      const opp = Math.sqrt(Math.max(0, hyp * hyp - 1));
      return {
        opposite: opp,
        adjacent: adj,
        hypotenuse: hyp,
        angleRad,
        angleDeg,
        latexLabel: `\\sec(y) = ${hyp.toFixed(2)}, \\tan(y) = \\sqrt{x^2 - 1} = ${opp.toFixed(3)}`,
      };
    }
  }
}

/**
 * Formats tangent line equation
 */
function formatTangentLine(slope: number, point: Point2D, isVertical: boolean): string {
  if (isVertical || !Number.isFinite(slope)) {
    return `x = ${point.x.toFixed(3)} (düşey teğet)`;
  }
  const c = point.y - slope * point.x;
  const mStr = slope.toFixed(3);
  const sign = c >= 0 ? '+' : '-';
  const cStr = Math.abs(c).toFixed(3);
  return `y = ${mStr}x ${sign} ${cStr}`;
}

/**
 * Evaluates the full inverse trigonometric derivative state at a probe point x
 */
export function evaluateInverseTrig(
  modelId: InverseTrigModelId,
  x: number
): MathResult<InverseTrigEvalResult> {
  const meta = INVERSE_TRIG_MODELS[modelId];
  if (!meta) {
    return {
      ok: false,
      issues: [{ code: 'UNSUPPORTED', messageKey: 'model.unknown', details: { modelId } }],
    };
  }

  // Domain verification
  if ((modelId === 'arcsin' || modelId === 'arccos') && Math.abs(x) > 1.0001) {
    return {
      ok: false,
      issues: [{ code: 'DOMAIN', messageKey: 'domain.arcsinOutOfRange', details: { x } }],
    };
  }
  if (modelId === 'arcsec' && Math.abs(x) < 0.9999) {
    return {
      ok: false,
      issues: [{ code: 'DOMAIN', messageKey: 'domain.arcsecRequiresAbsGeq1', details: { x } }],
    };
  }

  const y = evaluateInverseTrigF(modelId, x);
  const derivative = evaluateInverseTrigDerivative(modelId, x);
  const isDerivativeDefined = Number.isFinite(derivative);
  const isVertical = !isDerivativeDefined;

  const tangent: InverseTrigTangentData = {
    slope: isDerivativeDefined ? derivative : 0,
    intercept: isDerivativeDefined ? y - derivative * x : 0,
    point: { x, y },
    equationLatex: formatTangentLine(derivative, { x, y }, isVertical),
    isVertical,
  };

  const triangle = buildRightTriangle(modelId, x, y);

  const explanationTr = isDerivativeDefined
    ? `x = ${x.toFixed(2)} noktasında fonksiyon değeri y = ${y.toFixed(3)} rad (${((y * 180) / Math.PI).toFixed(1)}°). Analitik türev eğimi dy/dx = ${derivative.toFixed(4)}. Teğet denklemi: ${tangent.equationLatex}.`
    : `x = ${x.toFixed(2)} sınır noktasında payda sıfıra yaklaşır; teğet düşeydir (eğim sonsuzdur).`;

  const explanationEn = isDerivativeDefined
    ? `At x = ${x.toFixed(2)}, value is y = ${y.toFixed(3)} rad (${((y * 180) / Math.PI).toFixed(1)}°). The analytic derivative slope is dy/dx = ${derivative.toFixed(4)}. Tangent: ${tangent.equationLatex}.`
    : `At boundary point x = ${x.toFixed(2)}, the denominator vanishes; tangent is vertical (slope is infinite).`;

  return {
    ok: true,
    value: {
      modelId,
      x,
      y,
      derivative,
      isDerivativeDefined,
      tangent,
      triangle,
      domainInterval: meta.domainLatex,
      rangeInterval: meta.rangeLatex,
      explanationTr,
      explanationEn,
    },
    issues: [],
  };
}

/**
 * AI Bridge: Extended Kalman Filter (EKF) / Robot Pose Heading from coordinates (dx, dy)
 * θ = atan2(dy, dx)
 * ∂θ/∂dx = -dy / (dx^2 + dy^2)
 * ∂θ/∂dy = dx / (dx^2 + dy^2)
 */
export function evaluateRobotPoseJacobian(dx: number, dy: number): RobotPoseJacobianResult {
  const r2 = dx * dx + dy * dy;
  const dist = Math.sqrt(r2);

  if (dist < 1e-6) {
    return {
      dx,
      dy,
      distance: 0,
      headingRad: 0,
      headingDeg: 0,
      gradWrtX: 0,
      gradWrtY: 0,
      angularRateForUnitVx: 0,
      angularRateForUnitVy: 0,
      explanationTr: 'Robot hedef üzerinde; yönelim tekildir.',
      explanationEn: 'Robot is at target; heading is singular.',
    };
  }

  const headingRad = Math.atan2(dy, dx);
  const headingDeg = (headingRad * 180) / Math.PI;

  const gradWrtX = -dy / r2;
  const gradWrtY = dx / r2;

  const explanationTr =
    `Hedef göreceli konumu (Δx = ${dx.toFixed(2)}, Δy = ${dy.toFixed(2)}) için mesafe r = ${dist.toFixed(2)} m. Robot yönelim açısı θ = atan2(dy, dx) = ${headingRad.toFixed(3)} rad (${headingDeg.toFixed(1)}°). Açı duyarlılık Jacobian gradyanları: ∂θ/∂x = ${gradWrtX.toFixed(4)}, ∂θ/∂y = ${gradWrtY.toFixed(4)}. Bu gradyanlar EKF durum kovaryansını günceller.`;

  const explanationEn =
    `For target relative offset (Δx = ${dx.toFixed(2)}, Δy = ${dy.toFixed(2)}), range is r = ${dist.toFixed(2)} m. Heading angle θ = atan2(dy, dx) = ${headingRad.toFixed(3)} rad (${headingDeg.toFixed(1)}°). The Jacobian sensitivity gradients are ∂θ/∂x = ${gradWrtX.toFixed(4)}, ∂θ/∂y = ${gradWrtY.toFixed(4)}, powering EKF state covariance updates.`;

  return {
    dx,
    dy,
    distance: dist,
    headingRad,
    headingDeg,
    gradWrtX,
    gradWrtY,
    angularRateForUnitVx: gradWrtX,
    angularRateForUnitVy: gradWrtY,
    explanationTr,
    explanationEn,
  };
}

/**
 * Generates sample curve points for plotting
 */
export function generateInverseTrigCurvePoints(
  modelId: InverseTrigModelId,
  xMin: number,
  xMax: number,
  steps = 80
): readonly Point2D[] {
  const points: Point2D[] = [];
  const dx = (xMax - xMin) / steps;
  for (let i = 0; i <= steps; i++) {
    const x = xMin + i * dx;
    if ((modelId === 'arcsin' || modelId === 'arccos') && Math.abs(x) > 1.0) continue;
    if (modelId === 'arcsec' && Math.abs(x) < 1.0) continue;
    const y = evaluateInverseTrigF(modelId, x);
    if (Number.isFinite(y)) {
      points.push({ x, y });
    }
  }
  return points;
}
