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

