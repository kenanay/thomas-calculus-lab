export type ConicSectionModelId =
  | 'ellipse-standard'
  | 'hyperbola-standard'
  | 'parabola-right'
  | 'shifted-ellipse';

export type ConicKind = 'ellipse' | 'hyperbola' | 'parabola';

export interface ConicSectionModelSpec {
  readonly id: ConicSectionModelId;
  readonly kind: ConicKind;
  readonly cartesianFormulaLatex: string;
  readonly invariantFormulaLatex: string;
  readonly eccentricity: number;
  readonly directrixX: number;
  readonly focusPrimary: { readonly x: number; readonly y: number };
  readonly focusSecondary: { readonly x: number; readonly y: number } | null;
  readonly asymptoteSlope: number | null;
  readonly minU: number;
  readonly maxU: number;
  readonly stepU: number;
  readonly defaultU: number;
  readonly xDomain: readonly [number, number];
  readonly yDomain: readonly [number, number];
}

export interface ConicSectionInput {
  readonly modelId: ConicSectionModelId;
  readonly u: number;
}

export interface ConicSectionSamplePoint {
  readonly u: number;
  readonly x: number;
  readonly y: number;
  readonly pfPrimary: number;
  readonly pfSecondary: number | null;
  readonly pdDirectrix: number;
  readonly invariantValue: number;
  readonly focusDirectrixRatio: number;
}

export interface ConicSectionResult {
  readonly spec: ConicSectionModelSpec;
  readonly u: number;
  readonly position: {
    readonly x: number;
    readonly y: number;
  };
  readonly eccentricity: number;
  readonly pfPrimary: number;
  readonly pfSecondary: number | null;
  readonly pdDirectrix: number;
  readonly invariantValue: number;
  readonly focusDirectrixRatio: number;
  readonly primaryBranchSamples: readonly ConicSectionSamplePoint[];
  readonly secondaryBranchSamples: readonly { readonly x: number; readonly y: number }[];
  readonly tableRows: readonly ConicSectionSamplePoint[];
}

const CONIC_SECTION_SPECS: Record<ConicSectionModelId, ConicSectionModelSpec> = {
  'ellipse-standard': {
    id: 'ellipse-standard',
    kind: 'ellipse',
    cartesianFormulaLatex:
      '\\frac{x^2}{25} + \\frac{y^2}{16} = 1, \\quad a=5,\\; b=4,\\; c=3',
    invariantFormulaLatex:
      'PF_1 + PF_2 = 2a = 10, \\quad e = \\frac{c}{a} = 0.6, \\quad x = \\pm\\frac{25}{3}',
    eccentricity: 0.6,
    directrixX: 25 / 3,
    focusPrimary: { x: 3, y: 0 },
    focusSecondary: { x: -3, y: 0 },
    asymptoteSlope: null,
    minU: -3.15,
    maxU: 3.15,
    stepU: 0.05,
    defaultU: 0.6,
    xDomain: [-9.2, 9.2],
    yDomain: [-5.5, 5.5]
  },
  'hyperbola-standard': {
    id: 'hyperbola-standard',
    kind: 'hyperbola',
    cartesianFormulaLatex:
      '\\frac{x^2}{4} - \\frac{y^2}{5} = 1, \\quad a=2,\\; b=\\sqrt{5},\\; c=3',
    invariantFormulaLatex:
      '|PF_1 - PF_2| = 2a = 4, \\quad e = \\frac{c}{a} = 1.5, \\quad y = \\pm\\frac{\\sqrt{5}}{2}x',
    eccentricity: 1.5,
    directrixX: 4 / 3,
    focusPrimary: { x: 3, y: 0 },
    focusSecondary: { x: -3, y: 0 },
    asymptoteSlope: Math.sqrt(5) / 2,
    minU: -1.4,
    maxU: 1.4,
    stepU: 0.05,
    defaultU: 0.6,
    xDomain: [-6.5, 6.5],
    yDomain: [-5.5, 5.5]
  },
  'parabola-right': {
    id: 'parabola-right',
    kind: 'parabola',
    cartesianFormulaLatex:
      'y^2 = 8x \\quad (p = 2, \\; F(2, 0), \\; x = -2)',
    invariantFormulaLatex:
      'PF = PD = x + 2, \\quad e = \\frac{PF}{PD} = 1',
    eccentricity: 1,
    directrixX: -2,
    focusPrimary: { x: 2, y: 0 },
    focusSecondary: null,
    asymptoteSlope: null,
    minU: -1.5,
    maxU: 1.5,
    stepU: 0.05,
    defaultU: 0.6,
    xDomain: [-3.5, 6.5],
    yDomain: [-6.5, 6.5]
  },
  'shifted-ellipse': {
    id: 'shifted-ellipse',
    kind: 'ellipse',
    cartesianFormulaLatex:
      '\\frac{(x+1)^2}{16} + \\frac{y^2}{15} = 1, \\quad (h,k)=(-1,0),\\; a=4,\\; c=1',
    invariantFormulaLatex:
      'PF_1 + PF_2 = 2a = 8, \\quad e = \\frac{c}{a} = 0.25, \\quad F_2(0,0)',
    eccentricity: 0.25,
    directrixX: 15,
    focusPrimary: { x: 0, y: 0 },
    focusSecondary: { x: -2, y: 0 },
    asymptoteSlope: null,
    minU: -3.15,
    maxU: 3.15,
    stepU: 0.05,
    defaultU: 0.6,
    xDomain: [-6.5, 6.5],
    yDomain: [-5.0, 5.0]
  }
};

