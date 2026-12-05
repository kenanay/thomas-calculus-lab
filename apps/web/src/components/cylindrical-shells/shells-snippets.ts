/**
 * Polyglot Code Snippets for Thomas 6.2 - Volumes Using Cylindrical Shells
 *
 * Evaluates the Golden Case:
 * Region under y = 2x^2 - x^3 above y = 0 on [0, 2] revolved about the y-axis.
 * Shell radius r(x) = x, Shell height h(x) = 2x^2 - x^3.
 * V = \int_0^2 2\pi x (2x^2 - x^3) dx = 16\pi / 5 \approx 10.05309649.
 *
 * Developer: Kenan AY
 */

export interface ShellCodeSnippet {
  readonly language: 'python' | 'typescript' | 'cpp' | 'rust';
  readonly filename: string;
  readonly code: string;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
}

export const SHELLS_GOLDEN_CASE = {
  modelName: 'shell-cubic-y-axis',
  curve: 'y = 2x^2 - x^3',
  interval: '[0, 2]',
  axis: 'x = 0 (y-axis)',
  exactVolume: (16 * Math.PI) / 5, // ~10.05309649
  exactFormulaStr: '16*pi/5',
};

export const SHELLS_POLYGLOT_SNIPPETS: Record<
  'python' | 'typescript' | 'cpp' | 'rust',
  ShellCodeSnippet
