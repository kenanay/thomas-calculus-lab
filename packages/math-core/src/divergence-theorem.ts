export type DivModelId =
  | 'thomas-ex1-box-expansion'
  | 'thomas-ex2-sphere-cubic'
  | 'thomas-ex3-cylinder-flux'
  | 'ai-conservation-gauss-law';

export type DivFieldSign = 'source' | 'sink';

export interface DivModelSpec {
  readonly id: DivModelId;
  readonly regionTex: string;
  readonly fieldTex: string;
  readonly divTex: string;
  readonly exactTex: string;
  readonly shortLabel: string;
}

export interface DivProbeEval {
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly fx: number;
  readonly fy: number;
  readonly fz: number;
  readonly divergence: number;
}

export interface DivConvergenceRow {
  readonly gridN: number;
  readonly voxels: number;
  readonly surfaceFlux: number;
  readonly surfaceErr: number;
  readonly volumeDiv: number;
  readonly volumeErr: number;
  readonly gaussGap: number;
}

export interface DivInput {
  readonly modelId: DivModelId;
  readonly scaleA: number;
  readonly gridN: number;
  readonly fieldSign: DivFieldSign;
  readonly probeFrac: number;
}

export interface DivResult {
  readonly modelId: DivModelId;
  readonly scaleA: number;
  readonly gridN: number;
  readonly voxels: number;
  readonly fieldSign: DivFieldSign;
  readonly signMultiplier: 1 | -1;
  readonly exactValue: number;
  readonly surfaceFlux: number;
  readonly surfaceAbsError: number;
  readonly volumeDiv: number;
  readonly volumeAbsError: number;
  readonly gaussGap: number;
  readonly probe: DivProbeEval;
  readonly convergenceRows: readonly DivConvergenceRow[];
}

const DIV_MODELS: readonly DivModelSpec[] = [
  {
    id: 'thomas-ex1-box-expansion',
    regionTex: 'D = [0, a]^3 \\;(\\text{6 Yüzlü Küp})',
    fieldTex: '\\mathbf{F} = \\pm\\langle x^2,\\; y^2,\\; z^2 \\rangle',
    divTex: '\\nabla \\cdot \\mathbf{F} = \\pm 2(x + y + z)',
    exactTex: '\\Phi = \\pm 3a^4',
    shortLabel: 'Küp Genişlemesi (±3a⁴)'
  },
  {
    id: 'thomas-ex2-sphere-cubic',
    regionTex: 'D:\\; x^2 + y^2 + z^2 \\le a^2',
    fieldTex: '\\mathbf{F} = \\pm\\langle x^3,\\; y^3,\\; z^3 \\rangle',
    divTex: '\\nabla \\cdot \\mathbf{F} = \\pm 3(x^2 + y^2 + z^2)',
    exactTex: '\\Phi = \\pm \\tfrac{12\\pi}{5}a^5',
    shortLabel: 'Küre Kübik Akı (±12πa⁵/5)'
  },
  {
    id: 'thomas-ex3-cylinder-flux',
    regionTex: 'D:\\; x^2 + y^2 \\le a^2,\\; 0 \\le z \\le 2a',
    fieldTex: '\\mathbf{F} = \\pm\\langle x(1+z/a),\\; y(1+z/a),\\; z^2/a \\rangle',
    divTex: '\\nabla \\cdot \\mathbf{F} = \\pm(2 + 4z/a)',
    exactTex: '\\Phi = \\pm 12\\pi a^3',
    shortLabel: 'Kapalı Silindir (±12πa³)'
  },
  {
    id: 'ai-conservation-gauss-law',
    regionTex: 'D = [-a, a]^3 \\;(\\text{Kontrol Hacmi})',
    fieldTex:
      '\\mathbf{F} = \\pm\\langle x(a^2-y^2)-y,\\; y(a^2-z^2)+x,\\; z(a^2-x^2) \\rangle',
    divTex: '\\nabla \\cdot \\mathbf{F} = \\pm(3a^2 - x^2 - y^2 - z^2)',
    exactTex: '\\Phi = \\pm 16a^5',
    shortLabel: 'Korunum Kontrol Hacmi (±16a⁵)'
  }
];