export function listConicSectionModels(): readonly ConicSectionModelSpec[] {
  return [
    CONIC_SECTION_SPECS['ellipse-standard'],
    CONIC_SECTION_SPECS['hyperbola-standard'],
    CONIC_SECTION_SPECS['parabola-right'],
    CONIC_SECTION_SPECS['shifted-ellipse']
  ];
}

export function getConicSectionModelSpec(
  modelId: ConicSectionModelId
): ConicSectionModelSpec {
  return CONIC_SECTION_SPECS[modelId];
}

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return min;
  }
  return Math.min(Math.max(value, min), max);
}

export function evaluateConicSectionPoint(
  modelId: ConicSectionModelId,
  u: number
): ConicSectionSamplePoint {
  const spec = getConicSectionModelSpec(modelId);
  let x = 0;
  let y = 0;

  switch (modelId) {
    case 'ellipse-standard':
      x = 5 * Math.cos(u);
      y = 4 * Math.sin(u);
      break;
    case 'hyperbola-standard':
      x = 2 * Math.cosh(u);
      y = Math.sqrt(5) * Math.sinh(u);
      break;
    case 'parabola-right':
      y = 4 * u;
      x = 2 * u * u;
      break;
    case 'shifted-ellipse':
      x = -1 + 4 * Math.cos(u);
      y = Math.sqrt(15) * Math.sin(u);
      break;
  }

  const pfPrimary = Math.hypot(
    x - spec.focusPrimary.x,
    y - spec.focusPrimary.y
  );
  const pfSecondary = spec.focusSecondary
    ? Math.hypot(x - spec.focusSecondary.x, y - spec.focusSecondary.y)
    : null;
  const pdDirectrix = Math.abs(x - spec.directrixX);

  let invariantValue = pfPrimary;
  if (spec.kind === 'ellipse' && pfSecondary !== null) {
    invariantValue = pfPrimary + pfSecondary;
  } else if (spec.kind === 'hyperbola' && pfSecondary !== null) {
    invariantValue = Math.abs(pfSecondary - pfPrimary);
  }

  const focusDirectrixRatio =
    pdDirectrix > 1e-8 ? pfPrimary / pdDirectrix : spec.eccentricity;

  return {
    u,
    x,
    y,
    pfPrimary,
    pfSecondary,
    pdDirectrix,
    invariantValue,
    focusDirectrixRatio
  };
}

export function evaluateConicSectionLab(
  input: ConicSectionInput
): ConicSectionResult {
  const spec = getConicSectionModelSpec(input.modelId);
  const u = clamp(input.u, spec.minU, spec.maxU);
  const current = evaluateConicSectionPoint(spec.id, u);

  const steps = 120;
  const primaryBranchSamples: ConicSectionSamplePoint[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const param = spec.minU + ((spec.maxU - spec.minU) * i) / steps;
    primaryBranchSamples.push(evaluateConicSectionPoint(spec.id, param));
  }

  const secondaryBranchSamples: { readonly x: number; readonly y: number }[] =
    [];
  if (spec.id === 'hyperbola-standard') {
    for (let i = 0; i <= steps; i += 1) {
      const param = spec.minU + ((spec.maxU - spec.minU) * i) / steps;
      secondaryBranchSamples.push({
        x: -2 * Math.cosh(param),
        y: Math.sqrt(5) * Math.sinh(param)
      });
    }
  }

  const canonicalParams = [-1.2, -0.6, 0, 0.3, 0.6, 0.9, 1.2];
  const tableRows = canonicalParams.map((p) =>
    evaluateConicSectionPoint(spec.id, p)
  );

  return {
    spec,
    u,
    position: {
      x: current.x,
      y: current.y
    },
    eccentricity: spec.eccentricity,
    pfPrimary: current.pfPrimary,
    pfSecondary: current.pfSecondary,
    pdDirectrix: current.pdDirectrix,
    invariantValue: current.invariantValue,
    focusDirectrixRatio: current.focusDirectrixRatio,
    primaryBranchSamples,
    secondaryBranchSamples,
    tableRows
  };
}

