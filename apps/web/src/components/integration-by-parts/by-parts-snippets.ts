/**
 * Thomas' Calculus 13e Section 8.2 - Integration by Parts
 * Polyglot code benchmarks in Python, TypeScript, C++17, and Rust.
 *
 * All implementations evaluate identical cases:
 * 1. Linear Poly × Exp: \int_0^1 x e^x dx = 1.000000
 * 2. Hidden Factor ln(x): \int_1^e ln(x) dx = 1.000000
 * 3. Tabular x^2 e^x: \int_0^1 x^2 e^x dx = e - 2 ≈ 0.718282
 * 4. Looping e^x cos(x): \int_0^{\pi/2} e^x cos(x) dx = (e^{\pi/2} - 1)/2 ≈ 1.905239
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

export const BY_PARTS_SNIPPETS: Record<'python' | 'typescript' | 'cpp' | 'rust', CodeSnippet> = {
  python: {
    language: 'python',
    label: 'Python',
    filename: 'integration_by_parts.py',
    descriptionTr: 'Python 3 ile kısmi integrasyon, tablo yöntemi, döngüsel integraller ve FTC doğrulaması.',
    descriptionEn: 'Python 3 evaluation of integration by parts, tabular method, looping integrals, and FTC checks.',
    code: `"""
Thomas' Calculus 13e Section 8.2 - Integration by Parts
Golden Cases:
1. Linear Poly × Exp: int_0^1 x e^x dx = 1.000000
2. Hidden Factor ln(x): int_1^e ln(x) dx = 1.000000
3. Tabular x^2 e^x: int_0^1 x^2 e^x dx = e - 2 ≈ 0.718282
4. Looping e^x cos(x): int_0^(pi/2) e^x cos(x) dx ≈ 1.905239

Developer: Kenan AY
"""

import math

def linear_poly_exp(lower: float = 0.0, upper: float = 1.0) -> float:
    # F(x) = (x - 1) * e^x
    def F(x: float) -> float:
        return (x - 1.0) * math.exp(x)
    return F(upper) - F(lower)

def hidden_factor_ln(lower: float = 1.0, upper: float = math.e) -> float:
    # F(x) = x * ln(x) - x
    def F(x: float) -> float:
        return x * math.log(x) - x
    return F(upper) - F(lower)

def tabular_poly_exp(lower: float = 0.0, upper: float = 1.0) -> float:
    # F(x) = (x^2 - 2x + 2) * e^x
    def F(x: float) -> float:
        return (x * x - 2.0 * x + 2.0) * math.exp(x)
    return F(upper) - F(lower)

def looping_trig_exp(lower: float = 0.0, upper: float = math.pi / 2.0) -> float:
    # F(x) = 0.5 * e^x * (sin(x) + cos(x))
    def F(x: float) -> float:
        return 0.5 * math.exp(x) * (math.sin(x) + math.cos(x))
    return F(upper) - F(lower)

def verify_ftc(x: float = 0.7, h: float = 1e-6) -> tuple[float, float, float]:
    f_val = x * math.exp(x)
    num_deriv = (((x + h - 1.0) * math.exp(x + h)) - ((x - h - 1.0) * math.exp(x - h))) / (2.0 * h)
    error = abs(num_deriv - f_val)
    return f_val, num_deriv, error

if __name__ == "__main__":
    print(f"1. Linear Exp [0, 1]: {linear_poly_exp():.6f} (Expected 1.000000)")
    print(f"2. Hidden ln [1, e]: {hidden_factor_ln():.6f} (Expected 1.000000)")
    print(f"3. Tabular [0, 1]: {tabular_poly_exp():.6f} (Expected e-2 ≈ 0.718282)")
    print(f"4. Looping [0, pi/2]: {looping_trig_exp():.6f} (Expected ≈ 1.905239)")
    f, d, err = verify_ftc(0.7)
    print(f"5. FTC check at x=0.7: f={f:.6f}, F'={d:.6f}, delta={err:.2e}")
`
  },
  typescript: {
    language: 'typescript',
    label: 'TypeScript',
    filename: 'integration-by-parts.ts',
    descriptionTr: 'TypeScript ile tip güvenli kısmi integrasyon ve analitik çözüm doğrulaması.',
    descriptionEn: 'Type-safe TypeScript integration by parts and analytical verification.',
    code: `/**
 * Thomas' Calculus 13e Section 8.2 - Integration by Parts
 *
 * Developer: Kenan AY
 */

export function linearPolyExp(lower = 0.0, upper = 1.0): number {
  const F = (x: number) => (x - 1.0) * Math.exp(x);
  return F(upper) - F(lower);
}

export function hiddenFactorLn(lower = 1.0, upper = Math.E): number {
  const F = (x: number) => x * Math.log(x) - x;
  return F(upper) - F(lower);
}

export function tabularPolyExp(lower = 0.0, upper = 1.0): number {
  const F = (x: number) => (x * x - 2.0 * x + 2.0) * Math.exp(x);
  return F(upper) - F(lower);
}

export function loopingTrigExp(lower = 0.0, upper = Math.PI / 2.0): number {
  const F = (x: number) => 0.5 * Math.exp(x) * (Math.sin(x) + Math.cos(x));
  return F(upper) - F(lower);
}

export function verifyFTC(x = 0.7, h = 1e-6): { fVal: number; numDeriv: number; delta: number } {
  const fVal = x * Math.exp(x);
  const F = (t: number) => (t - 1.0) * Math.exp(t);
  const numDeriv = (F(x + h) - F(x - h)) / (2.0 * h);
  return { fVal, numDeriv, delta: Math.abs(numDeriv - fVal) };
}