function clampVal(v: number, lo: number, hi: number): number {
  if (!Number.isFinite(v)) return lo;
  return Math.min(hi, Math.max(lo, v));
}

export function getDivModels(): readonly DivModelSpec[] {
  return DIV_MODELS;
}

export function getDivModel(modelId: DivModelId): DivModelSpec {
  const found = DIV_MODELS.find((m) => m.id === modelId);
  return found ?? DIV_MODELS[0]!;
}

export function evaluateDivFieldPoint(
  modelId: DivModelId,
  x: number,
  y: number,
  z: number,
  scaleA: number,
  signMultiplier: 1 | -1
): DivProbeEval {
  let fx = 0;
  let fy = 0;
  let fz = 0;
  let div = 0;
  const a2 = scaleA * scaleA;

  switch (modelId) {
    case 'thomas-ex1-box-expansion':
      fx = x * x;
      fy = y * y;
      fz = z * z;
      div = 2 * (x + y + z);
      break;
    case 'thomas-ex2-sphere-cubic':
      fx = x * x * x;
      fy = y * y * y;
      fz = z * z * z;
      div = 3 * (x * x + y * y + z * z);
      break;
    case 'thomas-ex3-cylinder-flux': {
      const f = 1 + z / scaleA;
      fx = x * f;
      fy = y * f;
      fz = (z * z) / scaleA;
      div = 2 + (4 * z) / scaleA;
      break;
    }
    case 'ai-conservation-gauss-law':
      fx = x * (a2 - y * y) - y;
      fy = y * (a2 - z * z) + x;
      fz = z * (a2 - x * x);
      div = 3 * a2 - (x * x + y * y + z * z);
      break;
  }

  return {
    x,
    y,
    z,
    fx: signMultiplier * fx,
    fy: signMultiplier * fy,
    fz: signMultiplier * fz,
    divergence: signMultiplier * div
  };
}

export function exactDivergenceValue(
  modelId: DivModelId,
  scaleA: number,
  signMultiplier: 1 | -1
): number {
  const a2 = scaleA * scaleA;
  const a3 = a2 * scaleA;
  const a4 = a2 * a2;
  const a5 = a4 * scaleA;
  let base = 0;
  switch (modelId) {
    case 'thomas-ex1-box-expansion':
      base = 3 * a4;
      break;
    case 'thomas-ex2-sphere-cubic':
      base = ((12 * Math.PI) / 5) * a5;
      break;
    case 'thomas-ex3-cylinder-flux':
      base = 12 * Math.PI * a3;
      break;
    case 'ai-conservation-gauss-law':
      base = 16 * a5;
      break;
  }
  return signMultiplier * base;
}

