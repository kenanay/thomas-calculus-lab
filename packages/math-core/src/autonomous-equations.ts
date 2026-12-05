/**
 * Thomas' Calculus 13e - Section 9.4: Graphical Solutions of Autonomous Equations
 * Pure TypeScript Mathematical Engine
 *
 * Implements:
 * - Autonomous differential equations dy/dt = f(y)
 * - Critical / equilibrium points f(y*) = 0
 * - Stability classification: Asymptotically stable (sink), Unstable (source), Semi-stable (node)
 * - Phase line intervals and direction vectors (up/down)
 * - Concavity and inflection points: d^2y/dt^2 = f'(y)f(y)
 * - 4 Canonical models:
 *   1. Verhulst Logistic Population Growth (Thomas 9.4 Ex. 1 & 2)
 *   2. Allee Critical Threshold Model (Thomas 9.4 Ex. 3)
 *   3. Terminal Velocity with Quadratic Drag (Thomas 9.4 Ex. 4)
 *   4. Cubic Semi-Stable Node Model
 * - Synchronized phase line & t-y trajectory visual projection
 *
 * Developer: Kenan AY
 */

export type AutonomousModelId =
  | 'verhulst-logistic'
  | 'allee-threshold'
  | 'terminal-velocity'
  | 'cubic-semi-stable';

export type StabilityType = 'asymptotically-stable' | 'unstable' | 'semi-stable';

export interface EquilibriumPoint {
  y: number;
  derivativeAtPoint: number; // f'(y*)
  stability: StabilityType;
  labelTr: string;
  labelEn: string;
  descriptionTr: string;
  descriptionEn: string;
}

export interface PhaseInterval {
  yMin: number;
  yMax: number;
  direction: 'up' | 'down' | 'zero';
  concavity: 'concave-up' | 'concave-down' | 'mixed';
  arrowLatex: string;
}

export interface AutonomousModelDefinition {
  id: AutonomousModelId;
  titleTr: string;
  titleEn: string;
  categoryTr: string;
  categoryEn: string;
  governingOdeLatex: string;
  secondDerivativeLatex: string;
  analyticalSolutionLatex?: string;
  defaultParams: Record<string, number>;
  defaultY0: number;
  tDomain: [number, number]; // [0, tMax]
  yDomain: [number, number]; // [yMin, yMax] for phase line and plot
  sampleY0s: number[];
  inflectionPoints: number[]; // where f'(y) = 0
  evalRhs: (y: number, params: Record<string, number>) => number;
  evalD_Rhs_Dy: (y: number, params: Record<string, number>) => number;
  findEquilibria: (params: Record<string, number>) => EquilibriumPoint[];
  evalExactSolution?: (t: number, y0: number, params: Record<string, number>) => number;
  descriptionTr: string;
  descriptionEn: string;
}

export interface AutonomousSimulationPoint {
  index: number;
  t: number;
  y: number;
  dy_dt: number;
  d2y_dt2: number;
}

export interface AutonomousSimulationResult {
  model: AutonomousModelDefinition;
  params: Record<string, number>;
  y0: number;
  equilibria: EquilibriumPoint[];
  inflectionPoints: number[];
  phaseIntervals: PhaseInterval[];
  activeTrajectory: AutonomousSimulationPoint[];
  sampleTrajectories: { y0: number; points: AutonomousSimulationPoint[] }[];
  optimizationAnalog: {
    potentialFunctionLatex: string;
    localMinima: number[];
    saddleOrMaxima: number[];
    descriptionTr: string;
    descriptionEn: string;
  };
}

export interface PhaseLineVisualGeometry {
  viewBox: string;
  width: number;
  height: number;
  axisX: number;
  yScale: { yMin: number; yMax: number; pxMin: number; pxMax: number };
  equilibriaMarkers: {
    yVal: number;
    py: number;
    stability: StabilityType;
    label: string;
  }[];
  arrows: {
    pyStart: number;
    pyEnd: number;
    direction: 'up' | 'down';
  }[];
  activePointY: number;
  activePointPy: number;
}

export interface TrajectoryVisualGeometry {
  viewBox: string;
  width: number;
  height: number;
  activePathD: string;
  samplePaths: { y0: number; pathD: string }[];
  equilibriumLines: { yVal: number; py: number; stability: StabilityType; label: string }[];
  inflectionLines: { yVal: number; py: number; label: string }[];
}

