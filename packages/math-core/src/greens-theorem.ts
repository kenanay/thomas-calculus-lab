export type GreensModelId =
  | 'thomas-ex1-rectangle-shear-spin'
  | 'thomas-ex2-disk-nonlinear-curl'
  | 'thomas-ex3-green-area-triangle'
  | 'ai-vorticity-circulation-cfd';

export type GreensFormMode = 'circulation-curl' | 'flux-divergence';

export interface GreensModelSpec {
  readonly id: GreensModelId;
  readonly fieldTex: string;
  readonly domainTex: string;
  readonly curlTex: string;
  readonly divTex: string;
  readonly shortLabel: string;
}

export interface GreensConvergenceRow {
  readonly gridN: number;
  readonly boundarySum: number;
  readonly boundaryErr: number;
  readonly interiorSum: number;
  readonly interiorErr: number;
  readonly mismatch: number;
}

export interface GreensInput {
  readonly modelId: GreensModelId;
  readonly formMode: GreensFormMode;
  readonly scaleA: number;
  readonly gridN: number;
}

export interface GreensResult {
  readonly modelId: GreensModelId;
  readonly formMode: GreensFormMode;
  readonly scaleA: number;
  readonly gridN: number;
  readonly exactValue: number;
  readonly exactCirculation: number;
  readonly exactFlux: number;
  readonly boundarySum: number;
  readonly interiorSum: number;
  readonly boundaryAbsError: number;
  readonly interiorAbsError: number;
  readonly theoremMismatch: number;
  readonly regionArea: number;
  readonly convergenceRows: readonly GreensConvergenceRow[];
}

const GREENS_MODELS: readonly GreensModelSpec[] = [
  {
    id: 'thomas-ex1-rectangle-shear-spin',
    fieldTex: '\\mathbf{F}(x, y) = \\langle xy,\\; x^2 + y^2 \\rangle',
    domainTex: 'R = [0, a] \\times [0, 2a]',
    curlTex: 'N_x - M_y = 2x - x = x',
    divTex: 'M_x + N_y = y + 2y = 3y',
    shortLabel: 'Dikdörtgen (Circ=a³, Flux=6a³)'
  },
  {
    id: 'thomas-ex2-disk-nonlinear-curl',
    fieldTex: '\\mathbf{F}(x, y) = \\langle x^3 - y,\\; x + y^3 \\rangle',
    domainTex: 'R: x^2 + y^2 \\le a^2',
    curlTex: 'N_x - M_y = 1 - (-1) = 2',
    divTex: 'M_x + N_y = 3(x^2 + y^2)',
    shortLabel: 'Disk (Circ=2πa², Flux=3πa⁴/2)'
  },
  {
    id: 'thomas-ex3-green-area-triangle',
    fieldTex: '\\mathbf{F}(x, y) = \\langle -\\tfrac{1}{2}y,\\; \\tfrac{1}{2}x \\rangle',
    domainTex: 'R: x \\ge 0,\\; y \\ge 0,\\; x + y \\le a',
    curlTex: 'N_x - M_y = \\tfrac{1}{2} - (-\\tfrac{1}{2}) = 1',
    divTex: 'M_x + N_y = 0',
    shortLabel: 'Green Alanı: Üçgen (Alan=½a²)'
  },
  {
    id: 'ai-vorticity-circulation-cfd',
    fieldTex:
      '\\mathbf{v} = \\langle \\cos(\\tfrac{\\pi y}{a})\\sin(\\tfrac{\\pi x}{a}),\\; -\\sin(\\tfrac{\\pi y}{a})\\cos(\\tfrac{\\pi x}{a}) \\rangle',
    domainTex: 'R = [0, a] \\times [0, a] \\;(\\text{Taylor-Green CFD})',
    curlTex: '\\zeta = \\tfrac{2\\pi}{a}\\sin(\\tfrac{\\pi x}{a})\\sin(\\tfrac{\\pi y}{a})',
    divTex: '\\nabla\\cdot\\mathbf{v} = 0 \\;(\\text{Sıkıştırılamaz})',
    shortLabel: 'AI Taylor-Green (Γ=8a/π, Flux=0)'
  }
];

function clampVal(v: number, lo: number, hi: number): number {
  if (!Number.isFinite(v)) return lo;
  return Math.min(hi, Math.max(lo, v));
}

export function getGreensModels(): readonly GreensModelSpec[] {
  return GREENS_MODELS;
}

export function getGreensModel(modelId: GreensModelId): GreensModelSpec {
  const found = GREENS_MODELS.find((m) => m.id === modelId);
  return found ?? GREENS_MODELS[0]!;
}

