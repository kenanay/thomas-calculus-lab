import type { MathResult, Point2D } from './index';

export type ChainRuleModelId =
  | 'polynomial-power'
  | 'trig-composite'
  | 'gaussian-bell'
  | 'nested-harmonic'
  | 'three-stage';

export type ChainRuleModelMeta = Readonly<{
  id: ChainRuleModelId;
  nameTr: string;
  nameEn: string;
  innerLatex: string;
  outerLatex: string;
  compositeLatex: string;
  derivativeLatex: string;
  leibnizLatex: string;
  descriptionTr: string;
  descriptionEn: string;
  defaultX: number;
  xRange: readonly [number, number];
  isThreeStage: boolean;
}>;

export const CHAIN_RULE_MODELS: Record<ChainRuleModelId, ChainRuleModelMeta> = {
  'polynomial-power': {
    id: 'polynomial-power',
    nameTr: 'Polinom Kuvveti (Thomas Örnek 2)',
    nameEn: 'Polynomial Power (Thomas Ex. 2)',
    innerLatex: 'u = g(x) = 3x^2 + 1',
    outerLatex: 'y = f(u) = u^3',
    compositeLatex: 'F(x) = (3x^2 + 1)^3',
    derivativeLatex: "F'(x) = 3(3x^2 + 1)^2 \\cdot 6x = 18x(3x^2 + 1)^2",
    leibnizLatex: '\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx} = (3u^2) \\cdot (6x)',
    descriptionTr: 'Thomas s. 164 Örnek 2: Dış fonksiyon küp alma (f(u) = u³), iç fonksiyon parabolik çekirdektir (u = 3x² + 1).',
    descriptionEn: 'Thomas p. 164 Example 2: Outer function is cubing (f(u) = u³), inner function is quadratic (u = 3x² + 1).',
    defaultX: 1.0,
    xRange: [-1.5, 1.5],
    isThreeStage: false,
  },
  'trig-composite': {
    id: 'trig-composite',
    nameTr: 'Trigonometrik Doğrusal Argüman',
    nameEn: 'Trigonometric Linear Argument',
    innerLatex: 'u = g(x) = 2x - 1',
    outerLatex: 'y = f(u) = \\sin(u)',
    compositeLatex: 'F(x) = \\sin(2x - 1)',
    derivativeLatex: "F'(x) = \\cos(2x - 1) \\cdot 2 = 2\\cos(2x - 1)",
    leibnizLatex: '\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx} = (\\cos u) \\cdot 2',
    descriptionTr: 'Dalganın frekans çarpanı ve faz kayması türev katsayısını 2 katına çıkarır.',
    descriptionEn: 'The wave frequency multiplier scales the final rate of change by a factor of 2.',
    defaultX: 0.5,
    xRange: [-1.5, 2.5],
    isThreeStage: false,
  },
  'gaussian-bell': {
    id: 'gaussian-bell',
    nameTr: 'Gauss Çan Eğrisi (Üstel Çekirdek)',
    nameEn: 'Gaussian Bell (Exponential Kernel)',
    innerLatex: 'u = g(x) = -x^2',
    outerLatex: 'y = f(u) = e^u',
    compositeLatex: 'F(x) = e^{-x^2}',
    derivativeLatex: "F'(x) = e^{-x^2} \\cdot (-2x) = -2x e^{-x^2}",
    leibnizLatex: '\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx} = (e^u) \\cdot (-2x)',
    descriptionTr: 'Olasılık ve makine öğrenmesinde normal dağılım yoğunluk çekirdeğidir.',
    descriptionEn: 'The kernel of normal distribution widely used in probability and machine learning radial basis functions.',
    defaultX: 0.7,
    xRange: [-2.5, 2.5],
    isThreeStage: false,
  },
  'nested-harmonic': {
    id: 'nested-harmonic',
    nameTr: 'Karesel Harmonik Dalga',
    nameEn: 'Squared Harmonic Wave',
    innerLatex: 'u = g(x) = \\cos(x)',
    outerLatex: 'y = f(u) = u^2',
    compositeLatex: 'F(x) = \\cos^2(x)',
    derivativeLatex: "F'(x) = 2\\cos(x) \\cdot (-\\sin x) = -\\sin(2x)",
    leibnizLatex: '\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx} = (2u) \\cdot (-\\sin x)',
    descriptionTr: 'Kuvvet kuralı trigonometrik fonksiyonun dışına uygulandığında eksi sinüs çarpanı zincirlenir.',
    descriptionEn: 'Power rule applied externally to cosine produces an additional negative sine factor.',
    defaultX: 0.785398, // pi/4
    xRange: [-Math.PI, Math.PI],
    isThreeStage: false,
  },
  'three-stage': {
    id: 'three-stage',
    nameTr: 'Üç Kademeli Zincirleme',
    nameEn: 'Three-Stage Multi-Gear Chain',
    innerLatex: 'v = 2x, \\quad u = v^2 + 1',
    outerLatex: 'y = \\sqrt{u}',
    compositeLatex: 'F(x) = \\sqrt{4x^2 + 1}',
    derivativeLatex: "F'(x) = \\frac{1}{2\\sqrt{4x^2 + 1}} \\cdot 8x = \\frac{4x}{\\sqrt{4x^2 + 1}}",
    leibnizLatex: '\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dv} \\cdot \\frac{dv}{dx}',
    descriptionTr: 'Üç ardışık dişli mekanizması: x → v → u → y. Hız oranları üç aşamada ardışık olarak çarpılır.',
    descriptionEn: 'Three consecutive gears: x → v → u → y. Speed rates multiply across all three stages.',
    defaultX: 1.0,
    xRange: [-2.0, 2.0],
    isThreeStage: true,
  },
};

