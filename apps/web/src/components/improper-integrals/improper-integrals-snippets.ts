/**
 * Polyglot code snippets for Thomas 8.8 Improper Integrals
 * Evaluates Type I (Infinite Upper Limit) and Type II (Vertical Asymptote) integrals with limit cutoffs.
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

export const IMPROPER_INTEGRALS_SNIPPETS: Record<string, PolyglotSnippet> = {
  python: {
    language: 'Python',
    filename: 'improper_integrals.py',
    explanationTr:
      'Python ile Tip I (sonsuz sınır) ve Tip II (düşey asimptot tekilliği) has olmayan integrallerin limit ve kesme sınırlarıyla hesaplanması.',
    explanationEn:
      'Type I (infinite limit) and Type II (vertical asymptote) improper integrals evaluated via limit cutoffs in Python.',
    code: `# Thomas' Calculus 13e - Section 8.8: Improper Integrals
# Geliştirici / Developer: Kenan AY
# Golden Cases:
#   Type I:  integral_1^inf (1/x^2) dx = 1.0 (Convergent)
#   Type II: integral_0^1 (1/sqrt(x)) dx = 2.0 (Convergent)
import math

def type1_p_integral(p: float, R: float) -> tuple[float, bool, float | None]:
    converges = p > 1.0
    limit_val = 1.0 / (p - 1.0) if converges else None
    if abs(p - 1.0) < 1e-9:
        val = math.log(R)
    else:
        val = (1.0 - R ** (1.0 - p)) / (p - 1.0)
    return val, converges, limit_val

def type2_singularity(p: float, eps: float) -> tuple[float, bool, float | None]:
    converges = p < 1.0
    limit_val = 1.0 / (1.0 - p) if converges else None
    if abs(p - 1.0) < 1e-9:
        val = -math.log(eps)
    else:
        val = (1.0 - eps ** (1.0 - p)) / (1.0 - p)
    return val, converges, limit_val

if __name__ == "__main__":
    # Type I: p = 2, R = 100
    val1, conv1, lim1 = type1_p_integral(2.0, 100.0)
    print(f"Type I (p=2, R=100): Cutoff={val1:.6f}, Limit={lim1:.6f}, Converges={conv1}")

    # Type II: p = 0.5, eps = 0.0001
    val2, conv2, lim2 = type2_singularity(0.5, 0.0001)
    print(f"Type II (p=0.5, eps=1e-4): Cutoff={val2:.6f}, Limit={lim2:.6f}, Converges={conv2}")
`
  },
  typescript: {
    language: 'TypeScript',
    filename: 'improper-integrals.ts',
    explanationTr:
      'TypeScript tip korumalı fonksiyonlarla Tip I ve Tip II has olmayan integrallerin yakınsaklık analizi.',
    explanationEn:
      'Type-safe evaluation and convergence testing of Type I and Type II improper integrals in TypeScript.',
    code: `/**
 * Thomas' Calculus 13e - Section 8.8: Improper Integrals
 * Geliştirici / Developer: Kenan AY
 * Golden Cases:
 *   Type I:  integral_1^inf (1/x^2) dx = 1.0
 *   Type II: integral_0^1 (1/sqrt(x)) dx = 2.0
 */

export interface ImproperResult {
  cutoffIntegral: number;
  converges: boolean;
  limitValue: number | null;
}

export function type1PIntegral(p: number, R: number): ImproperResult {
  const converges = p > 1.0;
  const limitValue = converges ? 1.0 / (p - 1.0) : null;
  const cutoffIntegral = Math.abs(p - 1.0) < 1e-9
    ? Math.log(R)
    : (1.0 - Math.pow(R, 1.0 - p)) / (p - 1.0);
  return { cutoffIntegral, converges, limitValue };
}

export function type2Singularity(p: number, eps: number): ImproperResult {
  const converges = p < 1.0;
  const limitValue = converges ? 1.0 / (1.0 - p) : null;
  const cutoffIntegral = Math.abs(p - 1.0) < 1e-9
    ? -Math.log(eps)
    : (1.0 - Math.pow(eps, 1.0 - p)) / (1.0 - p);
  return { cutoffIntegral, converges, limitValue };
}

