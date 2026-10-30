export function clampStepIndex(index: number, stepCount: number): number {
  if (stepCount <= 0) return 0;
  return Math.min(Math.max(0, index), stepCount - 1);
}

export function nextStepIndex(index: number, stepCount: number): number {
  return clampStepIndex(index + 1, stepCount);
}

export function previousStepIndex(index: number, stepCount: number): number {
  return clampStepIndex(index - 1, stepCount);
}

export function findStepIndex(
  steps: readonly {row: number; column: number}[],
  row: number,
  column: number
): number {
  const index = steps.findIndex((step) => step.row === row && step.column === column);
  return index >= 0 ? index : 0;
}

export function shouldAutoPlay(options: {stepCount: number; prefersReducedMotion: boolean}): boolean {
  return options.stepCount > 1 && !options.prefersReducedMotion;
}

export function autoPlayNextIndex(index: number, stepCount: number): number {
  if (stepCount <= 0) return 0;
  return (index + 1) % stepCount;
}

