/**
 * @file ftc-snippets.ts
 * @description Polyglot code examples (Python, TypeScript, C++17, Rust)
 * calculating the golden case for Thomas' Calculus 13e Section 5.4:
 * "The Fundamental Theorem of Calculus"
 * Model: f(t) = t^2 on interval [0, 3] with accumulation F(x) = \int_0^x t^2 dt = x^3/3.
 * 
 * Target golden outputs at x = 2:
 * - Accumulation F(2) = 8/3 ≈ 2.666667
 * - Instantaneous rate of change F'(2) = f(2) = 4.000000
 * - Numerical derivative (h = 1e-5): ≈ 4.000000
 * - FTC Part 2 evaluation on [0, 3]: F(3) - F(0) = 9.000000
 */

export interface CodeSnippet {
  language: string;
  filename: string;
  code: string;
  descriptionTr: string;
  descriptionEn: string;
}

export const FTC_GOLDEN_CASE = {
  functionStr: 'f(t) = t^2',
  a: 0.0,
  b: 3.0,
  x: 2.0,
  accumulationAtX: 8 / 3, // 2.666667
  derivativeAtX: 4.0,     // f(2)
  ftc2Integral: 9.0,      // F(3) - F(0)
};

export const FTC_POLYGLOT_SNIPPETS: Record<'python' | 'typescript' | 'cpp' | 'rust', CodeSnippet> = {
  python: {
    language: 'python',
    filename: 'fundamental_theorem.py',
    descriptionTr: 'Python 3 ile alan birikimi F(x) = ∫₀ˣ t² dt hesabı, F\'(x) = f(x) türev sınaması ve FTC 2 integral hesabı.',
    descriptionEn: 'Python 3 calculation of accumulation F(x) = ∫₀ˣ t² dt, verification of F\'(x) = f(x), and FTC 2 evaluation.',
    code: `"""
Thomas' Calculus 13e Section 5.4 - The Fundamental Theorem of Calculus
Model: f(t) = t^2 on [a, b] = [0, 3], evaluated at x = 2.0
Developer: Kenan AY
"""
from typing import Callable

def f(t: float) -> float:
    """Integrand function f(t) = t^2"""
    return t * t

def F(x: float, a: float = 0.0) -> float:
    """Accumulation function F(x) = \\int_a^x t^2 dt = x^3/3 - a^3/3"""
    return (x ** 3) / 3.0 - (a ** 3) / 3.0

def numerical_derivative(func: Callable[[float], float], x: float, h: float = 1e-5) -> float:
    """Central difference quotient: (F(x+h) - F(x-h)) / (2h)"""
    return (func(x + h) - func(x - h)) / (2.0 * h)

def ftc_part2_integral(a: float, b: float) -> float:
    """FTC Part 2: \\int_a^b f(t) dt = F(b) - F(a)"""
    return F(b, 0.0) - F(a, 0.0)

if __name__ == "__main__":
    x = 2.0
    accum_val = F(x)
    exact_deriv = f(x)
    num_deriv = numerical_derivative(F, x)
    integral_val = ftc_part2_integral(0.0, 3.0)

    print(f"=== Thomas' Calculus 5.4: FTC Golden Case ===")
    print(f"1. Accumulation F(2.0) = {accum_val:.6f} (Exact: 8/3 ≈ 2.666667)")
    print(f"2. FTC Part 1 Exact Derivative F'(2.0) = f(2.0) = {exact_deriv:.6f}")
    print(f"3. Numerical Central Difference = {num_deriv:.6f} (Error: {abs(exact_deriv - num_deriv):.2e})")
    print(f"4. FTC Part 2 Integral on [0, 3] = {integral_val:.6f}")
`,
  },

  typescript: {
    language: 'typescript',
    filename: 'fundamental-theorem.ts',
    descriptionTr: 'TypeScript ile tip güvenli birikim fonksiyonu F(x), merkezi fark bölümü türevi ve FTC Part 2 hesaplaması.',
    descriptionEn: 'Type-safe TypeScript implementation of accumulation F(x), central difference derivative, and FTC Part 2.',
    code: `/**
 * Thomas' Calculus 13e Section 5.4 - The Fundamental Theorem of Calculus
 * Model: f(t) = t^2 on [a, b] = [0, 3], evaluated at x = 2.0
 * Developer: Kenan AY
 */

export const f = (t: number): number => t * t;

export const F = (x: number, a = 0.0): number => (x ** 3) / 3.0 - (a ** 3) / 3.0;

export function numericalDerivative(
  func: (val: number) => number,
  x: number,
  h = 1e-5
): number {
  return (func(x + h) - func(x - h)) / (2.0 * h);
}

export function ftcPart2Integral(a: number, b: number): number {
  return F(b, 0.0) - F(a, 0.0);
}

// Golden Case Verification
const x = 2.0;
const accumVal = F(x);
const exactDeriv = f(x);
const numDeriv = numericalDerivative(F, x);
const integralVal = ftcPart2Integral(0.0, 3.0);

console.log(\`Accumulation F(2.0) = \${accumVal.toFixed(6)}\`); // 2.666667
console.log(\`FTC 1 Derivative F'(2.0) = f(2.0) = \${exactDeriv.toFixed(6)}\`); // 4.000000
console.log(\`Numerical Derivative = \${numDeriv.toFixed(6)}\`); // 4.000000
console.log(\`FTC 2 Integral [0, 3] = \${integralVal.toFixed(6)}\`); // 9.000000
`,
  },

  cpp: {
    language: 'cpp',
    filename: 'fundamental_theorem.cpp',
    descriptionTr: 'C++17 standardında yüksek hassasiyetli birikim ve merkezi fark türevi ile FTC doğrulaması.',
    descriptionEn: 'High-precision C++17 implementation of accumulation and central difference derivative for FTC.',
    code: `/**
 * Thomas' Calculus 13e Section 5.4 - The Fundamental Theorem of Calculus
 * Model: f(t) = t^2 on [a, b] = [0, 3], evaluated at x = 2.0
 * Developer: Kenan AY
 */
#include <iostream>
#include <iomanip>
#include <cmath>
#include <functional>

double f(double t) {
    return t * t;
}

double F(double x, double a = 0.0) {
    return (std::pow(x, 3.0) / 3.0) - (std::pow(a, 3.0) / 3.0);
}

double numericalDerivative(const std::function<double(double)>& func, double x, double h = 1e-5) {
    return (func(x + h) - func(x - h)) / (2.0 * h);
}

double ftcPart2Integral(double a, double b) {
    return F(b, 0.0) - F(a, 0.0);
}

int main() {
    double x = 2.0;
    double accumVal = F(x);
    double exactDeriv = f(x);
    double numDeriv = numericalDerivative([](double val) { return F(val); }, x);
    double integralVal = ftcPart2Integral(0.0, 3.0);

    std::cout << std::fixed << std::setprecision(6);
    std::cout << "Accumulation F(2.0) = " << accumVal << std::endl;
    std::cout << "FTC 1 Derivative F'(2.0) = f(2.0) = " << exactDeriv << std::endl;
    std::cout << "Numerical Derivative = " << numDeriv << std::endl;
    std::cout << "FTC 2 Integral [0, 3] = " << integralVal << std::endl;

    return 0;
}
`,
  },

  rust: {
    language: 'rust',
    filename: 'fundamental_theorem.rs',
    descriptionTr: 'Rust ile bellek güvenli ve sıfır maliyetli soyutlamayla FTC 1 ve FTC 2 analitik doğrulaması.',
    descriptionEn: 'Zero-cost, memory-safe Rust implementation of FTC 1 and FTC 2 analytical verification.',
    code: `/**
 * Thomas' Calculus 13e Section 5.4 - The Fundamental Theorem of Calculus
 * Model: f(t) = t^2 on [a, b] = [0, 3], evaluated at x = 2.0
 * Developer: Kenan AY
 */

pub fn f(t: f64) -> f64 {
    t * t
}

pub fn accumulation(x: f64, a: f64) -> f64 {
    (x.powi(3) / 3.0) - (a.powi(3) / 3.0)
}

pub fn numerical_derivative<F>(func: F, x: f64, h: f64) -> f64
where
    F: Fn(f64) -> f64,
{
    (func(x + h) - func(x - h)) / (2.0 * h)
}

pub fn ftc_part2_integral(a: f64, b: f64) -> f64 {
    accumulation(b, 0.0) - accumulation(a, 0.0)
}

fn main() {
    let x = 2.0;
    let accum_val = accumulation(x, 0.0);
    let exact_deriv = f(x);
    let num_deriv = numerical_derivative(|val| accumulation(val, 0.0), x, 1e-5);
    let integral_val = ftc_part2_integral(0.0, 3.0);

    println!("Accumulation F(2.0) = {:.6}", accum_val);
    println!("FTC 1 Derivative F'(2.0) = f(2.0) = {:.6}", exact_deriv);
    println!("Numerical Derivative = {:.6}", num_deriv);
    println!("FTC 2 Integral [0, 3] = {:.6}", integral_val);
}
`,
  },
};
