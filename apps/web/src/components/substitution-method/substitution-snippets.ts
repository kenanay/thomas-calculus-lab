/**
 * @file substitution-snippets.ts
 * @description Polyglot code examples (Python, TypeScript, C++17, Rust)
 * calculating the golden case for Thomas' Calculus 13e Section 5.5:
 * "Indefinite Integrals and the Substitution Method"
 * Model: \int 2x \sqrt{1 + x^2} dx, substitution u = 1 + x^2, du = 2x dx
 * Antiderivative: F(x) = (2/3)(1 + x^2)^{3/2} + C
 * 
 * Target golden outputs at x = 1.0:
 * - u(1.0) = 2.000000
 * - Integrand f(1.0) = 2 * sqrt(2) ≈ 2.828427
 * - Antiderivative F(1.0) = (4 * sqrt(2)) / 3 ≈ 1.885618
 * - Numerical derivative (h = 1e-5): ≈ 2.828427
 * - Definite integral on [0, 1]: F(1) - F(0) = (4*sqrt(2) - 2)/3 ≈ 1.218951
 */

export interface CodeSnippet {
  language: string;
  filename: string;
  code: string;
  descriptionTr: string;
  descriptionEn: string;
}

export const SUBSTITUTION_GOLDEN_CASE = {
  functionStr: 'f(x) = 2x * sqrt(1 + x^2)',
  substitutionStr: 'u = 1 + x^2, du = 2x dx',
  x: 1.0,
  uAtX: 2.0,
  integrandAtX: 2 * Math.SQRT2,        // 2.828427
  antiderivativeAtX: (4 * Math.SQRT2) / 3, // 1.885618
  integralZeroToOne: (4 * Math.SQRT2 - 2) / 3, // 1.218951
};