export function evaluateGreensField(
  modelId: GreensModelId,
  x: number,
  y: number,
  scaleA: number
): {
  readonly fx: number;
  readonly fy: number;
  readonly curl: number;
  readonly div: number;
} {
  switch (modelId) {
    case 'thomas-ex1-rectangle-shear-spin':
      return {
        fx: x * y,
        fy: x * x + y * y,
        curl: x,
        div: 3 * y
      };
    case 'thomas-ex2-disk-nonlinear-curl':
      return {
        fx: x * x * x - y,
        fy: x + y * y * y,
        curl: 2,
        div: 3 * (x * x + y * y)
      };
    case 'thomas-ex3-green-area-triangle':
      return {
        fx: -0.5 * y,
        fy: 0.5 * x,
        curl: 1,
        div: 0
      };
    case 'ai-vorticity-circulation-cfd': {
      const w = Math.PI / scaleA;
      return {
        fx: Math.cos(w * y) * Math.sin(w * x),
        fy: -Math.sin(w * y) * Math.cos(w * x),
        curl: 2 * w * Math.sin(w * x) * Math.sin(w * y),
        div: 0
      };
    }
  }
}

export function exactGreensValues(
  modelId: GreensModelId,
  scaleA: number
): {
  readonly exactCirculation: number;
  readonly exactFlux: number;
  readonly regionArea: number;
} {
  const a2 = scaleA * scaleA;
  const a3 = a2 * scaleA;
  const a4 = a2 * a2;
  switch (modelId) {
    case 'thomas-ex1-rectangle-shear-spin':
      return {exactCirculation: a3, exactFlux: 6 * a3, regionArea: 2 * a2};
    case 'thomas-ex2-disk-nonlinear-curl':
      return {
        exactCirculation: 2 * Math.PI * a2,
        exactFlux: 1.5 * Math.PI * a4,
        regionArea: Math.PI * a2
      };
    case 'thomas-ex3-green-area-triangle':
      return {exactCirculation: 0.5 * a2, exactFlux: 0, regionArea: 0.5 * a2};
    case 'ai-vorticity-circulation-cfd':
      return {
        exactCirculation: (8 * scaleA) / Math.PI,
        exactFlux: 0,
        regionArea: a2
      };
  }
}

function integrateSegment(
  modelId: GreensModelId,
  formMode: GreensFormMode,
  scaleA: number,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  n: number
): number {
  const dt = 1 / n;
  const dx = x1 - x0;
  const dy = y1 - y0;
  let total = 0;
  for (let i = 0; i < n; i += 1) {
    const t = (i + 0.5) * dt;
    const x = x0 + t * dx;
    const y = y0 + t * dy;
    const f = evaluateGreensField(modelId, x, y, scaleA);
    if (formMode === 'circulation-curl') {
      total += (f.fx * dx + f.fy * dy) * dt;
    } else {
      total += (f.fx * dy - f.fy * dx) * dt;
    }
  }
  return total;
}

export function integrateGreensBoundary(
  modelId: GreensModelId,
  formMode: GreensFormMode,
  scaleA: number,
  n: number
): number {
  if (modelId === 'thomas-ex1-rectangle-shear-spin') {
    const h = 2 * scaleA;
    return (
      integrateSegment(modelId, formMode, scaleA, 0, 0, scaleA, 0, n) +
      integrateSegment(modelId, formMode, scaleA, scaleA, 0, scaleA, h, n) +
      integrateSegment(modelId, formMode, scaleA, scaleA, h, 0, h, n) +
      integrateSegment(modelId, formMode, scaleA, 0, h, 0, 0, n)
    );
  }
  if (modelId === 'ai-vorticity-circulation-cfd') {
    return (
      integrateSegment(modelId, formMode, scaleA, 0, 0, scaleA, 0, n) +
      integrateSegment(modelId, formMode, scaleA, scaleA, 0, scaleA, scaleA, n) +
      integrateSegment(modelId, formMode, scaleA, scaleA, scaleA, 0, scaleA, n) +
      integrateSegment(modelId, formMode, scaleA, 0, scaleA, 0, 0, n)
    );
  }
  if (modelId === 'thomas-ex3-green-area-triangle') {
    return (
      integrateSegment(modelId, formMode, scaleA, 0, 0, scaleA, 0, n) +
      integrateSegment(modelId, formMode, scaleA, scaleA, 0, 0, scaleA, n) +
      integrateSegment(modelId, formMode, scaleA, 0, scaleA, 0, 0, n)
    );
  }

  // Disk boundary: r = scaleA, CCW t in [0, 2*pi]
  const steps = Math.max(12, 4 * n);
  const dt = (2 * Math.PI) / steps;
  let total = 0;
  for (let i = 0; i < steps; i += 1) {
    const t = (i + 0.5) * dt;
    const x = scaleA * Math.cos(t);
    const y = scaleA * Math.sin(t);
    const dxdt = -scaleA * Math.sin(t);
    const dydt = scaleA * Math.cos(t);
    const f = evaluateGreensField(modelId, x, y, scaleA);
    if (formMode === 'circulation-curl') {
      total += (f.fx * dxdt + f.fy * dydt) * dt;
    } else {
      total += (f.fx * dydt - f.fy * dxdt) * dt;
    }
  }
  return total;
}

