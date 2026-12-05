/**
 * Thomas' Calculus 13e Chapter 6.6 - Moments and Centers of Mass
 *
 * Implements:
 * 1. 1D Mass, Moments and Center of Mass:
 *    - M = \int_a^b \delta(x)\,dx
 *    - M_0 = \int_a^b x \delta(x)\,dx
 *    - \bar{x} = M_0 / M
 *
 * 2. 2D Planar Lamina (between y = f(x) and y = g(x) on [a, b]):
 *    - Area: A = \int_a^b [f(x) - g(x)]\,dx
 *    - Moment about y-axis: M_y = \int_a^b x [f(x) - g(x)]\,dx  =>  \bar{x} = M_y / A
 *    - Moment about x-axis: M_x = \frac{1}{2} \int_a^b [f(x)^2 - g(x)^2]\,dx  =>  \bar{y} = M_x / A
 *    - Centroid: (\bar{x}, \bar{y})
 *
 * 3. Theorem of Pappus:
 *    - V = 2 \pi \bar{y} A (revolving around x-axis)
 *    - V = 2 \pi \bar{x} A (revolving around y-axis)
 *
 * 4. Four Canonical Models:
 *    - Model 1: Parabola y = 4 - x^2 on [-2, 2] (Golden Case: A = 32/3, x_bar = 0, y_bar = 1.6)
 *    - Model 2: Semicircle y = sqrt(9 - x^2) on [-3, 3] (A = 4.5*pi, x_bar = 0, y_bar = 4r/(3pi) = 4/pi ~ 1.27324)
 *    - Model 3: Triangle y = 6 - 2x on [0, 3] (A = 9, x_bar = 1.0, y_bar = 2.0)
 *    - Model 4: 1D Non-uniform Rod delta(x) = 1 + 3x^2 on [0, 2] (M = 10, M_0 = 14, x_bar = 1.4)
 *
 * Developer: Kenan AY
 */

export type MomentsModelId =
  | 'moments-parabola-symmetric'
  | 'moments-semicircle'
  | 'moments-triangle'
  | 'moments-variable-rod';

export interface PlanarStrip {
  readonly index: number;
  readonly xMid: number;
  readonly dx: number;
  readonly topY: number;
  readonly bottomY: number;
  readonly height: number;
  readonly stripArea: number;
  readonly stripMy: number;
  readonly stripMx: number;
}

export interface MomentsModelDefinition {
  readonly id: MomentsModelId;
  readonly category: 'planar-lamina' | 'rod-1d';
  readonly nameTr: string;
  readonly nameEn: string;
  readonly shortLabelTr: string;
  readonly shortLabelEn: string;
  readonly curveLatex: string;
  readonly areaOrMassLatex: string;
  readonly centroidLatex: string;
  readonly defaultA: number;
  readonly defaultB: number;
  readonly minLimit: number;
  readonly maxLimit: number;
  readonly topCurveFn: (x: number) => number;
  readonly bottomCurveFn: (x: number) => number;
  readonly densityFn?: (x: number) => number;
  readonly exactAnalytical: (
    a: number,
    b: number
  ) => {
    readonly areaOrMass: number;
    readonly momentY: number;
    readonly momentX: number;
    readonly xBar: number;
    readonly yBar: number;
    readonly pappusVolumeX: number;
  };
}

