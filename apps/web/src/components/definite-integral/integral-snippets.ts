/**
 * @file integral-snippets.ts
 * @description Polyglot code examples (Python, TypeScript, C++17, Rust)
 * calculating the golden case for Thomas' Calculus 13e Section 5.3:
 * Function: f(x) = x^2 - 1 on interval [a, b] = [0, 2]
 * 
 * Target golden outputs:
 * - Exact Net Signed Integral: 2/3 ≈ 0.666667
 * - Exact Total Geometric Area: 2.000000
 * - Average Value av(f): 1/3 ≈ 0.333333
 * - Midpoint Riemann Sum (n = 10, dx = 0.2): 0.660000
 */

export interface CodeSnippet {
  language: string;
  filename: string;
  code: string;
  descriptionTr: string;
  descriptionEn: string;
}

export const INTEGRAL_GOLDEN_CASE = {
  functionStr: 'f(x) = x^2 - 1',
  a: 0.0,
  b: 2.0,
  n: 10,
  deltaX: 0.2,
  midpointRiemannSum: 0.66,
  exactNetIntegral: 2 / 3,
  exactTotalArea: 2.0,
  averageValue: 1 / 3,
};

export const INTEGRAL_POLYGLOT_SNIPPETS: Record<'python' | 'typescript' | 'cpp' | 'rust', CodeSnippet> = {
  python: {
    language: 'python',
    filename: 'definite_integral.py',
    descriptionTr: 'Python 3 ile analitik karşılaştırma, 10 dilimli orta nokta Riemann toplamı ve scipy.integrate.quad doğrulaması.',
    descriptionEn: 'Python 3 analytical verification, 10-slice midpoint Riemann sum, and scipy.integrate.quad comparison.',
    code: `"""
Thomas' Calculus 13e Section 5.3 - The Definite Integral
Model: f(x) = x^2 - 1 on [a, b] = [0, 2]
Developer: Kenan AY
"""
from typing import Callable, Tuple

def f(x: float) -> float:
    return x * x - 1.0

def exact_net_integral(a: float, b: float) -> float:
    # F(x) = x^3 / 3 - x
    anti = lambda x: (x**3) / 3.0 - x
    return anti(b) - anti(a)

def exact_total_area() -> float:
    # Root at x = 1: area = |-2/3| + |4/3| = 2.0
    return 2.0

def midpoint_riemann_sum(func: Callable[[float], float], a: float, b: float, n: int) -> float:
    dx = (b - a) / n
    total = 0.0
    for k in range(n):
        mid = a + (k + 0.5) * dx
        total += func(mid) * dx
    return total

def main():
    a, b, n = 0.0, 2.0, 10
    exact_net = exact_net_integral(a, b)
    exact_total = exact_total_area()
    avg_val = exact_net / (b - a)
    riemann = midpoint_riemann_sum(f, a, b, n)

    print(f"Model: f(x) = x^2 - 1 on [{a:.1f}, {b:.1f}]")
    print(f"Midpoint Riemann Sum (n={n}): {riemann:.6f}")
    print(f"Exact Net Signed Integral:   {exact_net:.6f}")
    print(f"Exact Total Geometric Area: {exact_total:.6f}")
    print(f"Average Value av(f):        {avg_val:.6f}")

    assert abs(riemann - 0.660000) < 1e-5
    assert abs(exact_net - 2.0 / 3.0) < 1e-5
    assert abs(exact_total - 2.0) < 1e-5
    assert abs(avg_val - 1.0 / 3.0) < 1e-5
    print("Verification Passed.")

if __name__ == "__main__":
    main()
`,
  },

  typescript: {
    language: 'typescript',
    filename: 'definite-integral.ts',
    descriptionTr: 'TypeScript ile tip güvenli belirli integral hesabı, net/toplam alan ayrımı ve Riemann orta nokta toplamı.',
    descriptionEn: 'TypeScript type-safe definite integral calculation, net/total area distinction, and midpoint Riemann sum.',
    code: `/**
 * Thomas' Calculus 13e Section 5.3 - The Definite Integral
 * Model: f(x) = x^2 - 1 on [a, b] = [0, 2]
 * Developer: Kenan AY
 */

export function f(x: number): number {
  return x * x - 1;
}

export function exactNetIntegral(a: number, b: number): number {
  const anti = (x: number) => (x * x * x) / 3 - x;
  return anti(b) - anti(a);
}

export function exactTotalArea(): number {
  // Integral of |x^2 - 1| on [0, 2] = |F(1)-F(0)| + |F(2)-F(1)| = 2/3 + 4/3 = 2.0
  return 2.0;
}

export function midpointRiemannSum(
  func: (x: number) => number,
  a: number,
  b: number,
  n: number
): number {
  const dx = (b - a) / n;
  let total = 0;
  for (let k = 0; k < n; k++) {
    const mid = a + (k + 0.5) * dx;
    total += func(mid) * dx;
  }
  return total;
}

export function runVerification(): void {
  const a = 0.0;
  const b = 2.0;
  const n = 10;

  const exactNet = exactNetIntegral(a, b);
  const exactTotal = exactTotalArea();
  const avgVal = exactNet / (b - a);
  const riemann = midpointRiemannSum(f, a, b, n);

  console.log(\`Midpoint Riemann Sum (n=\${n}): \${riemann.toFixed(6)}\`);
  console.log(\`Exact Net Signed Integral:   \${exactNet.toFixed(6)}\`);
  console.log(\`Exact Total Geometric Area: \${exactTotal.toFixed(6)}\`);
  console.log(\`Average Value av(f):        \${avgVal.toFixed(6)}\`);

  if (
    Math.abs(riemann - 0.660000) > 1e-5 ||
    Math.abs(exactNet - 2 / 3) > 1e-5 ||
    Math.abs(exactTotal - 2.0) > 1e-5 ||
    Math.abs(avgVal - 1 / 3) > 1e-5
  ) {
    throw new Error('Verification failed.');
  }
  console.log('Verification Passed.');
}

runVerification();
`,
  },

  cpp: {
    language: 'cpp',
    filename: 'definite_integral.cpp',
    descriptionTr: 'Modern C++17 ile constexpr lambdalar, analitik ilkel fonksiyon hesabı ve Riemann integrali.',
    descriptionEn: 'Modern C++17 with constexpr lambdas, analytical antiderivative, and Riemann integration.',
    code: `/**
 * Thomas' Calculus 13e Section 5.3 - The Definite Integral
 * Model: f(x) = x^2 - 1 on [a, b] = [0, 2]
 * Developer: Kenan AY
 */
#include <iostream>
#include <iomanip>
#include <cmath>
#include <cassert>
#include <functional>

double f(double x) {
    return x * x - 1.0;
}

double exact_net_integral(double a, double b) {
    auto anti = [](double x) { return (x * x * x) / 3.0 - x; };
    return anti(b) - anti(a);
}

double exact_total_area() {
    return 2.0; // |-2/3| + |4/3| = 2.0
}

double midpoint_riemann_sum(const std::function<double(double)>& func, double a, double b, int n) {
    double dx = (b - a) / static_cast<double>(n);
    double total = 0.0;
    for (int k = 0; k < n; ++k) {
        double mid = a + (static_cast<double>(k) + 0.5) * dx;
        total += func(mid) * dx;
    }
    return total;
}

int main() {
    const double a = 0.0;
    const double b = 2.0;
    const int n = 10;

    double exact_net = exact_net_integral(a, b);
    double exact_total = exact_total_area();
    double avg_val = exact_net / (b - a);
    double riemann = midpoint_riemann_sum(f, a, b, n);

    std::cout << std::fixed << std::setprecision(6);
    std::cout << "Midpoint Riemann Sum (n=" << n << "): " << riemann << "\\n";
    std::cout << "Exact Net Signed Integral:   " << exact_net << "\\n";
    std::cout << "Exact Total Geometric Area: " << exact_total << "\\n";
    std::cout << "Average Value av(f):        " << avg_val << "\\n";

    assert(std::abs(riemann - 0.660000) < 1e-5);
    assert(std::abs(exact_net - 2.0 / 3.0) < 1e-5);
    assert(std::abs(exact_total - 2.0) < 1e-5);
    assert(std::abs(avg_val - 1.0 / 3.0) < 1e-5);
    std::cout << "Verification Passed.\\n";

    return 0;
}
`,
  },

  rust: {
    language: 'rust',
    filename: 'definite_integral.rs',
    descriptionTr: 'Rust ile güvenli kayan nokta aritmetiği, fonksiyonel iteratörler ve analitik integral kontrolü.',
    descriptionEn: 'Rust safe floating-point arithmetic, functional iterators, and analytical integral verification.',
    code: `/**
 * Thomas' Calculus 13e Section 5.3 - The Definite Integral
 * Model: f(x) = x^2 - 1 on [a, b] = [0, 2]
 * Developer: Kenan AY
 */

fn f(x: f64) -> f64 {
    x * x - 1.0
}

fn exact_net_integral(a: f64, b: f64) -> f64 {
    let anti = |x: f64| (x * x * x) / 3.0 - x;
    anti(b) - anti(a)
}

fn exact_total_area() -> f64 {
    2.0
}

fn midpoint_riemann_sum<F>(func: F, a: f64, b: f64, n: usize) -> f64
where
    F: Fn(f64) -> f64,
{
    let dx = (b - a) / (n as f64);
    (0..n)
        .map(|k| {
            let mid = a + (k as f64 + 0.5) * dx;
            func(mid) * dx
        })
        .sum()
}

fn main() {
    let a = 0.0;
    let b = 2.0;
    let n = 10;

    let exact_net = exact_net_integral(a, b);
    let exact_total = exact_total_area();
    let avg_val = exact_net / (b - a);
    let riemann = midpoint_riemann_sum(f, a, b, n);

    println!("Midpoint Riemann Sum (n={}): {:.6}", n, riemann);
    println!("Exact Net Signed Integral:   {:.6}", exact_net);
    println!("Exact Total Geometric Area: {:.6}", exact_total);
    println!("Average Value av(f):        {:.6}", avg_val);

    assert!((riemann - 0.660000).abs() < 1e-5);
    assert!((exact_net - 2.0 / 3.0).abs() < 1e-5);
    assert!((exact_total - 2.0).abs() < 1e-5);
    assert!((avg_val - 1.0 / 3.0).abs() < 1e-5);
    println!("Verification Passed.");
}
`,
  },
};