export const AUTONOMOUS_MODELS: Record<AutonomousModelId, AutonomousModelDefinition> = {
  'verhulst-logistic': {
    id: 'verhulst-logistic',
    titleTr: 'Verhulst Lojistik Nüfus Artışı (Thomas 9.4 Örnek 1 & 2)',
    titleEn: 'Verhulst Logistic Population Growth (Thomas 9.4 Ex. 1 & 2)',
    categoryTr: 'Nüfus Dinamiği / Sınırlı Büyüme',
    categoryEn: 'Population Dynamics / Bounded Growth',
    governingOdeLatex: '\\frac{dy}{dt} = r y \\left(1 - \\frac{y}{K}\\right)',
    secondDerivativeLatex: '\\frac{d^2y}{dt^2} = r^2 y \\left(1 - \\frac{y}{K}\\right)\\left(1 - \\frac{2y}{K}\\right)',
    analyticalSolutionLatex: 'y(t) = \\frac{K}{1 + \\left(\\frac{K - y_0}{y_0}\\right)e^{-rt}}',
    defaultParams: {
      growthRate: 1.0, // r = 1.0
      carryingCapacity: 100, // K = 100
    },
    defaultY0: 20,
    tDomain: [0, 6],
    yDomain: [0, 140],
    sampleY0s: [5, 20, 50, 80, 125],
    inflectionPoints: [50],
    evalRhs: (y: number, params: Record<string, number>) => {
      const r = params.growthRate ?? 1.0;
      const k = params.carryingCapacity ?? 100;
      return r * y * (1 - y / k);
    },
    evalD_Rhs_Dy: (y: number, params: Record<string, number>) => {
      const r = params.growthRate ?? 1.0;
      const k = params.carryingCapacity ?? 100;
      return r * (1 - (2 * y) / k);
    },
    findEquilibria: (params: Record<string, number>) => {
      const r = params.growthRate ?? 1.0;
      const k = params.carryingCapacity ?? 100;
      return [
        {
          y: 0,
          derivativeAtPoint: r,
          stability: 'unstable',
          labelTr: 'y = 0 (İtici / Kararsız Denge)',
          labelEn: 'y = 0 (Unstable Repeller)',
          descriptionTr: 'Sıfır nüfus kararsızdır; küçük bir birey girişi nüfusu büyütür.',
          descriptionEn: 'Zero population is unstable; any small influx initiates growth.',
        },
        {
          y: k,
          derivativeAtPoint: -r,
          stability: 'asymptotically-stable',
          labelTr: `y = ${k} (Çekici / Taşıma Kapasitesi Doygunluğu)`,
          labelEn: `y = ${k} (Asymptotically Stable Sink)`,
          descriptionTr: `Çevre taşıma kapasitesi (K = ${k}); tüm pozitif yörüngeler buraya yakınsar.`,
          descriptionEn: `Environmental carrying capacity (K = ${k}); all positive paths converge here.`,
        },
      ];
    },
    evalExactSolution: (t: number, y0: number, params: Record<string, number>) => {
      const r = params.growthRate ?? 1.0;
      const k = params.carryingCapacity ?? 100;
      if (y0 === 0) return 0;
      const c = (k - y0) / y0;
      return k / (1 + c * Math.exp(-r * t));
    },
    descriptionTr:
      'Pierre François Verhulst tarafından geliştirilen lojistik model, sınırsız Malthus büyümesi yerine kaynak kısıtını (K = 100) dikkate alır. y = K/2 = 50 seviyesinde büyüme hızı maksimuma ulaşarak eğri büküm noktası yapar.',
    descriptionEn:
      'The classic logistic equation incorporates environmental resistance via carrying capacity K = 100. Growth rate peaks at y = K/2 = 50 where the trajectory exhibits an inflection point.',
  },

  'allee-threshold': {
    id: 'allee-threshold',
    titleTr: 'Allee Kritik Eşik ve Yok Oluş Modeli (Thomas 9.4 Örnek 3)',
    titleEn: 'Allee Critical Threshold & Extinction Model (Thomas 9.4 Ex. 3)',
    categoryTr: 'Ekoloji / Eşikli Nüfus Dinamiği',
    categoryEn: 'Ecology / Threshold Population Dynamics',
    governingOdeLatex: '\\frac{dy}{dt} = -r y \\left(1 - \\frac{y}{M}\\right)\\left(1 - \\frac{y}{K}\\right)',
    secondDerivativeLatex: '\\frac{d^2y}{dt^2} = f\'(y)f(y)',
    defaultParams: {
      rate: 0.05,
      thresholdM: 30, // Minimum viable population M = 30
      capacityK: 100, // Carrying capacity K = 100
    },
    defaultY0: 45,
    tDomain: [0, 8],
    yDomain: [0, 130],
    sampleY0s: [15, 25, 35, 50, 80, 120],
    inflectionPoints: [65],
    evalRhs: (y: number, params: Record<string, number>) => {
      const r = params.rate ?? 0.05;
      const m = params.thresholdM ?? 30;
      const k = params.capacityK ?? 100;
      return -r * y * (1 - y / m) * (1 - y / k);
    },
    evalD_Rhs_Dy: (y: number, params: Record<string, number>) => {
      const r = params.rate ?? 0.05;
      const m = params.thresholdM ?? 30;
      const k = params.capacityK ?? 100;
      // f(y) = -r y (1 - y/m)(1 - y/k)
      // Product rule derivative
      const term1 = -r * (1 - y / m) * (1 - y / k);
      const term2 = -r * y * (-1 / m) * (1 - y / k);
      const term3 = -r * y * (1 - y / m) * (-1 / k);
      return term1 + term2 + term3;
    },
    findEquilibria: (params: Record<string, number>) => {
      const m = params.thresholdM ?? 30;
      const k = params.capacityK ?? 100;
      return [
        {
          y: 0,
          derivativeAtPoint: -0.05,
          stability: 'asymptotically-stable',
          labelTr: 'y = 0 (Çekici / Yok Oluş Doygunluğu)',
          labelEn: 'y = 0 (Stable Extinction Sink)',
          descriptionTr: 'Eşik altındaki popülasyonlar kaçınılmaz olarak sıfıra çöker (Allee çöküşü).',
          descriptionEn: 'Populations below threshold M collapse monotonically to zero.',
        },
        {
          y: m,
          derivativeAtPoint: 0.035,
          stability: 'unstable',
          labelTr: `y = ${m} (İtici / Kritik Eşik Eşel Değeri)`,
          labelEn: `y = ${m} (Unstable Critical Threshold)`,
          descriptionTr: `Minimum yaşayabilir eşik (M = ${m}); altındakiler yok olur, üstündekiler kapasiteye büyür.`,
          descriptionEn: `Minimum viable threshold (M = ${m}); divides extinction from survival.`,
        },
        {
          y: k,
          derivativeAtPoint: -0.1167,
          stability: 'asymptotically-stable',
          labelTr: `y = ${k} (Çekici / Taşıma Kapasitesi)`,
          labelEn: `y = ${k} (Stable Carrying Capacity Sink)`,
          descriptionTr: `Üst doygunluk seviyesi (K = ${k}); eşiği aşan popülasyon buraya ulaşır.`,
          descriptionEn: `Upper equilibrium capacity (K = ${k}); accessible when y0 > M.`,
        },
      ];
    },
    descriptionTr:
      'Allee etkisi: Belirli bir M eşiğinin altına düşen türler çiftleşme güçlüğü ve avlanma nedeniyle yok oluşa (y = 0) sürüklenir; eşiği aşanlar ise K taşıma kapasitesine ulaşır. Denge noktası y = M tam bir çatallanma (bifurcation) ayracıdır.',
    descriptionEn:
      'The Allee effect introduces a critical threshold M: populations below M collapse to extinction (y = 0), while populations above M survive and expand to capacity K. Point y = M acts as an unstable separatrix.',
  },

  'terminal-velocity': {
    id: 'terminal-velocity',
    titleTr: 'Hava Direnci ve Limit Hız (Terminal Velocity - Thomas 9.4 Örnek 4)',
    titleEn: 'Terminal Velocity with Air Resistance (Thomas 9.4 Ex. 4)',
    categoryTr: 'Klasik Mekanik / Akışkan Sürtünmesi',
    categoryEn: 'Classical Mechanics / Fluid Drag',
    governingOdeLatex: '\\frac{dv}{dt} = g - \\frac{k}{m}v^2',
    secondDerivativeLatex: '\\frac{d^2v}{dt^2} = -2\\frac{k}{m}v\\left(g - \\frac{k}{m}v^2\\right)',
    analyticalSolutionLatex: 'v(t) = v_{\\text{term}} \\tanh\\left(\\frac{gt}{v_{\\text{term}}}\\right)',
    defaultParams: {
      gravity: 9.8, // g = 9.8 m/s^2
      dragRatio: 0.098, // k/m = 0.098 -> v_term = sqrt(9.8/0.098) = 10 m/s
    },
    defaultY0: 0,
    tDomain: [0, 4],
    yDomain: [0, 18],
    sampleY0s: [0, 4, 10, 15],
    inflectionPoints: [],
    evalRhs: (v: number, params: Record<string, number>) => {
      const g = params.gravity ?? 9.8;
      const km = params.dragRatio ?? 0.098;
      return g - km * v * v;
    },
    evalD_Rhs_Dy: (v: number, params: Record<string, number>) => {
      const km = params.dragRatio ?? 0.098;
      return -2 * km * v;
    },
    findEquilibria: (params: Record<string, number>) => {
      const g = params.gravity ?? 9.8;
      const km = params.dragRatio ?? 0.098;
      const vTerm = Math.sqrt(g / km);
      return [
        {
          y: Math.round(vTerm * 100) / 100,
          derivativeAtPoint: -2 * km * vTerm,
          stability: 'asymptotically-stable',
          labelTr: `v = ${vTerm.toFixed(1)} m/s (Limit Hız Denge Noktası)`,
          labelEn: `v = ${vTerm.toFixed(1)} m/s (Terminal Velocity Sink)`,
          descriptionTr: 'Yerçekimi kuvveti ile karesel hava sürtünmesinin tam dengelendiği kararlı hız.',
          descriptionEn: 'Stable attractor where downward gravity balances quadratic aerodynamic drag.',
        },
      ];
    },
    evalExactSolution: (t: number, y0: number, params: Record<string, number>) => {
      const g = params.gravity ?? 9.8;
      const km = params.dragRatio ?? 0.098;
      const vTerm = Math.sqrt(g / km);
      if (y0 === 0) {
        return vTerm * Math.tanh((g * t) / vTerm);
      }
      // General closed form or numerical fallback
      const c = (vTerm + y0) / (vTerm - y0);
      const expTerm = Math.exp((2 * g * t) / vTerm);
      return vTerm * ((c * expTerm - 1) / (c * expTerm + 1));
    },
    descriptionTr:
      'Düşen bir cisim hızlandıkça karesel hava direnci (-k v^2) artar ve net ivme dv/dt sıfıra yaklaşır. Hangi başlangıç hızıyla fırlatılırsa fırlatılsın cisim limit hıza v_term = 10 m/s asimptotik olarak oturur.',
    descriptionEn:
      'As an object falls, quadratic atmospheric drag balances downward gravitational acceleration. From any initial velocity, speed asymptotically approaches the terminal velocity v_term = 10 m/s.',
  },

  'cubic-semi-stable': {
    id: 'cubic-semi-stable',
    titleTr: 'Kübik Yarı-Kararlı Denge Modeli (Semi-Stable Node)',
    titleEn: 'Cubic Semi-Stable Equilibrium Model (Semi-Stable Node)',
    categoryTr: 'Dinamik Sistemler / Çift Katlı Denge',
    categoryEn: 'Dynamical Systems / Double Root Node',
    governingOdeLatex: '\\frac{dy}{dt} = (y - 2)^2 (4 - y)',
    secondDerivativeLatex: '\\frac{d^2y}{dt^2} = f\'(y)f(y)',
    defaultParams: {
      root1: 2,
      root2: 4,
    },
    defaultY0: 1.0,
    tDomain: [0, 5],
    yDomain: [0, 5],
    sampleY0s: [0.5, 1.2, 2.5, 3.5, 4.5],
    inflectionPoints: [2.67], // f'(y) = (y-2)(8 - 3y) = 0 -> y = 8/3 ≈ 2.67
    evalRhs: (y: number, params: Record<string, number>) => {
      const r1 = params.root1 ?? 2;
      const r2 = params.root2 ?? 4;
      return Math.pow(y - r1, 2) * (r2 - y);
    },
    evalD_Rhs_Dy: (y: number, params: Record<string, number>) => {
      const r1 = params.root1 ?? 2;
      const r2 = params.root2 ?? 4;
      // f(y) = (y - r1)^2 (r2 - y)
      // f'(y) = 2(y - r1)(r2 - y) - (y - r1)^2 = (y - r1)[2(r2 - y) - (y - r1)] = (y - r1)(2r2 + r1 - 3y)
      return (y - r1) * (2 * r2 + r1 - 3 * y);
    },
    findEquilibria: (params: Record<string, number>) => {
      const r1 = params.root1 ?? 2;
      const r2 = params.root2 ?? 4;
      return [
        {
          y: r1,
          derivativeAtPoint: 0,
          stability: 'semi-stable',
          labelTr: `y = ${r1} (Yarı-Kararlı Denge / Node)`,
          labelEn: `y = ${r1} (Semi-Stable Equilibrium)`,
          descriptionTr: 'Aşağıdan gelen çözümler yaklaşırken (çekici), yukarıdaki çözümler uzaklaşır (itici).',
          descriptionEn: 'Attracting from below (dy/dt > 0) but repelling from above (dy/dt > 0).',
        },
        {
          y: r2,
          derivativeAtPoint: -Math.pow(r2 - r1, 2),
          stability: 'asymptotically-stable',
          labelTr: `y = ${r2} (Asimptotik Kararlı Denge / Sink)`,
          labelEn: `y = ${r2} (Stable Sink)`,
          descriptionTr: 'Tüm komşu yörüngelerin nihai olarak yakalandığı kararlı havza.',
          descriptionEn: 'Asymptotically stable attractor capturing all trajectories in y > r1.',
        },
      ];
    },
    descriptionTr:
      'Çift katlı kök içeren f(y) = (y - 2)^2 (4 - y) denkleminde y = 2 noktası yarı-kararlıdır: y < 2 için dy/dt > 0 olup 2ye yaklaşılır; ancak 2 < y < 4 için de dy/dt > 0 olduğundan 2den kaçıp 4e gidilir.',
    descriptionEn:
      'Featuring a repeated root, y = 2 is semi-stable: trajectories below 2 ascend toward 2, but trajectories immediately above 2 continue ascending away toward stable attractor y = 4.',
  },
};

