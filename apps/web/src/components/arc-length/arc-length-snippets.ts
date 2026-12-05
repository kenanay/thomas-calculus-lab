/**
 * Polyglot Code Snippets for Thomas 6.3 - Arc Length (Yay Uzunluğu)
 *
 * Evaluates the Golden Case:
 * y = (4\sqrt{2}/3) x^(3/2) - 1 on [0, 1].
 * dy/dx = 2\sqrt{2} x^(1/2), 1 + (y')^2 = 1 + 8x.
 * L = \int_0^1 \sqrt{1 + 8x} dx = 13 / 6 \approx 2.16666667.
 *
 * Developer: Kenan AY
 */

export interface ArcLengthCodeSnippet {
  readonly language: 'python' | 'typescript' | 'cpp' | 'rust';
  readonly filename: string;
  readonly code: string;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
}

export const ARC_LENGTH_SNIPPET_GOLDEN_CASE = {
  modelName: 'arc-power-three-halves',
  curve: 'y = (4*sqrt(2)/3) * x^(3/2) - 1',
  interval: '[0, 1]',
  exactLength: 13 / 6, // ~2.16666667
  exactFormulaStr: '13/6',
};

export const ARC_LENGTH_POLYGLOT_SNIPPETS: Record<
  'python' | 'typescript' | 'cpp' | 'rust',
  ArcLengthCodeSnippet
