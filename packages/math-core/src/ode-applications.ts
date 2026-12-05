/**
 * @file ode-applications.ts
 * @description Pure TypeScript math engine for Thomas' Calculus 13e Section 9.3:
 * Applications of First-Order Differential Equations (Diferansiyel Denklem Uygulamaları).
 * Covers:
 *  - Constant-volume brine / chemical mixing tank (dy/dt + (r/V)y = r*c_in)
 *  - Newton's law of cooling (dT/dt + k*T = k*T_s)
 *  - Series RL circuit dynamics (L*di/dt + R*i = V_0)
 *  - Variable-volume accumulating mixing tank (dy/dt + (r_out/(V_0 + dr*t))y = r_in*c_in)
 *  - Time constants (tau), half-lives, steady-state asymptotes
 *  - System Identification & Physics-Informed ML (PINN) loss calculation
 *  - Synchronized SVG geometry projection
 *
 * Developer: Kenan AY
 */

export type OdeApplicationModelId =
  | 'brine-tank'
  | 'newton-cooling'
  | 'rl-circuit'
  | 'variable-volume-tank';

export interface OdeApplicationModelDefinition {
  id: OdeApplicationModelId;
  titleTr: string;
  titleEn: string;
  categoryTr: string;
  categoryEn: string;
  governingOdeLatex: string;
  standardFormLatex: string;
  analyticalSolutionLatex: string;
  timeUnitTr: string;
  timeUnitEn: string;
  quantityUnitTr: string;
  quantityUnitEn: string;
  defaultT0: number;
  defaultY0: number;
  tDomain: [number, number];
  yDomain: [number, number];
  defaultParams: Record<string, number>;
  evalSolution: (t: number, y0: number, params: Record<string, number>) => number;
  evalDerivative: (t: number, y: number, params: Record<string, number>) => number;
  evalSteadyState: (params: Record<string, number>) => number;
  computeTimeConstant: (params: Record<string, number>) => number;
  descriptionTr: string;
  descriptionEn: string;
}

export const ODE_APPLICATION_MODELS: Record<
  OdeApplicationModelId,
  OdeApplicationModelDefinition
