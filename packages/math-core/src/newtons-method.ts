export type Result<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: string };

export type NewtonModelId =
  | 'square-root-two'
  | 'cubic-thomas'
  | 'cosine-crossing'
  | 'pathological-cycle';

export interface NewtonModelMeta {
  readonly id: NewtonModelId;
  readonly nameTr: string;
  readonly nameEn: string;
  readonly equationLatex: string;
  readonly formulaLatex: string;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
  readonly defaultX0: number;
  readonly domainMin: number;
  readonly domainMax: number;
  readonly exactRoot?: number;
  readonly recommendedSteps: number;
}

export const NEWTON_MODELS: readonly NewtonModelMeta[] = [
  {
    id: 'square-root-two',
    nameTr: 'Karekök İki (Babil Yöntemi)',
    nameEn: 'Square Root of Two (Babylonian)',
    equationLatex: 'x^2 - 2 = 0',
    formulaLatex: 'x_{n+1} = \\frac{1}{2}\\left(x_n + \\frac{2}{x_n}\\right)',
    descriptionTr: 'Babil karekök algoritması. x₀ = 1.0 ile başlandığında yalnızca 4 adımda 15 ondalık basamak doğrulanır.',
    descriptionEn: 'Babylonian square root algorithm. Starting at x₀ = 1.0 reaches 15 decimal places in just 4 steps.',
    defaultX0: 1.0,
    domainMin: -0.5,
    domainMax: 3.0,
    exactRoot: Math.SQRT2,
    recommendedSteps: 5,
  },
  {
    id: 'cubic-thomas',
    nameTr: 'Thomas Kübik Polinom Örneği',
    nameEn: 'Thomas Cubic Polynomial Example',
    equationLatex: 'x^3 - x - 1 = 0',
    formulaLatex: 'x_{n+1} = x_n - \\frac{x_n^3 - x_n - 1}{3x_n^2 - 1}',
    descriptionTr: "Thomas' Calculus 13e Bölüm 4.7 sayfa 277'deki kanonik örnek. x₀ = 1.0 veya 1.5 ile hızla köke (≈ 1.3247) yakınsar.",
    descriptionEn: "The canonical example from Thomas' Calculus 13e §4.7 p. 277. Converges swiftly to root ≈ 1.3247.",
    defaultX0: 1.0,
    domainMin: 0.0,
    domainMax: 2.5,
    exactRoot: 1.324717957244746,
    recommendedSteps: 6,
  },
  {
    id: 'cosine-crossing',
    nameTr: 'Kosinüs Kesişimi (Dottie Sayısı)',
    nameEn: 'Cosine Crossing (Dottie Number)',
    equationLatex: '\\cos(x) - x = 0',
    formulaLatex: 'x_{n+1} = x_n - \\frac{\\cos(x_n) - x_n}{-\\sin(x_n) - 1}',
    descriptionTr: 'Cebirsel olmayan (transandantal) kök. Hesap makinelerinde sürekli cos tuşuna basıldığında ulaşılan Dottie sayısı (≈ 0.739085).',
    descriptionEn: 'Transcendental equation yielding the famous Dottie number (≈ 0.739085) by repeated cosine evaluation.',
    defaultX0: 0.5,
    domainMin: -1.0,
    domainMax: 2.0,
    exactRoot: 0.7390851332151607,
    recommendedSteps: 5,
  },
  {
    id: 'pathological-cycle',
    nameTr: 'Patolojik 2-Döngü ve Tuzak',
    nameEn: 'Pathological 2-Cycle Trap',
    equationLatex: 'x^3 - 5x = 0',
    formulaLatex: 'x_{n+1} = x_n - \\frac{x_n^3 - 5x_n}{3x_n^2 - 5}',
    descriptionTr: 'x₀ = 1.0 seçildiğinde x₁ = -1.0 ve x₂ = 1.0 olur; sonsuz 2-döngüye girerek gerçek köklere (0, ±√5) asla ulaşamaz!',
    descriptionEn: 'At x₀ = 1.0, yields x₁ = -1.0 and x₂ = 1.0, trapping the iteration in an endless 2-cycle away from roots (0, ±√5).',
    defaultX0: 1.0,
    domainMin: -3.0,
    domainMax: 3.0,
    exactRoot: Math.sqrt(5),
    recommendedSteps: 6,
  },
];

export interface NewtonIterationStep {
  readonly stepIndex: number;
  readonly xCurrent: number;
  readonly fCurrent: number;
  readonly fPrimeCurrent: number;
  readonly xNext: number;
  readonly error: number;
}

export type NewtonStatus =
  | 'converged'
  | 'max-steps'
  | 'cycle-detected'
  | 'horizontal-tangent'
  | 'diverged';

