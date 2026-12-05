export type SpaceCoordinateModelId =
  | 'space-distance-box'
  | 'standard-sphere'
  | 'completed-square-sphere'
  | 'spherical-shell';

export interface Point3D {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

export interface SpaceCoordinateModelSpec {
  readonly id: SpaceCoordinateModelId;
  readonly formulaLatex: string;
  readonly geometrySummaryLatex: string;
  readonly referencePoint: Point3D;
  readonly queryXY: { readonly x: number; readonly y: number };
  readonly sphereRadiusA: number;
  readonly innerRadiusA: number | null;
  readonly minZ: number;
  readonly maxZ: number;
  readonly stepZ: number;
  readonly defaultZ: number;
}

export interface SpaceCoordinateInput {
  readonly modelId: SpaceCoordinateModelId;
  readonly z: number;
}

export interface SpaceCoordinateSampleRow {
  readonly z: number;
  readonly queryPoint: Point3D;
  readonly distance3D: number;
  readonly planarDistanceXY: number;
  readonly zAxisDistance: number;
  readonly sliceRadius: number;
}

export interface SpaceCoordinateResult {
  readonly spec: SpaceCoordinateModelSpec;
  readonly z: number;
  readonly referencePoint: Point3D;
  readonly queryPoint: Point3D;
  readonly midpoint: Point3D;
  readonly distance3D: number;
  readonly planarDistanceXY: number;
  readonly zAxisDistance: number;
  readonly sphereRadiusA: number;
  readonly sliceRadius: number;
  readonly isInsideSphere: boolean;
  readonly tableRows: readonly SpaceCoordinateSampleRow[];
}

const SPACE_COORDINATE_SPECS: Record<
  SpaceCoordinateModelId,
  SpaceCoordinateModelSpec
> = {
  'space-distance-box': {
    id: 'space-distance-box',
    formulaLatex:
      '|P_1P_2| = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}, \\quad P_1(2, 1, 5), \\; P_2(-2, 3, z)',
    geometrySummaryLatex:
      '\\Delta x = -4, \\quad \\Delta y = 2, \\quad |P_1\'P_2\'|_{xy} = \\sqrt{20} \\approx 4.4721, \\quad d_z(P_2) = \\sqrt{x_2^2 + y_2^2} = \\sqrt{13}',
    referencePoint: { x: 2, y: 1, z: 5 },
    queryXY: { x: -2, y: 3 },
    sphereRadiusA: Math.sqrt(29),
    innerRadiusA: null,
    minZ: -2.0,
    maxZ: 6.0,
    stepZ: 0.25,
    defaultZ: 2.0
  },
  'standard-sphere': {
    id: 'standard-sphere',
    formulaLatex:
      '(x - 1)^2 + (y + 2)^2 + (z - 1)^2 = 4^2 = 16, \\quad C(1, -2, 1), \\; a = 4',
    geometrySummaryLatex:
      'r_{\\text{slice}}(z) = \\sqrt{16 - (z - 1)^2}, \\quad Q(3, -1, z), \\quad |CQ| \\le 4 \\iff Q \\in B_4(C)',
    referencePoint: { x: 1, y: -2, z: 1 },
    queryXY: { x: 3, y: -1 },
    sphereRadiusA: 4,
    innerRadiusA: null,
    minZ: -3.0,
    maxZ: 5.0,
    stepZ: 0.25,
    defaultZ: 2.0
  },
  'completed-square-sphere': {
    id: 'completed-square-sphere',
    formulaLatex:
      'x^2 + y^2 + z^2 + 3x - 4z + 1 = 0 \\iff \\left(x + \\frac{3}{2}\\right)^2 + y^2 + (z - 2)^2 = \\frac{21}{4}',
    geometrySummaryLatex:
      'C(-1.5, 0, 2), \\quad a = \\frac{\\sqrt{21}}{2} \\approx 2.291288, \\quad Q(0, 1, z)',
    referencePoint: { x: -1.5, y: 0, z: 2 },
    queryXY: { x: 0, y: 1 },
    sphereRadiusA: Math.sqrt(21) / 2,
    innerRadiusA: null,
    minZ: 0.0,
    maxZ: 4.0,
    stepZ: 0.25,
    defaultZ: 2.0
  },
  'spherical-shell': {
    id: 'spherical-shell',
    formulaLatex:
      '1 \\le x^2 + y^2 + z^2 \\le 9, \\quad C(0, 0, 0), \\quad a_{\\text{in}} = 1, \\; a_{\\text{out}} = 3',
    geometrySummaryLatex:
      'r_{\\text{slice}}(z) = \\sqrt{\\max(0, 9 - z^2)}, \\quad Q(1, 1, z), \\quad 1 \\le |OQ| \\le 3',
    referencePoint: { x: 0, y: 0, z: 0 },
    queryXY: { x: 1, y: 1 },
    sphereRadiusA: 3,
    innerRadiusA: 1,
    minZ: -3.0,
    maxZ: 3.0,
    stepZ: 0.25,
    defaultZ: 2.0
  }
};

export function listSpaceCoordinateModels(): readonly SpaceCoordinateModelSpec[] {
  return [
    SPACE_COORDINATE_SPECS['space-distance-box'],
    SPACE_COORDINATE_SPECS['standard-sphere'],
    SPACE_COORDINATE_SPECS['completed-square-sphere'],
    SPACE_COORDINATE_SPECS['spherical-shell']
  ];
}

export function getSpaceCoordinateModelSpec(
  modelId: SpaceCoordinateModelId
): SpaceCoordinateModelSpec {
  return SPACE_COORDINATE_SPECS[modelId];
}

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return min;
  }
  return Math.min(Math.max(value, min), max);
}

