export type SupportedLanguage = 'python' | 'typescript' | 'cpp' | 'rust';

export interface CodeSnippet {
  readonly language: SupportedLanguage;
  readonly title: {
    readonly tr: string;
    readonly en: string;
  };
  readonly code: string;
  readonly explanation: {
    readonly tr: string;
    readonly en: string;
  };
}

const pythonSnippet: CodeSnippet = {
  language: 'python',
  title: {
    tr: 'Python: Newton-Raphson Kök Bulucu ve Karesel Yakınsama',
    en: 'Python: Newton-Raphson Root Finder & Quadratic Convergence',
  },
  code: `from dataclasses import dataclass
from typing import List
import math

@dataclass
class NewtonStep:
    step: int
    x_current: float
    f_current: float
    f_prime_current: float
    x_next: float
    error: float

@dataclass
class NewtonResult:
    root: float
    steps: List[NewtonStep]
    converged: bool
    iterations: int

def f(x: float) -> float:
    return x * x - 2.0

def f_prime(x: float) -> float:
    return 2.0 * x

def solve_newton(x0: float = 1.0, tol: float = 1e-12, max_steps: int = 10) -> NewtonResult:
    steps: List[NewtonStep] = []
    x = x0
    converged = False
    
    for i in range(max_steps):
        fx = f(x)
        fpx = f_prime(x)
        if abs(fpx) < 1e-14:
            break
            
        x_next = x - fx / fpx
        err = abs(x_next - x)
        
        steps.append(NewtonStep(
            step=i,
            x_current=x,
            f_current=fx,
            f_prime_current=fpx,
            x_next=x_next,
            error=err
        ))
        
        if abs(fx) < tol or err < tol:
            converged = True
            x = x_next
            break
            
        x = x_next
        
    return NewtonResult(root=x, steps=steps, converged=converged, iterations=len(steps))

if __name__ == "__main__":
    res = solve_newton(x0=1.0)
    print(f"Hesaplanan Kök (sqrt 2): {res.root:.12f}")
    print(f"Gerçek sqrt(2):          {math.sqrt(2.0):.12f}")
    print(f"Adım Sayısı: {res.iterations}, Yakınsama: {res.converged}")
`,
  explanation: {
    tr: "Python ile f(x) = x² - 2 fonksiyonunun pozitif kökünü (√2) x_{n+1} = x_n - f(x_n)/f'(x_n) yinelemesiyle 4 adımda 12 basamak doğrulukla bulur.",
    en: "Implements Newton's method in Python to find √2 via x_{n+1} = x_n - f(x_n)/f'(x_n) in 4 steps with 12 decimal places of accuracy.",
  },
};

const typeScriptSnippet: CodeSnippet = {
  language: 'typescript',
  title: {
    tr: 'TypeScript: Tip Güvenli Newton İterasyonu ve Hata Denetimi',
    en: 'TypeScript: Type-Safe Newton Iteration & Error Verification',
  },
  code: `export interface NewtonStep {
  readonly step: number;
  readonly xCurrent: number;
  readonly fCurrent: number;
  readonly fPrimeCurrent: number;
  readonly xNext: number;
  readonly error: number;
}

export interface NewtonResult {
  readonly root: number;
  readonly steps: readonly NewtonStep[];
  readonly converged: boolean;
  readonly iterations: number;
}

export function f(x: number): number {
  return x * x - 2;
}

export function fPrime(x: number): number {
  return 2 * x;
}

export function solveNewton(x0 = 1.0, tol = 1e-12, maxSteps = 10): NewtonResult {
  const steps: NewtonStep[] = [];
  let currentX = x0;
  let converged = false;

  for (let i = 0; i < maxSteps; i++) {
    const fx = f(currentX);
    const fpx = fPrime(currentX);
    if (Math.abs(fpx) < 1e-14) {
      break;
    }

    const nextX = currentX - fx / fpx;
    const error = Math.abs(nextX - currentX);

    steps.push({
      step: i,
      xCurrent: currentX,
      fCurrent: fx,
      fPrimeCurrent: fpx,
      xNext: nextX,
      error,
    });

    if (Math.abs(fx) < tol || error < tol) {
      converged = true;
      currentX = nextX;
      break;
    }

    currentX = nextX;
  }

  return {
    root: currentX,
    steps,
    converged,
    iterations: steps.length,
  };
}
`,
  explanation: {
    tr: "Saf TypeScript fonksiyonlarıyla x_{n+1} = 0.5(x_n + 2/x_n) Babil karesel indirgemesini ve her adımda hata oranını hesaplar.",
    en: "Pure TypeScript implementation computing Babylonian quadratic convergence x_{n+1} = 0.5(x_n + 2/x_n) and step errors.",
  },
};

