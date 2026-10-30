import type {MathResult, PlotSegment} from './index';
import type {FunctionId} from './function';
import {evaluateRelation} from './function';

export type TransformParams = Readonly<{
  a: number; // Vertical scale/reflection
  b: number; // Horizontal scale/reflection
  h: number; // Horizontal shift (x - h)
  k: number; // Vertical shift (+ k)
}>;

export type CompositionOrder = 'f_after_g' | 'g_after_f';

export type CompositionStepResult = Readonly<{
  inputX: number;
  intermediateName: string;
  intermediateValue: number | null;
  intermediateInsideDomain: boolean;
  outputName: string;
  outputValue: number | null;
  outputInsideDomain: boolean;
  order: CompositionOrder;
  formulaLatex: string;
}>;

export type TransformationResult = Readonly<{
  inputX: number;
  baseY: number | null;
  transformedY: number | null;
  isInsideDomain: boolean;
  params: TransformParams;
  formulaLatex: string;
}>;

export function evaluateComposition(
  fId: FunctionId,
  gId: FunctionId,
  order: CompositionOrder,
  x: number
): MathResult<CompositionStepResult> {
  if (!Number.isFinite(x)) {
    return {
      ok: false,
      issues: [{code: 'NON_FINITE', messageKey: 'function.nonFiniteInput', details: {x}}]
    };
  }

  const innerId = order === 'f_after_g' ? gId : fId;
  const outerId = order === 'f_after_g' ? fId : gId;
  const innerName = order === 'f_after_g' ? 'g' : 'f';
  const outerName = order === 'f_after_g' ? 'f' : 'g';

  const innerEval = evaluateRelation(innerId, x);
  if (!innerEval.ok || !innerEval.value.isInsideDomain || innerEval.value.outputsY.length === 0) {
    return {
      ok: true,
      value: {
        inputX: x,
        intermediateName: innerName,
        intermediateValue: null,
        intermediateInsideDomain: false,
        outputName: outerName,
        outputValue: null,
        outputInsideDomain: false,
        order,
        formulaLatex: `(${outerName} \\circ ${innerName})(x) = ${outerName}(${innerName}(x))`
      },
      issues: []
    };
  }

  const intermediateVal = innerEval.value.outputsY[0]!;
  const outerEval = evaluateRelation(outerId, intermediateVal);

  if (!outerEval.ok || !outerEval.value.isInsideDomain || outerEval.value.outputsY.length === 0) {
    return {
      ok: true,
      value: {
        inputX: x,
        intermediateName: innerName,
        intermediateValue: intermediateVal,
        intermediateInsideDomain: true,
        outputName: outerName,
        outputValue: null,
        outputInsideDomain: false,
        order,
        formulaLatex: `(${outerName} \\circ ${innerName})(x) = ${outerName}(${innerName}(x))`
      },
      issues: []
    };
  }

  return {
    ok: true,
    value: {
      inputX: x,
      intermediateName: innerName,
      intermediateValue: intermediateVal,
      intermediateInsideDomain: true,
      outputName: outerName,
      outputValue: outerEval.value.outputsY[0]!,
      outputInsideDomain: true,
      order,
      formulaLatex: `(${outerName} \\circ ${innerName})(x) = ${outerName}(${innerName}(x))`
    },
    issues: []
  };
}

export function evaluateTransformation(
  baseFnId: FunctionId,
  x: number,
  params: TransformParams
): MathResult<TransformationResult> {
  const {a, b, h, k} = params;

  if (Math.abs(b) < 1e-12) {
    return {
      ok: false,
      issues: [{code: 'SINGULAR', messageKey: 'transformation.bCannotBeZero'}]
    };
  }

  // Evaluate base function at input x
  const baseRes = evaluateRelation(baseFnId, x);
  const baseY = baseRes.ok && baseRes.value.isInsideDomain && baseRes.value.outputsY.length > 0
    ? baseRes.value.outputsY[0]!
    : null;

  // y = a * f(b * (x - h)) + k
  // Inner argument: u = b * (x - h)
  const innerArg = b * (x - h);
  const transformedInnerRes = evaluateRelation(baseFnId, innerArg);

  if (
    !transformedInnerRes.ok ||
    !transformedInnerRes.value.isInsideDomain ||
    transformedInnerRes.value.outputsY.length === 0
  ) {
    return {
      ok: true,
      value: {
        inputX: x,
        baseY,
        transformedY: null,
        isInsideDomain: false,
        params,
        formulaLatex: `y = ${a} \\cdot f(${b}(x - ${h})) + ${k}`
      },
      issues: []
    };
  }

  const innerY = transformedInnerRes.value.outputsY[0]!;
  const transformedY = a * innerY + k;

  return {
    ok: true,
    value: {
      inputX: x,
      baseY,
      transformedY,
      isInsideDomain: true,
      params,
      formulaLatex: `y = ${a} \\cdot f(${b}(x - ${h})) + ${k}`
    },
    issues: []
  };
}

export function generateTransformedPlotSegments(
  baseFnId: FunctionId,
  params: TransformParams,
  xMin = -6,
  xMax = 6,
  samples = 240
): readonly PlotSegment[] {
  const {a, b, h, k} = params;
  if (Math.abs(b) < 1e-12) return [];

  const points: {x: number; y: number}[] = [];
  const step = (xMax - xMin) / samples;

  for (let i = 0; i <= samples; i += 1) {
    const x = xMin + i * step;
    const innerArg = b * (x - h);
    const res = evaluateRelation(baseFnId, innerArg);
    if (res.ok && res.value.isInsideDomain && res.value.outputsY.length > 0) {
      const y = a * res.value.outputsY[0]! + k;
      if (Number.isFinite(y) && Math.abs(y) <= 30) {
        points.push({x, y});
      }
    }
  }

  if (points.length === 0) return [];

  // Split segments across large jumps/asymptotes
  const segments: {x: number; y: number}[][] = [];
  let currentSegment: {x: number; y: number}[] = [];

  for (let i = 0; i < points.length; i += 1) {
    const pt = points[i]!;
    if (currentSegment.length > 0) {
      const prev = currentSegment[currentSegment.length - 1]!;
      const dx = Math.abs(pt.x - prev.x);
      const dy = Math.abs(pt.y - prev.y);
      if (dx > step * 2 || dy > 8) {
        if (currentSegment.length > 1) {
          segments.push(currentSegment);
        }
        currentSegment = [];
      }
    }
    currentSegment.push(pt);
  }

  if (currentSegment.length > 1) {
    segments.push(currentSegment);
  }

  return segments;
}