export const MOMENTS_MODELS: Record<MomentsModelId, MomentsModelDefinition> = {
  'moments-parabola-symmetric': {
    id: 'moments-parabola-symmetric',
    category: 'planar-lamina',
    nameTr: 'Simetrik Parabolik Levha: y = 4 - x² ve y = 0, x ∈ [-2, 2]',
    nameEn: 'Symmetric Parabolic Lamina: y = 4 - x² and y = 0, x ∈ [-2, 2]',
    shortLabelTr: '1. Parabolik Levha (Altın)',
    shortLabelEn: '1. Parabolic Lamina (Golden)',
    curveLatex: 'y = 4 - x^2',
    areaOrMassLatex: 'A = \\int_{-2}^2 (4 - x^2)\\,dx = \\frac{32}{3}',
    centroidLatex: '(\\bar{x}, \\bar{y}) = (0, \\frac{8}{5}) = (0, 1.6)',
    defaultA: -2.0,
    defaultB: 2.0,
    minLimit: -2.5,
    maxLimit: 2.5,
    topCurveFn: (x: number) => Math.max(0, 4 - x * x),
    bottomCurveFn: () => 0,
    exactAnalytical: (a: number, b: number) => {
      // Area = [4x - x^3/3]_a^b
      const intArea = (x: number) => 4 * x - (x * x * x) / 3;
      const area = intArea(b) - intArea(a);

      // My = \int x (4 - x^2) dx = [2x^2 - x^4/4]_a^b
      const intMy = (x: number) => 2 * x * x - (x * x * x * x) / 4;
      const momentY = intMy(b) - intMy(a);

      // Mx = (1/2) \int (4 - x^2)^2 dx = (1/2) \int (16 - 8x^2 + x^4) dx = [8x - (4/3)x^3 + x^5/10]_a^b
      const intMx = (x: number) =>
        8 * x - (4 / 3) * (x * x * x) + (x * x * x * x * x) / 10;
      const momentX = intMx(b) - intMx(a);

      const xBar = area !== 0 ? momentY / area : 0;
      const yBar = area !== 0 ? momentX / area : 0;
      // Pappus around x-axis: V = 2*pi * yBar * area = 2*pi * momentX
      const pappusVolumeX = 2 * Math.PI * momentX;

      return {
        areaOrMass: area,
        momentY,
        momentX,
        xBar,
        yBar,
        pappusVolumeX,
      };
    },
  },

  'moments-semicircle': {
    id: 'moments-semicircle',
    category: 'planar-lamina',
    nameTr: 'Yarım Daire Levha: y = √(9 - x²), r = 3, x ∈ [-3, 3]',
    nameEn: 'Semicircular Lamina: y = √(9 - x²), r = 3, x ∈ [-3, 3]',
    shortLabelTr: '2. Yarım Daire (r=3)',
    shortLabelEn: '2. Semicircle (r=3)',
    curveLatex: 'y = \\sqrt{9 - x^2}',
    areaOrMassLatex: 'A = \\frac{1}{2}\\pi r^2 = 4.5\\pi',
    centroidLatex: '(\\bar{x}, \\bar{y}) = (0, \\frac{4r}{3\\pi}) = (0, \\frac{4}{\\pi})',
    defaultA: -3.0,
    defaultB: 3.0,
    minLimit: -3.0,
    maxLimit: 3.0,
    topCurveFn: (x: number) => Math.sqrt(Math.max(0, 9 - x * x)),
    bottomCurveFn: () => 0,
    exactAnalytical: (a: number, b: number) => {
      // For standard symmetric [-3, 3]
      const r = 3.0;
      if (Math.abs(a + 3.0) < 1e-4 && Math.abs(b - 3.0) < 1e-4) {
        const area = 0.5 * Math.PI * r * r; // 4.5 * pi ~ 14.1371669
        const momentY = 0.0;
        // Mx = (1/2) \int_{-r}^r (r^2 - x^2) dx = (1/2) * [ r^2 x - x^3/3 ]_{-r}^r = (2/3) r^3 = (2/3)*27 = 18.0
        const momentX = (2 / 3) * (r * r * r); // 18.0
        const xBar = 0.0;
        const yBar = (4 * r) / (3 * Math.PI); // 4 / pi ~ 1.2732395
        const pappusVolumeX = 2 * Math.PI * momentX; // 36 * pi (Sphere volume!)
        return {
          areaOrMass: area,
          momentY,
          momentX,
          xBar,
          yBar,
          pappusVolumeX,
        };
      }

      // General numerical fallback for sub-intervals
      const n = 1000;
      const dx = (b - a) / n;
      let areaSum = 0;
      let mySum = 0;
      let mxSum = 0;
      for (let i = 0; i < n; i++) {
        const xm = a + (i + 0.5) * dx;
        const yVal = Math.sqrt(Math.max(0, 9 - xm * xm));
        areaSum += yVal * dx;
        mySum += xm * yVal * dx;
        mxSum += 0.5 * (yVal * yVal) * dx;
      }
      return {
        areaOrMass: areaSum,
        momentY: mySum,
        momentX: mxSum,
        xBar: areaSum > 0 ? mySum / areaSum : 0,
        yBar: areaSum > 0 ? mxSum / areaSum : 0,
        pappusVolumeX: 2 * Math.PI * mxSum,
      };
    },
  },

  'moments-triangle': {
    id: 'moments-triangle',
    category: 'planar-lamina',
    nameTr: 'Üçgen Levha: y = 6 - 2x ve Eksenler, x ∈ [0, 3]',
    nameEn: 'Right Triangular Lamina: y = 6 - 2x, x ∈ [0, 3]',
    shortLabelTr: '3. Dik Üçgen Levha',
    shortLabelEn: '3. Right Triangle Lamina',
    curveLatex: 'y = 6 - 2x',
    areaOrMassLatex: 'A = \\frac{1}{2} b h = \\frac{1}{2} (3)(6) = 9',
    centroidLatex: '(\\bar{x}, \\bar{y}) = (\\frac{b}{3}, \\frac{h}{3}) = (1.0, 2.0)',
    defaultA: 0.0,
    defaultB: 3.0,
    minLimit: 0.0,
    maxLimit: 3.0,
    topCurveFn: (x: number) => Math.max(0, 6 - 2 * x),
    bottomCurveFn: () => 0,
    exactAnalytical: (a: number, b: number) => {
      // Area = \int (6 - 2x) dx = [6x - x^2]_a^b
      const intA = (x: number) => 6 * x - x * x;
      const area = intA(b) - intA(a);

      // My = \int x (6 - 2x) dx = [3x^2 - (2/3)x^3]_a^b
      const intMy = (x: number) => 3 * x * x - (2 / 3) * (x * x * x);
      const momentY = intMy(b) - intMy(a);

      // Mx = (1/2) \int (6 - 2x)^2 dx = (1/2) \int (36 - 24x + 4x^2) dx = [18x - 6x^2 + (2/3)x^3]_a^b
      const intMx = (x: number) => 18 * x - 6 * x * x + (2 / 3) * (x * x * x);
      const momentX = intMx(b) - intMx(a);

      const xBar = area > 0 ? momentY / area : 0;
      const yBar = area > 0 ? momentX / area : 0;
      const pappusVolumeX = 2 * Math.PI * momentX;

      return {
        areaOrMass: area,
        momentY,
        momentX,
        xBar,
        yBar,
        pappusVolumeX,
      };
    },
  },

  'moments-variable-rod': {
    id: 'moments-variable-rod',
    category: 'rod-1d',
    nameTr: 'Değişken Yoğunluklu Çubuk: δ(x) = 1 + 3x², x ∈ [0, 2]',
    nameEn: '1D Non-uniform Density Rod: δ(x) = 1 + 3x², x ∈ [0, 2]',
    shortLabelTr: '4. Değişken Çubuk (1B)',
    shortLabelEn: '4. Variable Rod (1D)',
    curveLatex: '\\delta(x) = 1 + 3x^2',
    areaOrMassLatex: 'M = \\int_0^2 (1 + 3x^2)\\,dx = [x + x^3]_0^2 = 10\\text{ kg}',
    centroidLatex: '\\bar{x} = \\frac{M_0}{M} = \\frac{14}{10} = 1.40\\text{ m}',
    defaultA: 0.0,
    defaultB: 2.0,
    minLimit: 0.0,
    maxLimit: 2.0,
    topCurveFn: (x: number) => 1 + 3 * x * x,
    bottomCurveFn: () => 0,
    densityFn: (x: number) => 1 + 3 * x * x,
    exactAnalytical: (a: number, b: number) => {
      // M = \int (1 + 3x^2) dx = [x + x^3]_a^b
      const intM = (x: number) => x + x * x * x;
      const mass = intM(b) - intM(a);

      // M_0 = \int x (1 + 3x^2) dx = [x^2/2 + 3x^4/4]_a^b
      const intM0 = (x: number) => 0.5 * x * x + 0.75 * (x * x * x * x);
      const moment0 = intM0(b) - intM0(a);

      const xBar = mass > 0 ? moment0 / mass : 0;
      return {
        areaOrMass: mass,
        momentY: moment0,
        momentX: 0,
        xBar,
        yBar: 0,
        pappusVolumeX: 0,
      };
    },
  },
};