export function integrateGreensInterior(
  modelId: GreensModelId,
  formMode: GreensFormMode,
  scaleA: number,
  n: number
): number {
  let total = 0;

  if (modelId === 'thomas-ex2-disk-nonlinear-curl') {
    // Polar boundary-fitted micro-cells on disk r <= scaleA
    const dr = scaleA / n;
    const dth = (2 * Math.PI) / n;
    for (let i = 0; i < n; i += 1) {
      const r = (i + 0.5) * dr;
      for (let j = 0; j < n; j += 1) {
        const th = (j + 0.5) * dth;
        const x = r * Math.cos(th);
        const y = r * Math.sin(th);
        const f = evaluateGreensField(modelId, x, y, scaleA);
        const density = formMode === 'circulation-curl' ? f.curl : f.div;
        total += density * r * dr * dth;
      }
    }
    return total;
  }

  if (modelId === 'thomas-ex3-green-area-triangle') {
    // Boundary-fitted Type I strip quadrature: 0 <= x <= a, 0 <= y <= a - x
    const dx = scaleA / n;
    for (let i = 0; i < n; i += 1) {
      const x = (i + 0.5) * dx;
      const yMax = scaleA - x;
      const dy = yMax / n;
      for (let j = 0; j < n; j += 1) {
        const y = (j + 0.5) * dy;
        const f = evaluateGreensField(modelId, x, y, scaleA);
        const density = formMode === 'circulation-curl' ? f.curl : f.div;
        total += density * dx * dy;
      }
    }
    return total;
  }

  // Rectangle [0, a] x [0, 2a] or Square [0, a] x [0, a]
  const yHi = modelId === 'thomas-ex1-rectangle-shear-spin' ? 2 * scaleA : scaleA;
  const dx = scaleA / n;
  const dy = yHi / n;
  const dA = dx * dy;
  for (let i = 0; i < n; i += 1) {
    const x = (i + 0.5) * dx;
    for (let j = 0; j < n; j += 1) {
      const y = (j + 0.5) * dy;
      const f = evaluateGreensField(modelId, x, y, scaleA);
      const density = formMode === 'circulation-curl' ? f.curl : f.div;
      total += density * dA;
    }
  }
  return total;
}

export function evaluateGreensTheorem(input: GreensInput): GreensResult {
  const spec = getGreensModel(input.modelId);
  const formMode: GreensFormMode =
    input.formMode === 'flux-divergence' ? 'flux-divergence' : 'circulation-curl';
  const scaleA = clampVal(input.scaleA, 0.5, 2.5);
  const gridN = Math.min(
    24,
    Math.max(4, Math.round(Number.isFinite(input.gridN) ? input.gridN : 12))
  );

  const {exactCirculation, exactFlux, regionArea} = exactGreensValues(
    spec.id,
    scaleA
  );
  const exactValue =
    formMode === 'circulation-curl' ? exactCirculation : exactFlux;

  const boundarySum = integrateGreensBoundary(spec.id, formMode, scaleA, gridN);
  const interiorSum = integrateGreensInterior(spec.id, formMode, scaleA, gridN);

  const boundaryAbsError = Math.abs(boundarySum - exactValue);
  const interiorAbsError = Math.abs(interiorSum - exactValue);
  const theoremMismatch = Math.abs(boundarySum - interiorSum);

  const grids = [4, 8, 12, 16] as const;
  const convergenceRows: GreensConvergenceRow[] = grids.map((n) => {
    const b = integrateGreensBoundary(spec.id, formMode, scaleA, n);
    const inter = integrateGreensInterior(spec.id, formMode, scaleA, n);
    return {
      gridN: n,
      boundarySum: b,
      boundaryErr: Math.abs(b - exactValue),
      interiorSum: inter,
      interiorErr: Math.abs(inter - exactValue),
      mismatch: Math.abs(b - inter)
    };
  });

  return {
    modelId: spec.id,
    formMode,
    scaleA,
    gridN,
    exactValue,
    exactCirculation,
    exactFlux,
    boundarySum,
    interiorSum,
    boundaryAbsError,
    interiorAbsError,
    theoremMismatch,
    regionArea,
    convergenceRows
  };
}
