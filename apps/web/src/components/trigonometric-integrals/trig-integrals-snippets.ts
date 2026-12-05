/**
 * Thomas' Calculus 13e Section 8.3 - Trigonometric Integrals
 * Polyglot code benchmarks in Python, TypeScript, C++17, and Rust.
 *
 * All implementations evaluate identical cases:
 * 1. Odd Sine: \int_0^{\pi/2} \sin^3(x) \cos^2(x) dx = 2/15 ≈ 0.133333
 * 2. Odd Cosine: \int_0^{\pi/2} \cos^3(x) dx = 2/3 ≈ 0.666667
 * 3. Both Even: \int_0^{\pi/2} \sin^2(x) \cos^2(x) dx = \pi/16 ≈ 0.196350
 * 4. Product-to-Sum: \int_0^{\pi/2} \sin(3x) \cos(2x) dx = 3/5 = 0.600000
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

export const TRIG_INTEGRAL_SNIPPETS: Record<'python' | 'typescript' | 'cpp' | 'rust', CodeSnippet> = {
  python: {
    language: 'python',
    label: 'Python',
    filename: 'trigonometric_integrals.py',
    descriptionTr: 'Python 3 ile trigonometrik integraller, tek/çift kuvvet stratejileri, yarım açı ve ortogonallik hesabı.',
    descriptionEn: 'Python 3 evaluation of trigonometric integrals, odd/even strategies, half-angle formulas, and orthogonality.',
    code: `"""
Thomas' Calculus 13e Section 8.3 - Trigonometric Integrals
Golden Cases:
1. Odd Sine: int_0^(pi/2) sin^3(x) cos^2(x) dx = 2/15 ≈ 0.133333
2. Odd Cosine: int_0^(pi/2) cos^3(x) dx = 2/3 ≈ 0.666667
3. Both Even: int_0^(pi/2) sin^2(x) cos^2(x) dx = pi/16 ≈ 0.196350
4. Product-to-Sum: int_0^(pi/2) sin(3x) cos(2x) dx = 3/5 = 0.600000

Developer: Kenan AY
"""

import math

def sin_odd_power(lower: float = 0.0, upper: float = math.pi / 2.0) -> float:
    # F(x) = -cos^3(x)/3 + cos^5(x)/5
    def F(x: float) -> float:
        c = math.cos(x)
        return -(c ** 3) / 3.0 + (c ** 5) / 5.0
    return F(upper) - F(lower)

def cos_odd_power(lower: float = 0.0, upper: float = math.pi / 2.0) -> float:
    # F(x) = sin(x) - sin^3(x)/3
    def F(x: float) -> float:
        s = math.sin(x)
        return s - (s ** 3) / 3.0
    return F(upper) - F(lower)

def both_even_half_angle(lower: float = 0.0, upper: float = math.pi / 2.0) -> float:
    # F(x) = x/8 - sin(4x)/32
    def F(x: float) -> float:
        return x / 8.0 - math.sin(4.0 * x) / 32.0
    return F(upper) - F(lower)

def product_to_sum(lower: float = 0.0, upper: float = math.pi / 2.0, A: float = 3.0, B: float = 2.0) -> float:
    # F(x) = -cos((A-B)x)/(2(A-B)) - cos((A+B)x)/(2(A+B))
    def F(x: float) -> float:
        return -math.cos((A - B) * x) / (2.0 * (A - B)) - math.cos((A + B) * x) / (2.0 * (A + B))
    return F(upper) - F(lower)

def verify_ftc(x: float = 0.6, h: float = 1e-6) -> tuple[float, float, float]:
    f_val = (math.sin(x) ** 3) * (math.cos(x) ** 2)
    def F(t: float) -> float:
        c = math.cos(t)
        return -(c ** 3) / 3.0 + (c ** 5) / 5.0
    num_deriv = (F(x + h) - F(x - h)) / (2.0 * h)
    return f_val, num_deriv, abs(num_deriv - f_val)

if __name__ == "__main__":
    val_sin_odd = sin_odd_power()
    val_cos_odd = cos_odd_power()
    val_both_even = both_even_half_angle()
    val_prod_sum = product_to_sum()
    f_val, deriv, err = verify_ftc()

    print(f"1. Odd Sine: {val_sin_odd:.6f} (Expected: {2/15:.6f})")
    print(f"2. Odd Cosine: {val_cos_odd:.6f} (Expected: {2/3:.6f})")
    print(f"3. Both Even: {val_both_even:.6f} (Expected: {math.pi/16:.6f})")
    print(f"4. Product-to-Sum: {val_prod_sum:.6f} (Expected: 0.600000)")
    print(f"5. FTC Check: f(x)={f_val:.6f}, F'(x)={deriv:.6f}, err={err:.2e}")
`
  },

  typescript: {
    language: 'typescript',
    label: 'TypeScript',
    filename: 'trigonometric-integrals.ts',
    descriptionTr: 'TypeScript ile tam tipli analitik trigonometrik integrasyon ve türev doğrulaması.',
    descriptionEn: 'TypeScript strongly-typed analytical trigonometric integration and derivative validation.',
    code: `/**
 * Thomas' Calculus 13e Section 8.3 - Trigonometric Integrals
 * Developer: Kenan AY
 */