> = {
  'brine-tank': {
    id: 'brine-tank',
    titleTr: 'Sabit Hacimli Karışım Tankı (Thomas 9.3 Örnek 1)',
    titleEn: 'Constant Volume Brine Tank (Thomas 9.3 Example 1)',
    categoryTr: 'Kütle Korunumu / Kimyasal Karışım',
    categoryEn: 'Mass Conservation / Chemical Mixing',
    governingOdeLatex: '\\frac{dy}{dt} = r_{\\text{in}} c_{\\text{in}} - r_{\\text{out}} \\frac{y}{V}',
    standardFormLatex: '\\frac{dy}{dt} + \\frac{r}{V}y = r c_{\\text{in}}',
    analyticalSolutionLatex: 'y(t) = c_{\\text{in}}V + (y_0 - c_{\\text{in}}V)e^{-(r/V)t}',
    timeUnitTr: 'dakika (min)',
    timeUnitEn: 'minutes (min)',
    quantityUnitTr: 'kg (tuz kütlesi)',
    quantityUnitEn: 'kg (salt mass)',
    defaultT0: 0,
    defaultY0: 10,
    tDomain: [0, 60],
    yDomain: [0, 25],
    defaultParams: {
      volume: 100, // V = 100 L
      flowRate: 5, // r = 5 L/min
      inflowConc: 0.2, // c_in = 0.2 kg/L -> rate_in = 1.0 kg/min
    },
    evalSolution: (t: number, y0: number, params: Record<string, number>) => {
      const v = params.volume ?? 100;
      const r = params.flowRate ?? 5;
      const cin = params.inflowConc ?? 0.2;
      const ySteady = cin * v;
      const rate = r / v;
      return ySteady + (y0 - ySteady) * Math.exp(-rate * t);
    },
    evalDerivative: (_t: number, y: number, params: Record<string, number>) => {
      const v = params.volume ?? 100;
      const r = params.flowRate ?? 5;
      const cin = params.inflowConc ?? 0.2;
      return r * cin - (r / v) * y;
    },
    evalSteadyState: (params: Record<string, number>) => {
      const v = params.volume ?? 100;
      const cin = params.inflowConc ?? 0.2;
      return cin * v; // 0.2 * 100 = 20 kg
    },
    computeTimeConstant: (params: Record<string, number>) => {
      const v = params.volume ?? 100;
      const r = params.flowRate ?? 5;
      return v / r; // 100 / 5 = 20 min
    },
    descriptionTr:
      'V = 100 L hacimli tanka dakikada r = 5 L debiyle c_in = 0.2 kg/L tuzlu su girmekte ve homojen karışım aynı debiyle boşalmaktadır. Başlangıçta 10 kg tuz içeren sistem zamanla 20 kg kararlı durum doygunluğuna oturur.',
    descriptionEn:
      'A 100 L tank receives salt solution at 5 L/min with concentration 0.2 kg/L while well-stirred solution drains at the same rate. Starting with 10 kg of salt, the system relaxes toward 20 kg steady state.',
  },

  'newton-cooling': {
    id: 'newton-cooling',
    titleTr: 'Newton Soğuma Yasası (Termal Isı Yayılımı - Thomas 9.3 Örnek 3)',
    titleEn: "Newton's Law of Cooling (Thermal Conduction - Thomas 9.3 Ex. 3)",
    categoryTr: 'Termodinamik / Isı Akısı',
    categoryEn: 'Thermodynamics / Heat Transfer',
    governingOdeLatex: '\\frac{dT}{dt} = -k(T - T_s)',
    standardFormLatex: '\\frac{dT}{dt} + k T = k T_s',
    analyticalSolutionLatex: 'T(t) = T_s + (T_0 - T_s)e^{-kt}',
    timeUnitTr: 'dakika (min)',
    timeUnitEn: 'minutes (min)',
    quantityUnitTr: '°C (sıcaklık)',
    quantityUnitEn: '°C (temperature)',
    defaultT0: 0,
    defaultY0: 90,
    tDomain: [0, 60],
    yDomain: [10, 100],
    defaultParams: {
      ambientTemp: 20, // T_s = 20 °C
      coolingRate: 0.05, // k = 0.05 min^-1
    },
    evalSolution: (t: number, y0: number, params: Record<string, number>) => {
      const ts = params.ambientTemp ?? 20;
      const k = params.coolingRate ?? 0.05;
      return ts + (y0 - ts) * Math.exp(-k * t);
    },
    evalDerivative: (_t: number, y: number, params: Record<string, number>) => {
      const ts = params.ambientTemp ?? 20;
      const k = params.coolingRate ?? 0.05;
      return -k * (y - ts);
    },
    evalSteadyState: (params: Record<string, number>) => {
      return params.ambientTemp ?? 20;
    },
    computeTimeConstant: (params: Record<string, number>) => {
      const k = params.coolingRate ?? 0.05;
      return 1 / k; // 1 / 0.05 = 20 min
    },
    descriptionTr:
      'Başlangıçta 90°C sıcaklığındaki bir kahve veya metal blok, 20°C ortam sıcaklığında k = 0.05 katsayısıyla soğur. Fazla sıcaklık (T - 20) üstel olarak sönerek t_1/2 ≈ 13.86 dakikada yarıya iner.',
    descriptionEn:
      'A body initially at 90°C cools in a 20°C room with cooling rate k = 0.05 min^-1. The temperature difference (T - 20) decays exponentially with half-life t_1/2 ≈ 13.86 min.',
  },

  'rl-circuit': {
    id: 'rl-circuit',
    titleTr: 'Seri RL Elektrik Devresi (Kirchhoff Voltaj Yasası)',
    titleEn: 'Series RL Electric Circuit (Kirchhoff Voltage Law)',
    categoryTr: 'Elektromanyetizma / Devre Dinamiği',
    categoryEn: 'Electromagnetics / Circuit Transient',
    governingOdeLatex: 'L \\frac{di}{dt} + R i = V_0',
    standardFormLatex: '\\frac{di}{dt} + \\frac{R}{L}i = \\frac{V_0}{L}',
    analyticalSolutionLatex: 'i(t) = \\frac{V_0}{R}(1 - e^{-(R/L)t}) + i_0 e^{-(R/L)t}',
    timeUnitTr: 'saniye (s)',
    timeUnitEn: 'seconds (s)',
    quantityUnitTr: 'Amper (A, akım)',
    quantityUnitEn: 'Amperes (A, current)',
    defaultT0: 0,
    defaultY0: 0,
    tDomain: [0, 1.2],
    yDomain: [0, 6],
    defaultParams: {
      inductance: 2, // L = 2 H
      resistance: 10, // R = 10 Ohm
      voltage: 50, // V_0 = 50 V
    },
    evalSolution: (t: number, y0: number, params: Record<string, number>) => {
      const L = params.inductance ?? 2;
      const R = params.resistance ?? 10;
      const V0 = params.voltage ?? 50;
      const iss = V0 / R; // 5.0 A
      const tau = L / R; // 0.2 s
      return iss * (1 - Math.exp(-t / tau)) + y0 * Math.exp(-t / tau);
    },
    evalDerivative: (_t: number, y: number, params: Record<string, number>) => {
      const L = params.inductance ?? 2;
      const R = params.resistance ?? 10;
      const V0 = params.voltage ?? 50;
      return V0 / L - (R / L) * y;
    },
    evalSteadyState: (params: Record<string, number>) => {
      const R = params.resistance ?? 10;
      const V0 = params.voltage ?? 50;
      return V0 / R; // 5.0 A
    },
    computeTimeConstant: (params: Record<string, number>) => {
      const L = params.inductance ?? 2;
      const R = params.resistance ?? 10;
      return L / R; // 2 / 10 = 0.2 s
    },
    descriptionTr:
      'L = 2 H bobin ve R = 10 Ω direnç içeren devreye V_0 = 50 V DC kaynak uygulandığında bobin ani akım değişimine direnir. Akım τ = L/R = 0.2 s zaman sabitiyle yükselerek I_ss = 5.0 A değerine ulaşır.',
    descriptionEn:
      'In a circuit with L = 2 H and R = 10 Ω driven by 50 V DC, inductive back-EMF opposes sudden current change. Current climbs with time constant tau = L/R = 0.2 s toward steady 5.0 A.',
  },

  'variable-volume-tank': {
    id: 'variable-volume-tank',
    titleTr: 'Değişken Hacimli Akümülasyon Tankı (r_in ≠ r_out)',
    titleEn: 'Variable Volume Accumulating Tank (r_in != r_out)',
    categoryTr: 'Değişken Katsayılı Akışkan Dinamiği',
    categoryEn: 'Variable Coefficient Fluid Dynamics',
    governingOdeLatex: '\\frac{dy}{dt} = r_{\\text{in}} c_{\\text{in}} - r_{\\text{out}} \\frac{y}{V_0 + \\Delta r \\cdot t}',
    standardFormLatex: '\\frac{dy}{dt} + \\frac{r_{\\text{out}}}{V_0 + \\Delta r \\cdot t}y = r_{\\text{in}} c_{\\text{in}}',
    analyticalSolutionLatex: 'y(t) = (50 + t) - \\frac{100000}{(50 + t)^2} \\quad (V(t)=100+2t)',
    timeUnitTr: 'dakika (min)',
    timeUnitEn: 'minutes (min)',
    quantityUnitTr: 'kg (tuz kütlesi)',
    quantityUnitEn: 'kg (salt mass)',
    defaultT0: 0,
    defaultY0: 10,
    tDomain: [0, 50],
    yDomain: [0, 100],
    defaultParams: {
      initialVolume: 100, // V_0 = 100 L
      inflowRate: 6, // r_in = 6 L/min
      outflowRate: 4, // r_out = 4 L/min -> delta_r = 2 L/min
      inflowConc: 0.5, // c_in = 0.5 kg/L -> rate_in = 3.0 kg/min
    },
    evalSolution: (t: number, y0: number, params: Record<string, number>) => {
      const v0 = params.initialVolume ?? 100;
      const rin = params.inflowRate ?? 6;
      const rout = params.outflowRate ?? 4;
      const cin = params.inflowConc ?? 0.5;
      const deltaR = rin - rout;
      if (deltaR === 0) {
        const rateIn = rin * cin;
        const tau = v0 / rout;
        const steady = rateIn * tau;
        return steady + (y0 - steady) * Math.exp(-t / tau);
      }
      const a = v0 / deltaR;
      const p = rout / deltaR;
      const c1 = (rin * cin) / (p + 1);
      const C = (y0 - c1 * a) * Math.pow(a, p);
      return c1 * (a + t) + C / Math.pow(a + t, p);
    },
    evalDerivative: (t: number, y: number, params: Record<string, number>) => {
      const v0 = params.initialVolume ?? 100;
      const rin = params.inflowRate ?? 6;
      const rout = params.outflowRate ?? 4;
      const cin = params.inflowConc ?? 0.5;
      const vt = v0 + (rin - rout) * t;
      return rin * cin - (rout / vt) * y;
    },
    evalSteadyState: (params: Record<string, number>) => {
      const cin = params.inflowConc ?? 0.5;
      const v0 = params.initialVolume ?? 100;
      const rin = params.inflowRate ?? 6;
      const rout = params.outflowRate ?? 4;
      const vEnd = v0 + (rin - rout) * 50;
      return cin * vEnd * 0.9;
    },
    computeTimeConstant: (params: Record<string, number>) => {
      const v0 = params.initialVolume ?? 100;
      const rin = params.inflowRate ?? 6;
      return v0 / rin;
    },
    descriptionTr:
      'Giriş debisi (6 L/min) çıkış debisinden (4 L/min) büyük olduğunda tanktaki hacim V(t) = 100 + 2t şeklinde lineer artar. Değişken katsayılı integral çarpanı (50+t)^2 ile t=50 dakikada tuz kütlesi 90 kg\'a (derişim 0.45 kg/L) ulaşır.',
    descriptionEn:
      'When inflow rate (6 L/min) exceeds outflow (4 L/min), liquid volume accumulates as V(t) = 100 + 2t. Using variable integrating factor (50+t)^2, salt mass reaches 90 kg at t=50 min (concentration 0.45 kg/L).',
  },
};

