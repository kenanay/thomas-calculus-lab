export type VecFieldModelId =
  | 'thomas-ex1-vortex-circulation'
  | 'thomas-ex2-radial-source-flux'
  | 'thomas-ex3-mixed-work-flux'
  | 'ai-vector-field-open-work';

export type VecFieldOrientation = 'forward' | 'reverse';

export interface VecFieldModelSpec {
  readonly id: VecFieldModelId;
  readonly fieldTex: string;
  readonly curveTex: string;
  readonly isClosed: boolean;
  readonly tMin: number;
  readonly tMax: number;
  readonly shortLabel: string;
}

export interface VecFieldSample {
  readonly u: number;
  readonly x: number;
  readonly y: number;
  readonly fx: number;
  readonly fy: number;
  readonly tx: number;
  readonly ty: number;
  readonly nx: number;
  readonly ny: number;
  readonly tangentDensity: number;
  readonly normalDensity: number;
}

export interface VecFieldConvergenceRow {
  readonly segments: number;
  readonly workSum: number;
  readonly workErr: number;
  readonly fluxSum: number;
  readonly fluxErr: number;
}

export interface VecFieldInput {
  readonly modelId: VecFieldModelId;
  readonly scaleR: number;
  readonly orientation: VecFieldOrientation;
  readonly segments: number;
  readonly probeU: number;
}

export interface VecFieldResult {
  readonly modelId: VecFieldModelId;
  readonly scaleR: number;
  readonly orientation: VecFieldOrientation;
  readonly segments: number;
  readonly exactWork: number;
  readonly exactFlux: number;
  readonly approxWork: number;
  readonly approxFlux: number;
  readonly workAbsError: number;
  readonly fluxAbsError: number;
  readonly probe: VecFieldSample;
  readonly samples: readonly VecFieldSample[];
  readonly convergenceRows: readonly VecFieldConvergenceRow[];
}

const VEC_FIELD_MODELS: readonly VecFieldModelSpec[] = [
  {
    id: 'thomas-ex1-vortex-circulation',
    fieldTex: '\\mathbf{F}(x, y) = \\langle -y,\\; x \\rangle \\quad (\\text{Saf Girdap})',
    curveTex: '\\mathbf{r}(t) = (R\\cos t,\\; R\\sin t),\\; t \\in [0, 2\\pi]',
    isClosed: true,
    tMin: 0,
    tMax: 2 * Math.PI,
    shortLabel: 'Saf Girdap (Dolaşım=2πR², Akı=0)'
  },
  {
    id: 'thomas-ex2-radial-source-flux',
    fieldTex: '\\mathbf{F}(x, y) = \\langle x,\\; y \\rangle \\quad (\\text{Radyal Kaynak})',
    curveTex: '\\mathbf{r}(t) = (R\\cos t,\\; R\\sin t),\\; t \\in [0, 2\\pi]',
    isClosed: true,
    tMin: 0,
    tMax: 2 * Math.PI,
    shortLabel: 'Radyal Kaynak (Dolaşım=0, Akı=2πR²)'
  },
  {
    id: 'thomas-ex3-mixed-work-flux',
    fieldTex: '\\mathbf{F}(x, y) = \\langle 2x - y,\\; 3x + y \\rangle',
    curveTex: '\\mathbf{r}(t) = (R\\cos t,\\; R\\sin t),\\; t \\in [0, 2\\pi]',
    isClosed: true,
    tMin: 0,
    tMax: 2 * Math.PI,
    shortLabel: 'Karışık Akış (Dolaşım=4πR², Akı=3πR²)'
  },
  {
    id: 'ai-vector-field-open-work',
    fieldTex: '\\mathbf{F}(x, y) = \\langle xy,\\; y^2 + x \\rangle \\quad (\\text{AI Akış})',
    curveTex: '\\mathbf{r}(t) = (R\\,t,\\; R\\,t^2),\\; t \\in [0, 1]',
    isClosed: false,
    tMin: 0,
    tMax: 1,
    shortLabel: 'Açık Yörünge (W=7R³/12+2R²/3)'
  }
];

function clampVal(v: number, lo: number, hi: number): number {
  if (!Number.isFinite(v)) return lo;
  return Math.min(hi, Math.max(lo, v));
}

export function getVecFieldModels(): readonly VecFieldModelSpec[] {
  return VEC_FIELD_MODELS;
}

export function getVecFieldModel(modelId: VecFieldModelId): VecFieldModelSpec {
  const found = VEC_FIELD_MODELS.find((m) => m.id === modelId);
  return found ?? VEC_FIELD_MODELS[0]!;
}

export function evaluateVectorField2D(
  modelId: VecFieldModelId,
  x: number,
  y: number
): {readonly fx: number; readonly fy: number} {
  switch (modelId) {
    case 'thomas-ex1-vortex-circulation':
      return {fx: -y, fy: x};
    case 'thomas-ex2-radial-source-flux':
      return {fx: x, fy: y};
    case 'thomas-ex3-mixed-work-flux':
      return {fx: 2 * x - y, fy: 3 * x + y};
    case 'ai-vector-field-open-work':
      return {fx: x * y, fy: y * y + x};
  }
}