export function integrateDivergencePair(
  modelId: DivModelId,
  scaleA: number,
  n: number,
  signMultiplier: 1 | -1
): {readonly surfaceFlux: number; readonly volumeDiv: number} {
  let surfaceFlux = 0;
  let volumeDiv = 0;

  if (
    modelId === 'thomas-ex1-box-expansion' ||
    modelId === 'ai-conservation-gauss-law'
  ) {
    const lo = modelId === 'thomas-ex1-box-expansion' ? 0 : -scaleA;
    const hi = scaleA;
    const h = (hi - lo) / n;
    const dA = h * h;
    const dV = h * h * h;

    // 3D Volume midpoint integral
    for (let i = 0; i < n; i += 1) {
      const x = lo + (i + 0.5) * h;
      for (let j = 0; j < n; j += 1) {
        const y = lo + (j + 0.5) * h;
        for (let k = 0; k < n; k += 1) {
          const z = lo + (k + 0.5) * h;
          volumeDiv +=
            evaluateDivFieldPoint(modelId, x, y, z, scaleA, signMultiplier)
              .divergence * dV;
        }
      }
    }

    // 6-face outward surface flux
    for (let i = 0; i < n; i += 1) {
      const u = lo + (i + 0.5) * h;
      for (let j = 0; j < n; j += 1) {
        const v = lo + (j + 0.5) * h;
        const fxPos = evaluateDivFieldPoint(
          modelId,
          hi,
          u,
          v,
          scaleA,
          signMultiplier
        ).fx;
        const fxNeg = evaluateDivFieldPoint(
          modelId,
          lo,
          u,
          v,
          scaleA,
          signMultiplier
        ).fx;
        const fyPos = evaluateDivFieldPoint(
          modelId,
          u,
          hi,
          v,
          scaleA,
          signMultiplier
        ).fy;
        const fyNeg = evaluateDivFieldPoint(
          modelId,
          u,
          lo,
          v,
          scaleA,
          signMultiplier
        ).fy;
        const fzPos = evaluateDivFieldPoint(
          modelId,
          u,
          v,
          hi,
          scaleA,
          signMultiplier
        ).fz;
        const fzNeg = evaluateDivFieldPoint(
          modelId,
          u,
          v,
          lo,
          scaleA,
          signMultiplier
        ).fz;
        surfaceFlux += (fxPos - fxNeg + fyPos - fyNeg + fzPos - fzNeg) * dA;
      }
    }
  } else if (modelId === 'thomas-ex2-sphere-cubic') {
    const dr = scaleA / n;
    const dPhi = Math.PI / n;
    const dTheta = (2 * Math.PI) / n;

    // Spherical volume integral
    for (let i = 0; i < n; i += 1) {
      const rho = (i + 0.5) * dr;
      for (let j = 0; j < n; j += 1) {
        const phi = (j + 0.5) * dPhi;
        const sPhi = Math.sin(phi);
        const cPhi = Math.cos(phi);
        const jac = rho * rho * sPhi;
        for (let k = 0; k < n; k += 1) {
          const theta = (k + 0.5) * dTheta;
          const x = rho * sPhi * Math.cos(theta);
          const y = rho * sPhi * Math.sin(theta);
          const z = rho * cPhi;
          volumeDiv +=
            evaluateDivFieldPoint(modelId, x, y, z, scaleA, signMultiplier)
              .divergence *
            jac *
            dr *
            dPhi *
            dTheta;
        }
      }
    }

    // Spherical surface flux (rho = a)
    for (let j = 0; j < n; j += 1) {
      const phi = (j + 0.5) * dPhi;
      const sPhi = Math.sin(phi);
      const cPhi = Math.cos(phi);
      const dSig = scaleA * scaleA * sPhi * dPhi * dTheta;
      for (let k = 0; k < n; k += 1) {
        const theta = (k + 0.5) * dTheta;
        const nx = sPhi * Math.cos(theta);
        const ny = sPhi * Math.sin(theta);
        const nz = cPhi;
        const pt = evaluateDivFieldPoint(
          modelId,
          scaleA * nx,
          scaleA * ny,
          scaleA * nz,
          scaleA,
          signMultiplier
        );
        surfaceFlux += (pt.fx * nx + pt.fy * ny + pt.fz * nz) * dSig;
      }
    }
  } else {
    // Closed cylinder: r in [0, a], theta in [0, 2pi], z in [0, 2a]
    const dr = scaleA / n;
    const dTheta = (2 * Math.PI) / n;
    const dz = (2 * scaleA) / n;

    // Cylindrical volume integral
    for (let i = 0; i < n; i += 1) {
      const r = (i + 0.5) * dr;
      for (let j = 0; j < n; j += 1) {
        const theta = (j + 0.5) * dTheta;
        const x = r * Math.cos(theta);
        const y = r * Math.sin(theta);
        for (let k = 0; k < n; k += 1) {
          const z = (k + 0.5) * dz;
          volumeDiv +=
            evaluateDivFieldPoint(modelId, x, y, z, scaleA, signMultiplier)
              .divergence *
            r *
            dr *
            dTheta *
            dz;
        }
      }
    }

    // Lateral wall flux (r = a)
    for (let j = 0; j < n; j += 1) {
      const theta = (j + 0.5) * dTheta;
      const ct = Math.cos(theta);
      const st = Math.sin(theta);
      for (let k = 0; k < n; k += 1) {
        const z = (k + 0.5) * dz;
        const pt = evaluateDivFieldPoint(
          modelId,
          scaleA * ct,
          scaleA * st,
          z,
          scaleA,
          signMultiplier
        );
        surfaceFlux += (pt.fx * ct + pt.fy * st) * scaleA * dTheta * dz;
      }
    }

    // Top (z = 2a, +k) and Bottom (z = 0, -k) disks
    for (let i = 0; i < n; i += 1) {
      const r = (i + 0.5) * dr;
      const dA = r * dr * dTheta;
      for (let j = 0; j < n; j += 1) {
        const theta = (j + 0.5) * dTheta;
        const x = r * Math.cos(theta);
        const y = r * Math.sin(theta);
        const top = evaluateDivFieldPoint(
          modelId,
          x,
          y,
          2 * scaleA,
          scaleA,
          signMultiplier
        );
        const bot = evaluateDivFieldPoint(
          modelId,
          x,
          y,
          0,
          scaleA,
          signMultiplier
        );
        surfaceFlux += (top.fz - bot.fz) * dA;
      }
    }
  }

  return {surfaceFlux, volumeDiv};
}

