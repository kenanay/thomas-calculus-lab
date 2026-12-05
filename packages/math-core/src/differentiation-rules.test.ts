import { describe, it, expect } from 'vitest';
import {
  applyPowerRule,
  applyConstantMultipleRule,
  applySumRule,
  applyProductRule,
  applyQuotientRule,
  parsePolynomial,
  differentiatePolynomial,
  formatPolynomialTerm,
  type PolynomialTerm,
} from './differentiation-rules';

describe('Differentiation Rules - Thomas 3.3', () => {
  describe('Power Rule', () => {
    it('differentiates x^2 correctly', () => {
      const result = applyPowerRule(2, 1);
      expect(result.rule).toBe('power');
      expect(result.input).toBe('x^2');
      expect(result.output).toBe('2x');
    });

    it('differentiates x^3 correctly', () => {
      const result = applyPowerRule(3, 1);
      expect(result.output).toBe('3x^2');
    });

    it('differentiates x correctly', () => {
      const result = applyPowerRule(1, 1);
      expect(result.output).toBe('1');
    });

    it('differentiates constant correctly', () => {
      const result = applyPowerRule(0, 5);
      expect(result.rule).toBe('constant');
      expect(result.output).toBe('0');
    });

    it('handles coefficients correctly', () => {
      const result = applyPowerRule(3, 4); // 4x^3
      expect(result.input).toBe('4x^3');
      expect(result.output).toBe('12x^2');
    });

    it('handles negative exponents', () => {
      const result = applyPowerRule(-1, 1); // x^(-1)
      expect(result.output).toBe('-1x^-2');
    });
  });

  describe('Constant Multiple Rule', () => {
    it('applies constant multiple correctly', () => {
      const result = applyConstantMultipleRule(3, '2x');
      expect(result.rule).toBe('constantMultiple');
      expect(result.output).toBe('3(2x)');
    });

    it('handles coefficient of 1', () => {
      const result = applyConstantMultipleRule(1, '2x');
      expect(result.output).toBe('2x');
    });
  });

  describe('Sum Rule', () => {
    it('differentiates simple polynomial', () => {
      const terms: PolynomialTerm[] = [
        { coefficient: 3, exponent: 2 }, // 3x^2
        { coefficient: 5, exponent: 1 }, // 5x
        { coefficient: 2, exponent: 0 }, // 2
      ];
      const { result, steps } = applySumRule(terms);
      expect(result).toBe('6x + 5');
      expect(steps.length).toBe(4); // 3 individual + 1 sum step
    });

    it('eliminates zero terms', () => {
      const terms: PolynomialTerm[] = [
        { coefficient: 5, exponent: 1 }, // 5x
        { coefficient: 10, exponent: 0 }, // 10
      ];
      const { result } = applySumRule(terms);
      expect(result).toBe('5'); // constant term disappears
    });

    it('handles single term', () => {
      const terms: PolynomialTerm[] = [{ coefficient: 7, exponent: 3 }];
      const { result } = applySumRule(terms);
      expect(result).toBe('21x^2');
    });
  });

  describe('Product Rule', () => {
    it('applies product rule correctly', () => {
      const f = { expression: 'x^2', derivative: '2x' };
      const g = { expression: 'x^3', derivative: '3x^2' };
      const result = applyProductRule(f, g);
      expect(result.rule).toBe('product');
      expect(result.output).toBe('(2x)(x^3) + (x^2)(3x^2)');
    });

    it('handles constant functions', () => {
      const f = { expression: '5', derivative: '0' };
      const g = { expression: 'x^2', derivative: '2x' };
      const result = applyProductRule(f, g);
      expect(result.output).toBe('(0)(x^2) + (5)(2x)');
    });
  });

  describe('Quotient Rule', () => {
    it('applies quotient rule correctly', () => {
      const numerator = { expression: 'x^2', derivative: '2x' };
      const denominator = { expression: 'x', derivative: '1' };
      const result = applyQuotientRule(numerator, denominator);
      expect(result.rule).toBe('quotient');
      expect(result.output).toBe('[(2x)(x) - (x^2)(1)] / (x)²');
    });

    it('handles polynomial division', () => {
      const numerator = { expression: 'x^3 + 1', derivative: '3x^2' };
      const denominator = { expression: 'x^2', derivative: '2x' };
      const result = applyQuotientRule(numerator, denominator);
      expect(result.output).toContain('(3x^2)(x^2)');
      expect(result.output).toContain('(x^3 + 1)(2x)');
      expect(result.output).toContain('(x^2)²');
    });
  });

  describe('Polynomial Parser', () => {
    it('parses simple polynomial', () => {
      const terms = parsePolynomial('3x^2 + 5x + 2');
      expect(terms).toHaveLength(3);
      expect(terms[0]).toEqual({ coefficient: 3, exponent: 2 });
      expect(terms[1]).toEqual({ coefficient: 5, exponent: 1 });
      expect(terms[2]).toEqual({ coefficient: 2, exponent: 0 });
    });

    it('parses polynomial without spaces', () => {
      const terms = parsePolynomial('3x^2+5x+2');
      expect(terms).toHaveLength(3);
    });

    it('parses negative coefficients', () => {
      const terms = parsePolynomial('x^2 - 3x + 5');
      expect(terms[1]?.coefficient).toBe(-3);
    });

    it('parses implicit coefficient of 1', () => {
      const terms = parsePolynomial('x^2 + x');
      expect(terms[0]?.coefficient).toBe(1);
      expect(terms[1]?.coefficient).toBe(1);
    });

    it('parses single variable x', () => {
      const terms = parsePolynomial('x');
      expect(terms).toHaveLength(1);
      expect(terms[0]).toEqual({ coefficient: 1, exponent: 1 });
    });

    it('parses constant only', () => {
      const terms = parsePolynomial('42');
      expect(terms).toHaveLength(1);
      expect(terms[0]).toEqual({ coefficient: 42, exponent: 0 });
    });
  });

  describe('Differentiate Polynomial', () => {
    it('differentiates 3x^2 + 5x + 2', () => {
      const { result } = differentiatePolynomial('3x^2 + 5x + 2');
      expect(result).toBe('6x + 5');
    });

    it('differentiates x^3 - 2x^2 + x - 7', () => {
      const { result } = differentiatePolynomial('x^3 - 2x^2 + x - 7');
      expect(result).toBe('3x^2 + -4x + 1');
    });

    it('differentiates x^4', () => {
      const { result } = differentiatePolynomial('x^4');
      expect(result).toBe('4x^3');
    });

    it('differentiates constant to zero', () => {
      const { result } = differentiatePolynomial('42');
      expect(result).toBe('0');
    });

    it('provides step-by-step explanation', () => {
      const { steps } = differentiatePolynomial('x^2 + 3x');
      expect(steps.length).toBeGreaterThan(2);
      expect(steps[0]?.rule).toBe('power');
      expect(steps[steps.length - 1]?.rule).toBe('sum');
    });
  });

  describe('Format Polynomial Term', () => {
    it('formats x^2 correctly', () => {
      expect(formatPolynomialTerm(1, 2)).toBe('x^2');
    });

    it('formats 3x correctly', () => {
      expect(formatPolynomialTerm(3, 1)).toBe('3x');
    });

    it('formats x correctly', () => {
      expect(formatPolynomialTerm(1, 1)).toBe('x');
    });

    it('formats constant correctly', () => {
      expect(formatPolynomialTerm(5, 0)).toBe('5');
    });

    it('formats zero coefficient as empty', () => {
      expect(formatPolynomialTerm(0, 2)).toBe('');
    });

    it('formats negative coefficient', () => {
      expect(formatPolynomialTerm(-3, 2)).toBe('-3x^2');
    });

    it('formats -x correctly', () => {
      expect(formatPolynomialTerm(-1, 1)).toBe('-x');
    });
  });
});
