export type PartialDerivativeModelId =
  | 'thomas-cubic-paraboloid'
  | 'harmonic-laplace-wave'
  | 'gaussian-hill-saddle'
  | 'neural-mse-loss-surface';

export interface PartialDerivativeModelSpec {
  readonly id: PartialDerivativeModelId;
  readonly formulaLatex: string;
  readonly partialsLatex: string;
  readonly minCoord: number;
  readonly maxCoord: number;
  readonly stepCoord: number;
  readonly defaultX: number;
  readonly defaultY: number;
  readonly isHarmonic: boolean;
}

export interface PartialDerivativeSampleRow {
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly fx: number;
  readonly fy: number;
  readonly fxy: number;
  readonly laplacian: number;
}

export interface PartialDerivativeEvaluationInput {
  readonly modelId: PartialDerivativeModelId;
  readonly x: number;
  readonly y: number;
}

export interface PartialDerivativeEvaluationResult {
  readonly modelId: PartialDerivativeModelId;
  readonly formulaLatex: string;
  readonly partialsLatex: string;
  readonly isHarmonic: boolean;
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly fx: number;
  readonly fy: number;
  readonly fxNumeric: number;
  readonly fyNumeric: number;
  readonly fxx: number;
  readonly fyy: number;
  readonly fxy: number;
  readonly fyx: number;
  readonly clairautResidual: number;
  readonly laplacian: number;
  readonly sensitivityRatio: number | null;
  readonly samples: readonly PartialDerivativeSampleRow[];
}

const PARTIAL_DERIVATIVE_MODELS: Record<
  PartialDerivativeModelId,
  PartialDerivativeModelSpec
> = {
  'thomas-cubic-paraboloid': {
    id: 'thomas-cubic-paraboloid',
    formulaLatex:
      'f(x, y) = x^2 + 3xy + y - 1 \\qquad (\\text{Thomas 14.3 Ex. 1})',
    partialsLatex:
      'f_x = 2x + 3y, \\quad f_y = 3x + 1, \\quad f_{xy} = f_{yx} = 3, \\quad \\Delta f = f_{xx} + f_{yy} = 2',
    minCoord: -5,
    maxCoord: 5,
    stepCoord: 0.5,
    defaultX: 1.0,
    defaultY: 2.0,
    isHarmonic: false
  },
  'harmonic-laplace-wave': {
    id: 'harmonic-laplace-wave',
    formulaLatex: 'f(x, y) = e^x \\cos y \\qquad (\\text{Harmonic PDE})',
    partialsLatex:
      'f_x = e^x\\cos y, \\quad f_y = -e^x\\sin y, \\quad f_{xx} + f_{yy} = e^x\\cos y - e^x\\cos y = 0',
    minCoord: -2.5,
    maxCoord: 2.5,
    stepCoord: 0.25,
    defaultX: 0.5,
    defaultY: 1.0,
    isHarmonic: true
  },
  'gaussian-hill-saddle': {
    id: 'gaussian-hill-saddle',
    formulaLatex: 'f(x, y) = 4e^{-(x^2 + y^2)/2} \\qquad (\\text{Gaussian Bell})',
    partialsLatex:
      'f_x = -x f, \\quad f_y = -y f, \\quad f_{xy} = f_{yx} = xy f, \\quad \\Delta f = (x^2 + y^2 - 2)f',
    minCoord: -3,
    maxCoord: 3,
    stepCoord: 0.25,
    defaultX: 1.0,
    defaultY: 0.5,
    isHarmonic: false
  },
  'neural-mse-loss-surface': {
    id: 'neural-mse-loss-surface',
    formulaLatex:
      'L(w_1, w_2) = (w_1 - 1)^2 + 4(w_2 + 0.5)^2 + w_1 w_2 \\qquad (\\text{AI Loss})',
    partialsLatex:
      '\\frac{\\partial L}{\\partial w_1} = 2(w_1-1)+w_2, \\quad \\frac{\\partial L}{\\partial w_2} = 8(w_2+0.5)+w_1, \\quad L_{w_1 w_2} = 1',
    minCoord: -3,
    maxCoord: 3,
    stepCoord: 0.25,
    defaultX: 2.0,
    defaultY: 1.0,
    isHarmonic: false
  }
};

export function listPartialDerivativeModels(): readonly PartialDerivativeModelSpec[] {
  return [
    PARTIAL_DERIVATIVE_MODELS['thomas-cubic-paraboloid'],
    PARTIAL_DERIVATIVE_MODELS['harmonic-laplace-wave'],
    PARTIAL_DERIVATIVE_MODELS['gaussian-hill-saddle'],
    PARTIAL_DERIVATIVE_MODELS['neural-mse-loss-surface']
  ];
}

export function getPartialDerivativeModel(
  modelId: PartialDerivativeModelId
): PartialDerivativeModelSpec {
  const spec = PARTIAL_DERIVATIVE_MODELS[modelId];
  if (!spec) {
    throw new Error(`Unknown partial derivative model: ${String(modelId)}`);
  }
  return spec;
}

function cleanZero(val: number): number {
  return Math.abs(val) < 1e-12 ? 0 : val;
}

export function evaluatePartialSurfaceZ(
  modelId: PartialDerivativeModelId,
  x: number,
  y: number
): number {
  if (modelId === 'thomas-cubic-paraboloid') {
    return cleanZero(x * x + 3 * x * y + y - 1);
  }
  if (modelId === 'harmonic-laplace-wave') {
    return cleanZero(Math.exp(x) * Math.cos(y));
  }
  if (modelId === 'gaussian-hill-saddle') {
    return cleanZero(4 * Math.exp(-0.5 * (x * x + y * y)));
  }
  return cleanZero((x - 1) * (x - 1) + 4 * (y + 0.5) * (y + 0.5) + x * y);
}

