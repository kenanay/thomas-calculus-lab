/**
 * @file area-snippets.ts
 * @description Polyglot code examples (Python, TypeScript, C++17, Rust)
 * calculating the golden case for Thomas' Calculus 13e Section 5.6:
 * "Definite Integral Substitutions and the Area Between Curves"
 * Model: Area between parabola f(x) = 2 - x^2 and line g(x) = -x on [-1, 2].
 *
 * Exact Mathematical Value:
 * A = \int_{-1}^2 [(2 - x^2) - (-x)] dx = [2x + x^2/2 - x^3/3]_{-1}^2 = 9/2 = 4.500000
 *
 * Target golden outputs:
 * - Intersection points: x_1 = -1.0, x_2 = 2.0
 * - Upper curve at x = 0: f(0) = 2.0
 * - Lower curve at x = 0: g(0) = 0.0
 * - Exact area: 4.500000
 * - Simpson numerical area (n = 100): 4.500000 (Error < 1e-6)
 */

export interface CodeSnippet {
  language: string;
  filename: string;
  code: string;
  descriptionTr: string;
  descriptionEn: string;
}

export const AREA_GOLDEN_CASE = {
  upperFunctionStr: 'f(x) = 2 - x^2',
  lowerFunctionStr: 'g(x) = -x',
  a: -1.0,
  b: 2.0,
  exactArea: 4.5,
  intersectionRoots: [-1.0, 2.0],
};