const t1 = type1PIntegral(2.0, 100.0);
console.log(\`Type I  (p=2, R=100): Cutoff=\${t1.cutoffIntegral.toFixed(6)}, Limit=\${t1.limitValue?.toFixed(6)}\`);

const t2 = type2Singularity(0.5, 0.0001);
console.log(\`Type II (p=0.5, eps=1e-4): Cutoff=\${t2.cutoffIntegral.toFixed(6)}, Limit=\${t2.limitValue?.toFixed(6)}\`);
`
  },
  cpp: {
    language: 'C++17',
    filename: 'improper_integrals.cpp',
    explanationTr:
      'C++17 std::optional ile analitik limit varlığını ve kesme integrallerini modelleyen yüksek başarımlı kod.',
    explanationEn:
      'High-performance C++17 implementation using std::optional to represent analytical improper limits.',
    code: `// Thomas' Calculus 13e - Section 8.8: Improper Integrals
// Geliştirici / Developer: Kenan AY
// Golden Cases:
//   Type I:  integral_1^inf (1/x^2) dx = 1.0
//   Type II: integral_0^1 (1/sqrt(x)) dx = 2.0
#include <iostream>
#include <iomanip>
#include <cmath>
#include <optional>

struct ImproperResult {
    double cutoff_integral;
    bool converges;
    std::optional<double> limit_val;
};

ImproperResult type1_p_integral(double p, double R) {
    bool converges = p > 1.0;
    std::optional<double> limit = converges ? std::make_optional(1.0 / (p - 1.0)) : std::nullopt;
    double val = (std::abs(p - 1.0) < 1e-9)
        ? std::log(R)
        : (1.0 - std::pow(R, 1.0 - p)) / (p - 1.0);
    return {val, converges, limit};
}

ImproperResult type2_singularity(double p, double eps) {
    bool converges = p < 1.0;
    std::optional<double> limit = converges ? std::make_optional(1.0 / (1.0 - p)) : std::nullopt;
    double val = (std::abs(p - 1.0) < 1e-9)
        ? -std::log(eps)
        : (1.0 - std::pow(eps, 1.0 - p)) / (1.0 - p);
    return {val, converges, limit};
}

int main() {
    auto r1 = type1_p_integral(2.0, 100.0);
    std::cout << std::fixed << std::setprecision(6);
    std::cout << "Type I (p=2, R=100): Cutoff=" << r1.cutoff_integral
              << ", Limit=" << (r1.limit_val ? *r1.limit_val : 0.0) << "\\n";

    auto r2 = type2_singularity(0.5, 0.0001);
    std::cout << "Type II (p=0.5, eps=1e-4): Cutoff=" << r2.cutoff_integral
              << ", Limit=" << (r2.limit_val ? *r2.limit_val : 0.0) << "\\n";
    return 0;
}
`
  },
  rust: {
    language: 'Rust',
    filename: 'improper_integrals.rs',
    explanationTr:
      'Rust Option<f64> tipiyle yakınsaklık durumunu ve kesme limitlerini derleme zamanında doğrulayan bellek güvenli kod.',
    explanationEn:
      'Memory-safe Rust implementation using Option<f64> to certify improper integral convergence at compile time.',
    code: `// Thomas' Calculus 13e - Section 8.8: Improper Integrals
// Geliştirici / Developer: Kenan AY
// Golden Cases:
//   Type I:  integral_1^inf (1/x^2) dx = 1.0
//   Type II: integral_0^1 (1/sqrt(x)) dx = 2.0

pub struct ImproperResult {
    pub cutoff_integral: f64,
    pub converges: bool,
    pub limit_val: Option<f64>,
}

pub fn type1_p_integral(p: f64, r: f64) -> ImproperResult {
    let converges = p > 1.0;
    let limit_val = if converges { Some(1.0 / (p - 1.0)) } else { None };
    let cutoff_integral = if (p - 1.0).abs() < 1e-9 {
        r.ln()
    } else {
        (1.0 - r.powf(1.0 - p)) / (p - 1.0)
    };
    ImproperResult { cutoff_integral, converges, limit_val }
}

pub fn type2_singularity(p: f64, eps: f64) -> ImproperResult {
    let converges = p < 1.0;
    let limit_val = if converges { Some(1.0 / (1.0 - p)) } else { None };
    let cutoff_integral = if (p - 1.0).abs() < 1e-9 {
        -eps.ln()
    } else {
        (1.0 - eps.powf(1.0 - p)) / (1.0 - p)
    };
    ImproperResult { cutoff_integral, converges, limit_val }
}

fn main() {
    let r1 = type1_p_integral(2.0, 100.0);
    println!("Type I (p=2, R=100): Cutoff={:.6}, Limit={:.6}", r1.cutoff_integral, r1.limit_val.unwrap_or(0.0));

    let r2 = type2_singularity(0.5, 0.0001);
    println!("Type II (p=0.5, eps=1e-4): Cutoff={:.6}, Limit={:.6}", r2.cutoff_integral, r2.limit_val.unwrap_or(0.0));
}
`
  }
};