export type ThreeStageBreakdown = Readonly<{
  v: number;
  dvdx: number;
  u: number;
  dudv: number;
  y: number;
  dydu: number;
  dydx: number;
}>;

export type ChainRuleEvaluation = Readonly<{
  modelId: ChainRuleModelId;
  x: number;
  u: number;
  dudx: number;
  y: number;
  dydu: number;
  dydx: number;
  threeStage?: ThreeStageBreakdown;
  tangentLine: Readonly<{
    slope: number;
    intercept: number;
    formulaLatex: string;
  }>;
}>;

export type ChainPerturbationStep = Readonly<{
  x: number;
  dx: number;
  xPlusDx: number;
  u: number;
  uPlusDu: number;
  deltaU: number;
  approxDeltaU: number;
  y: number;
  yPlusDy: number;
  deltaY: number;
  approxDeltaY: number;
  ratioDeltaUOverDeltaX: number;
  ratioDeltaYOverDeltaU: number;
  ratioDeltaYOverDeltaX: number;
  productOfRatios: number;
}>;

export function evaluateChainRule(modelId: ChainRuleModelId, x: number): MathResult<ChainRuleEvaluation> {
  if (!Number.isFinite(x)) {
    return {
      ok: false,
      issues: [{ code: 'NON_FINITE', messageKey: 'chainRule.nonFiniteX', details: { x } }],
    };
  }

  let u = 0;
  let dudx = 0;
  let y = 0;
  let dydu = 0;
  let dydx = 0;
  let threeStage: ThreeStageBreakdown | undefined;

  switch (modelId) {
    case 'polynomial-power': {
      // u = 3x^2 + 1, y = u^3
      u = 3 * x * x + 1;
      dudx = 6 * x;
      y = Math.pow(u, 3);
      dydu = 3 * Math.pow(u, 2);
      dydx = dydu * dudx; // 18x(3x^2+1)^2
      break;
    }
    case 'trig-composite': {
      // u = 2x - 1, y = sin(u)
      u = 2 * x - 1;
      dudx = 2;
      y = Math.sin(u);
      dydu = Math.cos(u);
      dydx = dydu * dudx; // 2 cos(2x - 1)
      break;
    }
    case 'gaussian-bell': {
      // u = -x^2, y = e^u
      u = -(x * x);
      dudx = -2 * x;
      y = Math.exp(u);
      dydu = Math.exp(u);
      dydx = dydu * dudx; // -2x e^(-x^2)
      break;
    }
    case 'nested-harmonic': {
      // u = cos(x), y = u^2
      u = Math.cos(x);
      dudx = -Math.sin(x);
      y = u * u;
      dydu = 2 * u;
      dydx = dydu * dudx; // -sin(2x)
      break;
    }
    case 'three-stage': {
      // v = 2x, u = v^2 + 1, y = sqrt(u)
      const v = 2 * x;
      const dvdx = 2;
      u = v * v + 1;
      const dudv = 2 * v;
      if (u <= 0) {
        return {
          ok: false,
          issues: [{ code: 'DOMAIN', messageKey: 'chainRule.invalidRadicand', details: { u } }],
        };
      }
      y = Math.sqrt(u);
      dydu = 1 / (2 * Math.sqrt(u));
      dudx = dudv * dvdx; // = 4v = 8x
      dydx = dydu * dudv * dvdx; // = (1/(2sqrt(4x^2+1))) * 4x * 2 = 4x / sqrt(4x^2+1)
      threeStage = {
        v,
        dvdx,
        u,
        dudv,
        y,
        dydu,
        dydx,
      };
      break;
    }
  }

  // Normalize -0 to 0
  if (Object.is(dudx, -0)) dudx = 0;
  if (Object.is(dydu, -0)) dydu = 0;
  if (Object.is(dydx, -0)) dydx = 0;

  if (!Number.isFinite(y) || !Number.isFinite(dydx)) {
    return {
      ok: false,
      issues: [{ code: 'NON_FINITE', messageKey: 'chainRule.evaluationNonFinite', details: { x, y, dydx } }],
    };
  }

  const slope = dydx;
  const intercept = y - slope * x;
  const interceptSign = intercept >= 0 ? '+' : '-';
  const absIntercept = Math.abs(intercept).toFixed(3);
  const formulaLatex = `y = ${slope.toFixed(3)}x ${interceptSign} ${absIntercept}`;

  return {
    ok: true,
    value: {
      modelId,
      x,
      u,
      dudx,
      y,
      dydu,
      dydx,
      threeStage,
      tangentLine: {
        slope,
        intercept,
        formulaLatex,
      },
    },
    issues: [],
  };
}