export const AREA_POLYGLOT_SNIPPETS: Record<'python' | 'typescript' | 'cpp' | 'rust', CodeSnippet> = {
  python: {
    language: 'python',
    filename: 'area_between_curves.py',
    descriptionTr: 'Python 3 ile iki eğri arasındaki alanın analitik ve Simpson sayısal integraliyle hesaplanması.',
    descriptionEn: 'Python 3 calculation of area between curves using analytical integration and composite Simpson rule.',
    code: `"""
Thomas' Calculus 13e Section 5.6 - Definite Integral Substitutions & Area Between Curves
Model: f(x) = 2 - x^2, g(x) = -x on [-1, 2]
Developer: Kenan AY
"""
from typing import Callable

def f(x: float) -> float:
    """Upper curve: f(x) = 2 - x^2"""
    return 2.0 - x * x

def g(x: float) -> float:
    """Lower curve: g(x) = -x"""
    return -x

def integrand(x: float) -> float:
    """Difference: f(x) - g(x) = 2 - x^2 - (-x) = 2 + x - x^2"""
    return f(x) - g(x)

def exact_area(a: float, b: float) -> float:
    """Analytical antiderivative: 2x + x^2/2 - x^3/3"""
    def F(x: float) -> float:
        return 2.0 * x + (x * x) / 2.0 - (x * x * x) / 3.0
    return F(b) - F(a)

def simpson_integrate(func: Callable[[float], float], a: float, b: float, n: int = 100) -> float:
    """Composite Simpson's rule numerical integration"""
    if n % 2 != 0:
        n += 1
    h = (b - a) / n
    total = func(a) + func(b)
    for i in range(1, n):
        x_i = a + i * h
        total += (4.0 if i % 2 != 0 else 2.0) * func(x_i)
    return (h / 3.0) * total

if __name__ == "__main__":
    a, b = -1.0, 2.0
    exact = exact_area(a, b)
    numerical = simpson_integrate(integrand, a, b, 100)
    error = abs(exact - numerical)

    print("=== Thomas' Calculus 5.6: Area Between Curves Golden Case ===")
    print(f"Interval: [{a:.1f}, {b:.1f}]")
    print(f"1. Exact Area = {exact:.6f} (Exact: 9/2 = 4.5)")
    print(f"2. Numerical Simpson Area = {numerical:.6f}")
    print(f"3. Numerical Error = {error:.2e}")
`,
  },

  typescript: {
    language: 'typescript',
    filename: 'area-between-curves.ts',
    descriptionTr: 'TypeScript ile tip güvenli eğriler arası alan formülü ve kompozit Simpson sayısal integrasyonu.',
    descriptionEn: 'Type-safe TypeScript calculation of area between curves and composite Simpson rule integration.',
    code: `/**
 * Thomas' Calculus 13e Section 5.6 - Definite Integral Substitutions & Area Between Curves
 * Model: f(x) = 2 - x^2, g(x) = -x on [-1, 2]
 * Developer: Kenan AY
 */

export const f = (x: number): number => 2 - x * x;
export const g = (x: number): number => -x;
export const integrand = (x: number): number => f(x) - g(x);

export function exactArea(a: number, b: number): number {
  const F = (x: number): number => 2 * x + (x * x) / 2 - (x * x * x) / 3;
  return F(b) - F(a);
}

export function simpsonIntegrate(
  func: (t: number) => number,
  a: number,
  b: number,
  n = 100
): number {
  const steps = n % 2 === 0 ? n : n + 1;
  const h = (b - a) / steps;
  let sum = func(a) + func(b);
  for (let i = 1; i < steps; i++) {
    const t = a + i * h;
    sum += (i % 2 === 0 ? 2 : 4) * func(t);
  }
  return (h / 3) * sum;
}

// Golden Case Verification
const a = -1.0;
const b = 2.0;
const exact = exactArea(a, b);
const numerical = simpsonIntegrate(integrand, a, b, 100);

console.log(\`Exact Area = \${exact.toFixed(6)}\`); // 4.500000
console.log(\`Simpson Area = \${numerical.toFixed(6)}\`); // 4.500000
console.log(\`Absolute Error = \${Math.abs(exact - numerical).toExponential(2)}\`);
`,
  },

  cpp: {
    language: 'cpp',
    filename: 'area_between_curves.cpp',
    descriptionTr: 'C++17 standardında yüksek hassasiyetli eğriler arası alan ve kompozit Simpson entegrasyonu.',
    descriptionEn: 'High-precision C++17 calculation of area between curves and composite Simpson rule integration.',
    code: `/**
 * Thomas' Calculus 13e Section 5.6 - Definite Integral Substitutions & Area Between Curves
 * Model: f(x) = 2 - x^2, g(x) = -x on [-1, 2]
 * Developer: Kenan AY
 */
#include <iostream>
#include <iomanip>
#include <cmath>
#include <functional>

double f(double x) {
    return 2.0 - x * x;
}

double g(double x) {
    return -x;
}

double exactArea(double a, double b) {
    auto F = [](double x) {
        return 2.0 * x + (x * x) / 2.0 - (x * x * x) / 3.0;
    };
    return F(b) - F(a);
}

double simpsonIntegrate(const std::function<double(double)>& func, double a, double b, int n = 100) {
    if (n % 2 != 0) n++;
    double h = (b - a) / n;
    double sum = func(a) + func(b);
    for (int i = 1; i < n; i++) {
        double x_i = a + i * h;
        sum += (i % 2 != 0 ? 4.0 : 2.0) * func(x_i);
    }
    return (h / 3.0) * sum;
}

int main() {
    double a = -1.0, b = 2.0;
    double exact = exactArea(a, b);
    double numerical = simpsonIntegrate([](double x) { return f(x) - g(x); }, a, b, 100);

    std::cout << std::fixed << std::setprecision(6);
    std::cout << "Exact Area = " << exact << std::endl;
    std::cout << "Simpson Area = " << numerical << std::endl;
    std::cout << "Error = " << std::abs(exact - numerical) << std::endl;

    return 0;
}
`,
  },

  rust: {
    language: 'rust',
    filename: 'area_between_curves.rs',
    descriptionTr: 'Rust ile bellek güvenli ve sıfır maliyetli soyutlamayla eğriler arası alan hesabı.',
    descriptionEn: 'Zero-cost, memory-safe Rust implementation of area between curves and Simpson integration.',
    code: `/**
 * Thomas' Calculus 13e Section 5.6 - Definite Integral Substitutions & Area Between Curves
 * Model: f(x) = 2 - x^2, g(x) = -x on [-1, 2]
 * Developer: Kenan AY
 */

pub fn f(x: f64) -> f64 {
    2.0 - x * x
}

pub fn g(x: f64) -> f64 {
    -x
}

pub fn exact_area(a: f64, b: f64) -> f64 {
    let antideriv = |x: f64| 2.0 * x + (x * x) / 2.0 - (x * x * x) / 3.0;
    antideriv(b) - antideriv(a)
}

pub fn simpson_integrate<Func>(func: Func, a: f64, b: f64, n: usize) -> f64
where
    Func: Fn(f64) -> f64,
{
    let steps = if n % 2 == 0 { n } else { n + 1 };
    let h = (b - a) / (steps as f64);
    let mut sum = func(a) + func(b);
    for i in 1..steps {
        let x_i = a + (i as f64) * h;
        let factor = if i % 2 == 0 { 2.0 } else { 4.0 };
        sum += factor * func(x_i);
    }
    (h / 3.0) * sum
}

fn main() {
    let a = -1.0;
    let b = 2.0;
    let exact = exact_area(a, b);
    let numerical = simpson_integrate(|x| f(x) - g(x), a, b, 100);

    println!("Exact Area = {:.6}", exact);
    println!("Simpson Area = {:.6}", numerical);
    println!("Error = {:.2e}", (exact - numerical).abs());
}
`,
  },
};