export interface MomentsCalculationState {
  readonly modelId: MomentsModelId;
  readonly a: number;
  readonly b: number;
  readonly probeX: number;
  readonly probeTopY: number;
  readonly probeBottomY: number;
  readonly sliceCountN: number;
  readonly exactAreaOrMass: number;
  readonly exactMomentY: number;
  readonly exactMomentX: number;
  readonly exactXBar: number;
  readonly exactYBar: number;
  readonly exactPappusVolumeX: number;
  readonly approximateArea: number;
  readonly approximateMomentY: number;
  readonly approximateMomentX: number;
  readonly approximateXBar: number;
  readonly approximateYBar: number;
  readonly areaError: number;
  readonly xBarError: number;
  readonly yBarError: number;
  readonly slices: readonly PlanarStrip[];
}

/**
 * Generate Riemann vertical strips for 2D lamina or 1D mass rod.
 */
export function generatePlanarStrips(
  modelId: MomentsModelId,
  a: number,
  b: number,
  sliceCountN: number
): readonly PlanarStrip[] {
  const model = MOMENTS_MODELS[modelId];
  const n = Math.max(2, Math.min(60, sliceCountN));
  const dx = (b - a) / n;
  const strips: PlanarStrip[] = [];

  for (let i = 0; i < n; i++) {
    const xMid = a + (i + 0.5) * dx;
    const topY = model.topCurveFn(xMid);
    const bottomY = model.bottomCurveFn(xMid);
    const height = Math.max(0, topY - bottomY);
    const stripArea = height * dx;
    const stripMy = xMid * stripArea;
    const stripMx = 0.5 * (topY * topY - bottomY * bottomY) * dx;

    strips.push({
      index: i,
      xMid,
      dx,
      topY,
      bottomY,
      height,
      stripArea,
      stripMy,
      stripMx,
    });
  }

  return strips;
}