export function simulateChainPerturbation(
  modelId: ChainRuleModelId,
  x: number,
  dx: number,
): MathResult<ChainPerturbationStep> {
  if (!Number.isFinite(x) || !Number.isFinite(dx) || Math.abs(dx) < 1e-12) {
    return {
      ok: false,
      issues: [{ code: 'NON_FINITE', messageKey: 'chainRule.invalidDx', details: { x, dx } }],
    };
  }

  const baseRes = evaluateChainRule(modelId, x);
  if (!baseRes.ok) return baseRes;

  const shiftedRes = evaluateChainRule(modelId, x + dx);
  if (!shiftedRes.ok) return shiftedRes;

  const base = baseRes.value;
  const shifted = shiftedRes.value;

  const deltaU = shifted.u - base.u;
  const approxDeltaU = base.dudx * dx;

  const deltaY = shifted.y - base.y;
  const approxDeltaY = base.dydx * dx;

  const ratioDeltaUOverDeltaX = deltaU / dx;
  const ratioDeltaYOverDeltaU = Math.abs(deltaU) > 1e-12 ? deltaY / deltaU : base.dydu;
  const ratioDeltaYOverDeltaX = deltaY / dx;
  const productOfRatios = ratioDeltaYOverDeltaU * ratioDeltaUOverDeltaX;

  return {
    ok: true,
    value: {
      x,
      dx,
      xPlusDx: x + dx,
      u: base.u,
      uPlusDu: shifted.u,
      deltaU,
      approxDeltaU,
      y: base.y,
      yPlusDy: shifted.y,
      deltaY,
      approxDeltaY,
      ratioDeltaUOverDeltaX,
      ratioDeltaYOverDeltaU,
      ratioDeltaYOverDeltaX,
      productOfRatios,
    },
    issues: [],
  };
}

export type ChainRuleCurveSamples = Readonly<{
  compositePoints: readonly Point2D[];
  derivativePoints: readonly Point2D[];
  innerPoints: readonly Point2D[];
  outerPoints: readonly Point2D[];
}>;

export function sampleChainCurves(
  modelId: ChainRuleModelId,
  xMin?: number,
  xMax?: number,
  pointCount = 100,
): ChainRuleCurveSamples {
  const meta = CHAIN_RULE_MODELS[modelId];
  const startX = xMin ?? meta.xRange[0];
  const endX = xMax ?? meta.xRange[1];
  const count = Math.max(20, Math.min(pointCount, 300));
  const step = (endX - startX) / (count - 1);

  const compositePoints: Point2D[] = [];
  const derivativePoints: Point2D[] = [];
  const innerPoints: Point2D[] = [];

  let minU = Infinity;
  let maxU = -Infinity;

  for (let i = 0; i < count; i++) {
    const curX = startX + i * step;
    const evalRes = evaluateChainRule(modelId, curX);
    if (evalRes.ok) {
      compositePoints.push({ x: curX, y: evalRes.value.y });
      derivativePoints.push({ x: curX, y: evalRes.value.dydx });
      innerPoints.push({ x: curX, y: evalRes.value.u });
      if (evalRes.value.u < minU) minU = evalRes.value.u;
      if (evalRes.value.u > maxU) maxU = evalRes.value.u;
    }
  }

  // Outer function points f(u): sample u between [minU, maxU]
  const outerPoints: Point2D[] = [];
  const uSpan = Math.max(1.0, maxU - minU);
  const uStart = minU - 0.1 * uSpan;
  const uEnd = maxU + 0.1 * uSpan;
  const uStep = (uEnd - uStart) / (count - 1);

  for (let i = 0; i < count; i++) {
    const uVal = uStart + i * uStep;
    let yVal = 0;
    switch (modelId) {
      case 'polynomial-power':
        yVal = Math.pow(uVal, 3);
        break;
      case 'trig-composite':
        yVal = Math.sin(uVal);
        break;
      case 'gaussian-bell':
        yVal = Math.exp(uVal);
        break;
      case 'nested-harmonic':
        yVal = uVal * uVal;
        break;
      case 'three-stage':
        yVal = uVal >= 0 ? Math.sqrt(uVal) : 0;
        break;
    }
    if (Number.isFinite(yVal)) {
      outerPoints.push({ x: uVal, y: yVal });
    }
  }

  return {
    compositePoints,
    derivativePoints,
    innerPoints,
    outerPoints,
  };
}