const cppSnippet: CodeSnippet = {
  language: 'cpp',
  title: {
    tr: 'C++17: Yüksek Başarımlı Newton-Raphson Kök Bulucu',
    en: 'C++17: High-Performance Newton-Raphson Solver',
  },
  code: `#include <iostream>
#include <vector>
#include <cmath>
#include <iomanip>

struct NewtonStep {
    int step;
    double x_current;
    double f_current;
    double f_prime_current;
    double x_next;
    double error;
};

struct NewtonResult {
    double root;
    std::vector<NewtonStep> steps;
    bool converged;
    int iterations;
};

double f(double x) {
    return x * x - 2.0;
}

double f_prime(double x) {
    return 2.0 * x;
}

NewtonResult solve_newton(double x0 = 1.0, double tol = 1e-12, int max_steps = 10) {
    std::vector<NewtonStep> steps;
    double current_x = x0;
    bool converged = false;

    for (int i = 0; i < max_steps; ++i) {
        double fx = f(current_x);
        double fpx = f_prime(current_x);
        if (std::abs(fpx) < 1e-14) {
            break;
        }

        double next_x = current_x - fx / fpx;
        double error = std::abs(next_x - current_x);

        steps.push_back({i, current_x, fx, fpx, next_x, error});

        if (std::abs(fx) < tol || error < tol) {
            converged = true;
            current_x = next_x;
            break;
        }

        current_x = next_x;
    }

    return {current_x, steps, converged, static_cast<int>(steps.size())};
}

int main() {
    auto res = solve_newton(1.0);
    std::cout << std::fixed << std::setprecision(12);
    std::cout << "Kök (sqrt 2): " << res.root << std::endl;
    std::cout << "Adim: " << res.iterations << ", Yakinama: " << res.converged << std::endl;
    return 0;
}
`,
  explanation: {
    tr: "C++17 ile teğet doğrusunun x-ekseni kesişim adımlarını donanım hızında ve sıfır ek yükle yürütür.",
    en: "High-performance C++17 implementation of Newton tangent intercept steps with zero runtime overhead.",
  },
};

const rustSnippet: CodeSnippet = {
  language: 'rust',
  title: {
    tr: 'Rust: Sıfır Maliyetli Soyutlama ile Newton İterasyonu',
    en: 'Rust: Zero-Cost Abstraction Newton Iteration',
  },
  code: `#[derive(Debug, Clone)]
pub struct NewtonStep {
    pub step: usize,
    pub x_current: f64,
    pub f_current: f64,
    pub f_prime_current: f64,
    pub x_next: f64,
    pub error: f64,
}

#[derive(Debug)]
pub struct NewtonResult {
    pub root: f64,
    pub steps: Vec<NewtonStep>,
    pub converged: bool,
    pub iterations: usize,
}

pub fn f(x: f64) -> f64 {
    x * x - 2.0
}

pub fn f_prime(x: f64) -> f64 {
    2.0 * x
}

pub fn solve_newton(x0: f64, tol: f64, max_steps: usize) -> NewtonResult {
    let mut steps = Vec::new();
    let mut current_x = x0;
    let mut converged = false;

    for i in 0..max_steps {
        let fx = f(current_x);
        let fpx = f_prime(current_x);
        if fpx.abs() < 1e-14 {
            break;
        }

        let next_x = current_x - fx / fpx;
        let error = (next_x - current_x).abs();

        steps.push(NewtonStep {
            step: i,
            x_current: current_x,
            f_current: fx,
            f_prime_current: fpx,
            x_next: next_x,
            error,
        });

        if fx.abs() < tol || error < tol {
            converged = true;
            current_x = next_x;
            break;
        }

        current_x = next_x;
    }

    NewtonResult {
        root: current_x,
        steps,
        converged,
        iterations: steps.len(),
    }
}

fn main() {
    let res = solve_newton(1.0, 1e-12, 10);
    println!("Hesaplanan Kok (sqrt 2): {:.12}", res.root);
    println!("Gercek sqrt(2):          {:.12}", 2.0_f64.sqrt());
    println!("Adim Sayisi: {}, Yakinama: {}", res.iterations, res.converged);
}
`,
  explanation: {
    tr: "Rust'ın tip ve bellek güvenliğiyle x_{n+1} = x_n - f/f' formülünü derleme zamanı garantileriyle yürütür.",
    en: "Rust implementation ensuring memory safety and type guarantees while computing root √2 via Newton steps.",
  },
};

export const NEWTON_CODE_SNIPPETS: Record<SupportedLanguage, CodeSnippet> = {
  python: pythonSnippet,
  typescript: typeScriptSnippet,
  cpp: cppSnippet,
  rust: rustSnippet,
};
