export type MathIssueCode = 'DOMAIN' | 'DIMENSION' | 'SINGULAR' | 'NON_FINITE' | 'UNSUPPORTED';

export type MathIssue = Readonly<{
  code: MathIssueCode;
  messageKey: string;
  details?: Readonly<Record<string, number | string>>;
}>;

export type MathResult<T> =
  | Readonly<{ok: true; value: T; issues: readonly []}>
  | Readonly<{ok: false; value?: never; issues: readonly [MathIssue, ...MathIssue[]]}>;

export type Matrix = readonly (readonly number[])[];

export type MatrixShape = Readonly<{
  rows: number;
  columns: number;
}>;

export type MatrixProductTerm = Readonly<{
  innerIndex: number;
  left: number;
  right: number;
  product: number;
}>;

export type MatrixProductStep = Readonly<{
  row: number;
  column: number;
  terms: readonly MatrixProductTerm[];
  sum: number;
}>;

export type MatrixProductResult = Readonly<{
  leftShape: MatrixShape;
  rightShape: MatrixShape;
  result: Matrix;
  steps: readonly MatrixProductStep[];
}>;

export type Point2D = Readonly<{x: number; y: number}>;

type MatrixValidation =
  | Readonly<{ok: true; shape: MatrixShape}>
  | Readonly<{ok: false; issue: MathIssue}>;

function validateMatrix(matrix: Matrix, matrixName: string): MatrixValidation {
  const rows = matrix.length;
  const columns = matrix[0]?.length ?? 0;

  if (rows === 0 || columns === 0 || matrix.some((row) => row.length !== columns)) {
    return {
      ok: false,
      issue: {
        code: 'DIMENSION',
        messageKey: 'matrix.invalidShape',
        details: {matrix: matrixName, rows, columns}
      }
    };
  }

  if (matrix.some((row) => row.some((value) => !Number.isFinite(value)))) {
    return {
      ok: false,
      issue: {
        code: 'NON_FINITE',
        messageKey: 'matrix.nonFinite',
        details: {matrix: matrixName}
      }
    };
  }

  return {ok: true, shape: {rows, columns}};
}

export function multiplyMatrices(left: Matrix, right: Matrix): MathResult<MatrixProductResult> {
  const leftValidation = validateMatrix(left, 'A');
  if (!leftValidation.ok) return {ok: false, issues: [leftValidation.issue]};

  const rightValidation = validateMatrix(right, 'B');
  if (!rightValidation.ok) return {ok: false, issues: [rightValidation.issue]};

  const leftShape = leftValidation.shape;
  const rightShape = rightValidation.shape;
  if (leftShape.columns !== rightShape.rows) {
    return {
      ok: false,
      issues: [{
        code: 'DIMENSION',
        messageKey: 'matrix.productDimensionMismatch',
        details: {
          leftRows: leftShape.rows,
          leftColumns: leftShape.columns,
          rightRows: rightShape.rows,
          rightColumns: rightShape.columns
        }
      }]
    };
  }

  const result = Array.from({length: leftShape.rows}, () =>
    Array.from({length: rightShape.columns}, () => 0)
  );
  const steps: MatrixProductStep[] = [];

  for (let row = 0; row < leftShape.rows; row += 1) {
    for (let column = 0; column < rightShape.columns; column += 1) {
      const terms: MatrixProductTerm[] = [];
      let sum = 0;

      for (let innerIndex = 0; innerIndex < leftShape.columns; innerIndex += 1) {
        const leftValue = left[row]![innerIndex]!;
        const rightValue = right[innerIndex]![column]!;
        const product = leftValue * rightValue;
        terms.push({innerIndex, left: leftValue, right: rightValue, product});
        sum += product;
      }

      result[row]![column] = sum;
      steps.push({row, column, terms, sum});
    }
  }

  return {
    ok: true,
    value: {leftShape, rightShape, result, steps},
    issues: []
  };
}

