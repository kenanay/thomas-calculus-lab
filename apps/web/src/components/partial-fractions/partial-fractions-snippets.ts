/**
 * Polyglot code benchmarks for Thomas' Calculus 13e Section 8.5:
 * Integration of Rational Functions by Partial Fractions
 *
 * Languages: Python, TypeScript, C++17, Rust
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

export const PARTIAL_FRACTIONS_SNIPPETS: Record<'python' | 'typescript' | 'cpp' | 'rust', CodeSnippet> = {
  python: {
    language: 'python',
    label: 'Python',
    filename: 'partial_fractions.py',
    descriptionTr: 'Python (math) ile basit kesirler ayrışımı ve analitik integral hesabı.',
    descriptionEn: 'Analytical partial fraction decomposition and exact integration in Python.',
    code: `"""
Thomas' Calculus 13e Section 8.5 - Partial Fractions
Golden Cases:
1. Distinct Linear:       int_2^3 (x + 5)/(x^2 + x - 2) dx = ln(3.2) ≈ 1.163151
2. Repeated Linear:       int_0^1 (x + 2)/(x + 1)^2 dx = ln(2) + 0.5 ≈ 1.193147
3. Irreducible Quadratic: int_0^1 (4x^2 - 3x + 2)/((x + 1)(x^2 + 1)) dx = (17/4)ln(2) - (5pi/8) ≈ 0.982381
4. Improper Division:     int_0^1 (x^3 + x^2 + 1)/(x^2 + 1) dx = 1.5 - 0.5ln(2) ≈ 1.153426

Developer: Kenan AY
"""

import math

def distinct_linear_integral(lower: float = 2.0, upper: float = 3.0) -> float:
    # F(x) = 2*ln|x - 1| - ln|x + 2|
    def F(x: float) -> float:
        return 2.0 * math.log(abs(x - 1.0)) - math.log(abs(x + 2.0))
    return F(upper) - F(lower)

def repeated_linear_integral(lower: float = 0.0, upper: float = 1.0) -> float:
    # F(x) = ln|x + 1| - 1/(x + 1)
    def F(x: float) -> float:
        return math.log(abs(x + 1.0)) - 1.0 / (x + 1.0)
    return F(upper) - F(lower)

def irreducible_quadratic_integral(lower: float = 0.0, upper: float = 1.0) -> float:
    # F(x) = 4.5*ln|x + 1| - 0.25*ln(x^2 + 1) - 2.5*arctan(x)
    def F(x: float) -> float:
        return 4.5 * math.log(abs(x + 1.0)) - 0.25 * math.log(x * x + 1.0) - 2.5 * math.atan(x)
    return F(upper) - F(lower)

def improper_division_integral(lower: float = 0.0, upper: float = 1.0) -> float:
    # F(x) = x^2 / 2 + x - 0.5*ln(x^2 + 1)
    def F(x: float) -> float:
        return 0.5 * x * x + x - 0.5 * math.log(x * x + 1.0)
    return F(upper) - F(lower)

def verify_ftc(x: float = 2.5, delta: float = 1e-6) -> tuple[float, float, float]:
    f_val = (x + 5.0) / (x * x + x - 2.0)
    def F(t: float) -> float:
        return 2.0 * math.log(abs(t - 1.0)) - math.log(abs(t + 2.0))
    num_deriv = (F(x + delta) - F(x - delta)) / (2.0 * delta)
    return f_val, num_deriv, abs(num_deriv - f_val)

if __name__ == "__main__":
    val1 = distinct_linear_integral()
    val2 = repeated_linear_integral()
    val3 = irreducible_quadratic_integral()
    val4 = improper_division_integral()
    f_val, deriv, err = verify_ftc()

    print(f"1. Distinct Linear:       {val1:.6f} (Expected: {math.log(3.2):.6f})")
    print(f"2. Repeated Linear:       {val2:.6f} (Expected: {math.log(2) + 0.5:.6f})")
    print(f"3. Irreducible Quadratic: {val3:.6f} (Expected: {4.25*math.log(2) - 0.625*math.pi:.6f})")
    print(f"4. Improper Division:     {val4:.6f} (Expected: {1.5 - 0.5*math.log(2):.6f})")
    print(f"5. FTC Derivative Error:  {err:.2e}")
`
  },

  typescript: {
    language: 'typescript',
    label: 'TypeScript',
    filename: 'partial-fractions.ts',
    descriptionTr: 'TypeScript ile tip güvenli analitik basit kesir parçalanması ve FTC testi.',
    descriptionEn: 'Type-safe partial fraction decomposition and FTC testing in TypeScript.',
    code: `/**
 * Thomas' Calculus 13e Section 8.5 - Partial Fractions
 * Developer: Kenan AY
 */

