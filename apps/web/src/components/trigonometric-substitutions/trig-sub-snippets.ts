/**
 * Thomas' Calculus 13e Section 8.4 - Trigonometric Substitutions
 * Polyglot code benchmarks in Python, TypeScript, C++17, and Rust.
 *
 * All implementations evaluate identical cases:
 * 1. Sine Substitution: \int_0^2 \sqrt{4 - x^2} dx = \pi ≈ 3.141593
 * 2. Tangent Substitution: \int_0^1 \frac{dx}{(1 + x^2)^{3/2}} = 1/\sqrt{2} ≈ 0.707107
 * 3. Secant Substitution: \int_2^4 \frac{dx}{x\sqrt{x^2 - 4}} = \pi/6 ≈ 0.523599
 * 4. Completing Square: \int_1^3 \frac{dx}{\sqrt{(x - 1)^2 + 4}} = \ln(1 + \sqrt{2}) ≈ 0.881374
 * 5. FTC derivative check: F'(x) == f(x)
 *
 * Developer: Kenan AY
 */

export interface CodeSnippet {
  readonly language: 'python' | 'typescript' | 'cpp' | 'rust';
  readonly label: string;
  readonly filename: string;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
  readonly code: string;
}

export const TRIG_SUB_SNIPPETS: Record<'python' | 'typescript' | 'cpp' | 'rust', CodeSnippet> = {
  python: {
    language: 'python',
    label: 'Python',
    filename: 'trigonometric_substitutions.py',
    descriptionTr: 'Python 3 ile trigonometrik değişken değiştirme, dik üçgen analitik çözümleri ve FTC türev doğrulaması.',
    descriptionEn: 'Python 3 evaluation of trigonometric substitutions, right-triangle geometry, and numerical FTC validation.',
    code: `"""
Thomas' Calculus 13e Section 8.4 - Trigonometric Substitutions
Golden Cases:
1. Sine: int_0^2 sqrt(4 - x^2) dx = pi ≈ 3.141593
2. Tangent: int_0^1 1/(1 + x^2)^(3/2) dx = 1/sqrt(2) ≈ 0.707107
3. Secant: int_2^4 1/(x*sqrt(x^2 - 4)) dx = pi/6 ≈ 0.523599
4. Completing Square: int_1^3 1/sqrt((x-1)^2 + 4) dx = ln(1 + sqrt(2)) ≈ 0.881374

Developer: Kenan AY
"""

import math

def sine_substitution(lower: float = 0.0, upper: float = 2.0, a: float = 2.0) -> float:
    # F(x) = (a^2 / 2) * arcsin(x / a) + (x / 2) * sqrt(a^2 - x^2)
    def F(x: float) -> float:
        return (a * a / 2.0) * math.asin(x / a) + (x / 2.0) * math.sqrt(a * a - x * x)
    return F(upper) - F(lower)

def tangent_substitution(lower: float = 0.0, upper: float = 1.0, a: float = 1.0) -> float:
    # F(x) = x / (a^2 * sqrt(a^2 + x^2))
    def F(x: float) -> float:
        return x / (a * a * math.sqrt(a * a + x * x))
    return F(upper) - F(lower)

def secant_substitution(lower: float = 2.0, upper: float = 4.0, a: float = 2.0) -> float:
    # F(x) = (1 / a) * arccos(a / x)
    def F(x: float) -> float:
        return (1.0 / a) * math.acos(a / x)
    return F(upper) - F(lower)

def completing_square(lower: float = 1.0, upper: float = 3.0, a: float = 2.0, h: float = 1.0) -> float:
    # F(x) = ln((x - h) + sqrt((x - h)^2 + a^2))
    def F(x: float) -> float:
        u = x - h
        return math.log(u + math.sqrt(u * u + a * a))
    return F(upper) - F(lower)

def verify_ftc(x: float = 1.0, a: float = 2.0, delta: float = 1e-6) -> tuple[float, float, float]:
    f_val = math.sqrt(a * a - x * x)
    def F(t: float) -> float:
        return (a * a / 2.0) * math.asin(t / a) + (t / 2.0) * math.sqrt(a * a - t * t)
    num_deriv = (F(x + delta) - F(x - delta)) / (2.0 * delta)
    return f_val, num_deriv, abs(num_deriv - f_val)

if __name__ == "__main__":
    val_sin = sine_substitution()
    val_tan = tangent_substitution()
    val_sec = secant_substitution()
    val_sqr = completing_square()
    f_val, deriv, err = verify_ftc()

    print(f"1. Sine:              {val_sin:.6f} (Expected: 3.141593)")
    print(f"2. Tangent:           {val_tan:.6f} (Expected: 0.707107)")
    print(f"3. Secant:            {val_sec:.6f} (Expected: 0.523599)")
    print(f"4. Completing Square: {val_sqr:.6f} (Expected: 0.881374)")
    print(f"5. FTC Derivative Check Error: {err:.2e}")
`
  },

  typescript: {
    language: 'typescript',
    label: 'TypeScript',
    filename: 'trigonometric-substitutions.ts',
    descriptionTr: 'TypeScript ile tam tipli dik üçgen trigonometrik dönüşümü ve analitik integrasyon.',
    descriptionEn: 'TypeScript strongly-typed right-triangle trigonometric substitution and analytical integration.',
    code: `/**
 * Thomas' Calculus 13e Section 8.4 - Trigonometric Substitutions
 * Developer: Kenan AY
 */

export function sineSubstitution(lower = 0, upper = 2, a = 2): number {
  const F = (x: number) =>
    (a * a / 2) * Math.asin(x / a) + (x / 2) * Math.sqrt(a * a - x * x);
  return F(upper) - F(lower);
}

export function tangentSubstitution(lower = 0, upper = 1, a = 1): number {
  const F = (x: number) => x / (a * a * Math.sqrt(a * a + x * x));
  return F(upper) - F(lower);
}

export function secantSubstitution(lower = 2, upper = 4, a = 2): number {
  const F = (x: number) => (1 / a) * Math.acos(a / x);
  return F(upper) - F(lower);
}

export function completingSquare(lower = 1, upper = 3, a = 2, h = 1): number {
  const F = (x: number) => {
    const u = x - h;
    return Math.log(u + Math.sqrt(u * u + a * a));
  };
  return F(upper) - F(lower);
}

export function verifyFTC(x = 1.0, a = 2.0, delta = 1e-6): { f: number; deriv: number; err: number } {
  const f = Math.sqrt(a * a - x * x);
  const F = (t: number) =>
    (a * a / 2) * Math.asin(t / a) + (t / 2) * Math.sqrt(a * a - t * t);
  const deriv = (F(x + delta) - F(x - delta)) / (2 * delta);
  return { f, deriv, err: Math.abs(deriv - f) };
}

// Golden test outputs
console.log('1. Sine:', sineSubstitution().toFixed(6)); // 3.141593
console.log('2. Tangent:', tangentSubstitution().toFixed(6)); // 0.707107
console.log('3. Secant:', secantSubstitution().toFixed(6)); // 0.523599
console.log('4. Completing Square:', completingSquare().toFixed(6)); // 0.881374
console.log('5. FTC Error:', verifyFTC().err.toExponential(2));
`
  },

  cpp: {
    language: 'cpp',
    label: 'C++17',
    filename: 'trigonometric_substitutions.cpp',
    descriptionTr: 'C++17 ile standart kütüphane matematik fonksiyonları ve lambda ifadeleriyle trigonometrik dönüşümler.',
    descriptionEn: 'High-performance C++17 evaluation of trigonometric substitutions via standard math and lambdas.',
    code: `/**
 * Thomas' Calculus 13e Section 8.4 - Trigonometric Substitutions
 * Developer: Kenan AY
 * Compile: g++ -O3 -std=c++17 trigonometric_substitutions.cpp -o trig_sub
 */

#include <iostream>
#include <iomanip>
#include <cmath>

int main() {
    // 1. Sine: int_0^2 sqrt(4 - x^2) dx = pi ≈ 3.141593
    double a1 = 2.0;
    auto F_sine = [a1](double x) {
        return (a1 * a1 / 2.0) * std::asin(x / a1) + (x / 2.0) * std::sqrt(a1 * a1 - x * x);
    };
    double res1 = F_sine(2.0) - F_sine(0.0);

    // 2. Tangent: int_0^1 1/(1 + x^2)^(3/2) dx = 1/sqrt(2) ≈ 0.707107
    double a2 = 1.0;
    auto F_tan = [a2](double x) {
        return x / (a2 * a2 * std::sqrt(a2 * a2 + x * x));
    };
    double res2 = F_tan(1.0) - F_tan(0.0);

    // 3. Secant: int_2^4 1/(x*sqrt(x^2 - 4)) dx = pi/6 ≈ 0.523599
    double a3 = 2.0;
    auto F_sec = [a3](double x) {
        return (1.0 / a3) * std::acos(a3 / x);
    };
    double res3 = F_sec(4.0) - F_sec(2.0);

    // 4. Completing Square: int_1^3 1/sqrt((x-1)^2 + 4) dx = ln(1 + sqrt(2)) ≈ 0.881374
    double a4 = 2.0, h4 = 1.0;
    auto F_sqr = [a4, h4](double x) {
        double u = x - h4;
        return std::log(u + std::sqrt(u * u + a4 * a4));
    };
    double res4 = F_sqr(3.0) - F_sqr(1.0);

    // 5. FTC Verification
    double x_test = 1.0;
    double delta = 1e-6;
    double f_val = std::sqrt(a1 * a1 - x_test * x_test);
    double deriv = (F_sine(x_test + delta) - F_sine(x_test - delta)) / (2.0 * delta);
    double err = std::abs(deriv - f_val);

    std::cout << std::fixed << std::setprecision(6);
    std::cout << "1. Sine:              " << res1 << " (Expected: 3.141593)\\n";
    std::cout << "2. Tangent:           " << res2 << " (Expected: 0.707107)\\n";
    std::cout << "3. Secant:            " << res3 << " (Expected: 0.523599)\\n";
    std::cout << "4. Completing Square: " << res4 << " (Expected: 0.881374)\\n";
    std::cout << "5. FTC Error:         " << std::scientific << err << "\\n";

    return 0;
}
`
  },

  rust: {
    language: 'rust',
    label: 'Rust',
    filename: 'trigonometric_substitutions.rs',
    descriptionTr: 'Rust ile güvenli bellek ve sıfır maliyetli soyutlama ile trigonometrik değişken dönüşümleri.',
    descriptionEn: 'Memory-safe, zero-cost trigonometric substitution integration in Rust.',
    code: `//! Thomas' Calculus 13e Section 8.4 - Trigonometric Substitutions
//! Developer: Kenan AY
//! Compile: rustc --opt-level=3 trigonometric_substitutions.rs

fn sine_substitution(lower: f64, upper: f64, a: f64) -> f64 {
    let f = |x: f64| (a * a / 2.0) * (x / a).asin() + (x / 2.0) * (a * a - x * x).sqrt();
    f(upper) - f(lower)
}

fn tangent_substitution(lower: f64, upper: f64, a: f64) -> f64 {
    let f = |x: f64| x / (a * a * (a * a + x * x).sqrt());
    f(upper) - f(lower)
}

fn secant_substitution(lower: f64, upper: f64, a: f64) -> f64 {
    let f = |x: f64| (1.0 / a) * (a / x).acos();
    f(upper) - f(lower)
}

fn completing_square(lower: f64, upper: f64, a: f64, h: f64) -> f64 {
    let f = |x: f64| {
        let u = x - h;
        (u + (u * u + a * a).sqrt()).ln()
    };
    f(upper) - f(lower)
}

fn main() {
    let res1 = sine_substitution(0.0, 2.0, 2.0);
    let res2 = tangent_substitution(0.0, 1.0, 1.0);
    let res3 = secant_substitution(2.0, 4.0, 2.0);
    let res4 = completing_square(1.0, 3.0, 2.0, 1.0);

    let x = 1.0;
    let a = 2.0;
    let delta = 1e-6;
    let f_val = (a * a - x * x).sqrt();
    let f_anti = |t: f64| (a * a / 2.0) * (t / a).asin() + (t / 2.0) * (a * a - t * t).sqrt();
    let deriv = (f_anti(x + delta) - f_anti(x - delta)) / (2.0 * delta);
    let err = (deriv - f_val).abs();

    println!("1. Sine:              {:.6} (Expected: 3.141593)", res1);
    println!("2. Tangent:           {:.6} (Expected: 0.707107)", res2);
    println!("3. Secant:            {:.6} (Expected: 0.523599)", res3);
    println!("4. Completing Square: {:.6} (Expected: 0.881374)", res4);
    println!("5. FTC Error:         {:.2e}", err);
}
`
  }
};