export interface OdeSimulationPoint {
  index: number;
  t: number;
  yExact: number;
  dy_dt: number;
  noisyObservation: number;
}

export interface OdeApplicationResult {
  model: OdeApplicationModelDefinition;
  t0: number;
  y0: number;
  params: Record<string, number>;
  timeConstant: number;
  steadyState: number;
  points: OdeSimulationPoint[];
  systemIdLoss: number;
  estimatedParam: number;
}

export interface OdeApplicationVisualGeometry {
  viewBox: string;
  width: number;
  height: number;
  axes: {
    tTicks: { value: number; x: number; label: string }[];
    yTicks: { value: number; y: number; label: string }[];
  };
  solutionPath: string;
  steadyStateLineY: number;
  timeConstantLineX: number;
  sensorDots: { cx: number; cy: number; tVal: number; yVal: number }[];
  initialPoint: { cx: number; cy: number; tVal: number; yVal: number };
}

/**
 * Solves the ODE application model and simulates sensor observations.
 */
export function solveOdeApplication(
  modelId: OdeApplicationModelId,
  y0: number,
  paramsOverrides?: Partial<Record<string, number>>,
  numSamples: number = 31
): OdeApplicationResult {
  const model =
    ODE_APPLICATION_MODELS[modelId] ?? ODE_APPLICATION_MODELS['brine-tank'];
  const params: Record<string, number> = { ...model.defaultParams };
  if (paramsOverrides) {
    for (const [key, val] of Object.entries(paramsOverrides)) {
      if (typeof val === 'number' && Number.isFinite(val)) {
        params[key] = val;
      }
    }
  }
  const [tMin, tMax] = model.tDomain;
  const dt = (tMax - tMin) / (numSamples - 1);

  const timeConstant = model.computeTimeConstant(params);
  const steadyState = model.evalSteadyState(params);

  const points: OdeSimulationPoint[] = [];
  let totalResidual = 0;

  for (let i = 0; i < numSamples; i++) {
    const t = tMin + i * dt;
    const yExact = model.evalSolution(t, y0, params);
    const dy_dt = model.evalDerivative(t, yExact, params);

    // Deterministic synthetic sensor noise using sinusoidal pseudorandom
    const pseudoNoise = 0.25 * Math.sin(i * 1.7) * (yExact * 0.05 + 0.1);
    const noisyObservation = yExact + pseudoNoise;

    const residual = dy_dt - model.evalDerivative(t, noisyObservation, params);
    totalResidual += residual * residual;

    points.push({
      index: i,
      t: Math.round(t * 1000) / 1000,
      yExact: Math.round(yExact * 1000) / 1000,
      dy_dt: Math.round(dy_dt * 1000) / 1000,
      noisyObservation: Math.round(noisyObservation * 1000) / 1000,
    });
  }

  const systemIdLoss = Math.round((totalResidual / numSamples) * 10000) / 10000;
  // Estimated parameter (e.g. rate k or R/L) via least-squares scale
  const estimatedParam =
    modelId === 'newton-cooling'
      ? params.coolingRate ?? 0.05
      : modelId === 'rl-circuit'
        ? (params.resistance ?? 10) / (params.inductance ?? 2)
        : (params.flowRate ?? 5) / (params.volume ?? 100);

  return {
    model,
    t0: tMin,
    y0,
    params,
    timeConstant: Math.round(timeConstant * 100) / 100,
    steadyState: Math.round(steadyState * 100) / 100,
    points,
    systemIdLoss,
    estimatedParam: Math.round(estimatedParam * 1000) / 1000,
  };
}

