/**
 * Thomas' Calculus 13e - Section 9.5: Systems of Equations and Phase Planes
 * Pure TypeScript Mathematical Engine
 *
 * Implements:
 * - 2D Autonomous Systems: dx/dt = F(x, y), dy/dt = G(x, y)
 * - Equilibrium (Rest / Critical) Points where F(x*, y*) = 0 and G(x*, y*) = 0
 * - Jacobian Matrix J(x*, y*), Trace tr(J), Determinant det(J), and Stability Classification:
 *   - Asymptotically Stable Node / Sink (stable-sink)
 *   - Asymptotically Stable Spiral / Focus (spiral-sink)
 *   - Neutral Periodic Center (neutral-center)
 *   - Unstable Saddle Point (saddle)
 *   - Unstable Source / Repeller (unstable-source)
 * - Nullcline curves (dx/dt = 0 and dy/dt = 0)
 * - 4th-Order Runge-Kutta (RK4) 2D system solver
 * - 4 Canonical Models:
 *   1. Lotka–Volterra Predator-Prey System (Thomas 9.5 Ex. 2, pp. 565–567)
 *   2. Competitive Species Coexistence Model (Thomas 9.5 pp. 567–569)
 *   3. Damped Nonlinear Pendulum Phase Portrait (Thomas 9.5 Ex. 1, pp. 563–565)
 *   4. Linear Spiral Focus & Saddle Portrait
 * - Synchronized 2D Phase Plane (x, y) & Time-Series (t, x(t), y(t)) visual geometry
 *
 * Developer: Kenan AY
 */

export type PhasePlaneModelId =
  | 'lotka-volterra'
  | 'competitive-species'
  | 'damped-pendulum'
  | 'linear-spiral';

export type PhaseStabilityType =
  | 'stable-sink'
  | 'spiral-sink'
  | 'neutral-center'
  | 'saddle'
  | 'unstable-source';

export interface PhaseEquilibriumPoint {
  x: number;
  y: number;
  trace: number; // tr(J)
  determinant: number; // det(J)
  stability: PhaseStabilityType;
  labelTr: string;
  labelEn: string;
  descriptionTr: string;
  descriptionEn: string;
}

export interface NullclineSegment {
  axis: 'dx-zero' | 'dy-zero';
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  labelTr: string;
  labelEn: string;
}

export interface PhasePlaneModelDefinition {
  id: PhasePlaneModelId;
  titleTr: string;
  titleEn: string;
  categoryTr: string;
  categoryEn: string;
  governingSystemLatex: string;
  phaseOdeLatex: string;
  conservedOrLyapunovLatex: string;
  defaultParams: Record<string, number>;
  defaultX0: number;
  defaultY0: number;
  tDomain: [number, number];
  xDomain: [number, number];
  yDomain: [number, number];
  sampleInitials: [number, number][];
  evalF: (x: number, y: number, params: Record<string, number>) => number;
  evalG: (x: number, y: number, params: Record<string, number>) => number;
  findEquilibria: (params: Record<string, number>) => PhaseEquilibriumPoint[];
  getNullclines: (params: Record<string, number>) => NullclineSegment[];
  evalInvariant?: (x: number, y: number, params: Record<string, number>) => number;
  descriptionTr: string;
  descriptionEn: string;
}

export interface PhaseTrajectoryPoint {
  index: number;
  t: number;
  x: number;
  y: number;
  dx_dt: number;
  dy_dt: number;
  speed: number;
  invariant: number;
}

export interface VectorFieldArrow {
  x: number;
  y: number;
  dx: number;
  dy: number;
  magnitude: number;
}

export interface PhasePlaneSimulationResult {
  model: PhasePlaneModelDefinition;
  params: Record<string, number>;
  x0: number;
  y0: number;
  equilibria: PhaseEquilibriumPoint[];
  nullclines: NullclineSegment[];
  vectorField: VectorFieldArrow[];
  activeTrajectory: PhaseTrajectoryPoint[];
  sampleTrajectories: { x0: number; y0: number; points: PhaseTrajectoryPoint[] }[];
  aiGameAnalog: {
    gameDynamicsLatex: string;
    rotationalCurlMetric: number;
    convergenceRegime: 'limit-cycle' | 'damped-convergence' | 'coexistence-attractor';
    descriptionTr: string;
    descriptionEn: string;
  };
}

export interface PhasePlaneVisualGeometry {
  viewBox: string;
  width: number;
  height: number;
  activeOrbitPathD: string;
  sampleOrbitPaths: { x0: number; y0: number; pathD: string }[];
  equilibriaMarkers: {
    xVal: number;
    yVal: number;
    px: number;
    py: number;
    stability: PhaseStabilityType;
    label: string;
  }[];
  nullclineLines: {
    axis: 'dx-zero' | 'dy-zero';
    x1Px: number;
    y1Px: number;
    x2Px: number;
    y2Px: number;
    label: string;
  }[];
  arrows: {
    x1Px: number;
    y1Px: number;
    x2Px: number;
    y2Px: number;
  }[];
  startPointPx: { px: number; py: number };
}

