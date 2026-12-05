/**
 * Polyglot computational code examples for Thomas 8.6: Integral Tables & CAS
 * Demonstrates exact analytical formulas, reduction methods, table lookups, and CAS validation.
 *
 * Languages: Python, TypeScript, C++17, Rust
 * Developer: Kenan AY
 */

export interface CodeSnippet {
  language: string;
  filename: string;
  code: string;
}

export const INTEGRAL_TABLES_CAS_SNIPPETS: Record<
  'python' | 'typescript' | 'cpp' | 'rust',
  CodeSnippet
> = {
  python: {
    language: 'Python',
    filename: 'integral_tables_and_cas.py',
    code: `"""
Thomas' Calculus 13e Section 8.6 - Integral Tables and Computer Algebra Systems
Golden Cases:
1. Reduction Formula:       int_0^1 x^2 * exp(2x) dx = (e^2 - 1)/4 ≈ 1.597264
2. Table Radical Match:     int_0^2 x / sqrt(4 + x^4) dx = 0.5*ln(2 + sqrt(5)) ≈ 0.721818
3. CAS Artanh Equivalence:  int_0^0.6 1 / (1 - x^2) dx = ln(2) ≈ 0.693147
4. Continuous Weierstrass:  int_0^pi 1 / (2 + cos(x)) dx = pi / sqrt(3) ≈ 1.813799

Developer: Kenan AY
"""

import math

def reduction_exponential_integral(lower: float = 0.0, upper: float = 1.0) -> float:
    # F(x) = exp(2x) * (x^2 / 2 - x / 2 + 1 / 4)
    def F(x: float) -> float:
        return math.exp(2.0 * x) * (0.5 * x * x - 0.5 * x + 0.25)
    return F(upper) - F(lower)

def table_substitution_integral(lower: float = 0.0, upper: float = 2.0) -> float:
    # F(x) = 0.5 * ln(x^2 + sqrt(4 + x^4))
    def F(x: float) -> float:
        return 0.5 * math.log(x * x + math.sqrt(4.0 + x**4))
    return F(upper) - F(lower)

def cas_equivalence_integral(lower: float = 0.0, upper: float = 0.6) -> float:
    # F(x) = 0.5 * ln((1 + x) / (1 - x)) = atanh(x)
    def F(x: float) -> float:
        return 0.5 * math.log(abs((1.0 + x) / (1.0 - x)))
    return F(upper) - F(lower)

def continuous_weierstrass_integral(lower: float = 0.0, upper: float = math.pi) -> float:
    sqrt3 = math.sqrt(3.0)
    def F(x: float) -> float:
        naive = (2.0 / sqrt3) * math.atan(math.tan(x / 2.0) / sqrt3)
        k = math.floor((x - (math.pi + 1e-9)) / (2.0 * math.pi)) + 1
        return naive + (2.0 * math.pi * k) / sqrt3
    return F(upper) - F(lower)

def verify_ftc(x: float = 0.5, delta: float = 1e-6) -> tuple[float, float, float]:
    f_val = x * x * math.exp(2.0 * x)
    def F(t: float) -> float:
        return math.exp(2.0 * t) * (0.5 * t * t - 0.5 * t + 0.25)
    num_deriv = (F(x + delta) - F(x - delta)) / (2.0 * delta)
    return f_val, num_deriv, abs(num_deriv - f_val)

if __name__ == "__main__":
    v1 = reduction_exponential_integral()
    v2 = table_substitution_integral()
    v3 = cas_equivalence_integral()
    v4 = continuous_weierstrass_integral()
    f_val, deriv, err = verify_ftc()

    print(f"1. Reduction Formula:       {v1:.6f} (Expected: {(math.exp(2) - 1) / 4:.6f})")
    print(f"2. Table Substitution:      {v2:.6f} (Expected: {0.5 * math.log(2 + math.sqrt(5)):.6f})")
    print(f"3. CAS Artanh Equivalence:  {v3:.6f} (Expected: {math.log(2):.6f})")
    print(f"4. Continuous Weierstrass:  {v4:.6f} (Expected: {math.pi / math.sqrt(3):.6f})")
    print(f"5. FTC Derivative Error:    {err:.2e}")
`
  },

  typescript: {
    language: 'TypeScript',
    filename: 'integral-tables-and-cas.ts',
    code: `/**
 * Thomas' Calculus 13e Section 8.6 - Integral Tables & CAS
 * Developer: Kenan AY
 */

export function reductionExponentialIntegral(lower = 0.0, upper = 1.0): number {
  const F = (x: number): number => Math.exp(2 * x) * (0.5 * x * x - 0.5 * x + 0.25);
  return F(upper) - F(lower);
}

export function tableSubstitutionIntegral(lower = 0.0, upper = 2.0): number {
  const F = (x: number): number => 0.5 * Math.log(x * x + Math.sqrt(4 + Math.pow(x, 4)));
  return F(upper) - F(lower);
}

export function casEquivalenceIntegral(lower = 0.0, upper = 0.6): number {
  const F = (x: number): number => 0.5 * Math.log(Math.abs((1 + x) / (1 - x)));
  return F(upper) - F(lower);
}

export function continuousWeierstrassIntegral(lower = 0.0, upper = Math.PI): number {
  const sqrt3 = Math.sqrt(3);
  const F = (x: number): number => {
    const naive = (2 / sqrt3) * Math.atan(Math.tan(x / 2) / sqrt3);
    const k = Math.floor((x - (Math.PI + 1e-9)) / (2 * Math.PI)) + 1;
    return naive + (2 * Math.PI * k) / sqrt3;
  };
  return F(upper) - F(lower);
}

export function verifyFTC(x = 0.5, delta = 1e-6): { fVal: number; numDeriv: number; err: number } {
  const fVal = x * x * Math.exp(2 * x);
  const F = (t: number): number => Math.exp(2 * t) * (0.5 * t * t - 0.5 * t + 0.25);
  const numDeriv = (F(x + delta) - F(x - delta)) / (2 * delta);
  return { fVal, numDeriv, err: Math.abs(numDeriv - fVal) };
}
`
  },

  cpp: {
    language: 'C++17',
    filename: 'integral_tables_and_cas.cpp',
    code: `/**
 * Thomas' Calculus 13e Section 8.6 - Integral Tables & CAS
 * Developer: Kenan AY
 */

#include <iostream>
#include <cmath>
#include <iomanip>

double reduction_exponential_integral(double lower = 0.0, double upper = 1.0) {
    auto F = [](double x) {
        return std::exp(2.0 * x) * (0.5 * x * x - 0.5 * x + 0.25);
    };
    return F(upper) - F(lower);
}

double table_substitution_integral(double lower = 0.0, double upper = 2.0) {
    auto F = [](double x) {
        return 0.5 * std::log(x * x + std::sqrt(4.0 + std::pow(x, 4.0)));
    };
    return F(upper) - F(lower);
}

double cas_equivalence_integral(double lower = 0.0, double upper = 0.6) {
    auto F = [](double x) {
        return 0.5 * std::log(std::abs((1.0 + x) / (1.0 - x)));
    };
    return F(upper) - F(lower);
}

double continuous_weierstrass_integral(double lower = 0.0, double upper = M_PI) {
    const double sqrt3 = std::sqrt(3.0);
    auto F = [sqrt3](double x) {
        double naive = (2.0 / sqrt3) * std::atan(std::tan(x / 2.0) / sqrt3);
        double k = std::floor((x - (M_PI + 1e-9)) / (2.0 * M_PI)) + 1.0;
        return naive + (2.0 * M_PI * k) / sqrt3;
    };
    return F(upper) - F(lower);
}

int main() {
    std::cout << std::fixed << std::setprecision(6);
    std::cout << "1. Reduction:   " << reduction_exponential_integral() << "\\n";
    std::cout << "2. Table Match: " << table_substitution_integral() << "\\n";
    std::cout << "3. CAS Equiv:   " << cas_equivalence_integral() << "\\n";
    std::cout << "4. Weierstrass: " << continuous_weierstrass_integral() << "\\n";
    return 0;
}
`
  },

  rust: {
    language: 'Rust',
    filename: 'integral_tables_and_cas.rs',
    code: `/**
 * Thomas' Calculus 13e Section 8.6 - Integral Tables & CAS
 * Developer: Kenan AY
 */

use std::f64::consts::PI;

pub fn reduction_exponential_integral(lower: f64, upper: f64) -> f64 {
    let f = |x: f64| (2.0 * x).exp() * (0.5 * x * x - 0.5 * x + 0.25);
    f(upper) - f(lower)
}

pub fn table_substitution_integral(lower: f64, upper: f64) -> f64 {
    let f = |x: f64| 0.5 * (x * x + (4.0 + x.powi(4)).sqrt()).ln();
    f(upper) - f(lower)
}

pub fn cas_equivalence_integral(lower: f64, upper: f64) -> f64 {
    let f = |x: f64| 0.5 * ((1.0 + x) / (1.0 - x)).abs().ln();
    f(upper) - f(lower)
}

pub fn continuous_weierstrass_integral(lower: f64, upper: f64) -> f64 {
    let sqrt3 = 3.0_f64.sqrt();
    let f = |x: f64| {
        let naive = (2.0 / sqrt3) * ((x / 2.0).tan() / sqrt3).atan();
        let k = ((x - (PI + 1e-9)) / (2.0 * PI)).floor() + 1.0;
        naive + (2.0 * PI * k) / sqrt3
    };
    f(upper) - f(lower)
}

fn main() {
    println!("1. Reduction:   {:.6}", reduction_exponential_integral(0.0, 1.0));
    println!("2. Table Match: {:.6}", table_substitution_integral(0.0, 2.0));
    println!("3. CAS Equiv:   {:.6}", cas_equivalence_integral(0.0, 0.6));
    println!("4. Weierstrass: {:.6}", continuous_weierstrass_integral(0.0, PI));
}
`
  }
};