> = {
  python: {
    language: 'python',
    filename: 'cylindrical_shells.py',
    descriptionTr:
      'Python 3 ile y = 2x² - x³ eğrisinin y-ekseni etrafında döndürülmesiyle oluşan katının hacmi; analitik integral ve Simpson kuralı ile 16π/5 ≈ 10.053096 olarak hesaplanır.',
    descriptionEn:
      'Python 3 script calculating the volume of revolution for y = 2x² - x³ about the y-axis via exact analytical antiderivative and composite Simpson numerical integration to 16π/5 ≈ 10.053096.',
    code: `"""
Thomas' Calculus 13e Section 6.2 - Volumes Using Cylindrical Shells
Solid formed by revolving y = 2x^2 - x^3 on [0, 2] about the y-axis (x = 0).
V = int_0^2 2*pi * x * (2*x^2 - x^3) dx = 16*pi / 5 = 10.05309649...

Developer: Kenan AY
"""
import math

def exact_volume(a: float, b: float) -> float:
    """Exact volume via antiderivative F(x) = 2*pi * (x^4/2 - x^5/5)."""
    def F(x: float) -> float:
        return 2.0 * math.pi * ((x**4) / 2.0 - (x**5) / 5.0)
    return F(b) - F(a)

def simpson_shells_volume(a: float, b: float, n: int = 200) -> float:
    """Composite Simpson's Rule for cylindrical shells."""
    if n % 2 != 0:
        n += 1
    dx = (b - a) / n
    def integrand(x: float) -> float:
        # 2*pi * radius * height
        radius = x
        height = max(0.0, 2.0 * x**2 - x**3)
        return 2.0 * math.pi * radius * height

    total = integrand(a) + integrand(b)
    for i in range(1, n):
        x = a + i * dx
        total += (4.0 if i % 2 != 0 else 2.0) * integrand(x)
    return (dx / 3.0) * total

if __name__ == "__main__":
    a, b = 0.0, 2.0
    v_exact = exact_volume(a, b)
    v_num = simpson_shells_volume(a, b, 200)

    print(f"Thomas 6.2 Cylindrical Shells (Golden Case)")
    print(f"Exact Volume    : {v_exact:.6f} (16*pi/5 = {(16*math.pi/5):.6f})")
    print(f"Numerical Simpson: {v_num:.6f}")
    print(f"Absolute Error   : {abs(v_num - v_exact):.2e}")
`,
  },

  typescript: {
    language: 'typescript',
    filename: 'cylindrical-shells.ts',
    descriptionTr:
      'TypeScript (Node / Modern Web) ile silindirik kabuk yöntemi; tip korumalı yarıçap/yükseklik fonksiyonları ve kompozit Simpson integrali ile 16π/5 altın sonucunu verir.',
    descriptionEn:
      'TypeScript implementation of cylindrical shells with type-safe radius/height access and composite Simpson quadrature evaluating to 16π/5.',
    code: `/**
 * Thomas' Calculus 13e Section 6.2 - Volumes Using Cylindrical Shells
 * Solid formed by revolving y = 2x^2 - x^3 on [0, 2] about the y-axis.
 * Exact volume: 16*pi / 5 = 10.05309649...
 *
 * Developer: Kenan AY
 */

export function exactVolume(a: number, b: number): number {
  const F = (x: number): number =>
    2.0 * Math.PI * ((Math.pow(x, 4) / 2.0) - (Math.pow(x, 5) / 5.0));
  return F(b) - F(a);
}

export function simpsonShellsVolume(
  a: number,
  b: number,
  intervals = 200
): number {
  const n = intervals % 2 === 0 ? intervals : intervals + 1;
  const dx = (b - a) / n;

  const integrand = (x: number): number => {
    const radius = x;
    const height = Math.max(0, 2 * x * x - Math.pow(x, 3));
    return 2.0 * Math.PI * radius * height;
  };

  let sum = integrand(a) + integrand(b);
  for (let i = 1; i < n; i++) {
    const x = a + i * dx;
    sum += (i % 2 !== 0 ? 4.0 : 2.0) * integrand(x);
  }

  return (dx / 3.0) * sum;
}

// Verification
const a = 0.0;
const b = 2.0;
const exact = exactVolume(a, b);
const num = simpsonShellsVolume(a, b, 200);
console.log(\`Exact: \${exact.toFixed(6)}, Num: \${num.toFixed(6)}\`);
`,
  },

  cpp: {
    language: 'cpp',
    filename: 'cylindrical_shells.cpp',
    descriptionTr:
      'C++17 standardında yüksek performanslı çift duyarlıklı (double) silindirik kabuk integrasyonu.',
    descriptionEn:
      'C++17 high-performance double precision cylindrical shells integration verifying the 16π/5 analytical result.',
    code: `/**
 * Thomas' Calculus 13e Section 6.2 - Volumes Using Cylindrical Shells
 * Solid: y = 2x^2 - x^3 on [0, 2] revolved about y-axis (x = 0).
 *
 * Compile: g++ -O3 -std=c++17 cylindrical_shells.cpp -o shells
 * Developer: Kenan AY
 */
#include <iostream>
#include <iomanip>
#include <cmath>
#include <algorithm>

constexpr double PI = 3.14159265358979323846;

double exact_volume(double a, double b) {
    auto F = [](double x) {
        return 2.0 * PI * ((std::pow(x, 4) / 2.0) - (std::pow(x, 5) / 5.0));
    };
    return F(b) - F(a);
}

double simpson_shells_volume(double a, double b, int n = 200) {
    if (n % 2 != 0) ++n;
    double dx = (b - a) / n;

    auto integrand = [](double x) {
        double radius = x;
        double height = std::max(0.0, 2.0 * x * x - std::pow(x, 3));
        return 2.0 * PI * radius * height;
    };

    double sum = integrand(a) + integrand(b);
    for (int i = 1; i < n; ++i) {
        double x = a + i * dx;
        sum += (i % 2 != 0 ? 4.0 : 2.0) * integrand(x);
    }
    return (dx / 3.0) * sum;
}

int main() {
    double a = 0.0, b = 2.0;
    double exact = exact_volume(a, b);
    double num = simpson_shells_volume(a, b, 200);

    std::cout << std::fixed << std::setprecision(6);
    std::cout << "Thomas 6.2 Cylindrical Shells (C++17)\\n";
    std::cout << "Exact Volume   : " << exact << " (16*pi/5)\\n";
    std::cout << "Simpson Volume : " << num << "\\n";
    std::cout << "Abs Error      : " << std::abs(num - exact) << "\\n";
    return 0;
}
`,
  },

  rust: {
    language: 'rust',
    filename: 'cylindrical_shells.rs',
    descriptionTr:
      'Rust ile sıfır maliyetli soyutlama ve bellek güvenliği sağlayan silindirik kabuk integrali.',
    descriptionEn:
      'Rust implementation of cylindrical shells volume computation with memory safety and zero runtime overhead.',
    code: `//! Thomas' Calculus 13e Section 6.2 - Volumes Using Cylindrical Shells
//! Solid: y = 2x^2 - x^3 on [0, 2] revolved about y-axis (x = 0).
//!
//! Developer: Kenan AY

use std::f64::consts::PI;

pub fn exact_volume(a: f64, b: f64) -> f64 {
    let f = |x: f64| 2.0 * PI * ((x.powi(4) / 2.0) - (x.powi(5) / 5.0));
    f(b) - f(a)
}

pub fn simpson_shells_volume(a: f64, b: f64, intervals: usize) -> f64 {
    let n = if intervals % 2 == 0 { intervals } else { intervals + 1 };
    let dx = (b - a) / (n as f64);

    let integrand = |x: f64| {
        let radius = x;
        let height = (2.0 * x * x - x.powi(3)).max(0.0);
        2.0 * PI * radius * height
    };

    let mut sum = integrand(a) + integrand(b);
    for i in 1..n {
        let x = a + (i as f64) * dx;
        let weight = if i % 2 != 0 { 4.0 } else { 2.0 };
        sum += weight * integrand(x);
    }

    (dx / 3.0) * sum
}

fn main() {
    let a = 0.0;
    let b = 2.0;
    let exact = exact_volume(a, b);
    let num = simpson_shells_volume(a, b, 200);

    println!("Thomas 6.2 Cylindrical Shells (Rust)");
    println!("Exact Volume   : {:.6} (16*pi/5)", exact);
    println!("Simpson Volume : {:.6}", num);
    println!("Abs Error      : {:.2e}", (num - exact).abs());
}
`,
  },
};