export interface TimeSeriesVisualGeometry {
  viewBox: string;
  width: number;
  height: number;
  xPathD: string;
  yPathD: string;
}

export const PHASE_PLANE_MODELS: Record<PhasePlaneModelId, PhasePlaneModelDefinition> = {
  'lotka-volterra': {
    id: 'lotka-volterra',
    titleTr: 'Lotka–Volterra Av–Avcı Sistemi (Thomas 9.5 Örnek 2)',
    titleEn: 'Lotka–Volterra Predator-Prey System (Thomas 9.5 Ex. 2)',
    categoryTr: 'Ekolojik Dinamik / Periyodik Salınım',
    categoryEn: 'Ecological Dynamics / Periodic Cycles',
    governingSystemLatex: '\\frac{dx}{dt} = (a - b y)x, \\quad \\frac{dy}{dt} = (-c + d x)y',
    phaseOdeLatex: '\\frac{dy}{dx} = \\frac{(-c + d x)y}{(a - b y)x}',
    conservedOrLyapunovLatex: 'H(x,y) = c \\ln x - d x + a \\ln y - b y = C',
    defaultParams: {
      preyGrowthA: 1.0, // a = 1.0
      predationB: 0.1, // b = 0.1 -> y* = a/b = 10
      predatorDeathC: 1.5, // c = 1.5
      predatorEfficiencyD: 0.075, // d = 0.075 -> x* = c/d = 20
    },
    defaultX0: 10,
    defaultY0: 5,
    tDomain: [0, 12],
    xDomain: [0, 45],
    yDomain: [0, 25],
    sampleInitials: [
      [14, 7],
      [10, 5],
      [8, 4],
    ],
    evalF: (x: number, y: number, params: Record<string, number>) => {
      const a = params.preyGrowthA ?? 1.0;
      const b = params.predationB ?? 0.1;
      return (a - b * y) * x;
    },
    evalG: (x: number, y: number, params: Record<string, number>) => {
      const c = params.predatorDeathC ?? 1.5;
      const d = params.predatorEfficiencyD ?? 0.075;
      return (-c + d * x) * y;
    },
    findEquilibria: (params: Record<string, number>) => {
      const a = params.preyGrowthA ?? 1.0;
      const b = params.predationB ?? 0.1;
      const c = params.predatorDeathC ?? 1.5;
      const d = params.predatorEfficiencyD ?? 0.075;
      const xStar = Math.round((c / d) * 100) / 100;
      const yStar = Math.round((a / b) * 100) / 100;
      return [
        {
          x: 0,
          y: 0,
          trace: a - c,
          determinant: -a * c,
          stability: 'saddle',
          labelTr: '(0, 0) (Eyer Noktası / Tam Yok Oluş)',
          labelEn: '(0, 0) (Saddle Point / Total Extinction)',
          descriptionTr:
            'Av yoksa avcılar soyu tükenerek sıfıra iner (dy/dt < 0); avcı yoksa avlar üstel çoğalır (dx/dt > 0).',
          descriptionEn:
            'Without prey, predators die out along the y-axis; without predators, prey grow exponentially along the x-axis.',
        },
        {
          x: xStar,
          y: yStar,
          trace: 0,
          determinant: Math.round(a * c * 1000) / 1000,
          stability: 'neutral-center',
          labelTr: `(${xStar}, ${yStar}) (Nötr Merkez / Periyodik Denge)`,
          labelEn: `(${xStar}, ${yStar}) (Neutral Center / Periodic Coexistence)`,
          descriptionTr: `Tavşan (x* = ${xStar}) ve tilki (y* = ${yStar}) nüfuslarının kapalı yörüngelerle salındığı merkez nokta.`,
          descriptionEn: `Interior coexistence center (x* = ${xStar}, y* = ${yStar}) surrounded by closed periodic orbits.`,
        },
      ];
    },
    getNullclines: (params: Record<string, number>) => {
      const a = params.preyGrowthA ?? 1.0;
      const b = params.predationB ?? 0.1;
      const c = params.predatorDeathC ?? 1.5;
      const d = params.predatorEfficiencyD ?? 0.075;
      const xStar = c / d;
      const yStar = a / b;
      return [
        {
          axis: 'dx-zero',
          x1: 0,
          y1: yStar,
          x2: 45,
          y2: yStar,
          labelTr: `dx/dt = 0 (y = ${yStar.toFixed(1)})`,
          labelEn: `dx/dt = 0 (y = ${yStar.toFixed(1)})`,
        },
        {
          axis: 'dy-zero',
          x1: xStar,
          y1: 0,
          x2: xStar,
          y2: 25,
          labelTr: `dy/dt = 0 (x = ${xStar.toFixed(1)})`,
          labelEn: `dy/dt = 0 (x = ${xStar.toFixed(1)})`,
        },
      ];
    },
    evalInvariant: (x: number, y: number, params: Record<string, number>) => {
      const a = params.preyGrowthA ?? 1.0;
      const b = params.predationB ?? 0.1;
      const c = params.predatorDeathC ?? 1.5;
      const d = params.predatorEfficiencyD ?? 0.075;
      const safeX = Math.max(1e-6, x);
      const safeY = Math.max(1e-6, y);
      return c * Math.log(safeX) - d * safeX + a * Math.log(safeY) - b * safeY;
    },
    descriptionTr:
      'Alfred Lotka ve Vito Volterra tarafından geliştirilen av-avcı (tavşan x, tilki y) modeli. (20, 10) iç denge noktası etrafında kapalı periyodik yörüngeler oluşur: tavşanlar çoğalınca tilkiler artar, tilkiler aşırı artınca tavşanlar azalır ve döngü saat yönünün tersine devam eder.',
    descriptionEn:
      'The classic Lotka–Volterra predator-prey model (rabbits x, foxes y). Trajectories form closed counterclockwise periodic orbits around the interior equilibrium (20, 10), conserving the Hamiltonian integral H(x,y).',
  },

  'competitive-species': {
    id: 'competitive-species',
    titleTr: 'Rekabetçi Türler ve Birlikte Yaşam (Thomas 9.5 s. 567–569)',
    titleEn: 'Competitive Species & Coexistence (Thomas 9.5 pp. 567–569)',
    categoryTr: 'Nüfus Ekolojisi / Çekim Havzası',
    categoryEn: 'Population Ecology / Coexistence Basin',
    governingSystemLatex: '\\frac{dx}{dt} = x(14 - 2x - y), \\quad \\frac{dy}{dt} = y(16 - x - 2y)',
    phaseOdeLatex: '\\frac{dy}{dx} = \\frac{y(16 - x - 2y)}{x(14 - 2x - y)}',
    conservedOrLyapunovLatex: '\\text{tr}(J) = -2x^* - 2y^* < 0, \\quad \\det(J) = 3x^*y^* > 0',
    defaultParams: {
      carryingA1: 14, // a1 = 14 -> 2x + y = 14
      carryingA2: 16, // a2 = 16 -> x + 2y = 16 => x* = 4, y* = 6
    },
    defaultX0: 2,
    defaultY0: 2,
    tDomain: [0, 3],
    xDomain: [0, 10],
    yDomain: [0, 10],
    sampleInitials: [
      [1, 8],
      [2, 2],
      [8, 1],
      [9, 8],
    ],
    evalF: (x: number, y: number, params: Record<string, number>) => {
      const a1 = params.carryingA1 ?? 14;
      return x * (a1 - 2 * x - y);
    },
    evalG: (x: number, y: number, params: Record<string, number>) => {
      const a2 = params.carryingA2 ?? 16;
      return y * (a2 - x - 2 * y);
    },
    findEquilibria: (params: Record<string, number>) => {
      const a1 = params.carryingA1 ?? 14;
      const a2 = params.carryingA2 ?? 16;
      // Solve 2x + y = a1 and x + 2y = a2 => 3x = 2*a1 - a2, 3y = 2*a2 - a1
      const xStar = Math.round(((2 * a1 - a2) / 3) * 100) / 100;
      const yStar = Math.round(((2 * a2 - a1) / 3) * 100) / 100;
      const xOnly = Math.round((a1 / 2) * 100) / 100;
      const yOnly = Math.round((a2 / 2) * 100) / 100;

      return [
        {
          x: 0,
          y: 0,
          trace: a1 + a2,
          determinant: a1 * a2,
          stability: 'unstable-source',
          labelTr: '(0, 0) (Kararsız Kaynak / İtici)',
          labelEn: '(0, 0) (Unstable Source / Repeller)',
          descriptionTr: 'Her iki tür de sıfıra yakınsa kaynak bolluğundan hızla çoğalır.',
          descriptionEn: 'Both populations grow rapidly away from zero when scarce.',
        },
        {
          x: xOnly,
          y: 0,
          trace: -a1 + (a2 - xOnly),
          determinant: -a1 * (a2 - xOnly),
          stability: 'saddle',
          labelTr: `(${xOnly}, 0) (Eksen Eyer Noktası)`,
          labelEn: `(${xOnly}, 0) (Boundary Saddle Point)`,
          descriptionTr: 'Yalnızca 1. türün bulunduğu sınır dengesi; 2. tür eklendiğinde iç dengeye kayar.',
          descriptionEn: 'Single-species boundary equilibrium; unstable against invasion by species y.',
        },
        {
          x: 0,
          y: yOnly,
          trace: (a1 - yOnly) - a2,
          determinant: -(a1 - yOnly) * a2,
          stability: 'saddle',
          labelTr: `(0, ${yOnly}) (Eksen Eyer Noktası)`,
          labelEn: `(0, ${yOnly}) (Boundary Saddle Point)`,
          descriptionTr: 'Yalnızca 2. türün bulunduğu sınır dengesi; 1. tür eklendiğinde iç dengeye kayar.',
          descriptionEn: 'Single-species boundary equilibrium; unstable against invasion by species x.',
        },
        {
          x: xStar,
          y: yStar,
          trace: Math.round((-2 * xStar - 2 * yStar) * 100) / 100,
          determinant: Math.round(3 * xStar * yStar * 100) / 100,
          stability: 'stable-sink',
          labelTr: `(${xStar}, ${yStar}) (Kararlı Birlikte Yaşam Çekicisi)`,
          labelEn: `(${xStar}, ${yStar}) (Stable Coexistence Sink)`,
          descriptionTr: `Tür içi rekabet türler arası rekabetten güçlü olduğundan her iki tür (${xStar}, ${yStar}) dengesinde barışçıl birlikte yaşar.`,
          descriptionEn: `Intraspecific competition outweighs interspecific competition; all positive trajectories converge to (${xStar}, ${yStar}).`,
        },
      ];
    },
    getNullclines: (params: Record<string, number>) => {
      const a1 = params.carryingA1 ?? 14;
      const a2 = params.carryingA2 ?? 16;
      return [
        {
          axis: 'dx-zero',
          x1: 0,
          y1: a1,
          x2: a1 / 2,
          y2: 0,
          labelTr: `dx/dt = 0 (2x + y = ${a1})`,
          labelEn: `dx/dt = 0 (2x + y = ${a1})`,
        },
        {
          axis: 'dy-zero',
          x1: 0,
          y1: a2 / 2,
          x2: a2,
          y2: 0,
          labelTr: `dy/dt = 0 (x + 2y = ${a2})`,
          labelEn: `dy/dt = 0 (x + 2y = ${a2})`,
        },
      ];
    },
    descriptionTr:
      'Aynı besin kaynağı için yarışan iki türün (ör. alabalık ve levrek) lojistik rekabet sistemi. Kendi tür içi frenleme katsayıları (2) karşı türün etkisinden (1) büyük olduğu için sistem (4, 6) noktasında asimptotik kararlı birlikte yaşama (coexistence sink) ulaşır.',
    descriptionEn:
      'Two species competing for a shared resource (trout x and bass y). Because self-limitation exceeds cross-species inhibition, the interior intersection of the two linear nullclines at (4, 6) is an asymptotically stable coexistence sink.',
  },

  'damped-pendulum': {
    id: 'damped-pendulum',
    titleTr: 'Sönümlü Doğrusal Olmayan Sarkaç (Thomas 9.5 Örnek 1)',
    titleEn: 'Damped Nonlinear Pendulum (Thomas 9.5 Ex. 1)',
    categoryTr: 'Klasik Mekanik / Sarmal Çekici & Eyer',
    categoryEn: 'Classical Mechanics / Spiral Sink & Saddle',
    governingSystemLatex: '\\frac{dx}{dt} = y, \\quad \\frac{dy}{dt} = -\\omega^2 \\sin x - \\gamma y',
    phaseOdeLatex: '\\frac{dy}{dx} = \\frac{-\\omega^2 \\sin x - \\gamma y}{y}',
    conservedOrLyapunovLatex: 'E(x,y) = \\frac{1}{2}y^2 + \\omega^2(1 - \\cos x), \\quad \\frac{dE}{dt} = -\\gamma y^2 \\le 0',
    defaultParams: {
      dampingGamma: 0.5, // gamma = 0.5
      omegaSq: 4.0, // omega^2 = 4.0
    },
    defaultX0: 2.0,
    defaultY0: 0.0,
    tDomain: [0, 8],
    xDomain: [-4, 4],
    yDomain: [-4, 4],
    sampleInitials: [
      [-2.5, 0],
      [2.0, 0],
      [-3.0, 2.5],
    ],
    evalF: (_x: number, y: number) => y,
    evalG: (x: number, y: number, params: Record<string, number>) => {
      const gamma = params.dampingGamma ?? 0.5;
      const w2 = params.omegaSq ?? 4.0;
      return -w2 * Math.sin(x) - gamma * y;
    },
    findEquilibria: (params: Record<string, number>) => {
      const gamma = params.dampingGamma ?? 0.5;
      const w2 = params.omegaSq ?? 4.0;
      const isUndamped = Math.abs(gamma) < 1e-4;
      return [
        {
          x: 0,
          y: 0,
          trace: -gamma,
          determinant: w2,
          stability: isUndamped ? 'neutral-center' : 'spiral-sink',
          labelTr: isUndamped
            ? '(0, 0) (Sönümsüz Merkez / Sürekli Salınım)'
            : '(0, 0) (Kararlı Sarmal Çekici / Alt Denge)',
          labelEn: isUndamped
            ? '(0, 0) (Undamped Center)'
            : '(0, 0) (Stable Spiral Sink / Hanging Rest)',
          descriptionTr:
            'Sarkacın en alt dikey denge konumu; sürtünme (γ > 0) enerjisini sönümleyerek yörüngeyi sarmal biçimde (0,0) noktasına çeker.',
          descriptionEn:
            'Bottom hanging rest position; positive damping dissipates mechanical energy and spirals trajectories inward to (0,0).',
        },
        {
          x: 3.14,
          y: 0,
          trace: -gamma,
          determinant: -w2,
          stability: 'saddle',
          labelTr: '(π, 0) (Kararsız Eyer Noktası / Tepe Noktası)',
          labelEn: '(π, 0) (Unstable Saddle / Inverted Upright)',
          descriptionTr:
            'Sarkacın tam tepede baş aşağı durduğu kararsız denge; en ufak bir sapmada sarkaç sağa veya sola devrilir.',
          descriptionEn:
            'Inverted upright equilibrium at θ = π; any slight perturbation causes the pendulum to fall away.',
        },
      ];
    },
    getNullclines: () => [
      {
        axis: 'dx-zero',
        x1: -4,
        y1: 0,
        x2: 4,
        y2: 0,
        labelTr: 'dx/dt = 0 (y = 0)',
        labelEn: 'dx/dt = 0 (y = 0)',
      },
    ],
    evalInvariant: (x: number, y: number, params: Record<string, number>) => {
      const w2 = params.omegaSq ?? 4.0;
      return 0.5 * y * y + w2 * (1 - Math.cos(x));
    },
    descriptionTr:
      'İkinci mertebeden sarkaç denklemi d²θ/dt² + γ dθ/dt + ω² sin(θ) = 0, konum x = θ ve açısal hız y = dθ/dt tanımlanarak 2B birinci mertebe sisteme dönüştürülür (Thomas 9.5 Örnek 1). Sürtünme γ > 0 iken yörüngeler (0,0) alt denge noktasına sarmal çizerek çöker.',
    descriptionEn:
      'Converting the 2nd-order pendulum ODE into a 2D first-order system via position x = θ and velocity y = dθ/dt (Thomas 9.5 Ex. 1). Under damping γ > 0, mechanical energy decays monotonically and orbits spiral into (0, 0).',
  },

  'linear-spiral': {
    id: 'linear-spiral',
    titleTr: 'Doğrusal Sarmal Odak ve Özdeğer Portresi',
    titleEn: 'Linear Spiral Focus & Eigenvalue Portrait',
    categoryTr: 'Lineer Sistemler / Matris Özdeğerleri',
    categoryEn: 'Linear Systems / Matrix Eigenvalues',
    governingSystemLatex: '\\frac{dx}{dt} = \\alpha x - y, \\quad \\frac{dy}{dt} = x + \\alpha y',
    phaseOdeLatex: '\\frac{dy}{dx} = \\frac{x + \\alpha y}{\\alpha x - y}',
    conservedOrLyapunovLatex: '\\lambda_{1,2} = \\alpha \\pm i, \\quad r(t) = r_0 e^{\\alpha t}',
    defaultParams: {
      alpha: -0.3, // trace = 2*alpha = -0.6 < 0, det = alpha^2 + 1 = 1.09 > 0
    },
    defaultX0: 3.0,
    defaultY0: 2.0,
    tDomain: [0, 10],
    xDomain: [-4, 4],
    yDomain: [-4, 4],
    sampleInitials: [
      [-3, -2],
      [3, -2],
      [-2, 3],
    ],
    evalF: (x: number, y: number, params: Record<string, number>) => {
      const alpha = params.alpha ?? -0.3;
      return alpha * x - y;
    },
    evalG: (x: number, y: number, params: Record<string, number>) => {
      const alpha = params.alpha ?? -0.3;
      return x + alpha * y;
    },
    findEquilibria: (params: Record<string, number>) => {
      const alpha = params.alpha ?? -0.3;
      const tr = Math.round(2 * alpha * 100) / 100;
      const det = Math.round((alpha * alpha + 1) * 100) / 100;
      const stability: PhaseStabilityType =
        Math.abs(alpha) < 1e-4
          ? 'neutral-center'
          : alpha < 0
            ? 'spiral-sink'
            : 'unstable-source';

      return [
        {
          x: 0,
          y: 0,
          trace: tr,
          determinant: det,
          stability,
          labelTr:
            alpha < -1e-4
              ? '(0, 0) (Kararlı Sarmal Çekici / λ = α ± i)'
              : Math.abs(alpha) <= 1e-4
                ? '(0, 0) (Dairesel Merkez / λ = ±i)'
                : '(0, 0) (Kararsız Sarmal Kaynak / α > 0)',
          labelEn:
            alpha < -1e-4
              ? '(0, 0) (Stable Spiral Focus / λ = α ± i)'
              : Math.abs(alpha) <= 1e-4
                ? '(0, 0) (Circular Center / λ = ±i)'
                : '(0, 0) (Unstable Spiral Source / α > 0)',
          descriptionTr: `Karmaşık özdeğerlerin reel kısmı α = ${alpha.toFixed(2)} yarıçapın üstel daralmasını veya genişlemesini belirler.`,
          descriptionEn: `Real part α = ${alpha.toFixed(2)} of the complex eigenvalues λ = α ± i governs radial exponential decay or growth.`,
        },
      ];
    },
    getNullclines: (params: Record<string, number>) => {
      const alpha = params.alpha ?? -0.3;
      return [
        {
          axis: 'dx-zero',
          x1: -3.5,
          y1: -3.5 * alpha,
          x2: 3.5,
          y2: 3.5 * alpha,
          labelTr: 'dx/dt = 0 (y = αx)',
          labelEn: 'dx/dt = 0 (y = αx)',
        },
        {
          axis: 'dy-zero',
          x1: -3.5 * alpha,
          y1: 3.5,
          x2: 3.5 * alpha,
          y2: -3.5,
          labelTr: 'dy/dt = 0 (x = -αy)',
          labelEn: 'dy/dt = 0 (x = -αy)',
        },
      ];
    },
    evalInvariant: (x: number, y: number) => Math.sqrt(x * x + y * y),
    descriptionTr:
      'Kutupsal koordinatlarda dr/dt = αr ve dθ/dt = 1 veren kanonik doğrusal sistem. α < 0 için sarmal çekici (spiral sink), α = 0 için çember merkez (Hopf çatallanması sınırı) ve α > 0 için kararsız sarmal kaynak davranışını gösterir.',
    descriptionEn:
      'Canonical linear system yielding dr/dt = αr and dθ/dt = 1 in polar coordinates. Demonstrates the Hopf bifurcation transition between a stable spiral sink (α < 0), a neutral center (α = 0), and an unstable spiral source (α > 0).',
  },
};