export function distinctLinearIntegral(lower = 2, upper = 3): number {
  const F = (x: number) => 2 * Math.log(Math.abs(x - 1)) - Math.log(Math.abs(x + 2));
  return F(upper) - F(lower);
}

export function repeatedLinearIntegral(lower = 0, upper = 1): number {
  const F = (x: number) => Math.log(Math.abs(x + 1)) - 1 / (x + 1);
  return F(upper) - F(lower);
}

export function irreducibleQuadraticIntegral(lower = 0, upper = 1): number {
  const F = (x: number) =>
    4.5 * Math.log(Math.abs(x + 1)) - 0.25 * Math.log(x * x + 1) - 2.5 * Math.atan(x);
  return F(upper) - F(lower);
}

export function improperDivisionIntegral(lower = 0, upper = 1): number {
  const F = (x: number) => 0.5 * x * x + x - 0.5 * Math.log(x * x + 1);
  return F(upper) - F(lower);
}

export function verifyFTC(x = 2.5, delta = 1e-6): { f: number; deriv: number; err: number } {
  const f = (x + 5) / (x * x + x - 2);
  const F = (t: number) => 2 * Math.log(Math.abs(t - 1)) - Math.log(Math.abs(t + 2));
  const deriv = (F(x + delta) - F(x - delta)) / (2 * delta);
  return { f, deriv, err: Math.abs(deriv - f) };
}

// Golden test outputs
console.log('1. Distinct Linear:', distinctLinearIntegral().toFixed(6)); // 1.163151
console.log('2. Repeated Linear:', repeatedLinearIntegral().toFixed(6)); // 1.193147
console.log('3. Irreducible Quadratic:', irreducibleQuadraticIntegral().toFixed(6)); // 0.982381
console.log('4. Improper Division:', improperDivisionIntegral().toFixed(6)); // 1.153426
console.log('5. FTC Error:', verifyFTC().err.toExponential(2));
`
  },

  cpp: {
    language: 'cpp',
    label: 'C++17',
    filename: 'partial_fractions.cpp',
    descriptionTr: 'Modern C++17 std::log ve std::atan ile yüksek performanslı analitik çözüm.',
    descriptionEn: 'High-performance analytical integration via C++17 std::log and std::atan.',
    code: `/**
 * Thomas' Calculus 13e Section 8.5 - Partial Fractions
 * Developer: Kenan AY
 * Compile: g++ -O3 -std=c++17 partial_fractions.cpp -o partial_fractions
 */

#include <iostream>
#include <iomanip>
#include <cmath>

