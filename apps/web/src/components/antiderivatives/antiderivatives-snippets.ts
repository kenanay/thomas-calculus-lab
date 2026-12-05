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
    tr: 'Python: Başlangıç Değer Problemi (IVP) ve Sayısal Doğrulama',
    en: 'Python: Initial Value Problem (IVP) & Numerical Integration',
  },
  code: `from dataclasses import dataclass
from typing import Tuple

@dataclass
class IVPResult:
    c_constant: float
    analytical_y_at_target: float
    numerical_y_at_target: float
    error: float

def f(x: float) -> float:
    """Türev fonksiyonu f(x) = 3x^2 - 4x + 1"""
    return 3.0 * x * x - 4.0 * x + 1.0

def base_antiderivative(x: float) -> float:
    """Temel ilkel fonksiyon F(x) = x^3 - 2x^2 + x (C = 0)"""
    return x**3 - 2.0 * x**2 + x

def solve_ivp(x0: float = 1.0, y0: float = 3.0, target_x: float = 2.0, n_steps: int = 1000) -> IVPResult:
    # 1. Analitik C sabiti çözümü: C = y0 - F(x0)
    c = y0 - base_antiderivative(x0)
    analytical_y = base_antiderivative(target_x) + c

    # 2. Sayısal Yamuk (Trapezoidal) integrali ile doğrulama
    # y(target_x) = y0 + \int_{x0}^{target_x} f(t) dt
    h = (target_x - x0) / n_steps
    accumulated_integral = 0.5 * (f(x0) + f(target_x))
    for i in range(1, n_steps):
        t = x0 + i * h
        accumulated_integral += f(t)
    accumulated_integral *= h

    numerical_y = y0 + accumulated_integral
    err = abs(numerical_y - analytical_y)

    return IVPResult(
        c_constant=c,
        analytical_y_at_target=analytical_y,
        numerical_y_at_target=numerical_y,
        error=err
    )

if __name__ == "__main__":
    res = solve_ivp(x0=1.0, y0=3.0, target_x=2.0)
    print(f"Sabit C:                  {res.c_constant:.6f}")
    print(f"Analitik y(2.0):          {res.analytical_y_at_target:.6f}")
    print(f"Sayısal Entegral y(2.0):  {res.numerical_y_at_target:.6f}")
    print(f"Hata:                     {res.error:.2e}")
`,
  explanation: {
    tr: "Analitik ters türev formülüyle C = y0 - F(x0) sabitini hesaplar ve yamuk kuralı integraliyle y(2.0)=5.0 olduğunu kanıtlar.",
    en: "Computes integration constant C = y0 - F(x0) analytically and confirms y(2.0)=5.0 via trapezoidal numerical quadrature.",
  },
};

const typescriptSnippet: CodeSnippet = {
  language: 'typescript',
  title: {
    tr: 'TypeScript: Tip Güvenli IVP Çözücü ve Riemann Entegratörü',
    en: 'TypeScript: Type-Safe IVP Solver & Numerical Integrator',
  },
  code: `export interface IVPResult {
  readonly cConstant: number;
  readonly analyticalY: number;
  readonly numericalY: number;
  readonly error: number;
}

export function f(x: number): number {
  return 3 * x * x - 4 * x + 1;
}

export function baseAntiderivative(x: number): number {
  return x * x * x - 2 * x * x + x;
}

export function solveIVP(
  x0 = 1.0,
  y0 = 3.0,
  targetX = 2.0,
  nSteps = 1000
): IVPResult {
  // C = y0 - F(x0)
  const cConstant = y0 - baseAntiderivative(x0);
  const analyticalY = baseAntiderivative(targetX) + cConstant;

  // Trapezoidal numerical integration
  const h = (targetX - x0) / nSteps;
  let integralSum = 0.5 * (f(x0) + f(targetX));
  for (let i = 1; i < nSteps; i++) {
    const t = x0 + i * h;
    integralSum += f(t);
  }
  const numericalY = y0 + integralSum * h;
  const error = Math.abs(numericalY - analyticalY);

  return {
    cConstant,
    analyticalY,
    numericalY,
    error,
  };
}
`,
  explanation: {
    tr: "Saf TypeScript fonksiyonlarıyla C = 3 sabitini ve y(2) = 5.0 analitik sonucunu yamuk toplamıyla doğrular.",
    en: "Pure TypeScript implementation computing C = 3 and verifying y(2) = 5.0 through trapezoidal summation.",
  },
};