export function sinOddPower(lower = 0, upper = Math.PI / 2): number {
  const F = (x: number) => {
    const c = Math.cos(x);
    return -Math.pow(c, 3) / 3 + Math.pow(c, 5) / 5;
  };
  return F(upper) - F(lower);
}

export function cosOddPower(lower = 0, upper = Math.PI / 2): number {
  const F = (x: number) => {
    const s = Math.sin(x);
    return s - Math.pow(s, 3) / 3;
  };
  return F(upper) - F(lower);
}

export function bothEvenHalfAngle(lower = 0, upper = Math.PI / 2): number {
  const F = (x: number) => x / 8 - Math.sin(4 * x) / 32;
  return F(upper) - F(lower);
}

export function productToSum(lower = 0, upper = Math.PI / 2, A = 3, B = 2): number {
  const F = (x: number) =>
    -Math.cos((A - B) * x) / (2 * (A - B)) - Math.cos((A + B) * x) / (2 * (A + B));
  return F(upper) - F(lower);
}

export function verifyFTC(x = 0.6, h = 1e-6): { f: number; deriv: number; err: number } {
  const f = Math.pow(Math.sin(x), 3) * Math.pow(Math.cos(x), 2);
  const F = (t: number) => {
    const c = Math.cos(t);
    return -Math.pow(c, 3) / 3 + Math.pow(c, 5) / 5;
  };
  const deriv = (F(x + h) - F(x - h)) / (2 * h);
  return { f, deriv, err: Math.abs(deriv - f) };
}

// Golden test outputs
console.log('1. Odd Sine:', sinOddPower().toFixed(6)); // 0.133333
console.log('2. Odd Cosine:', cosOddPower().toFixed(6)); // 0.666667
console.log('3. Both Even:', bothEvenHalfAngle().toFixed(6)); // 0.196350
console.log('4. Product-to-Sum:', productToSum().toFixed(6)); // 0.600000
console.log('5. FTC Error:', verifyFTC().err.toExponential(2));
`
  },

  cpp: {
    language: 'cpp',
    label: 'C++17',
    filename: 'trigonometric_integrals.cpp',
    descriptionTr: 'C++17 std::sin, std::cos ve lambda ifadeleriyle yüksek performanslı analitik hesaplama.',
    descriptionEn: 'High-performance analytical computation with C++17 std::sin, std::cos and lambdas.',
    code: `/**
 * Thomas' Calculus 13e Section 8.3 - Trigonometric Integrals
 * Developer: Kenan AY
 * Compile: g++ -O3 -std=c++17 trigonometric_integrals.cpp -o trig_integrals
 */

#include <iostream>
#include <iomanip>
#include <cmath>

