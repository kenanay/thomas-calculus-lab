/**
 * Differentiation Rules - Thomas 3.3
 *
 * Power, Sum, Product, Quotient rules with step-by-step explanations.
 * Supports basic polynomial differentiation.
 */

export type DifferentiationRule =
  | 'power'
  | 'constant'
  | 'sum'
  | 'difference'
  | 'product'
  | 'quotient'
  | 'constantMultiple';

export interface DerivativeStep {
  rule: DifferentiationRule;
  input: string;
  output: string;
  explanation: {
    tr: string;
    en: string;
  };
}

export interface PolynomialTerm {
  coefficient: number;
  exponent: number;
}

/**
 * Power Rule: d/dx[x^n] = n·x^(n-1)
 */
export function applyPowerRule(
  exponent: number,
  coefficient = 1
): DerivativeStep {
  if (exponent === 0) {
    return {
      rule: 'constant',
      input: coefficient.toString(),
      output: '0',
      explanation: {
        tr: 'Sabit sayının türevi sıfırdır',
        en: 'The derivative of a constant is zero',
      },
    };
  }

  const newExponent = exponent - 1;
  const newCoefficient = coefficient * exponent;

  const inputStr =
    coefficient === 1
      ? exponent === 1
        ? 'x'
        : `x^${exponent}`
      : exponent === 1
        ? `${coefficient}x`
        : `${coefficient}x^${exponent}`;

  const outputStr =
    newExponent === 0
      ? newCoefficient.toString()
      : newExponent === 1
        ? newCoefficient === 1
          ? 'x'
          : `${newCoefficient}x`
        : newCoefficient === 1
          ? `x^${newExponent}`
          : `${newCoefficient}x^${newExponent}`;

  return {
    rule: 'power',
    input: inputStr,
    output: outputStr,
    explanation: {
      tr: `Kuvvet kuralı: d/dx[x^${exponent}] = ${exponent}·x^${newExponent}`,
      en: `Power rule: d/dx[x^${exponent}] = ${exponent}·x^${newExponent}`,
    },
  };
}

/**
 * Constant Multiple Rule: d/dx[c·f(x)] = c·f'(x)
 */
export function applyConstantMultipleRule(
  constant: number,
  derivativeOfFunction: string
): DerivativeStep {
  const output =
    constant === 1 ? derivativeOfFunction : `${constant}(${derivativeOfFunction})`;

  return {
    rule: 'constantMultiple',
    input: `${constant}·f(x)`,
    output,
    explanation: {
      tr: `Sabit çarpan kuralı: d/dx[c·f(x)] = c·f'(x)`,
      en: `Constant multiple rule: d/dx[c·f(x)] = c·f'(x)`,
    },
  };
}

/**
 * Sum Rule: d/dx[f(x) + g(x)] = f'(x) + g'(x)
 */
export function applySumRule(
  terms: PolynomialTerm[]
): { steps: DerivativeStep[]; result: string } {
  const steps: DerivativeStep[] = [];
  const derivativeTerms: string[] = [];

  for (const term of terms) {
    const step = applyPowerRule(term.exponent, term.coefficient);
    steps.push(step);

    if (step.output !== '0') {
      derivativeTerms.push(step.output);
    }
  }

  const result = derivativeTerms.length === 0 ? '0' : derivativeTerms.join(' + ');

  steps.push({
    rule: 'sum',
    input: terms
      .map((t) =>
        t.exponent === 0
          ? t.coefficient.toString()
          : t.exponent === 1
            ? t.coefficient === 1
              ? 'x'
              : `${t.coefficient}x`
            : t.coefficient === 1
              ? `x^${t.exponent}`
              : `${t.coefficient}x^${t.exponent}`
      )
      .join(' + '),
    output: result,
    explanation: {
      tr: 'Toplam kuralı: Her terimin türevini ayrı ayrı al ve topla',
      en: 'Sum rule: Take the derivative of each term separately and add',
    },
  });

  return { steps, result };
}

/**
 * Product Rule: d/dx[f(x)·g(x)] = f'(x)g(x) + f(x)g'(x)
 */
export function applyProductRule(
  f: { expression: string; derivative: string },
  g: { expression: string; derivative: string }
): DerivativeStep {
  // f'(x)g(x) + f(x)g'(x)
  const firstTerm = `(${f.derivative})(${g.expression})`;
  const secondTerm = `(${f.expression})(${g.derivative})`;
  const output = `${firstTerm} + ${secondTerm}`;

  return {
    rule: 'product',
    input: `(${f.expression})(${g.expression})`,
    output,
    explanation: {
      tr: `Çarpım kuralı: d/dx[f·g] = f'·g + f·g'`,
      en: `Product rule: d/dx[f·g] = f'·g + f·g'`,
    },
  };
}

/**
 * Quotient Rule: d/dx[f(x)/g(x)] = [f'(x)g(x) - f(x)g'(x)] / [g(x)]²
 */
export function applyQuotientRule(
  numerator: { expression: string; derivative: string },
  denominator: { expression: string; derivative: string }
): DerivativeStep {
  // [f'(x)g(x) - f(x)g'(x)] / [g(x)]²
  const firstTerm = `(${numerator.derivative})(${denominator.expression})`;
  const secondTerm = `(${numerator.expression})(${denominator.derivative})`;
  const output = `[${firstTerm} - ${secondTerm}] / (${denominator.expression})²`;

  return {
    rule: 'quotient',
    input: `(${numerator.expression}) / (${denominator.expression})`,
    output,
    explanation: {
      tr: `Bölüm kuralı: d/dx[f/g] = [f'·g - f·g'] / g²`,
      en: `Quotient rule: d/dx[f/g] = [f'·g - f·g'] / g²`,
    },
  };
}

/**
 * Simplify a polynomial term for display
 */
export function formatPolynomialTerm(coefficient: number, exponent: number): string {
  if (coefficient === 0) return '';
  if (exponent === 0) return coefficient.toString();
  if (exponent === 1) {
    return coefficient === 1 ? 'x' : coefficient === -1 ? '-x' : `${coefficient}x`;
  }
  return coefficient === 1
    ? `x^${exponent}`
    : coefficient === -1
      ? `-x^${exponent}`
      : `${coefficient}x^${exponent}`;
}

/**
 * Parse a simple polynomial string like "3x^2 + 5x + 2" into terms
 * Supports: ax^n, ax, a (no spaces required between + and -)
 */
export function parsePolynomial(input: string): PolynomialTerm[] {
  const terms: PolynomialTerm[] = [];
  const normalized = input.replace(/\s+/g, '');

  // Split by + and - while keeping the operators
  const parts = normalized.split(/(?=[+-])/);

  for (const part of parts) {
    if (!part || part === '+' || part === '-') continue;

    // Match: [sign][coefficient]x^[exponent]
    const match = part.match(/^([+-]?)(\d*\.?\d*)(?:x(?:\^(\d+))?)?$/);
    if (!match) continue;

    const [, sign, coef, exp] = match;
    const coefficient =
      coef === ''
        ? sign === '-'
          ? -1
          : 1
        : parseFloat((sign === '-' ? '-' : '') + coef);

    const exponent = exp ? parseInt(exp, 10) : part.includes('x') ? 1 : 0;

    if (!isNaN(coefficient)) {
      terms.push({ coefficient, exponent });
    }
  }

  return terms.sort((a, b) => b.exponent - a.exponent);
}

/**
 * Differentiate a simple polynomial using power and sum rules
 */
export function differentiatePolynomial(
  input: string
): { steps: DerivativeStep[]; result: string } {
  const terms = parsePolynomial(input);
  return applySumRule(terms);
}