export function transformPoint2D(matrix: Matrix, point: Point2D): MathResult<Point2D> {
  const validation = validateMatrix(matrix, 'T');
  if (!validation.ok) return {ok: false, issues: [validation.issue]};

  if (validation.shape.rows !== 2 || validation.shape.columns !== 2) {
    return {
      ok: false,
      issues: [{
        code: 'DIMENSION',
        messageKey: 'matrix.transform2DRequires2x2',
        details: validation.shape
      }]
    };
  }

  if (!Number.isFinite(point.x) || !Number.isFinite(point.y)) {
    return {
      ok: false,
      issues: [{code: 'NON_FINITE', messageKey: 'point.nonFinite'}]
    };
  }

  return {
    ok: true,
    value: {
      x: matrix[0]![0]! * point.x + matrix[0]![1]! * point.y,
      y: matrix[1]![0]! * point.x + matrix[1]![1]! * point.y
    },
    issues: []
  };
}

export * from './function';
export * from './composition';
export * from './trigonometry';
export * from './graphing-software';
export * from './exponential';
export * from './inverse-logarithm';
export * from './rates-and-tangents';
export * from './limit-laws';
export * from './precise-limit';
export * from './one-sided-limits';
export * from './continuity';
export * from './infinity-asymptotes';
export * from './derivative-at-point';
export * from './derivative-as-function';
export * from './differentiation-rules';
export * from './rate-of-change';
export * from './trigonometric-derivatives';
export * from './chain-rule';
export * from './implicit-differentiation';
export * from './inverse-derivatives';
export * from './inverse-trig-derivatives';
export * from './related-rates';
export * from './linearization';
export * from './extreme-values';
export * from './mean-value-theorem';
export * from './monotonicity';
export * from './concavity';
export * from './lhopital';
export * from './applied-optimization';
export * from './newtons-method';
export * from './antiderivatives';
export * from './finite-sums';
export * from './sigma-notation';
export * from './definite-integral';
export * from './fundamental-theorem';
export * from './substitution-method';
export * from './definite-substitution-area';
export * from './cross-section-volume';
export * from './cylindrical-shells';
export * from './arc-length';
export * from './surface-area';
export * from './work-fluid-forces';
export * from './moments-center-mass';
export * from './logarithm-integral';
export * from './exponential-differential';
export * from './hyperbolic-functions';
export * from './growth-rates';
export * from './basic-integration-formulas';
export * from './integration-by-parts';
export * from './trigonometric-integrals';
export * from './trigonometric-substitutions';
export * from './partial-fractions';
export * from './integral-tables-cas';
export * from './numerical-integration';
export * from './improper-integrals';
export * from './probability';
export * from './slope-fields-euler';
export * from './linear-differential-equations';
export * from './ode-applications';
export * from './autonomous-equations';
export * from './phase-planes';
export * from './sequences';
export * from './infinite-series';
export * from './integral-test';
export * from './comparison-tests';
export * from './ratio-root-tests';
export * from './alternating-series';
export * from './power-series';
export * from './taylor-maclaurin';
export * from './taylor-convergence';
export * from './binomial-series';
export * from './parametric-curves';
export * from './parametric-calculus';
export * from './polar-coordinates';
export * from './polar-graphing';
export * from './polar-areas-lengths';
export * from './conic-sections';
export * from './polar-conics';
export * from './space-coordinates';
export * from './space-vectors';
export * from './dot-product';
export * from './cross-product';
export * from './lines-planes';
export * from './quadric-surfaces';
export * from './space-curves';
export * from './projectile-motion';
export * from './space-arc-length';
export * from './curvature';
export * from './acceleration-components';
export * from './polar-kinematics';
export * from './multivariable-functions';
export * from './multivariable-limits';
export * from './partial-derivatives';
export * from './multivariable-chain-rule';
export * from './directional-gradient';
export * from './tangent-planes';
export * from './multivariable-extrema';
export * from './lagrange-multipliers';
export * from './taylor-two-variables';
export * from './constrained-partials';
export * from './double-integrals-rectangles';
export * from './double-integrals-general';
export * from './area-double-integration';
export * from './double-integrals-polar';
export * from './triple-integrals-rectangular';
export * from './moments-centers-3d';
export * from './triple-cylindrical-spherical';
export * from './multiple-integral-substitutions';
export * from './line-integrals';
export * from './vector-fields-work-flux';
export * from './path-independence-potential';
export * from './greens-theorem';
export * from './surfaces-and-area';
export * from './surface-integrals';
export * from './stokes-theorem';
export * from './divergence-theorem';