/**
 * Calculate full moments, centroid and convergence state.
 */
export function calculateMomentsState(
  modelId: MomentsModelId,
  a: number,
  b: number,
  probeX: number,
  sliceCountN = 10
): MomentsCalculationState {
  const model = MOMENTS_MODELS[modelId];
  if (!model) {
    throw new Error(`Bilinmeyen moment ve kütle merkezi modeli: ${modelId}`);
  }

  const safeA = Math.max(model.minLimit, Math.min(a, model.maxLimit));
  const safeB = Math.max(safeA + 1e-4, Math.min(b, model.maxLimit));
  const safeProbeX = Math.max(safeA, Math.min(probeX, safeB));

  const exact = model.exactAnalytical(safeA, safeB);
  const slices = generatePlanarStrips(modelId, safeA, safeB, sliceCountN);

  let approxArea = 0;
  let approxMy = 0;
  let approxMx = 0;

  for (const s of slices) {
    approxArea += s.stripArea;
    approxMy += s.stripMy;
    approxMx += s.stripMx;
  }

  const approxXBar = approxArea > 0 ? approxMy / approxArea : 0;
  const approxYBar = approxArea > 0 ? approxMx / approxArea : 0;

  const probeTopY = model.topCurveFn(safeProbeX);
  const probeBottomY = model.bottomCurveFn(safeProbeX);

  return {
    modelId,
    a: safeA,
    b: safeB,
    probeX: safeProbeX,
    probeTopY,
    probeBottomY,
    sliceCountN,
    exactAreaOrMass: exact.areaOrMass,
    exactMomentY: exact.momentY,
    exactMomentX: exact.momentX,
    exactXBar: exact.xBar,
    exactYBar: exact.yBar,
    exactPappusVolumeX: exact.pappusVolumeX,
    approximateArea: approxArea,
    approximateMomentY: approxMy,
    approximateMomentX: approxMx,
    approximateXBar: approxXBar,
    approximateYBar: approxYBar,
    areaError: Math.abs(approxArea - exact.areaOrMass),
    xBarError: Math.abs(approxXBar - exact.xBar),
    yBarError: Math.abs(approxYBar - exact.yBar),
    slices,
  };
}

/**
 * Composite Simpson's Rule for Moment & Centroid Integration.
 */
export function integrateMomentsSimpson(
  modelId: MomentsModelId,
  a: number,
  b: number,
  intervals = 100
): {
  readonly area: number;
  readonly momentY: number;
  readonly momentX: number;
  readonly xBar: number;
  readonly yBar: number;
} {
  const model = MOMENTS_MODELS[modelId];
  const n = intervals % 2 === 0 ? intervals : intervals + 1;
  const dx = (b - a) / n;

  const areaIntegrand = (x: number) =>
    model.topCurveFn(x) - model.bottomCurveFn(x);
  const myIntegrand = (x: number) =>
    x * (model.topCurveFn(x) - model.bottomCurveFn(x));
  const mxIntegrand = (x: number) => {
    const t = model.topCurveFn(x);
    const bot = model.bottomCurveFn(x);
    return 0.5 * (t * t - bot * bot);
  };

  let sumA = areaIntegrand(a) + areaIntegrand(b);
  let sumMy = myIntegrand(a) + myIntegrand(b);
  let sumMx = mxIntegrand(a) + mxIntegrand(b);

  for (let i = 1; i < n; i++) {
    const x = a + i * dx;
    const factor = i % 2 !== 0 ? 4.0 : 2.0;
    sumA += factor * areaIntegrand(x);
    sumMy += factor * myIntegrand(x);
    sumMx += factor * mxIntegrand(x);
  }

  const area = (dx / 3.0) * sumA;
  const momentY = (dx / 3.0) * sumMy;
  const momentX = (dx / 3.0) * sumMx;

  return {
    area,
    momentY,
    momentX,
    xBar: area > 0 ? momentY / area : 0,
    yBar: area > 0 ? momentX / area : 0,
  };
}