export function evaluateSpaceCoordinateSample(
  modelId: SpaceCoordinateModelId,
  z: number
): SpaceCoordinateSampleRow {
  const spec = getSpaceCoordinateModelSpec(modelId);
  const queryPoint: Point3D = {
    x: spec.queryXY.x,
    y: spec.queryXY.y,
    z
  };
  const dx = queryPoint.x - spec.referencePoint.x;
  const dy = queryPoint.y - spec.referencePoint.y;
  const dz = queryPoint.z - spec.referencePoint.z;

  const planarDistanceXY = Math.hypot(dx, dy);
  const distance3D = Math.hypot(dx, dy, dz);
  const zAxisDistance = Math.hypot(queryPoint.x, queryPoint.y);

  const radSq = spec.sphereRadiusA * spec.sphereRadiusA - dz * dz;
  const sliceRadius = radSq > 0 ? Math.sqrt(radSq) : 0;

  return {
    z,
    queryPoint,
    distance3D,
    planarDistanceXY,
    zAxisDistance,
    sliceRadius
  };
}

export function evaluateSpaceCoordinateLab(
  input: SpaceCoordinateInput
): SpaceCoordinateResult {
  const spec = getSpaceCoordinateModelSpec(input.modelId);
  const z = clamp(input.z, spec.minZ, spec.maxZ);
  const current = evaluateSpaceCoordinateSample(spec.id, z);

  const midpoint: Point3D = {
    x: 0.5 * (spec.referencePoint.x + current.queryPoint.x),
    y: 0.5 * (spec.referencePoint.y + current.queryPoint.y),
    z: 0.5 * (spec.referencePoint.z + current.queryPoint.z)
  };

  const isInsideSphere =
    spec.innerRadiusA !== null
      ? current.distance3D >= spec.innerRadiusA - 1e-9 &&
        current.distance3D <= spec.sphereRadiusA + 1e-9
      : current.distance3D <= spec.sphereRadiusA + 1e-9;

  const sampleZs = [-1.0, 0.0, 1.0, 1.5, 2.0, 2.5, 3.0];
  const tableRows = sampleZs.map((zVal) =>
    evaluateSpaceCoordinateSample(spec.id, clamp(zVal, spec.minZ, spec.maxZ))
  );

  return {
    spec,
    z,
    referencePoint: spec.referencePoint,
    queryPoint: current.queryPoint,
    midpoint,
    distance3D: current.distance3D,
    planarDistanceXY: current.planarDistanceXY,
    zAxisDistance: current.zAxisDistance,
    sphereRadiusA: spec.sphereRadiusA,
    sliceRadius: current.sliceRadius,
    isInsideSphere,
    tableRows
  };
}