/**
 * 4th-order Runge-Kutta numerical solver for autonomous equations dy/dt = f(y)
 */
export function rk4AutonomousSolve(
  evalRhs: (y: number, params: Record<string, number>) => number,
  y0: number,
  t0: number,
  tEnd: number,
  numSteps: number,
  params: Record<string, number>
): AutonomousSimulationPoint[] {
  const dt = (tEnd - t0) / numSteps;
  const points: AutonomousSimulationPoint[] = [];

  let currentY = y0;
  for (let i = 0; i <= numSteps; i++) {
    const t = t0 + i * dt;
    const dy_dt = evalRhs(currentY, params);
    // Numerical approximation of d^2y/dt^2
    const eps = 1e-4;
    const dy_dt_plus = evalRhs(currentY + eps, params);
    const f_prime = (dy_dt_plus - dy_dt) / eps;
    const d2y_dt2 = f_prime * dy_dt;

    points.push({
      index: i,
      t: Math.round(t * 1000) / 1000,
      y: Math.round(currentY * 1000) / 1000,
      dy_dt: Math.round(dy_dt * 1000) / 1000,
      d2y_dt2: Math.round(d2y_dt2 * 1000) / 1000,
    });

    if (i < numSteps) {
      const k1 = evalRhs(currentY, params);
      const k2 = evalRhs(currentY + 0.5 * dt * k1, params);
      const k3 = evalRhs(currentY + 0.5 * dt * k2, params);
      const k4 = evalRhs(currentY + dt * k3, params);
      currentY += (dt / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
    }
  }

  return points;
}

/**
 * Solves an autonomous differential equation model and computes stability/phase line intervals
 */
export function solveAutonomousEquation(
  modelId: AutonomousModelId,
  y0: number,
  paramsOverrides?: Partial<Record<string, number>>,
  numSteps: number = 60
): AutonomousSimulationResult {
  const model = AUTONOMOUS_MODELS[modelId] ?? AUTONOMOUS_MODELS['verhulst-logistic'];
  const params: Record<string, number> = { ...model.defaultParams };
  if (paramsOverrides) {
    for (const [key, val] of Object.entries(paramsOverrides)) {
      if (typeof val === 'number' && Number.isFinite(val)) {
        params[key] = val;
      }
    }
  }

  const [tMin, tMax] = model.tDomain;
  const equilibria = model.findEquilibria(params);

  // Active trajectory
  let activeTrajectory: AutonomousSimulationPoint[];
  if (model.evalExactSolution) {
    const dt = (tMax - tMin) / numSteps;
    activeTrajectory = [];
    for (let i = 0; i <= numSteps; i++) {
      const t = tMin + i * dt;
      const yVal = model.evalExactSolution(t, y0, params);
      const dy = model.evalRhs(yVal, params);
      const fPrime = model.evalD_Rhs_Dy(yVal, params);
      activeTrajectory.push({
        index: i,
        t: Math.round(t * 1000) / 1000,
        y: Math.round(yVal * 1000) / 1000,
        dy_dt: Math.round(dy * 1000) / 1000,
        d2y_dt2: Math.round(fPrime * dy * 1000) / 1000,
      });
    }
  } else {
    activeTrajectory = rk4AutonomousSolve(model.evalRhs, y0, tMin, tMax, numSteps, params);
  }

  // Sample trajectories across initial conditions
  const sampleTrajectories = model.sampleY0s.map((initY) => {
    let pts: AutonomousSimulationPoint[];
    if (model.evalExactSolution) {
      const dt = (tMax - tMin) / numSteps;
      pts = [];
      for (let i = 0; i <= numSteps; i++) {
        const t = tMin + i * dt;
        const yVal = model.evalExactSolution(t, initY, params);
        pts.push({
          index: i,
          t: Math.round(t * 1000) / 1000,
          y: Math.round(yVal * 1000) / 1000,
          dy_dt: Math.round(model.evalRhs(yVal, params) * 1000) / 1000,
          d2y_dt2: 0,
        });
      }
    } else {
      pts = rk4AutonomousSolve(model.evalRhs, initY, tMin, tMax, numSteps, params);
    }
    return { y0: initY, points: pts };
  });

  // Phase intervals partitioned by equilibrium points
  const sortedEq = [...equilibria].map((e) => e.y).sort((a, b) => a - b);
  const phaseIntervals: PhaseInterval[] = [];
  const boundaries = [model.yDomain[0], ...sortedEq, model.yDomain[1]];

  for (let b = 0; b < boundaries.length - 1; b++) {
    const low = boundaries[b];
    const high = boundaries[b + 1];
    if (low === undefined || high === undefined) continue;
    if (high - low < 1e-4) continue;
    const mid = (low + high) / 2;
    const testRhs = model.evalRhs(mid, params);
    const testFp = model.evalD_Rhs_Dy(mid, params);
    const testConcavity = testFp * testRhs;

    phaseIntervals.push({
      yMin: Math.round(low * 100) / 100,
      yMax: Math.round(high * 100) / 100,
      direction: testRhs > 1e-5 ? 'up' : testRhs < -1e-5 ? 'down' : 'zero',
      concavity:
        testConcavity > 1e-5
          ? 'concave-up'
          : testConcavity < -1e-5
            ? 'concave-down'
            : 'mixed',
      arrowLatex: testRhs > 0 ? '\\uparrow' : '\\downarrow',
    });
  }

  // Optimization analog (Gradient Flow: dy/dt = -dV/dy)
  const optimizationAnalog = {
    potentialFunctionLatex: 'V(y) = -\\int f(y)dy \\implies \\frac{dy}{dt} = -\\nabla V(y)',
    localMinima: equilibria.filter((e) => e.stability === 'asymptotically-stable').map((e) => e.y),
    saddleOrMaxima: equilibria
      .filter((e) => e.stability === 'unstable' || e.stability === 'semi-stable')
      .map((e) => e.y),
    descriptionTr:
      'Otonom sistem dy/dt = f(y) bir potansiyel fonksiyonunun gradyan akışı olarak yazılabilir: dy/dt = -V\'(y). Bu bakış açısıyla asimptotik kararlı noktalar yerel minimumlara (çekiciler), kararsız noktalar ise yerel maksimum veya eyer noktalarına karşılık gelir.',
    descriptionEn:
      'Any 1D autonomous ODE dy/dt = f(y) corresponds to continuous gradient flow on potential energy landscape V(y) = -∫ f(y)dy. Asymptotically stable sinks are local minima (attractors), while unstable sources are potential peaks or saddle repellers.',
  };

  return {
    model,
    params,
    y0,
    equilibria,
    inflectionPoints: model.inflectionPoints,
    phaseIntervals,
    activeTrajectory,
    sampleTrajectories,
    optimizationAnalog,
  };
}

/**
 * Generates visual geometries for both the Phase Line (1D) and the Trajectory Plot (2D)
 */
export function generateAutonomousGeometries(
  result: AutonomousSimulationResult
): {
  phaseLine: PhaseLineVisualGeometry;
  trajectory: TrajectoryVisualGeometry;
} {
  const { model, equilibria, activeTrajectory, sampleTrajectories, y0 } = result;
  const [tMin, tMax] = model.tDomain;
  const [yMin, yMax] = model.yDomain;

  // Phase Line Geometry (Width: 90, Height: 320)
  const plWidth = 90;
  const plHeight = 320;
  const plPadding = 30;
  const axisX = 45;

  const yToPy = (val: number): number => {
    const clamped = Math.max(yMin, Math.min(yMax, val));
    const ratio = (clamped - yMin) / (yMax - yMin);
    return plHeight - plPadding - ratio * (plHeight - 2 * plPadding);
  };

  const equilibriaMarkers = equilibria.map((eq) => ({
    yVal: eq.y,
    py: Math.round(yToPy(eq.y) * 10) / 10,
    stability: eq.stability,
    label: `${eq.y}`,
  }));

  const arrows = result.phaseIntervals.map((interval) => {
    const pyStart = yToPy(interval.yMin);
    const pyEnd = yToPy(interval.yMax);
    return {
      pyStart: Math.round(pyStart * 10) / 10,
      pyEnd: Math.round(pyEnd * 10) / 10,
      direction: interval.direction === 'down' ? ('down' as const) : ('up' as const),
    };
  });

  const phaseLine: PhaseLineVisualGeometry = {
    viewBox: `0 0 ${plWidth} ${plHeight}`,
    width: plWidth,
    height: plHeight,
    axisX,
    yScale: { yMin, yMax, pxMin: plPadding, pxMax: plHeight - plPadding },
    equilibriaMarkers,
    arrows,
    activePointY: y0,
    activePointPy: Math.round(yToPy(y0) * 10) / 10,
  };

  // Trajectory 2D Plot Geometry (Width: 540, Height: 320)
  const trWidth = 540;
  const trHeight = 320;
  const padLeft = 45;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 30;

  const tToPx = (t: number) => {
    const ratio = (t - tMin) / (tMax - tMin);
    return padLeft + ratio * (trWidth - padLeft - padRight);
  };

  const yToPx = (y: number) => {
    const clamped = Math.max(yMin, Math.min(yMax, y));
    const ratio = (clamped - yMin) / (yMax - yMin);
    return trHeight - padBottom - ratio * (trHeight - padTop - padBottom);
  };

  // Generate SVG path string from points
  const pointsToPathD = (pts: AutonomousSimulationPoint[]) => {
    if (pts.length === 0) return '';
    return pts
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${tToPx(p.t).toFixed(1)} ${yToPx(p.y).toFixed(1)}`)
      .join(' ');
  };

  const activePathD = pointsToPathD(activeTrajectory);
  const samplePaths = sampleTrajectories.map((st) => ({
    y0: st.y0,
    pathD: pointsToPathD(st.points),
  }));

  const equilibriumLines = equilibria.map((eq) => ({
    yVal: eq.y,
    py: Math.round(yToPx(eq.y) * 10) / 10,
    stability: eq.stability,
    label: `y* = ${eq.y}`,
  }));

  const inflectionLines = model.inflectionPoints.map((ip) => ({
    yVal: ip,
    py: Math.round(yToPx(ip) * 10) / 10,
    label: `Büküm: y = ${ip}`,
  }));

  const trajectory: TrajectoryVisualGeometry = {
    viewBox: `0 0 ${trWidth} ${trHeight}`,
    width: trWidth,
    height: trHeight,
    activePathD,
    samplePaths,
    equilibriumLines,
    inflectionLines,
  };

  return { phaseLine, trajectory };
}
