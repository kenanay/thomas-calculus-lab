export type MultivariableChainModelId =
  | 'thomas-ex1-two-branch'
  | 'thomas-ex2-three-branch'
  | 'polar-two-input-tree'
  | 'ai-residual-comp-graph';

export interface MultivariableChainBranch {
  readonly id: string;
  readonly intermediateLabel: string;
  readonly intermediateValue: number;
  readonly outerPartialLabel: string;
  readonly outerPartialValue: number;
  readonly innerDerivLabel: string;
  readonly innerDerivValue: number;
  readonly branchProduct: number;
}

export interface MultivariableChainModelSpec {
  readonly id: MultivariableChainModelId;
  readonly formulaLatex: string;
  readonly chainRuleLatex: string;
  readonly outputSymbol: string;
  readonly primaryInputSymbol: string;
  readonly secondaryInputSymbol: string | null;
  readonly minT: number;
  readonly maxT: number;
  readonly minS: number;
  readonly maxS: number;
  readonly defaultT: number;
  readonly defaultS: number;
}

export interface MultivariableChainSampleRow {
  readonly t: number;
  readonly outputValue: number;
  readonly branch1: number;
  readonly branch2: number;
  readonly branch3: number | null;
  readonly totalDeriv: number;
}

export interface MultivariableChainInput {
  readonly modelId: MultivariableChainModelId;
  readonly paramT: number;
  readonly paramS: number;
}

export interface MultivariableChainResult {
  readonly modelId: MultivariableChainModelId;
  readonly formulaLatex: string;
  readonly chainRuleLatex: string;
  readonly outputSymbol: string;
  readonly primaryInputSymbol: string;
  readonly secondaryInputSymbol: string | null;
  readonly paramT: number;
  readonly paramS: number;
  readonly outputValue: number;
  readonly totalDerivPrimary: number;
  readonly totalDerivPrimaryNumeric: number;
  readonly totalDerivSecondary: number | null;
  readonly branches: readonly MultivariableChainBranch[];
  readonly samples: readonly MultivariableChainSampleRow[];
}

const MULTIVARIABLE_CHAIN_MODELS: Record<
  MultivariableChainModelId,
  MultivariableChainModelSpec
> = {
  'thomas-ex1-two-branch': {
    id: 'thomas-ex1-two-branch',
    formulaLatex:
      'w = xy, \\quad x = \\cos t, \\quad y = \\sin t \\qquad (\\text{Thomas 14.4 Ex. 1})',
    chainRuleLatex:
      '\\frac{dw}{dt} = \\frac{\\partial w}{\\partial x}\\frac{dx}{dt} + \\frac{\\partial w}{\\partial y}\\frac{dy}{dt} = -\\sin^2 t + \\cos^2 t = \\cos(2t)',
    outputSymbol: 'w',
    primaryInputSymbol: 't',
    secondaryInputSymbol: null,
    minT: 0.0,
    maxT: 3.0,
    minS: 0.0,
    maxS: 2.0,
    defaultT: 0.5,
    defaultS: 1.0
  },
  'thomas-ex2-three-branch': {
    id: 'thomas-ex2-three-branch',
    formulaLatex:
      'w = xy + z, \\quad x = \\cos t, \\; y = \\sin t, \\; z = t \\qquad (\\text{Thomas 14.4 Ex. 2})',
    chainRuleLatex:
      '\\frac{dw}{dt} = w_x x_t + w_y y_t + w_z z_t = -\\sin^2 t + \\cos^2 t + 1 = \\cos(2t) + 1',
    outputSymbol: 'w',
    primaryInputSymbol: 't',
    secondaryInputSymbol: null,
    minT: 0.0,
    maxT: 3.0,
    minS: 0.0,
    maxS: 2.0,
    defaultT: 0.5,
    defaultS: 1.0
  },
  'polar-two-input-tree': {
    id: 'polar-two-input-tree',
    formulaLatex:
      'w = x^2 + 3y^2, \\quad x = u\\cos v, \\quad y = u\\sin v \\qquad (\\text{Polar Pullback})',
    chainRuleLatex:
      '\\frac{\\partial w}{\\partial u} = w_x x_u + w_y y_u = 2u(\\cos^2 v + 3\\sin^2 v), \\quad \\frac{\\partial w}{\\partial v} = 2u^2\\sin(2v)',
    outputSymbol: 'w',
    primaryInputSymbol: 'u',
    secondaryInputSymbol: 'v',
    minT: 0.5,
    maxT: 4.0,
    minS: 0.0,
    maxS: 3.0,
    defaultT: 2.0,
    defaultS: 0.5
  },
  'ai-residual-comp-graph': {
    id: 'ai-residual-comp-graph',
    formulaLatex:
      'a = \\tanh(ts), \\; b = ts, \\; L = \\tfrac{1}{2}(a + b - 2)^2 \\qquad (\\text{ResNet Skip Graph})',
    chainRuleLatex:
      '\\frac{\\partial L}{\\partial t} = \\frac{\\partial L}{\\partial a}\\frac{\\partial a}{\\partial t} + \\frac{\\partial L}{\\partial b}\\frac{\\partial b}{\\partial t} = (a+b-2)\\,s\\,(\\operatorname{sech}^2(ts) + 1)',
    outputSymbol: 'L',
    primaryInputSymbol: 't',
    secondaryInputSymbol: 's',
    minT: -1.5,
    maxT: 2.5,
    minS: 0.25,
    maxS: 2.0,
    defaultT: 1.0,
    defaultS: 1.0
  }
};