export function evaluateDivergenceTheorem(input: DivInput): DivResult {
  const spec = getDivModel(input.modelId);
  const scaleA = clampVal(input.scaleA, 0.5, 2.5);
  const gridN = Math.min(
    16,
    Math.max(4, Math.round(Number.isFinite(input.gridN) ? input.gridN : 10))
  );
  const fieldSign: DivFieldSign =
    input.fieldSign === 'sink' ? 'sink' : 'source';
  const signMultiplier: 1 | -1 = fieldSign === 'sink' ? -1 : 1;
  const probeFrac = clampVal(input.probeFrac, 0.1, 0.9);

  // Evaluate probe at an interior point controlled by probeFrac
  const px =
    spec.id === 'ai-conservation-gauss-law'
      ? (2 * probeFrac - 1) * scaleA * 0.7
      : probeFrac * scaleA * 0.75;
  const py =
    spec.id === 'ai-conservation-gauss-law'
      ? (probeFrac - 0.5) * scaleA * 0.6
      : probeFrac * scaleA * 0.5;
  const pz =
    spec.id === 'thomas-ex3-cylinder-flux'
      ? probeFrac * 2 * scaleA
      : probeFrac * scaleA * 0.6;
  const probe = evaluateDivFieldPoint(
    spec.id,
    px,
    py,
    pz,
    scaleA,
    signMultiplier
  );

  const exactValue = exactDivergenceValue(spec.id, scaleA, signMultiplier);
  const {surfaceFlux, volumeDiv} = integrateDivergencePair(
    spec.id,
    scaleA,
    gridN,
    signMultiplier
  );

  const surfaceAbsError = Math.abs(surfaceFlux - exactValue);
  const volumeAbsError = Math.abs(volumeDiv - exactValue);
  const gaussGap = Math.abs(surfaceFlux - volumeDiv);

  const grids = [4, 8, 12, 16] as const;
  const convergenceRows: DivConvergenceRow[] = grids.map((n) => {
    const pair = integrateDivergencePair(spec.id, scaleA, n, signMultiplier);
    return {
      gridN: n,
      voxels: n * n * n,
      surfaceFlux: pair.surfaceFlux,
      surfaceErr: Math.abs(pair.surfaceFlux - exactValue),
      volumeDiv: pair.volumeDiv,
      volumeErr: Math.abs(pair.volumeDiv - exactValue),
      gaussGap: Math.abs(pair.surfaceFlux - pair.volumeDiv)
    };
  });

  return {
    modelId: spec.id,
    scaleA,
    gridN,
    voxels: gridN * gridN * gridN,
    fieldSign,
    signMultiplier,
    exactValue,
    surfaceFlux,
    surfaceAbsError,
    volumeDiv,
    volumeAbsError,
    gaussGap,
    probe,
    convergenceRows
  };
}