> = {
  python: {
    language: 'python',
    filename: 'arc_length.py',
    descriptionTr:
      'Python 3 ile y = (4√2/3) x^(3/2) - 1 eğrisinin yay uzunluğu; analitik integral F(x) = (1/12)(1+8x)^(3/2) ve Simpson kuralı ile 13/6 ≈ 2.166667 olarak hesaplanır.',
    descriptionEn:
      'Python 3 script computing the arc length of y = (4√2/3) x^(3/2) - 1 on [0, 1] via analytical antiderivative F(x) = (1/12)(1+8x)^(3/2) and composite Simpson quadrature to 13/6 ≈ 2.166667.',
    code: `"""
Thomas' Calculus 13e Section 6.3 - Arc Length
Curve: y = (4*sqrt(2)/3) * x^(3/2) - 1 on [0, 1].
L = int_0^1 sqrt(1 + 8*x) dx = 13/6 = 2.16666667...

Developer: Kenan AY
"""
import math

def exact_arc_length(a: float, b: float) -> float:
    """Exact arc length via antiderivative F(x) = (1/12) * (1 + 8*x)^(3/2)."""
    def F(x: float) -> float:
        u = max(0.0, 1.0 + 8.0 * x)
        return (1.0 / 12.0) * math.pow(u, 1.5)
    return F(b) - F(a)

def simpson_arc_length(a: float, b: float, n: int = 200) -> float:
    """Composite Simpson's Rule for arc length."""
    if n % 2 != 0:
        n += 1
    dx = (b - a) / n
    def integrand(x: float) -> float:
        # sqrt(1 + (dy/dx)^2) = sqrt(1 + 8*x)
        return math.sqrt(max(0.0, 1.0 + 8.0 * x))

    total = integrand(a) + integrand(b)
    for i in range(1, n):
        x = a + i * dx
        total += (4.0 if i % 2 != 0 else 2.0) * integrand(x)
    return (dx / 3.0) * total

if __name__ == "__main__":
    a, b = 0.0, 1.0
    l_exact = exact_arc_length(a, b)
    l_num = simpson_arc_length(a, b, 200)

    print("Thomas 6.3 Arc Length (Golden Case)")
    print(f"Exact Arc Length : {l_exact:.6f} (13/6 = {13.0/6.0:.6f})")
    print(f"Simpson Quadrature: {l_num:.6f}")
    print(f"Absolute Error   : {abs(l_num - l_exact):.2e}")
`,
  },

  typescript: {
    language: 'typescript',
    filename: 'arc-length.ts',
    descriptionTr:
      'TypeScript (Node / Modern Web) ile yay uzunluğu hesabı; tip korumalı türev ve kök fonksiyonları ile 13/6 altın sonucunu doğrular.',
    descriptionEn:
      'TypeScript implementation of arc length with type-safe differential element and composite Simpson quadrature evaluating to 13/6.',
    code: `/**
 * Thomas' Calculus 13e Section 6.3 - Arc Length
 * Curve: y = (4*sqrt(2)/3) * x^(3/2) - 1 on [0, 1].
 * Exact length: 13 / 6 = 2.16666667...
 *
 * Developer: Kenan AY
 */

export function exactArcLength(a: number, b: number): number {
  const F = (x: number): number => {
    const u = Math.max(0, 1 + 8 * x);
    return (1 / 12) * Math.pow(u, 1.5);
  };
  return F(b) - F(a);
}

export function simpsonArcLength(
  a: number,
  b: number,
  intervals = 200
): number {
  const n = intervals % 2 === 0 ? intervals : intervals + 1;
  const dx = (b - a) / n;
  const integrand = (x: number): number => Math.sqrt(Math.max(0, 1 + 8 * x));

  let total = integrand(a) + integrand(b);
  for (let i = 1; i < n; i++) {
    const x = a + i * dx;
    total += (i % 2 !== 0 ? 4 : 2) * integrand(x);
  }
  return (dx / 3) * total;
}

const a = 0;
const b = 1;
const exact = exactArcLength(a, b);
const num = simpsonArcLength(a, b, 200);

console.log('Thomas 6.3 Arc Length (TypeScript)');
console.log(\`Exact Arc Length : \${exact.toFixed(6)} (13/6 = \${(13 / 6).toFixed(6)})\`);
console.log(\`Simpson Arc Length: \${num.toFixed(6)}\`);
console.log(\`Abs Error        : \${Math.abs(num - exact).toExponential(2)}\`);
`,
  },

  cpp: {
    language: 'cpp',
    filename: 'arc_length.cpp',
    descriptionTr:
      'C++17 standardında yüksek performanslı çift duyarlıklı (double) yay uzunluğu integrasyonu.',
    descriptionEn:
      'C++17 high-performance double precision arc length integration verifying the 13/6 analytical result.',
    code: `/**
 * Thomas' Calculus 13e Section 6.3 - Arc Length
 * Curve: y = (4*sqrt(2)/3) * x^(3/2) - 1 on [0, 1].
 *
 * Compile: g++ -O3 -std=c++17 arc_length.cpp -o arc_length
 * Developer: Kenan AY
 */
#include <iostream>
#include <iomanip>
#include <cmath>
#include <algorithm>

double exact_arc_length(double a, double b) {
    auto F = [](double x) {
        double u = std::max(0.0, 1.0 + 8.0 * x);
        return (1.0 / 12.0) * std::pow(u, 1.5);
    };
    return F(b) - F(a);
}

double simpson_arc_length(double a, double b, int n = 200) {
    if (n % 2 != 0) ++n;
    double dx = (b - a) / n;

    auto integrand = [](double x) {
        return std::sqrt(std::max(0.0, 1.0 + 8.0 * x));
    };

    double sum = integrand(a) + integrand(b);
    for (int i = 1; i < n; ++i) {
        double x = a + i * dx;
        sum += (i % 2 != 0 ? 4.0 : 2.0) * integrand(x);
    }
    return (dx / 3.0) * sum;
}

int main() {
    double a = 0.0, b = 1.0;
    double exact = exact_arc_length(a, b);
    double num = simpson_arc_length(a, b, 200);

    std::cout << std::fixed << std::setprecision(6);
    std::cout << "Thomas 6.3 Arc Length (C++17)\\n";
    std::cout << "Exact Length   : " << exact << " (13/6)\\n";
    std::cout << "Simpson Length : " << num << "\\n";
    std::cout << "Abs Error      : " << std::abs(num - exact) << "\\n";
    return 0;
}
`,
  },

  rust: {
    language: 'rust',
    filename: 'arc_length.rs',
    descriptionTr:
      'Rust ile sıfır maliyetli soyutlama ve bellek güvenliği sağlayan yay uzunluğu hesabı.',
    descriptionEn:
      'Rust implementation of arc length calculation with memory safety and zero runtime overhead.',
    code: `//! Thomas' Calculus 13e Section 6.3 - Arc Length
//! Curve: y = (4*sqrt(2)/3) * x^(3/2) - 1 on [0, 1].
//! Exact Length: 13/6 = 2.16666667...
//!
//! Developer: Kenan AY

pub fn exact_arc_length(a: f64, b: f64) -> f64 {
    let f = |x: f64| {
        let u = (1.0 + 8.0 * x).max(0.0);
        (1.0 / 12.0) * u.powf(1.5)
    };
    f(b) - f(a)
}

pub fn simpson_arc_length(a: f64, b: f64, intervals: usize) -> f64 {
    let n = if intervals % 2 == 0 { intervals } else { intervals + 1 };
    let dx = (b - a) / (n as f64);

    let integrand = |x: f64| {
        (1.0 + 8.0 * x).max(0.0).sqrt()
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
    let b = 1.0;
    let exact = exact_arc_length(a, b);
    let num = simpson_arc_length(a, b, 200);

    println!("Thomas 6.3 Arc Length (Rust)");
    println!("Exact Length   : {:.6} (13/6)", exact);
    println!("Simpson Length : {:.6}", num);
    println!("Abs Error      : {:.2e}", (num - exact).abs());
}
`,
  },
};