export const SUBSTITUTION_POLYGLOT_SNIPPETS: Record<'python' | 'typescript' | 'cpp' | 'rust', CodeSnippet> = {
  python: {
    language: 'python',
    filename: 'substitution_method.py',
    descriptionTr: 'Python 3 ile u-ikamesi dönüşümü, ters türev F(x) ve merkezi fark bölümüyle türev sağlama doğrulaması.',
    descriptionEn: 'Python 3 calculation of u-substitution, antiderivative F(x), and central difference derivative verification.',
    code: `"""
Thomas' Calculus 13e Section 5.5 - Indefinite Integrals and the Substitution Method
Model: \\int 2x \\sqrt{1 + x^2} dx, u = 1 + x^2, du = 2x dx
Developer: Kenan AY
"""
import math
from typing import Callable

def f(x: float) -> float:
    """Original integrand: f(x) = 2x * sqrt(1 + x^2)"""
    return 2.0 * x * math.sqrt(1.0 + x * x)

def u_func(x: float) -> float:
    """Inner substitution function u = g(x) = 1 + x^2"""
    return 1.0 + x * x

def F(x: float, C: float = 0.0) -> float:
    """Antiderivative F(x) = (2/3) * (1 + x^2)^(3/2) + C"""
    return (2.0 / 3.0) * ((1.0 + x * x) ** 1.5) + C

def numerical_derivative(func: Callable[[float], float], x: float, h: float = 1e-5) -> float:
    """Central difference quotient: (F(x+h) - F(x-h)) / (2h)"""
    return (func(x + h) - func(x - h)) / (2.0 * h)

if __name__ == "__main__":
    x = 1.0
    u_val = u_func(x)
    exact_f = f(x)
    antideriv = F(x)
    num_deriv = numerical_derivative(F, x)
    def_integral = F(1.0) - F(0.0)

    print("=== Thomas' Calculus 5.5: Substitution Golden Case ===")
    print(f"1. Transformed variable u(1.0) = {u_val:.6f} (Exact: 2.0)")
    print(f"2. Original Integrand f(1.0) = {exact_f:.6f} (Exact: 2*sqrt(2) ≈ 2.828427)")
    print(f"3. Antiderivative F(1.0) = {antideriv:.6f} (Exact: 4*sqrt(2)/3 ≈ 1.885618)")
    print(f"4. Derivative Check F'(1.0) = {num_deriv:.6f} (Error: {abs(exact_f - num_deriv):.2e})")
    print(f"5. Definite Integral [0, 1] = {def_integral:.6f} (Exact: ≈ 1.218951)")
`,
  },

  typescript: {
    language: 'typescript',
    filename: 'substitution-method.ts',
    descriptionTr: 'TypeScript ile tip güvenli u-ikamesi adımları, analitik ilkel fonksiyon ve türev doğrulaması.',
    descriptionEn: 'Type-safe TypeScript implementation of u-substitution steps, analytical antiderivative, and derivative check.',
    code: `/**
 * Thomas' Calculus 13e Section 5.5 - Indefinite Integrals and the Substitution Method
 * Model: \\int 2x \\sqrt{1 + x^2} dx, u = 1 + x^2, du = 2x dx
 * Developer: Kenan AY
 */

export const f = (x: number): number => 2 * x * Math.sqrt(1 + x * x);

export const uFunc = (x: number): number => 1 + x * x;

export const F = (x: number, C = 0): number => (2 / 3) * Math.pow(1 + x * x, 1.5) + C;

export function numericalDerivative(
  func: (val: number) => number,
  x: number,
  h = 1e-5
): number {
  return (func(x + h) - func(x - h)) / (2 * h);
}

// Golden Case Verification
const x = 1.0;
const uVal = uFunc(x);
const exactF = f(x);
const antideriv = F(x);
const numDeriv = numericalDerivative(F, x);
const defIntegral = F(1.0) - F(0.0);

console.log(\`Transformed u(1.0) = \${uVal.toFixed(6)}\`); // 2.000000
console.log(\`Integrand f(1.0) = \${exactF.toFixed(6)}\`); // 2.828427
console.log(\`Antiderivative F(1.0) = \${antideriv.toFixed(6)}\`); // 1.885618
console.log(\`Derivative Check F'(1.0) = \${numDeriv.toFixed(6)}\`); // 2.828427
console.log(\`Definite Integral [0, 1] = \${defIntegral.toFixed(6)}\`); // 1.218951
`,
  },

  cpp: {
    language: 'cpp',
    filename: 'substitution_method.cpp',
    descriptionTr: 'C++17 standardında yüksek hassasiyetli değişken değiştirme hesabı ve merkezi fark türev doğrulaması.',
    descriptionEn: 'High-precision C++17 implementation of the substitution method and central difference derivative test.',
    code: `/**
 * Thomas' Calculus 13e Section 5.5 - Indefinite Integrals and the Substitution Method
 * Model: \\int 2x \\sqrt{1 + x^2} dx, u = 1 + x^2, du = 2x dx
 * Developer: Kenan AY
 */
#include <iostream>
#include <iomanip>
#include <cmath>
#include <functional>

double f(double x) {
    return 2.0 * x * std::sqrt(1.0 + x * x);
}

double uFunc(double x) {
    return 1.0 + x * x;
}

double F(double x, double C = 0.0) {
    return (2.0 / 3.0) * std::pow(1.0 + x * x, 1.5) + C;
}

double numericalDerivative(const std::function<double(double)>& func, double x, double h = 1e-5) {
    return (func(x + h) - func(x - h)) / (2.0 * h);
}

int main() {
    double x = 1.0;
    double uVal = uFunc(x);
    double exactF = f(x);
    double antideriv = F(x);
    double numDeriv = numericalDerivative([](double v) { return F(v); }, x);
    double defIntegral = F(1.0) - F(0.0);

    std::cout << std::fixed << std::setprecision(6);
    std::cout << "Transformed u(1.0) = " << uVal << std::endl;
    std::cout << "Integrand f(1.0) = " << exactF << std::endl;
    std::cout << "Antiderivative F(1.0) = " << antideriv << std::endl;
    std::cout << "Derivative Check F'(1.0) = " << numDeriv << std::endl;
    std::cout << "Definite Integral [0, 1] = " << defIntegral << std::endl;

    return 0;
}
`,
  },

  rust: {
    language: 'rust',
    filename: 'substitution_method.rs',
    descriptionTr: 'Rust ile bellek güvenli ve sıfır maliyetli soyutlamayla u-ikamesi ve türev denetimi.',
    descriptionEn: 'Zero-cost, memory-safe Rust implementation of u-substitution and derivative verification.',
    code: `/**
 * Thomas' Calculus 13e Section 5.5 - Indefinite Integrals and the Substitution Method
 * Model: \\int 2x \\sqrt{1 + x^2} dx, u = 1 + x^2, du = 2x dx
 * Developer: Kenan AY
 */

pub fn f(x: f64) -> f64 {
    2.0 * x * (1.0 + x * x).sqrt()
}

pub fn u_func(x: f64) -> f64 {
    1.0 + x * x
}

pub fn antiderivative(x: f64, c: f64) -> f64 {
    (2.0 / 3.0) * (1.0 + x * x).powf(1.5) + c
}

pub fn numerical_derivative<Func>(func: Func, x: f64, h: f64) -> f64
where
    Func: Fn(f64) -> f64,
{
    (func(x + h) - func(x - h)) / (2.0 * h)
}

fn main() {
    let x = 1.0;
    let u_val = u_func(x);
    let exact_f = f(x);
    let antideriv = antiderivative(x, 0.0);
    let num_deriv = numerical_derivative(|v| antiderivative(v, 0.0), x, 1e-5);
    let def_integral = antiderivative(1.0, 0.0) - antiderivative(0.0, 0.0);

    println!("Transformed u(1.0) = {:.6}", u_val);
    println!("Integrand f(1.0) = {:.6}", exact_f);
    println!("Antiderivative F(1.0) = {:.6}", antideriv);
    println!("Derivative Check F'(1.0) = {:.6}", num_deriv);
    println!("Definite Integral [0, 1] = {:.6}", def_integral);
}
`,
  },
};