export function listMultivariableChainModels(): readonly MultivariableChainModelSpec[] {
  return [
    MULTIVARIABLE_CHAIN_MODELS['thomas-ex1-two-branch'],
    MULTIVARIABLE_CHAIN_MODELS['thomas-ex2-three-branch'],
    MULTIVARIABLE_CHAIN_MODELS['polar-two-input-tree'],
    MULTIVARIABLE_CHAIN_MODELS['ai-residual-comp-graph']
  ];
}

export function getMultivariableChainModel(
  modelId: MultivariableChainModelId
): MultivariableChainModelSpec {
  const spec = MULTIVARIABLE_CHAIN_MODELS[modelId];
  if (!spec) {
    throw new Error(`Unknown multivariable chain rule model: ${String(modelId)}`);
  }
  return spec;
}

function cleanZero(val: number): number {
  return Math.abs(val) < 1e-12 ? 0 : val;
}

function composedOutput(
  modelId: MultivariableChainModelId,
  t: number,
  s: number
): number {
  if (modelId === 'thomas-ex1-two-branch') {
    return Math.cos(t) * Math.sin(t);
  }
  if (modelId === 'thomas-ex2-three-branch') {
    return Math.cos(t) * Math.sin(t) + t;
  }
  if (modelId === 'polar-two-input-tree') {
    const x = t * Math.cos(s);
    const y = t * Math.sin(s);
    return x * x + 3 * y * y;
  }
  const prod = t * s;
  const a = Math.tanh(prod);
  const b = prod;
  const err = a + b - 2;
  return 0.5 * err * err;
}

function computeChainState(
  modelId: MultivariableChainModelId,
  t: number,
  s: number
): {
  outputValue: number;
  totalDerivPrimary: number;
  totalDerivSecondary: number | null;
  branches: MultivariableChainBranch[];
} {
  if (modelId === 'thomas-ex1-two-branch') {
    const x = Math.cos(t);
    const y = Math.sin(t);
    const wx = y;
    const wy = x;
    const xt = -Math.sin(t);
    const yt = Math.cos(t);
    const b1 = cleanZero(wx * xt);
    const b2 = cleanZero(wy * yt);
    return {
      outputValue: cleanZero(x * y),
      totalDerivPrimary: cleanZero(b1 + b2),
      totalDerivSecondary: null,
      branches: [
        {
          id: 'x',
          intermediateLabel: 'x = cos t',
          intermediateValue: cleanZero(x),
          outerPartialLabel: '∂w/∂x = y',
          outerPartialValue: cleanZero(wx),
          innerDerivLabel: 'dx/dt = -sin t',
          innerDerivValue: cleanZero(xt),
          branchProduct: b1
        },
        {
          id: 'y',
          intermediateLabel: 'y = sin t',
          intermediateValue: cleanZero(y),
          outerPartialLabel: '∂w/∂y = x',
          outerPartialValue: cleanZero(wy),
          innerDerivLabel: 'dy/dt = cos t',
          innerDerivValue: cleanZero(yt),
          branchProduct: b2
        }
      ]
    };
  }

  if (modelId === 'thomas-ex2-three-branch') {
    const x = Math.cos(t);
    const y = Math.sin(t);
    const z = t;
    const wx = y;
    const wy = x;
    const wz = 1;
    const xt = -Math.sin(t);
    const yt = Math.cos(t);
    const zt = 1;
    const b1 = cleanZero(wx * xt);
    const b2 = cleanZero(wy * yt);
    const b3 = cleanZero(wz * zt);
    return {
      outputValue: cleanZero(x * y + z),
      totalDerivPrimary: cleanZero(b1 + b2 + b3),
      totalDerivSecondary: null,
      branches: [
        {
          id: 'x',
          intermediateLabel: 'x = cos t',
          intermediateValue: cleanZero(x),
          outerPartialLabel: '∂w/∂x = y',
          outerPartialValue: cleanZero(wx),
          innerDerivLabel: 'dx/dt = -sin t',
          innerDerivValue: cleanZero(xt),
          branchProduct: b1
        },
        {
          id: 'y',
          intermediateLabel: 'y = sin t',
          intermediateValue: cleanZero(y),
          outerPartialLabel: '∂w/∂y = x',
          outerPartialValue: cleanZero(wy),
          innerDerivLabel: 'dy/dt = cos t',
          innerDerivValue: cleanZero(yt),
          branchProduct: b2
        },
        {
          id: 'z',
          intermediateLabel: 'z = t',
          intermediateValue: cleanZero(z),
          outerPartialLabel: '∂w/∂z = 1',
          outerPartialValue: wz,
          innerDerivLabel: 'dz/dt = 1',
          innerDerivValue: zt,
          branchProduct: b3
        }
      ]
    };
  }

  if (modelId === 'polar-two-input-tree') {
    const cs = Math.cos(s);
    const sn = Math.sin(s);
    const x = t * cs;
    const y = t * sn;
    const wx = 2 * x;
    const wy = 6 * y;
    const xu = cs;
    const yu = sn;
    const xv = -t * sn;
    const yv = t * cs;
    const b1 = cleanZero(wx * xu);
    const b2 = cleanZero(wy * yu);
    const wv = cleanZero(wx * xv + wy * yv);
    return {
      outputValue: cleanZero(x * x + 3 * y * y),
      totalDerivPrimary: cleanZero(b1 + b2),
      totalDerivSecondary: wv,
      branches: [
        {
          id: 'x',
          intermediateLabel: 'x = u cos v',
          intermediateValue: cleanZero(x),
          outerPartialLabel: '∂w/∂x = 2x',
          outerPartialValue: cleanZero(wx),
          innerDerivLabel: '∂x/∂u = cos v',
          innerDerivValue: cleanZero(xu),
          branchProduct: b1
        },
        {
          id: 'y',
          intermediateLabel: 'y = u sin v',
          intermediateValue: cleanZero(y),
          outerPartialLabel: '∂w/∂y = 6y',
          outerPartialValue: cleanZero(wy),
          innerDerivLabel: '∂y/∂u = sin v',
          innerDerivValue: cleanZero(yu),
          branchProduct: b2
        }
      ]
    };
  }

  // ai-residual-comp-graph: a = tanh(t*s), b = t*s, L = 0.5*(a + b - 2)^2
  const prod = t * s;
  const a = Math.tanh(prod);
  const b = prod;
  const err = a + b - 2;
  const sech2 = 1 - a * a;
  const daDt = s * sech2;
  const dbDt = s;
  const daDs = t * sech2;
  const dbDs = t;
  const b1 = cleanZero(err * daDt);
  const b2 = cleanZero(err * dbDt);
  const dLDs = cleanZero(err * (daDs + dbDs));

  return {
    outputValue: cleanZero(0.5 * err * err),
    totalDerivPrimary: cleanZero(b1 + b2),
    totalDerivSecondary: dLDs,
    branches: [
      {
        id: 'a',
        intermediateLabel: 'a = tanh(ts)',
        intermediateValue: cleanZero(a),
        outerPartialLabel: '∂L/∂a = a+b-2',
        outerPartialValue: cleanZero(err),
        innerDerivLabel: '∂a/∂t = s·sech²(ts)',
        innerDerivValue: cleanZero(daDt),
        branchProduct: b1
      },
      {
        id: 'b',
        intermediateLabel: 'b = ts (skip)',
        intermediateValue: cleanZero(b),
        outerPartialLabel: '∂L/∂b = a+b-2',
        outerPartialValue: cleanZero(err),
        innerDerivLabel: '∂b/∂t = s',
        innerDerivValue: cleanZero(dbDt),
        branchProduct: b2
      }
    ]
  };
}