int main() {
    // 1. Distinct Linear: int_2^3 (x + 5)/(x^2 + x - 2) dx = ln(3.2) ≈ 1.163151
    auto F_distinct = [](double x) {
        return 2.0 * std::log(std::abs(x - 1.0)) - std::log(std::abs(x + 2.0));
    };
    double res1 = F_distinct(3.0) - F_distinct(2.0);

    // 2. Repeated Linear: int_0^1 (x + 2)/(x + 1)^2 dx = ln(2) + 0.5 ≈ 1.193147
    auto F_repeated = [](double x) {
        return std::log(std::abs(x + 1.0)) - 1.0 / (x + 1.0);
    };
    double res2 = F_repeated(1.0) - F_repeated(0.0);

    // 3. Irreducible Quadratic: int_0^1 (4x^2 - 3x + 2)/((x+1)(x^2+1)) dx ≈ 0.982381
    auto F_quadratic = [](double x) {
        return 4.5 * std::log(std::abs(x + 1.0)) - 0.25 * std::log(x * x + 1.0) - 2.5 * std::atan(x);
    };
    double res3 = F_quadratic(1.0) - F_quadratic(0.0);

    // 4. Improper Division: int_0^1 (x^3 + x^2 + 1)/(x^2 + 1) dx ≈ 1.153426
    auto F_improper = [](double x) {
        return 0.5 * x * x + x - 0.5 * std::log(x * x + 1.0);
    };
    double res4 = F_improper(1.0) - F_improper(0.0);

    // 5. FTC Verification
    double x_test = 2.5;
    double delta = 1e-6;
    double f_val = (x_test + 5.0) / (x_test * x_test + x_test - 2.0);
    double deriv = (F_distinct(x_test + delta) - F_distinct(x_test - delta)) / (2.0 * delta);
    double err = std::abs(deriv - f_val);

    std::cout << std::fixed << std::setprecision(6);
    std::cout << "1. Distinct Linear:       " << res1 << " (Expected: 1.163151)\\n";
    std::cout << "2. Repeated Linear:       " << res2 << " (Expected: 1.193147)\\n";
    std::cout << "3. Irreducible Quadratic: " << res3 << " (Expected: 0.982381)\\n";
    std::cout << "4. Improper Division:     " << res4 << " (Expected: 1.153426)\\n";
    std::cout << "5. FTC Error:             " << std::scientific << err << "\\n";

    return 0;
}
`
  },

  rust: {
    language: 'rust',
    label: 'Rust',
    filename: 'partial_fractions.rs',
    descriptionTr: 'Rust ile güvenli bellek ve sıfır maliyetli soyutlama ile analitik rasyonel integrasyon.',
    descriptionEn: 'Memory-safe, zero-cost analytical rational integration in Rust.',
    code: `//! Thomas' Calculus 13e Section 8.5 - Partial Fractions
//! Developer: Kenan AY
//! Compile: rustc --opt-level=3 partial_fractions.rs

pub fn distinct_linear_integral(lower: f64, upper: f64) -> f64 {
    let f = |x: f64| 2.0 * (x - 1.0).abs().ln() - (x + 2.0).abs().ln();
    f(upper) - f(lower)
}

pub fn repeated_linear_integral(lower: f64, upper: f64) -> f64 {
    let f = |x: f64| (x + 1.0).abs().ln() - 1.0 / (x + 1.0);
    f(upper) - f(lower)
}

pub fn irreducible_quadratic_integral(lower: f64, upper: f64) -> f64 {
    let f = |x: f64| 4.5 * (x + 1.0).abs().ln() - 0.25 * (x * x + 1.0).ln() - 2.5 * x.atan();
    f(upper) - f(lower)
}

pub fn improper_division_integral(lower: f64, upper: f64) -> f64 {
    let f = |x: f64| 0.5 * x * x + x - 0.5 * (x * x + 1.0).ln();
    f(upper) - f(lower)
}

fn main() {
    let res1 = distinct_linear_integral(2.0, 3.0);
    let res2 = repeated_linear_integral(0.0, 1.0);
    let res3 = irreducible_quadratic_integral(0.0, 1.0);
    let res4 = improper_division_integral(0.0, 1.0);

    let x = 2.5;
    let delta = 1e-6;
    let f_val = (x + 5.0) / (x * x + x - 2.0);
    let f = |t: f64| 2.0 * (t - 1.0).abs().ln() - (t + 2.0).abs().ln();
    let deriv = (f(x + delta) - f(x - delta)) / (2.0 * delta);
    let err = (deriv - f_val).abs();

    println!("1. Distinct Linear:       {:.6} (Expected: 1.163151)", res1);
    println!("2. Repeated Linear:       {:.6} (Expected: 1.193147)", res2);
    println!("3. Irreducible Quadratic: {:.6} (Expected: 0.982381)", res3);
    println!("4. Improper Division:     {:.6} (Expected: 1.153426)", res4);
    println!("5. FTC Error:             {:.2e}", err);
}
`
  }
};