const cppSnippet: CodeSnippet = {
  language: 'cpp',
  title: {
    tr: 'C++17: Yüksek Başarımlı IVP ve Yamuk Entegrasyon Şablonu',
    en: 'C++17: High-Performance IVP & Numerical Quadrature',
  },
  code: `#include <iostream>
#include <cmath>
#include <iomanip>

struct IVPResult {
    double c_constant;
    double analytical_y;
    double numerical_y;
    double error;
};

inline double f(double x) {
    return 3.0 * x * x - 4.0 * x + 1.0;
}

inline double base_antiderivative(double x) {
    return x * x * x - 2.0 * x * x + x;
}

IVPResult solve_ivp(double x0 = 1.0, double y0 = 3.0, double target_x = 2.0, int n_steps = 1000) {
    double c = y0 - base_antiderivative(x0);
    double analytical_y = base_antiderivative(target_x) + c;

    double h = (target_x - x0) / n_steps;
    double sum = 0.5 * (f(x0) + f(target_x));
    for (int i = 1; i < n_steps; ++i) {
        double t = x0 + i * h;
        sum += f(t);
    }
    double numerical_y = y0 + sum * h;
    double error = std::abs(numerical_y - analytical_y);

    return {c, analytical_y, numerical_y, error};
}

int main() {
    IVPResult res = solve_ivp();
    std::cout << std::fixed << std::setprecision(6);
    std::cout << "Sabit C:         " << res.c_constant << "\\n";
    std::cout << "Analitik y(2):   " << res.analytical_y << "\\n";
    std::cout << "Sayisal y(2):    " << res.numerical_y << "\\n";
    std::cout << "Hata:            " << std::scientific << res.error << "\\n";
    return 0;
}
`,
  explanation: {
    tr: "Modern C++17 inline fonksiyonları ve IEEE-754 çift duyarlılıkla C sabitini çözer ve sayısal integrali hesaplar.",
    en: "Modern C++17 inline functions computing the integration constant and numerical quadrature in double precision.",
  },
};

const rustSnippet: CodeSnippet = {
  language: 'rust',
  title: {
    tr: 'Rust: Sıfır Maliyetli IVP Ters Türev Çözücüsü',
    en: 'Rust: Zero-Cost Abstraction IVP Antiderivative Solver',
  },
  code: `#[derive(Debug, Clone)]
pub struct IVPResult {
    pub c_constant: f64,
    pub analytical_y: f64,
    pub numerical_y: f64,
    pub error: f64,
}

#[inline]
pub fn f(x: f64) -> f64 {
    3.0 * x * x - 4.0 * x + 1.0
}

#[inline]
pub fn base_antiderivative(x: f64) -> f64 {
    x * x * x - 2.0 * x * x + x
}

pub fn solve_ivp(x0: f64, y0: f64, target_x: f64, n_steps: usize) -> IVPResult {
    let c = y0 - base_antiderivative(x0);
    let analytical_y = base_antiderivative(target_x) + c;

    let h = (target_x - x0) / (n_steps as f64);
    let mut sum = 0.5 * (f(x0) + f(target_x));
    for i in 1..n_steps {
        let t = x0 + (i as f64) * h;
        sum += f(t);
    }
    let numerical_y = y0 + sum * h;
    let error = (numerical_y - analytical_y).abs();

    IVPResult {
        c_constant: c,
        analytical_y,
        numerical_y,
        error,
    }
}

fn main() {
    let res = solve_ivp(1.0, 3.0, 2.0, 1000);
    println!("Sabit C:         {:.6}", res.c_constant);
    println!("Analitik y(2):   {:.6}", res.analytical_y);
    println!("Sayisal y(2):    {:.6}", res.numerical_y);
    println!("Hata:            {:.2e}", res.error);
}
`,
  explanation: {
    tr: "Rust bellek güvenliği ve sıfır maliyetli soyutlama ile analitik C sabiti ve sayısal integrali hatasız hesaplar.",
    en: "Memory-safe Rust implementation resolving constant C and validating with trapezoidal integration.",
  },
};

export const ANTIDERIVATIVE_SNIPPETS: Record<SupportedLanguage, CodeSnippet> = {
  python: pythonSnippet,
  typescript: typescriptSnippet,
  cpp: cppSnippet,
  rust: rustSnippet,
};