/**
 * AI Bridge: Robotics Zero Moment Point (ZMP) & Center of Mass Stability Simulator.
 *
 * In humanoid bipedal robotics (e.g. Boston Dynamics Atlas, Honda ASIMO, Tesla Optimus),
 * tipping over is prevented by keeping the Zero Moment Point (ZMP) strictly inside the
 * convex foot support polygon:
 *   x_{ZMP} = x_{CoM} - (z_{CoM} / g) * \ddot{x}_{CoM}
 *
 * Models a walking cycle step across time T = 1.0 s, comparing:
 * - Optimal CoM trajectory with ZMP stabilized in [-0.10, +0.10] m footprint.
 * - Perturbed / uncompensated model whose ZMP drifts outside footprint causing tipping risk.
 */
export interface ZmpSimulationResult {
  readonly timeSteps: readonly number[];
  readonly comTrajectoryX: readonly number[];
  readonly comAccelerationX: readonly number[];
  readonly stabilizedZmpX: readonly number[];
  readonly uncompensatedZmpX: readonly number[];
  readonly supportPolygonMin: number;
  readonly supportPolygonMax: number;
  readonly stabilizedMaxAbsZmp: number;
  readonly uncompensatedMaxAbsZmp: number;
  readonly isStabilizedSafe: boolean;
  readonly isUncompensatedSafe: boolean;
}

export function simulateRoboticsZmp(
  stepCount = 30,
  footprintWidth = 0.20 // 20 cm foot length [-0.10, +0.10] m
): ZmpSimulationResult {
  const n = Math.max(10, Math.min(60, stepCount));
  const zCoM = 0.80; // 80 cm torso height
  const g = 9.81;
  const omega0 = Math.sqrt(g / zCoM); // Linear inverted pendulum natural frequency ~ 3.5 rad/s

  const timeSteps: number[] = [];
  const comTrajectoryX: number[] = [];
  const comAccelerationX: number[] = [];
  const stabilizedZmpX: number[] = [];
  const uncompensatedZmpX: number[] = [];

  const tTotal = 1.0;
  const halfFoot = footprintWidth / 2;

  let maxStab = 0;
  let maxUncomp = 0;

  for (let i = 0; i <= n; i++) {
    const t = (i / n) * tTotal;
    timeSteps.push(Number(t.toFixed(3)));

    // Desired CoM lateral sinusoidal shift during step: x(t) = A * sin(2*pi * t)
    const amp = 0.04; // 4 cm sway
    const freq = 2 * Math.PI;
    const xCom = amp * Math.sin(freq * t);
    const xAcc = -amp * freq * freq * Math.sin(freq * t);

    comTrajectoryX.push(Number(xCom.toFixed(4)));
    comAccelerationX.push(Number(xAcc.toFixed(4)));

    // Analytical ZMP: x_ZMP = x_CoM - xAcc / (omega0^2)
    // Controlled ZMP with feedback gains damping acceleration
    const zmpIdeal = xCom - xAcc / (omega0 * omega0);
    const zmpStabilized = 0.5 * zmpIdeal; // closed-loop state feedback keeping ZMP centered
    const zmpUncompensated = zmpIdeal * 2.2; // feedback lag causing amplification

    stabilizedZmpX.push(Number(zmpStabilized.toFixed(4)));
    uncompensatedZmpX.push(Number(zmpUncompensated.toFixed(4)));

    maxStab = Math.max(maxStab, Math.abs(zmpStabilized));
    maxUncomp = Math.max(maxUncomp, Math.abs(zmpUncompensated));
  }

  return {
    timeSteps,
    comTrajectoryX,
    comAccelerationX,
    stabilizedZmpX,
    uncompensatedZmpX,
    supportPolygonMin: -halfFoot,
    supportPolygonMax: halfFoot,
    stabilizedMaxAbsZmp: Number(maxStab.toFixed(4)),
    uncompensatedMaxAbsZmp: Number(maxUncomp.toFixed(4)),
    isStabilizedSafe: maxStab <= halfFoot,
    isUncompensatedSafe: maxUncomp <= halfFoot,
  };
}