/**
 * 4th-order Runge-Kutta numerical solver for 2D autonomous systems
 * dx/dt = F(x, y), dy/dt = G(x, y)
 */
export function rk4SystemSolve(
  model: PhasePlaneModelDefinition,
  x0: number,
  y0: number,
  t0: number,
  tEnd: number,
  numSteps: number,
  params: Record<string, number>
): PhaseTrajectoryPoint[] {
  const dt = (tEnd - t0) / numSteps;
  const points: PhaseTrajectoryPoint[] = [];

  let cx = x0;
  let cy = y0;

  for (let i = 0; i <= numSteps; i++) {
    const t = t0 + i * dt;
    const dx = model.evalF(cx, cy, params);
    const dy = model.evalG(cx, cy, params);
    const speed = Math.sqrt(dx * dx + dy * dy);
    const inv = model.evalInvariant ? model.evalInvariant(cx, cy, params) : 0;

    points.push({
      index: i,
      t: Math.round(t * 10000) / 10000,
      x: Math.round(cx * 10000) / 10000,
      y: Math.round(cy * 10000) / 10000,
      dx_dt: Math.round(dx * 10000) / 10000,
      dy_dt: Math.round(dy * 10000) / 10000,
      speed: Math.round(speed * 10000) / 10000,
      invariant: Math.round(inv * 10000) / 10000,
    });

    if (i < numSteps) {
      const k1x = model.evalF(cx, cy, params);
      const k1y = model.evalG(cx, cy, params);

      const k2x = model.evalF(cx + 0.5 * dt * k1x, cy + 0.5 * dt * k1y, params);
      const k2y = model.evalG(cx + 0.5 * dt * k1x, cy + 0.5 * dt * k1y, params);

      const k3x = model.evalF(cx + 0.5 * dt * k2x, cy + 0.5 * dt * k2y, params);
      const k3y = model.evalG(cx + 0.5 * dt * k2x, cy + 0.5 * dt * k2y, params);

      const k4x = model.evalF(cx + dt * k3x, cy + dt * k3y, params);
      const k4y = model.evalG(cx + dt * k3x, cy + dt * k3y, params);

      cx += (dt / 6) * (k1x + 2 * k2x + 2 * k3x + k4x);
      cy += (dt / 6) * (k1y + 2 * k2y + 2 * k3y + k4y);
    }
  }

  return points;
}