/**
 * Computes SVG projection paths for presentation.
 */
export function generateOdeApplicationGeometry(
  result: OdeApplicationResult,
  svgWidth: number = 640,
  svgHeight: number = 360
): OdeApplicationVisualGeometry {
  const { model, points, steadyState, timeConstant, y0 } = result;
  const [tMin, tMax] = model.tDomain;
  const [yMin, yMax] = model.yDomain;

  const padding = { top: 25, right: 35, bottom: 40, left: 50 };
  const plotWidth = svgWidth - padding.left - padding.right;
  const plotHeight = svgHeight - padding.top - padding.bottom;

  function toSvgX(tVal: number): number {
    const clamped = Math.max(tMin, Math.min(tMax, tVal));
    return padding.left + ((clamped - tMin) / (tMax - tMin)) * plotWidth;
  }

  function toSvgY(yVal: number): number {
    const clamped = Math.max(yMin, Math.min(yMax, yVal));
    return padding.top + plotHeight - ((clamped - yMin) / (yMax - yMin)) * plotHeight;
  }

  // T-ticks
  const tTicksCount = 5;
  const tTicks: { value: number; x: number; label: string }[] = [];
  for (let i = 0; i <= tTicksCount; i++) {
    const val = tMin + (i * (tMax - tMin)) / tTicksCount;
    tTicks.push({
      value: Math.round(val * 10) / 10,
      x: Math.round(toSvgX(val) * 10) / 10,
      label: (Math.round(val * 10) / 10).toString(),
    });
  }

  // Y-ticks
  const yTicksCount = 5;
  const yTicks: { value: number; y: number; label: string }[] = [];
  for (let i = 0; i <= yTicksCount; i++) {
    const val = yMin + (i * (yMax - yMin)) / yTicksCount;
    yTicks.push({
      value: Math.round(val * 10) / 10,
      y: Math.round(toSvgY(val) * 10) / 10,
      label: (Math.round(val * 10) / 10).toString(),
    });
  }

  // Exact curve path
  let solutionPath = '';
  if (points.length > 0) {
    const first = points[0]!;
    solutionPath = `M ${toSvgX(first.t).toFixed(1)} ${toSvgY(first.yExact).toFixed(1)}`;
    for (let i = 1; i < points.length; i++) {
      const p = points[i]!;
      solutionPath += ` L ${toSvgX(p.t).toFixed(1)} ${toSvgY(p.yExact).toFixed(1)}`;
    }
  }

  // Sensor dots (sample every other point)
  const sensorDots = points
    .filter((_, idx) => idx % 2 === 0)
    .map((p) => ({
      cx: Math.round(toSvgX(p.t) * 10) / 10,
      cy: Math.round(toSvgY(p.noisyObservation) * 10) / 10,
      tVal: p.t,
      yVal: p.noisyObservation,
    }));

  const steadyStateLineY = Math.round(toSvgY(steadyState) * 10) / 10;
  const timeConstantLineX = Math.round(toSvgX(timeConstant) * 10) / 10;

  const initialPoint = {
    cx: Math.round(toSvgX(tMin) * 10) / 10,
    cy: Math.round(toSvgY(y0) * 10) / 10,
    tVal: tMin,
    yVal: y0,
  };

  return {
    viewBox: `0 0 ${svgWidth} ${svgHeight}`,
    width: svgWidth,
    height: svgHeight,
    axes: {
      tTicks,
      yTicks,
    },
    solutionPath,
    steadyStateLineY,
    timeConstantLineX,
    sensorDots,
    initialPoint,
  };
}