int main() {
    constexpr double PI = 3.14159265358979323846;

    // 1. Odd Sine: int_0^(pi/2) sin^3(x) cos^2(x) dx = 2/15 ≈ 0.133333
    auto F_sin_odd = [](double x) {
        double c = std::cos(x);
        return -(c * c * c) / 3.0 + (c * c * c * c * c) / 5.0;
    };
    double res1 = F_sin_odd(PI / 2.0) - F_sin_odd(0.0);

    // 2. Odd Cosine: int_0^(pi/2) cos^3(x) dx = 2/3 ≈ 0.666667
    auto F_cos_odd = [](double x) {
        double s = std::sin(x);
        return s - (s * s * s) / 3.0;
    };
    double res2 = F_cos_odd(PI / 2.0) - F_cos_odd(0.0);

    // 3. Both Even: int_0^(pi/2) sin^2(x) cos^2(x) dx = pi/16 ≈ 0.196350
    auto F_both_even = [](double x) {
        return x / 8.0 - std::sin(4.0 * x) / 32.0;
    };
    double res3 = F_both_even(PI / 2.0) - F_both_even(0.0);

    // 4. Product-to-Sum: int_0^(pi/2) sin(3x) cos(2x) dx = 3/5 = 0.600000
    auto F_prod_sum = [](double x, double A = 3.0, double B = 2.0) {
        return -std::cos((A - B) * x) / (2.0 * (A - B)) - std::cos((A + B) * x) / (2.0 * (A + B));
    };
    double res4 = F_prod_sum(PI / 2.0) - F_prod_sum(0.0);

    // 5. FTC Verification
    double x_test = 0.6;
    double h = 1e-6;
    double f_val = std::pow(std::sin(x_test), 3) * std::pow(std::cos(x_test), 2);
    double deriv = (F_sin_odd(x_test + h) - F_sin_odd(x_test - h)) / (2.0 * h);
    double err = std::abs(deriv - f_val);

    std::cout << std::fixed << std::setprecision(6);
    std::cout << "1. Odd Sine:       " << res1 << " (Expected: 0.133333)\\n";
    std::cout << "2. Odd Cosine:     " << res2 << " (Expected: 0.666667)\\n";
    std::cout << "3. Both Even:      " << res3 << " (Expected: " << PI / 16.0 << ")\\n";
    std::cout << "4. Product-to-Sum: " << res4 << " (Expected: 0.600000)\\n";
    std::cout << "5. FTC Error:      " << std::scientific << err << "\\n";

    return 0;
}
`
  },

  rust: {
    language: 'rust',
    label: 'Rust',
    filename: 'trigonometric_integrals.rs',
    descriptionTr: 'Rust ile sıfır maliyetli soyutlama ve güvenli analitik trigonometrik integrasyon.',
    descriptionEn: 'Zero-cost abstractions and memory-safe analytical trigonometric integration in Rust.',
    code: `//! Thomas' Calculus 13e Section 8.3 - Trigonometric Integrals
//! Developer: Kenan AY
//! Compile: rustc --opt-level=3 trigonometric_integrals.rs

use std::f64::consts::PI;

fn sin_odd_power(lower: f64, upper: f64) -> f64 {
    let f = |x: f64| {
        let c = x.cos();
        -(c.powi(3)) / 3.0 + (c.powi(5)) / 5.0
    };
    f(upper) - f(lower)
}

fn cos_odd_power(lower: f64, upper: f64) -> f64 {
    let f = |x: f64| {
        let s = x.sin();
        s - (s.powi(3)) / 3.0
    };
    f(upper) - f(lower)
}

fn both_even_half_angle(lower: f64, upper: f64) -> f64 {
    let f = |x: f64| x / 8.0 - (4.0 * x).sin() / 32.0;
    f(upper) - f(lower)
}

fn product_to_sum(lower: f64, upper: f64, a: f64, b: f64) -> f64 {
    let f = |x: f64| {
        -((a - b) * x).cos() / (2.0 * (a - b)) - ((a + b) * x).cos() / (2.0 * (a + b))
    };
    f(upper) - f(lower)
}

fn main() {
    let res1 = sin_odd_power(0.0, PI / 2.0);
    let res2 = cos_odd_power(0.0, PI / 2.0);
    let res3 = both_even_half_angle(0.0, PI / 2.0);
    let res4 = product_to_sum(0.0, PI / 2.0, 3.0, 2.0);

    let x = 0.6;
    let h = 1e-6;
    let f_val = x.sin().powi(3) * x.cos().powi(2);
    let f_anti = |t: f64| {
        let c = t.cos();
        -(c.powi(3)) / 3.0 + (c.powi(5)) / 5.0
    };
    let deriv = (f_anti(x + h) - f_anti(x - h)) / (2.0 * h);
    let err = (deriv - f_val).abs();

    println!("1. Odd Sine:       {:.6} (Expected: 0.133333)", res1);
    println!("2. Odd Cosine:     {:.6} (Expected: 0.666667)", res2);
    println!("3. Both Even:      {:.6} (Expected: 0.196350)", res3);
    println!("4. Product-to-Sum: {:.6} (Expected: 0.600000)", res4);
    println!("5. FTC Error:      {:.2e}", err);
}
`
  }
};