/**
 * Solves a 2D autonomous system and computes equilibria, nullclines, vector field, and trajectories
 */
export function solvePhasePlaneSystem(
  modelId: PhasePlaneModelId,
  x0?: number,
  y0?: number,
  paramsOverrides?: Partial<Record<string, number>>,
  numSteps: number = 120
): PhasePlaneSimulationResult {
  const model = PHASE_PLANE_MODELS[modelId] ?? PHASE_PLANE_MODELS['lotka-volterra'];
  const params: Record<string, number> = { ...model.defaultParams };
  if (paramsOverrides) {
    for (const [key, val] of Object.entries(paramsOverrides)) {
      if (typeof val === 'number' && Number.isFinite(val)) {
        params[key] = val;
      }
    }
  }

  const initX = typeof x0 === 'number' && Number.isFinite(x0) ? x0 : model.defaultX0;
  const initY = typeof y0 === 'number' && Number.isFinite(y0) ? y0 : model.defaultY0;
  const [tMin, tMax] = model.tDomain;

  const equilibria = model.findEquilibria(params);
  const nullclines = model.getNullclines(params);

  // Active trajectory
  const activeTrajectory = rk4SystemSolve(model, initX, initY, tMin, tMax, numSteps, params);

  // Sample trajectories
  const sampleTrajectories = model.sampleInitials.map(([sx, sy]) => ({
    x0: sx,
    y0: sy,
    points: rk4SystemSolve(model, sx, sy, tMin, tMax, numSteps, params),
  }));

  // 2D Direction Vector Field Grid (11 x 9 grid)
  const [xMin, xMax] = model.xDomain;
  const [yMin, yMax] = model.yDomain;
  const nx = 11;
  const ny = 9;
  const vectorField: VectorFieldArrow[] = [];

  for (let ix = 0; ix < nx; ix++) {
    for (let iy = 0; iy < ny; iy++) {
      const gx = xMin + ((ix + 0.5) / nx) * (xMax - xMin);
      const gy = yMin + ((iy + 0.5) / ny) * (yMax - yMin);
      const dx = model.evalF(gx, gy, params);
      const dy = model.evalG(gx, gy, params);
      const mag = Math.sqrt(dx * dx + dy * dy);
      vectorField.push({
        x: Math.round(gx * 100) / 100,
        y: Math.round(gy * 100) / 100,
        dx: Math.round(dx * 1000) / 1000,
        dy: Math.round(dy * 1000) / 1000,
        magnitude: Math.round(mag * 1000) / 1000,
      });
    }
  }

  const hasCenter = equilibria.some((e) => e.stability === 'neutral-center');
  const hasSpiral = equilibria.some((e) => e.stability === 'spiral-sink');

  const aiGameAnalog: PhasePlaneSimulationResult['aiGameAnalog'] = {
    gameDynamicsLatex: '\\frac{dx}{dt} = -\\nabla_x V(x,y) - \\gamma x, \\quad \\frac{dy}{dt} = +\\nabla_y V(x,y) - \\gamma y',
    rotationalCurlMetric: hasCenter ? 1.0 : hasSpiral ? 0.65 : 0.15,
    convergenceRegime: hasCenter
      ? 'limit-cycle'
      : hasSpiral
        ? 'damped-convergence'
        : 'coexistence-attractor',
    descriptionTr:
      'GAN (Üretici Çekişmeli Ağlar) ve Min-Max oyunlarında üretici (x) ve ayırt edici (y) eşzamanlı güncellendiğinde vektör alanı dönel (rotational / non-conservative) bir akış oluşturur. Tıpkı Lotka–Volterra sistemindeki kapalı yörüngeler gibi saf gradyan iniş-çıkışı Nash dengesi etrafında sonsuza dek döner; yakınsama için sarkaç sürtünmesine eşdeğer sönümleme (Consensus / Extra-Gradient) gerekir.',
    descriptionEn:
      'In two-player Min-Max games (GANs, Actor-Critic RL), simultaneous gradient descent-ascent creates a non-conservative rotational vector field. Like Lotka–Volterra orbits, naive updates cycle endlessly around the Nash equilibrium unless regularized by damping (Extra-Gradient / Consensus Optimization).',
  };

  return {
    model,
    params,
    x0: initX,
    y0: initY,
    equilibria,
    nullclines,
    vectorField,
    activeTrajectory,
    sampleTrajectories,
    aiGameAnalog,
  };
}