export interface NewtonEvaluationResult {
  readonly modelId: NewtonModelId;
  readonly initialX: number;
  readonly tolerance: number;
  readonly maxSteps: number;
  readonly steps: readonly NewtonIterationStep[];
  readonly finalX: number;
  readonly finalF: number;
  readonly rootEstimate: number;
  readonly status: NewtonStatus;
  readonly statusMessageTr: string;
  readonly statusMessageEn: string;
  readonly converged: boolean;
  readonly iterationsCount: number;
  readonly curve: readonly { readonly x: number; readonly y: number }[];
  readonly domainMin: number;
  readonly domainMax: number;
  readonly exactRoot?: number;
}

export function evaluateModelFunction(
  modelId: NewtonModelId,
  x: number
): { readonly f: number; readonly fPrime: number; readonly fDoublePrime: number } {
  switch (modelId) {
    case 'square-root-two':
      return {
        f: x * x - 2,
        fPrime: 2 * x,
        fDoublePrime: 2,
      };
    case 'cubic-thomas':
      return {
        f: x * x * x - x - 1,
        fPrime: 3 * x * x - 1,
        fDoublePrime: 6 * x,
      };
    case 'cosine-crossing':
      return {
        f: Math.cos(x) - x,
        fPrime: -Math.sin(x) - 1,
        fDoublePrime: -Math.cos(x),
      };
    case 'pathological-cycle':
      return {
        f: x * x * x - 5 * x,
        fPrime: 3 * x * x - 5,
        fDoublePrime: 6 * x,
      };
  }
}

export function generateModelCurve(
  modelId: NewtonModelId,
  domainMin: number,
  domainMax: number,
  pointsCount = 120
): readonly { readonly x: number; readonly y: number }[] {
  const pts: { x: number; y: number }[] = [];
  const step = (domainMax - domainMin) / (pointsCount - 1);
  for (let i = 0; i < pointsCount; i++) {
    const x = domainMin + i * step;
    const { f } = evaluateModelFunction(modelId, x);
    if (Number.isFinite(f)) {
      pts.push({ x, y: f });
    }
  }
  return pts;
}

export function evaluateNewtonsMethod(
  modelId: NewtonModelId,
  initialX: number,
  maxSteps = 10,
  tolerance = 1e-12
): Result<NewtonEvaluationResult> {
  const meta = NEWTON_MODELS.find((m) => m.id === modelId);
  if (!meta) {
    return { ok: false, error: `Bilinmeyen Newton modeli: ${modelId}` };
  }

  if (!Number.isFinite(initialX)) {
    return { ok: false, error: `Geçersiz başlangıç tahmini x0: ${initialX}` };
  }

  const steps: NewtonIterationStep[] = [];
  let currentX = initialX;
  let status: NewtonStatus = 'max-steps';
  let statusMessageTr = `${maxSteps} adım tamamlandı.`;
  let statusMessageEn = `${maxSteps} steps completed.`;

  const visitedX: number[] = [];

  for (let n = 0; n < maxSteps; n++) {
    const { f, fPrime } = evaluateModelFunction(modelId, currentX);

    // Zero or near-zero derivative check
    if (Math.abs(fPrime) < 1e-14) {
      status = 'horizontal-tangent';
      statusMessageTr = `Yatay teğet hatası! f'(${currentX.toFixed(4)}) ≈ 0 olduğundan sıfıra bölme oluştu.`;
      statusMessageEn = `Horizontal tangent error! f'(${currentX.toFixed(4)}) ≈ 0 caused division by zero.`;
      steps.push({
        stepIndex: n,
        xCurrent: currentX,
        fCurrent: f,
        fPrimeCurrent: fPrime,
        xNext: Number.NaN,
        error: Number.NaN,
      });
      break;
    }

    const nextX = currentX - f / fPrime;
    const error = Math.abs(nextX - currentX);

    steps.push({
      stepIndex: n,
      xCurrent: currentX,
      fCurrent: f,
      fPrimeCurrent: fPrime,
      xNext: nextX,
      error,
    });

    // Check convergence: function value or step change smaller than tolerance
    if (Math.abs(f) < tolerance || error < tolerance) {
      status = 'converged';
      statusMessageTr = `${n + 1} adımda köke başarıyla yakınsadı (|f(x)| < ${tolerance}).`;
      statusMessageEn = `Successfully converged to root in ${n + 1} steps (|f(x)| < ${tolerance}).`;
      currentX = nextX;
      break;
    }

    // Check divergence
    if (!Number.isFinite(nextX) || Math.abs(nextX) > 1e8) {
      status = 'diverged';
      statusMessageTr = 'Iraksama hatası: İterasyon kökten sonsuza doğru uzaklaştı.';
      statusMessageEn = 'Divergence error: Iteration escaped toward infinity.';
      currentX = nextX;
      break;
    }

    // Check cycle (e.g. 2-cycle or 3-cycle)
    for (const prev of visitedX) {
      if (Math.abs(nextX - prev) < 1e-9) {
        status = 'cycle-detected';
        statusMessageTr = `Sonsuz döngü tespit edildi! Yöntem x = ${nextX.toFixed(4)} değerinde kilitlendi.`;
        statusMessageEn = `Cycle detected! Newton's method is oscillating endlessly at x = ${nextX.toFixed(4)}.`;
        break;
      }
    }

    if (status === 'cycle-detected') {
      currentX = nextX;
      break;
    }

    visitedX.push(currentX);
    currentX = nextX;
  }

  const { f: finalF } = evaluateModelFunction(modelId, currentX);
  const curve = generateModelCurve(modelId, meta.domainMin, meta.domainMax);

  return {
    ok: true,
    value: {
      modelId,
      initialX,
      tolerance,
      maxSteps,
      steps,
      finalX: currentX,
      finalF,
      rootEstimate: currentX,
      status,
      statusMessageTr,
      statusMessageEn,
      converged: status === 'converged',
      iterationsCount: steps.length,
      curve,
      domainMin: meta.domainMin,
      domainMax: meta.domainMax,
      exactRoot: meta.exactRoot,
    },
  };
}