export function evaluateMultivariableChainRule(
  input: MultivariableChainInput
): MultivariableChainResult {
  const spec = getMultivariableChainModel(input.modelId);
  if (!Number.isFinite(input.paramT) || !Number.isFinite(input.paramS)) {
    throw new Error('Chain rule parameters must be finite numbers.');
  }

  const ct = cleanZero(Math.min(spec.maxT, Math.max(spec.minT, input.paramT)));
  const cs = cleanZero(Math.min(spec.maxS, Math.max(spec.minS, input.paramS)));
  const cur = computeChainState(spec.id, ct, cs);

  const h = 1e-5;
  const totalDerivPrimaryNumeric = cleanZero(
    (composedOutput(spec.id, ct + h, cs) - composedOutput(spec.id, ct - h, cs)) /
      (2 * h)
  );

  const sampleFracs = [0, 0.25, 0.5, 0.75, 1.0];
  const samples: MultivariableChainSampleRow[] = sampleFracs.map((f) => {
    const tVal = cleanZero(spec.minT + (spec.maxT - spec.minT) * f);
    const st = computeChainState(spec.id, tVal, cs);
    return {
      t: tVal,
      outputValue: st.outputValue,
      branch1: st.branches[0]?.branchProduct ?? 0,
      branch2: st.branches[1]?.branchProduct ?? 0,
      branch3: st.branches[2]?.branchProduct ?? null,
      totalDeriv: st.totalDerivPrimary
    };
  });

  return {
    modelId: spec.id,
    formulaLatex: spec.formulaLatex,
    chainRuleLatex: spec.chainRuleLatex,
    outputSymbol: spec.outputSymbol,
    primaryInputSymbol: spec.primaryInputSymbol,
    secondaryInputSymbol: spec.secondaryInputSymbol,
    paramT: ct,
    paramS: cs,
    outputValue: cur.outputValue,
    totalDerivPrimary: cur.totalDerivPrimary,
    totalDerivPrimaryNumeric,
    totalDerivSecondary: cur.totalDerivSecondary,
    branches: cur.branches,
    samples
  };
}