/**
 * Generates synchronized SVG geometries for the 2D Phase Plane (x, y) and Time Series (t, x(t), y(t))
 */
export function generatePhasePlaneGeometries(
  result: PhasePlaneSimulationResult
): {
  phasePlane: PhasePlaneVisualGeometry;
  timeSeries: TimeSeriesVisualGeometry;
} {
  const { model, equilibria, nullclines, vectorField, activeTrajectory, sampleTrajectories, x0, y0 } =
    result;
  const [xMin, xMax] = model.xDomain;
  const [yMin, yMax] = model.yDomain;
  const [tMin, tMax] = model.tDomain;

  // Phase Plane 2D Box (Width: 420, Height: 320)
  const ppWidth = 420;
  const ppHeight = 320;
  const padLeft = 40;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 30;

  const xToPx = (val: number): number => {
    const clamped = Math.max(xMin, Math.min(xMax, val));
    const ratio = (clamped - xMin) / (xMax - xMin);
    return padLeft + ratio * (ppWidth - padLeft - padRight);
  };

  const yToPy = (val: number): number => {
    const clamped = Math.max(yMin, Math.min(yMax, val));
    const ratio = (clamped - yMin) / (yMax - yMin);
    return ppHeight - padBottom - ratio * (ppHeight - padTop - padBottom);
  };

  const pointsToOrbitD = (pts: PhaseTrajectoryPoint[]): string => {
    if (pts.length === 0) return '';
    return pts
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xToPx(p.x).toFixed(1)} ${yToPy(p.y).toFixed(1)}`)
      .join(' ');
  };

  const activeOrbitPathD = pointsToOrbitD(activeTrajectory);
  const sampleOrbitPaths = sampleTrajectories.map((st) => ({
    x0: st.x0,
    y0: st.y0,
    pathD: pointsToOrbitD(st.points),
  }));

  const equilibriaMarkers = equilibria.map((eq) => ({
    xVal: eq.x,
    yVal: eq.y,
    px: Math.round(xToPx(eq.x) * 10) / 10,
    py: Math.round(yToPy(eq.y) * 10) / 10,
    stability: eq.stability,
    label: `(${eq.x}, ${eq.y})`,
  }));

  const nullclineLines = nullclines.map((nc) => ({
    axis: nc.axis,
    x1Px: Math.round(xToPx(nc.x1) * 10) / 10,
    y1Px: Math.round(yToPy(nc.y1) * 10) / 10,
    x2Px: Math.round(xToPx(nc.x2) * 10) / 10,
    y2Px: Math.round(yToPy(nc.y2) * 10) / 10,
    label: nc.labelTr,
  }));

  const arrows = vectorField.map((vf) => {
    const cx = xToPx(vf.x);
    const cy = yToPy(vf.y);
    // Normalize screen direction
    const sx = vf.dx / (xMax - xMin);
    const sy = -vf.dy / (yMax - yMin);
    const sMag = Math.sqrt(sx * sx + sy * sy);
    const len = 12;
    const ux = sMag > 1e-6 ? (sx / sMag) * len : 0;
    const uy = sMag > 1e-6 ? (sy / sMag) * len : 0;
    return {
      x1Px: Math.round((cx - ux * 0.5) * 10) / 10,
      y1Px: Math.round((cy - uy * 0.5) * 10) / 10,
      x2Px: Math.round((cx + ux * 0.5) * 10) / 10,
      y2Px: Math.round((cy + uy * 0.5) * 10) / 10,
    };
  });

  const phasePlane: PhasePlaneVisualGeometry = {
    viewBox: `0 0 ${ppWidth} ${ppHeight}`,
    width: ppWidth,
    height: ppHeight,
    activeOrbitPathD,
    sampleOrbitPaths,
    equilibriaMarkers,
    nullclineLines,
    arrows,
    startPointPx: {
      px: Math.round(xToPx(x0) * 10) / 10,
      py: Math.round(yToPy(y0) * 10) / 10,
    },
  };

  // Time Series Box (Width: 420, Height: 320)
  const tsWidth = 420;
  const tsHeight = 320;
  const valMin = Math.min(xMin, yMin);
  const valMax = Math.max(xMax, yMax);

  const tToPx = (t: number): number => {
    const ratio = (t - tMin) / (tMax - tMin);
    return padLeft + ratio * (tsWidth - padLeft - padRight);
  };

  const valToPy = (v: number): number => {
    const clamped = Math.max(valMin, Math.min(valMax, v));
    const ratio = (clamped - valMin) / (valMax - valMin);
    return tsHeight - padBottom - ratio * (tsHeight - padTop - padBottom);
  };

  const xPathD = activeTrajectory
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${tToPx(p.t).toFixed(1)} ${valToPy(p.x).toFixed(1)}`)
    .join(' ');

  const yPathD = activeTrajectory
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${tToPx(p.t).toFixed(1)} ${valToPy(p.y).toFixed(1)}`)
    .join(' ');

  const timeSeries: TimeSeriesVisualGeometry = {
    viewBox: `0 0 ${tsWidth} ${tsHeight}`,
    width: tsWidth,
    height: tsHeight,
    xPathD,
    yPathD,
  };

  return { phasePlane, timeSeries };
}