// -------------------------------------------------------------
// AI Bridge: 1st-Order Gradient Descent vs 2nd-Order Newton
// -------------------------------------------------------------

export interface OptimizationStepComparison {
  readonly step: number;
  readonly gdX: number;
  readonly gdGrad: number;
  readonly gdLoss: number;
  readonly newtonX: number;
  readonly newtonGrad: number;
  readonly newtonHessian: number;
  readonly newtonLoss: number;
}

export interface OptimizationComparisonResult {
  readonly objectiveName: string;
  readonly targetMinimum: number;
  readonly initialX: number;
  readonly learningRate: number;
  readonly steps: readonly OptimizationStepComparison[];
  readonly gdConverged: boolean;
  readonly newtonConverged: boolean;
  readonly newtonFinalSteps: number;
}

/**
 * Compares Gradient Descent (1st order) vs Newton's Method (2nd order)
 * on a standard quadratic bowl objective: L(x) = 0.5 * k * (x - x*)^2
 * Where L'(x) = k*(x - x*), L''(x) = k (curvature).
 * Newton reaches minimum in exactly 1 step!
 */
export function compareGdVsNewtonOptimization(
  initialX = 4.0,
  targetX = 1.0,
  stiffnessK = 3.0,
  learningRate = 0.15,
  maxSteps = 8
): Result<OptimizationComparisonResult> {
  if (stiffnessK <= 0) {
    return { ok: false, error: 'Eğrilik (stiffness k) pozitif olmalıdır.' };
  }

  const steps: OptimizationStepComparison[] = [];
  let gdX = initialX;
  let newtonX = initialX;

  let newtonFinalSteps = maxSteps;
  let newtonConverged = false;

  for (let s = 0; s <= maxSteps; s++) {
    // Loss: 0.5 * k * (x - target)^2
    const gdLoss = 0.5 * stiffnessK * Math.pow(gdX - targetX, 2);
    const gdGrad = stiffnessK * (gdX - targetX);

    const newtonLoss = 0.5 * stiffnessK * Math.pow(newtonX - targetX, 2);
    const newtonGrad = stiffnessK * (newtonX - targetX);
    const newtonHessian = stiffnessK;

    steps.push({
      step: s,
      gdX,
      gdGrad,
      gdLoss,
      newtonX,
      newtonGrad,
      newtonHessian,
      newtonLoss,
    });

    if (Math.abs(newtonGrad) < 1e-10 && !newtonConverged) {
      newtonConverged = true;
      newtonFinalSteps = s;
    }

    // GD Update: x_{t+1} = x_t - alpha * L'(x_t)
    gdX = gdX - learningRate * gdGrad;

    // Newton Update: x_{t+1} = x_t - L'(x_t) / L''(x_t)
    if (!newtonConverged) {
      newtonX = newtonX - newtonGrad / newtonHessian;
    }
  }

  const lastStep = steps[steps.length - 1];
  const gdConverged = lastStep ? Math.abs(lastStep.gdGrad) < 1e-3 : false;

  return {
    ok: true,
    value: {
      objectiveName: `L(x) = 0.5 · ${stiffnessK} · (x - ${targetX})²`,
      targetMinimum: targetX,
      initialX,
      learningRate,
      steps,
      gdConverged,
      newtonConverged,
      newtonFinalSteps,
    },
  };
}
