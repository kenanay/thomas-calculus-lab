/**
 * Polyglot code snippets for Thomas 8.7 Numerical Integration (Trapezoidal & Simpson's Rules)
 * Computes integral of f(x) = 1/x on [1, 2] with n = 4.
 *
 * Developer: Kenan AY
 */

export interface PolyglotSnippet {
  language: string;
  filename: string;
  code: string;
  explanationTr: string;
  explanationEn: string;
}

export const NUMERICAL_INTEGRATION_SNIPPETS: Record<string, PolyglotSnippet> = {
  python: {
    language: 'Python',
    filename: 'numerical_integration.py',
    explanationTr:
      'Python ile Trapez ve Simpson 1/3 yöntemleri. Thomas Örnek 1 f(x)=1/x integralini n=4 adımla hesaplar.',
    explanationEn:
      'Trapezoidal and Simpson 1/3 rules in Python. Computes integral of f(x)=1/x with n=4 from Thomas Example 1.',
    code: `# Thomas' Calculus 13e - Section 8.7: Numerical Integration
# Geliştirici / Developer: Kenan AY
# Golden Case: f(x) = 1/x on [1, 2], n = 4
import math

def f(x: float) -> float:
    return 1.0 / x

def trapezoidal_rule(a: float, b: float, n: int) -> float:
    h = (b - a) / n
    total = f(a) + f(b)
    for i in range(1, n):
        total += 2.0 * f(a + i * h)
    return (h / 2.0) * total

def simpsons_rule(a: float, b: float, n: int) -> float:
    if n % 2 != 0:
        n += 1
    h = (b - a) / n
    total = f(a) + f(b)
    for i in range(1, n):
        weight = 4.0 if (i % 2 == 1) else 2.0
        total += weight * f(a + i * h)
    return (h / 3.0) * total

if __name__ == "__main__":
    a, b, n = 1.0, 2.0, 4
    exact = math.log(2.0)
    t_val = trapezoidal_rule(a, b, n)
    s_val = simpsons_rule(a, b, n)

    print(f"Exact ln(2):  {exact:.6f}")
    print(f"Trapezoid T4: {t_val:.6f} (Error: {abs(t_val - exact):.6f})")
    print(f"Simpson   S4: {s_val:.6f} (Error: {abs(s_val - exact):.6f})")
`
  },
  typescript: {
    language: 'TypeScript',
    filename: 'numerical-integration.ts',
    explanationTr:
      'TypeScript tip korumalı saf fonksiyonlarla sayısal kuadratür ve hata analizi.',
    explanationEn:
      'Pure type-safe numerical quadrature and error analysis in TypeScript.',
    code: `/**
 * Thomas' Calculus 13e - Section 8.7: Numerical Integration
 * Geliştirici / Developer: Kenan AY
 * Golden Case: f(x) = 1/x on [1, 2], n = 4
 */

export const f = (x: number): number => 1.0 / x;

export function trapezoidalRule(a: number, b: number, n: number): number {
  const h = (b - a) / n;
  let total = f(a) + f(b);
  for (let i = 1; i < n; i++) {
    total += 2.0 * f(a + i * h);
  }
  return (h / 2.0) * total;
}

export function simpsonsRule(a: number, b: number, n: number): number {
  const evenN = n % 2 === 0 ? n : n + 1;
  const h = (b - a) / evenN;
  let total = f(a) + f(b);
  for (let i = 1; i < evenN; i++) {
    const weight = i % 2 === 1 ? 4.0 : 2.0;
    total += weight * f(a + i * h);
  }
  return (h / 3.0) * total;
}

const a = 1.0, b = 2.0, n = 4;
const exact = Math.LN2;
const tVal = trapezoidalRule(a, b, n);
const sVal = simpsonsRule(a, b, n);

console.log(\`Exact ln(2):  \${exact.toFixed(6)}\`);
console.log(\`Trapezoid T4: \${tVal.toFixed(6)} (Error: \${Math.abs(tVal - exact).toFixed(6)})\`);
console.log(\`Simpson   S4: \${sVal.toFixed(6)} (Error: \${Math.abs(sVal - exact).toFixed(6)})\`);
`
  },
  cpp: {
    language: 'C++17',
    filename: 'numerical_integration.cpp',
    explanationTr:
      'C++17 standart kütüphanesiyle yüksek başarımlı doğrusal bellek erişimli kuadratür döngüsü.',
    explanationEn:
      'High-performance linear-memory quadrature evaluation using modern C++17.',
    code: `// Thomas' Calculus 13e - Section 8.7: Numerical Integration
// Geliştirici / Developer: Kenan AY
// Golden Case: f(x) = 1/x on [1, 2], n = 4
#include <iostream>
#include <iomanip>
#include <cmath>

double f(double x) {
    return 1.0 / x;
}

double trapezoidal_rule(double a, double b, int n) {
    double h = (b - a) / n;
    double total = f(a) + f(b);
    for (int i = 1; i < n; ++i) {
        total += 2.0 * f(a + i * h);
    }
    return (h / 2.0) * total;
}

double simpsons_rule(double a, double b, int n) {
    if (n % 2 != 0) ++n;
    double h = (b - a) / n;
    double total = f(a) + f(b);
    for (int i = 1; i < n; ++i) {
        double weight = (i % 2 == 1) ? 4.0 : 2.0;
        total += weight * f(a + i * h);
    }
    return (h / 3.0) * total;
}

int main() {
    double a = 1.0, b = 2.0;
    int n = 4;
    double exact = std::log(2.0);
    double t_val = trapezoidal_rule(a, b, n);
    double s_val = simpsons_rule(a, b, n);

    std::cout << std::fixed << std::setprecision(6);
    std::cout << "Exact ln(2):  " << exact << "\\n";
    std::cout << "Trapezoid T4: " << t_val << " (Error: " << std::abs(t_val - exact) << ")\\n";
    std::cout << "Simpson   S4: " << s_val << " (Error: " << std::abs(s_val - exact) << ")\\n";
    return 0;
}
`
  },
  rust: {
    language: 'Rust',
    filename: 'numerical_integration.rs',
    explanationTr:
      'Rust ile sıfır maliyetli soyutlama ve bellek güvenliğiyle sayısal kuadratür.',
    explanationEn:
      'Zero-cost abstraction and memory-safe numerical quadrature in Rust.',
    code: `// Thomas' Calculus 13e - Section 8.7: Numerical Integration
// Geliştirici / Developer: Kenan AY
// Golden Case: f(x) = 1/x on [1, 2], n = 4

fn f(x: f64) -> f64 {
    1.0 / x
}

fn trapezoidal_rule(a: f64, b: f64, n: usize) -> f64 {
    let h = (b - a) / (n as f64);
    let mut total = f(a) + f(b);
    for i in 1..n {
        total += 2.0 * f(a + (i as f64) * h);
    }
    (h / 2.0) * total
}

fn simpsons_rule(a: f64, b: f64, n: usize) -> f64 {
    let even_n = if n % 2 == 0 { n } else { n + 1 };
    let h = (b - a) / (even_n as f64);
    let mut total = f(a) + f(b);
    for i in 1..even_n {
        let weight = if i % 2 == 1 { 4.0 } else { 2.0 };
        total += weight * f(a + (i as f64) * h);
    }
    (h / 3.0) * total
}

fn main() {
    let a = 1.0;
    let b = 2.0;
    let n = 4;
    let exact = 2.0_f64.ln();
    let t_val = trapezoidal_rule(a, b, n);
    let s_val = simpsons_rule(a, b, n);

    println!("Exact ln(2):  {:.6}", exact);
    println!("Trapezoid T4: {:.6} (Error: {:.6})", t_val, (t_val - exact).abs());
    println!("Simpson   S4: {:.6} (Error: {:.6})", s_val, (s_val - exact).abs());
}
`
  }
};