export function evaluateVecFieldCurvePoint(
  modelId: VecFieldModelId,
  u: number,
  scaleR: number,
  orientation: VecFieldOrientation
): VecFieldSample {
  const spec = getVecFieldModel(modelId);
  const sign = orientation === 'reverse' ? -1 : 1;
  const uEff = orientation === 'reverse' ? 1 - u : u;
  const t = spec.tMin + uEff * (spec.tMax - spec.tMin);
  const span = spec.tMax - spec.tMin;

  let x = 0;
  let y = 0;
  let dxDt = 0;
  let dyDt = 0;

  if (spec.isClosed) {
    x = scaleR * Math.cos(t);
    y = scaleR * Math.sin(t);
    dxDt = -scaleR * Math.sin(t) * sign;
    dyDt = scaleR * Math.cos(t) * sign;
  } else {
    x = scaleR * t;
    y = scaleR * t * t;
    dxDt = scaleR * sign;
    dyDt = 2 * scaleR * t * sign;
  }

  const speed = Math.max(1e-12, Math.hypot(dxDt, dyDt));
  const tx = dxDt / speed;
  const ty = dyDt / speed;
  // Right-hand outward normal n = T x k = (ty, -tx)
  const nx = ty;
  const ny = -tx;

  const {fx, fy} = evaluateVectorField2D(modelId, x, y);

  // Instantaneous integrands with respect to u in [0, 1]
  // Work: F . dr = (fx * dxDt + fy * dyDt) * span * du
  // Flux: F . n ds = (fx * dyDt - fy * dxDt) * span * du
  const tangentDensity = (fx * dxDt + fy * dyDt) * span;
  const normalDensity = (fx * dyDt - fy * dxDt) * span;

  return {
    u,
    x,
    y,
    fx,
    fy,
    tx,
    ty,
    nx,
    ny,
    tangentDensity,
    normalDensity
  };
}

export function exactVecFieldWorkFlux(
  modelId: VecFieldModelId,
  scaleR: number,
  orientation: VecFieldOrientation
): {readonly exactWork: number; readonly exactFlux: number} {
  const sign = orientation === 'reverse' ? -1 : 1;
  const r2 = scaleR * scaleR;
  const r3 = r2 * scaleR;
  switch (modelId) {
    case 'thomas-ex1-vortex-circulation':
      return {exactWork: sign * 2 * Math.PI * r2, exactFlux: 0};
    case 'thomas-ex2-radial-source-flux':
      return {exactWork: 0, exactFlux: sign * 2 * Math.PI * r2};
    case 'thomas-ex3-mixed-work-flux':
      return {
        exactWork: sign * 4 * Math.PI * r2,
        exactFlux: sign * 3 * Math.PI * r2
      };
    case 'ai-vector-field-open-work':
      return {
        exactWork: sign * ((7 / 12) * r3 + (2 / 3) * r2),
        exactFlux: sign * (0.2 * r3 - 0.5 * r2)
      };
  }
}

export function integrateVecFieldMidpoint(
  modelId: VecFieldModelId,
  scaleR: number,
  orientation: VecFieldOrientation,
  segments: number
): {readonly approxWork: number; readonly approxFlux: number} {
  const du = 1 / segments;
  let approxWork = 0;
  let approxFlux = 0;
  for (let i = 0; i < segments; i += 1) {
    const u = (i + 0.5) * du;
    const s = evaluateVecFieldCurvePoint(modelId, u, scaleR, orientation);
    approxWork += s.tangentDensity * du;
    approxFlux += s.normalDensity * du;
  }
  return {approxWork, approxFlux};
}

export function evaluateVectorFieldWorkFlux(
  input: VecFieldInput
): VecFieldResult {
  const spec = getVecFieldModel(input.modelId);
  const scaleR = clampVal(input.scaleR, 0.5, 2.5);
  const orientation: VecFieldOrientation =
    input.orientation === 'reverse' ? 'reverse' : 'forward';
  const segments = Math.min(
    80,
    Math.max(4, Math.round(Number.isFinite(input.segments) ? input.segments : 20))
  );
  const probeU = clampVal(input.probeU, 0.05, 0.95);

  const {exactWork, exactFlux} = exactVecFieldWorkFlux(
    spec.id,
    scaleR,
    orientation
  );
  const {approxWork, approxFlux} = integrateVecFieldMidpoint(
    spec.id,
    scaleR,
    orientation,
    segments
  );

  const workAbsError = Math.abs(approxWork - exactWork);
  const fluxAbsError = Math.abs(approxFlux - exactFlux);

  const probe = evaluateVecFieldCurvePoint(spec.id, probeU, scaleR, orientation);

  const sampleCount = 48;
  const samples: VecFieldSample[] = [];
  for (let i = 0; i <= sampleCount; i += 1) {
    samples.push(
      evaluateVecFieldCurvePoint(spec.id, i / sampleCount, scaleR, orientation)
    );
  }

  const grids = [8, 16, 32, 64] as const;
  const convergenceRows: VecFieldConvergenceRow[] = grids.map((seg) => {
    const m = integrateVecFieldMidpoint(spec.id, scaleR, orientation, seg);
    return {
      segments: seg,
      workSum: m.approxWork,
      workErr: Math.abs(m.approxWork - exactWork),
      fluxSum: m.approxFlux,
      fluxErr: Math.abs(m.approxFlux - exactFlux)
    };
  });

  return {
    modelId: spec.id,
    scaleR,
    orientation,
    segments,
    exactWork,
    exactFlux,
    approxWork,
    approxFlux,
    workAbsError,
    fluxAbsError,
    probe,
    samples,
    convergenceRows
  };
}