function computePartialsAt(
  modelId: PartialDerivativeModelId,
  x: number,
  y: number
) {
  const z = evaluatePartialSurfaceZ(modelId, x, y);
  const h = 1e-5;
  const fxNumeric = cleanZero(
    (evaluatePartialSurfaceZ(modelId, x + h, y) -
      evaluatePartialSurfaceZ(modelId, x - h, y)) /
      (2 * h)
  );
  const fyNumeric = cleanZero(
    (evaluatePartialSurfaceZ(modelId, x, y + h) -
      evaluatePartialSurfaceZ(modelId, x, y - h)) /
      (2 * h)
  );

  if (modelId === 'thomas-cubic-paraboloid') {
    const fx = cleanZero(2 * x + 3 * y);
    const fy = cleanZero(3 * x + 1);
    const fxx = 2;
    const fyy = 0;
    const fxy = 3;
    const fyx = 3;
    return {
      z,
      fx,
      fy,
      fxNumeric,
      fyNumeric,
      fxx,
      fyy,
      fxy,
      fyx,
      laplacian: cleanZero(fxx + fyy)
    };
  }

  if (modelId === 'harmonic-laplace-wave') {
    const ex = Math.exp(x);
    const cy = Math.cos(y);
    const sy = Math.sin(y);
    const fx = cleanZero(ex * cy);
    const fy = cleanZero(-ex * sy);
    const fxx = cleanZero(ex * cy);
    const fyy = cleanZero(-ex * cy);
    const fxy = cleanZero(-ex * sy);
    const fyx = cleanZero(-ex * sy);
    return {
      z,
      fx,
      fy,
      fxNumeric,
      fyNumeric,
      fxx,
      fyy,
      fxy,
      fyx,
      laplacian: cleanZero(fxx + fyy)
    };
  }

  if (modelId === 'gaussian-hill-saddle') {
    const fx = cleanZero(-x * z);
    const fy = cleanZero(-y * z);
    const fxx = cleanZero((x * x - 1) * z);
    const fyy = cleanZero((y * y - 1) * z);
    const fxy = cleanZero(x * y * z);
    const fyx = cleanZero(y * x * z);
    return {
      z,
      fx,
      fy,
      fxNumeric,
      fyNumeric,
      fxx,
      fyy,
      fxy,
      fyx,
      laplacian: cleanZero(fxx + fyy)
    };
  }

  // neural-mse-loss-surface
  const fx = cleanZero(2 * (x - 1) + y);
  const fy = cleanZero(8 * (y + 0.5) + x);
  const fxx = 2;
  const fyy = 8;
  const fxy = 1;
  const fyx = 1;
  return {
    z,
    fx,
    fy,
    fxNumeric,
    fyNumeric,
    fxx,
    fyy,
    fxy,
    fyx,
    laplacian: cleanZero(fxx + fyy)
  };
}

export function evaluatePartialDerivatives(
  input: PartialDerivativeEvaluationInput
): PartialDerivativeEvaluationResult {
  const spec = getPartialDerivativeModel(input.modelId);
  if (!Number.isFinite(input.x) || !Number.isFinite(input.y)) {
    throw new Error('Coordinates x and y must be finite numbers.');
  }

  const cx = cleanZero(
    Math.min(spec.maxCoord, Math.max(spec.minCoord, input.x))
  );
  const cy = cleanZero(
    Math.min(spec.maxCoord, Math.max(spec.minCoord, input.y))
  );

  const cur = computePartialsAt(spec.id, cx, cy);
  const clairautResidual = cleanZero(Math.abs(cur.fxy - cur.fyx));
  const sensitivityRatio =
    Math.abs(cur.fx) > 1e-9 ? cleanZero(Math.abs(cur.fy / cur.fx)) : null;

  const samplePoints: readonly (readonly [number, number])[] =
    spec.id === 'thomas-cubic-paraboloid'
      ? [
          [0, 0],
          [1, 2],
          [2, 1],
          [-2, 3],
          [4, -5]
        ]
      : spec.id === 'harmonic-laplace-wave'
        ? [
            [0, 0],
            [0.5, 1.0],
            [1.0, 0.0],
            [0.0, 1.5],
            [-1.0, 1.0]
          ]
        : spec.id === 'gaussian-hill-saddle'
          ? [
              [0, 0],
              [1.0, 0.5],
              [1.0, 1.0],
              [-1.0, 0.5],
              [2.0, 0.0]
            ]
          : [
              [0, 0],
              [1.0, -0.5],
              [2.0, 1.0],
              [-1.0, 1.0],
              [2.0, -1.5]
            ];

  const samples: PartialDerivativeSampleRow[] = samplePoints.map(([sx, sy]) => {
    const p = computePartialsAt(spec.id, sx, sy);
    return {
      x: sx,
      y: sy,
      z: p.z,
      fx: p.fx,
      fy: p.fy,
      fxy: p.fxy,
      laplacian: p.laplacian
    };
  });

  return {
    modelId: spec.id,
    formulaLatex: spec.formulaLatex,
    partialsLatex: spec.partialsLatex,
    isHarmonic: spec.isHarmonic,
    x: cx,
    y: cy,
    ...cur,
    clairautResidual,
    sensitivityRatio,
    samples
  };
}
