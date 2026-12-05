/**
 * Polyglot Code Snippets for Thomas 6.5 - Work and Fluid Forces (İş ve Akışkan Kuvvetleri)
 *
 * Evaluates the Golden Case:
 * Hooke's law spring with k = 800 N/m stretched from x = 0.05 m to x = 0.08 m.
 * F(x) = 800x N
 * W = \int_{0.05}^{0.08} 800x dx = 400 * (0.08^2 - 0.05^2) = 1.560000 J (Joules).
 *
 * Developer: Kenan AY
 */

export interface WorkFluidCodeSnippet {
  readonly language: 'python' | 'typescript' | 'cpp' | 'rust';
  readonly filename: string;
  readonly code: string;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
}

export const WORK_FLUID_SNIPPET_GOLDEN_CASE = {
  modelName: 'work-spring-hooke',
  springConstantK: 800, // N/m
  interval: '[0.05, 0.08]',
  exactWorkJoules: 1.56,
  exactFormulaStr: '400 * (0.08^2 - 0.05^2) = 1.56 J',
};

export const WORK_FLUID_POLYGLOT_SNIPPETS: Record<
  'python' | 'typescript' | 'cpp' | 'rust',
  WorkFluidCodeSnippet
> = {
  python: {
    language: 'python',
    filename: 'work_fluid.py',
    descriptionTr:
      'Python 3 ile Hooke yasasına uyan yayın (k = 800 N/m) 0.05 m\'den 0.08 m\'ye gerilmesinde yapılan iş; analitik integrasyon ve Simpson sayısal kuralı ile 1.560000 J olarak hesaplanır.',
    descriptionEn:
      'Python 3 script calculating spring work for F(x) = 800x stretched from 0.05 m to 0.08 m via exact antiderivative W = 400(b^2 - a^2) and composite Simpson quadrature evaluating to 1.560000 J.',
    code: `"""
Thomas' Calculus 13e Section 6.5 - Work and Fluid Forces
Spring work under Hooke's Law: F(x) = 800x on [0.05, 0.08] meters.
W = int_{0.05}^{0.08} 800x dx = 400 * (0.08^2 - 0.05^2) = 1.560000 J

Developer: Kenan AY
"""

def exact_spring_work(a: float, b: float, k: float = 800.0) -> float:
    """Exact mechanical work via antiderivative F_work(x) = (1/2) * k * x^2."""
    return 0.5 * k * (b * b - a * a)

def simpson_work(a: float, b: float, n: int = 100, k: float = 800.0) -> float:
    """Composite Simpson's Rule for work done by variable force."""
    if n % 2 != 0:
        n += 1
    dx = (b - a) / n
    def force(x: float) -> float:
        return k * x

    total = force(a) + force(b)
    for i in range(1, n):
        x = a + i * dx
        total += (4.0 if i % 2 != 0 else 2.0) * force(x)
    return (dx / 3.0) * total

if __name__ == "__main__":
    a, b = 0.05, 0.08
    w_exact = exact_spring_work(a, b, 800.0)
    w_num = simpson_work(a, b, 100, 800.0)

    print("Thomas 6.5 Spring Work (Golden Case)")
    print(f"Exact Work Joules : {w_exact:.6f} J")
    print(f"Simpson Quadrature: {w_num:.6f} J")
    print(f"Absolute Error    : {abs(w_num - w_exact):.2e}")
`,
  },

  typescript: {
    language: 'typescript',
    filename: 'work-fluid.ts',
    descriptionTr:
      'TypeScript (Node / Modern Web) ile değişken kuvvetin yaptığı iş ve Hooke yasası yay integrasyonu; 1.560000 J sonucunu doğrular.',
    descriptionEn:
      'TypeScript implementation of variable force work integral under Hooke\'s law evaluating to 1.560000 J.',
    code: `/**
 * Thomas' Calculus 13e Section 6.5 - Work and Fluid Forces
 * Spring: F(x) = 800x on [0.05, 0.08] m.
 * Exact Work: 400 * (0.08^2 - 0.05^2) = 1.560000 J
 *
 * Developer: Kenan AY
 */

export function exactSpringWork(a: number, b: number, k = 800): number {
  return 0.5 * k * (b * b - a * a);
}

export function simpsonWork(
  a: number,
  b: number,
  intervals = 100,
  k = 800
): number {
  const n = intervals % 2 === 0 ? intervals : intervals + 1;
  const dx = (b - a) / n;
  const force = (x: number): number => k * x;

  let total = force(a) + force(b);
  for (let i = 1; i < n; i++) {
    const x = a + i * dx;
    total += (i % 2 !== 0 ? 4 : 2) * force(x);
  }
  return (dx / 3) * total;
}

const a = 0.05;
const b = 0.08;
const exact = exactSpringWork(a, b, 800);
const num = simpsonWork(a, b, 100, 800);

console.log('Thomas 6.5 Spring Work (TypeScript)');
console.log(\`Exact Work : \${exact.toFixed(6)} J\`);
console.log(\`Simpson    : \${num.toFixed(6)} J\`);
console.log(\`Abs Error  : \${Math.abs(num - exact).toExponential(2)}\`);
`,
  },

  cpp: {
    language: 'cpp',
    filename: 'work_fluid.cpp',
    descriptionTr:
      'C++17 standardında çift duyarlıklı (double) değişken kuvvet integrasyonu ile 1.560000 J mekanik iş hesabı.',
    descriptionEn:
      'C++17 high-performance double precision variable force work integration evaluating to 1.560000 J.',
    code: `/**
 * Thomas' Calculus 13e Section 6.5 - Work and Fluid Forces
 * Spring: F(x) = 800x on [0.05, 0.08] m.
 * Exact Work: 400 * (0.08^2 - 0.05^2) = 1.560000 J
 *
 * Compile: g++ -O3 -std=c++17 work_fluid.cpp -o work_fluid
 * Developer: Kenan AY
 */
#include <iostream>
#include <iomanip>
#include <cmath>

double exact_spring_work(double a, double b, double k = 800.0) {
    return 0.5 * k * (b * b - a * a);
}

double simpson_work(double a, double b, int n = 100, double k = 800.0) {
    if (n % 2 != 0) ++n;
    double dx = (b - a) / n;

    auto force = [k](double x) { return k * x; };

    double sum = force(a) + force(b);
    for (int i = 1; i < n; ++i) {
        double x = a + i * dx;
        sum += (i % 2 != 0 ? 4.0 : 2.0) * force(x);
    }
    return (dx / 3.0) * sum;
}

int main() {
    double a = 0.05, b = 0.08;
    double exact = exact_spring_work(a, b, 800.0);
    double num = simpson_work(a, b, 100, 800.0);

    std::cout << std::fixed << std::setprecision(6);
    std::cout << "Thomas 6.5 Spring Work (C++17)\\n";
    std::cout << "Exact Work Joules : " << exact << " J\\n";
    std::cout << "Simpson Work      : " << num << " J\\n";
    std::cout << "Abs Error         : " << std::abs(num - exact) << "\\n";
    return 0;
}
`,
  },

  rust: {
    language: 'rust',
    filename: 'work_fluid.rs',
    descriptionTr:
      'Rust ile bellek güvenliği ve sıfır maliyetli soyutlama sağlayan Hooke yasası iş integrali; 1.560000 J verir.',
    descriptionEn:
      'Rust implementation of Hooke\'s law mechanical work integration with zero overhead evaluating to 1.560000 J.',
    code: `//! Thomas' Calculus 13e Section 6.5 - Work and Fluid Forces
//! Spring: F(x) = 800x on [0.05, 0.08] m.
//! Exact Work: 400 * (0.08^2 - 0.05^2) = 1.560000 J
//!
//! Developer: Kenan AY

pub fn exact_spring_work(a: f64, b: f64, k: f64) -> f64 {
    0.5 * k * (b * b - a * a)
}

pub fn simpson_work(a: f64, b: f64, intervals: usize, k: f64) -> f64 {
    let n = if intervals % 2 == 0 { intervals } else { intervals + 1 };
    let dx = (b - a) / (n as f64);
    let force = |x: f64| k * x;

    let mut sum = force(a) + force(b);
    for i in 1..n {
        let x = a + (i as f64) * dx;
        let weight = if i % 2 != 0 { 4.0 } else { 2.0 };
        sum += weight * force(x);
    }

    (dx / 3.0) * sum
}

fn main() {
    let a = 0.05;
    let b = 0.08;
    let exact = exact_spring_work(a, b, 800.0);
    let num = simpson_work(a, b, 100, 800.0);

    println!("Thomas 6.5 Spring Work (Rust)");
    println!("Exact Work Joules : {:.6} J", exact);
    println!("Simpson Work      : {:.6} J", num);
    println!("Abs Error         : {:.2e}", (num - exact).abs());
}
`,
  },
};