// Verification runs
console.log('1. Linear Exp [0, 1]:', linearPolyExp(), '// Expected 1.000000');
console.log('2. Hidden ln [1, e]:', hiddenFactorLn(), '// Expected 1.000000');
console.log('3. Tabular [0, 1]:', tabularPolyExp(), '// Expected ≈ 0.718282');
console.log('4. Looping [0, pi/2]:', loopingTrigExp(), '// Expected ≈ 1.905239');
console.log('5. FTC delta at x=0.7:', verifyFTC().delta);
`
  },
  cpp: {
    language: 'cpp',
    label: 'C++17',
    filename: 'integration_by_parts.cpp',
    descriptionTr: 'C++17 <cmath> ile yüksek başarımlı kısmi integrasyon ve türev kontrolü.',
    descriptionEn: 'High-performance integration by parts and derivative verification using C++17 <cmath>.',
    code: `/**
 * Thomas' Calculus 13e Section 8.2 - Integration by Parts
 * Target: C++17
 *
 * Developer: Kenan AY
 */

#include <iostream>
#include <iomanip>
#include <cmath>

inline double linear_poly_exp(double lower = 0.0, double upper = 1.0) {
    auto F = [](double x) { return (x - 1.0) * std::exp(x); };
    return F(upper) - F(lower);
}

inline double hidden_factor_ln(double lower = 1.0, double upper = M_E) {
    auto F = [](double x) { return x * std::log(x) - x; };
    return F(upper) - F(lower);
}

inline double tabular_poly_exp(double lower = 0.0, double upper = 1.0) {
    auto F = [](double x) { return (x * x - 2.0 * x + 2.0) * std::exp(x); };
    return F(upper) - F(lower);
}

inline double looping_trig_exp(double lower = 0.0, double upper = M_PI / 2.0) {
    auto F = [](double x) { return 0.5 * std::exp(x) * (std::sin(x) + std::cos(x)); };
    return F(upper) - F(lower);
}

inline double verify_ftc(double x = 0.7, double h = 1e-6) {
    double f_val = x * std::exp(x);
    auto F = [](double t) { return (t - 1.0) * std::exp(t); };
    double num_deriv = (F(x + h) - F(x - h)) / (2.0 * h);
    return std::abs(num_deriv - f_val);
}

int main() {
    std::cout << std::fixed << std::setprecision(6);
    std::cout << "1. Linear Exp [0, 1]: " << linear_poly_exp() << " (1.000000)\\n";
    std::cout << "2. Hidden ln [1, e]: " << hidden_factor_ln() << " (1.000000)\\n";
    std::cout << "3. Tabular [0, 1]: " << tabular_poly_exp() << " (e-2 ≈ 0.718282)\\n";
    std::cout << "4. Looping [0, pi/2]: " << looping_trig_exp() << " (≈ 1.905239)\\n";
    std::cout << "5. FTC delta at x=0.7: " << verify_ftc() << "\\n";
    return 0;
}
`
  },
  rust: {
    language: 'rust',
    label: 'Rust',
    filename: 'integration_by_parts.rs',
    descriptionTr: 'Rust 2021 sıfır maliyetli fonksiyonel kısmi integrasyon ve sayısal doğrulama.',
    descriptionEn: 'Rust 2021 zero-cost functional integration by parts and numerical verification.',
    code: `/**
 * Thomas' Calculus 13e Section 8.2 - Integration by Parts
 * Target: Rust 2021
 *
 * Developer: Kenan AY
 */

use std::f64::consts::{E, PI};

pub fn linear_poly_exp(lower: f64, upper: f64) -> f64 {
    let f = |x: f64| (x - 1.0) * x.exp();
    f(upper) - f(lower)
}

pub fn hidden_factor_ln(lower: f64, upper: f64) -> f64 {
    let f = |x: f64| x * x.ln() - x;
    f(upper) - f(lower)
}

pub fn tabular_poly_exp(lower: f64, upper: f64) -> f64 {
    let f = |x: f64| (x * x - 2.0 * x + 2.0) * x.exp();
    f(upper) - f(lower)
}

pub fn looping_trig_exp(lower: f64, upper: f64) -> f64 {
    let f = |x: f64| 0.5 * x.exp() * (x.sin() + x.cos());
    f(upper) - f(lower)
}

pub fn verify_ftc(x: f64, h: f64) -> (f64, f64, f64) {
    let f_val = x * x.exp();
    let f_antideriv = |t: f64| (t - 1.0) * t.exp();
    let num_deriv = (f_antideriv(x + h) - f_antideriv(x - h)) / (2.0 * h);
    let err = (num_deriv - f_val).abs();
    (f_val, num_deriv, err)
}

fn main() {
    println!("1. Linear Exp [0, 1]: {:.6} (1.000000)", linear_poly_exp(0.0, 1.0));
    println!("2. Hidden ln [1, e]: {:.6} (1.000000)", hidden_factor_ln(1.0, E));
    println!("3. Tabular [0, 1]: {:.6} (≈ 0.718282)", tabular_poly_exp(0.0, 1.0));
    println!("4. Looping [0, pi/2]: {:.6} (≈ 1.905239)", looping_trig_exp(0.0, PI / 2.0));
    let (f, d, err) = verify_ftc(0.7, 1e-6);
    println!("5. FTC at x=0.7: f={:.6}, F'={:.6}, err={:.2e}", f, d, err);
}
`
  }
};
