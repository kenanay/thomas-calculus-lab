/**
 * Thomas' Calculus 13e Section 7.4 - Relative Rates of Growth
 * Polyglot code benchmarks in Python, TypeScript, C++17, and Rust.
 *
 * All implementations evaluate identical cases:
 * 1. Exponential Dominance: e^10 vs 10^3 -> ratio ~ 22.0265
 * 2. Logarithmic Slowness: ln(100) vs sqrt(100) -> ratio ~ 0.4605
 * 3. Same Rate of Growth: sqrt(50^2 + 5) vs 50 -> ratio ~ 1.0010
 * 4. AI Transformer Scaling: Attention N=2048, d=64 -> memory ratio = 32.0
 *
 * Developer: Kenan AY
 */

export interface CodeSnippet {
  readonly language: 'python' | 'typescript' | 'cpp' | 'rust';
  readonly label: string;
  readonly filename: string;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
  readonly code: string;
}

export const GROWTH_SNIPPETS: Record<'python' | 'typescript' | 'cpp' | 'rust', CodeSnippet> = {
  python: {
    language: 'python',
    label: 'Python',
    filename: 'growth_rates.py',
    descriptionTr: 'Python 3 ile bağıl büyüme oranları, L\'Hôpital limiti ve Transformer O(N²) karmaşıklığı.',
    descriptionEn: 'Python 3 evaluation of relative growth rates, L\'Hôpital limits, and Transformer O(N²) complexity.',
    code: `"""
Thomas' Calculus 13e Section 7.4 - Relative Rates of Growth
Golden Case:
1. e^10 vs 10^3 -> ratio ~ 22.0265 (e^x dominates x^3)
2. ln(100) vs sqrt(100) -> ratio ~ 0.4605 (ln x is slower than sqrt(x))
3. sqrt(50^2 + 5) vs 50 -> ratio ~ 1.0010 (same rate of growth)
4. AI Transformer: N=2048, d=64 -> standard/linear ratio = 32.0

Developer: Kenan AY
"""

import math

def exponential_vs_poly(x: float = 10.0, k: float = 3.0) -> tuple[float, float, float]:
    f_val = math.exp(x)
    g_val = math.pow(x, k)
    ratio = f_val / g_val
    return f_val, g_val, ratio

def log_vs_power(x: float = 100.0, a: float = 0.5) -> tuple[float, float, float]:
    f_val = math.log(x)
    g_val = math.pow(x, a)
    ratio = f_val / g_val
    return f_val, g_val, ratio

def same_rate_growth(x: float = 50.0, c: float = 5.0) -> tuple[float, float, float]:
    f_val = math.sqrt(x * x + c)
    g_val = x
    ratio = f_val / g_val
    return f_val, g_val, ratio

def transformer_attention_scaling(n: int = 2048, d: int = 64) -> tuple[int, int, float]:
    std_flops = 2 * n * n * d
    linear_flops = 2 * n * d * d
    ratio = float(n) / float(d)
    return std_flops, linear_flops, ratio

if __name__ == "__main__":
    f1, g1, r1 = exponential_vs_poly(10.0, 3.0)
    f2, g2, r2 = log_vs_power(100.0, 0.5)
    f3, g3, r3 = same_rate_growth(50.0, 5.0)
    std_flops, lin_flops, mem_ratio = transformer_attention_scaling(2048, 64)

    print("--- Thomas 7.4 Relative Rates of Growth ---")
    print(f"e^10 vs 10^3: e^10={f1:.4f}, 10^3={g1:.0f}, Ratio={r1:.4f}")
    print(f"ln(100) vs sqrt(100): ln={f2:.4f}, sqrt={g2:.1f}, Ratio={r2:.4f}")
    print(f"sqrt(50^2+5) vs 50: f={f3:.4f}, g={g3:.1f}, Ratio={r3:.4f} -> Limit: 1.0")
    print(f"Transformer N=2048: Standard={std_flops:,} FLOPs, Linear={lin_flops:,} FLOPs, Ratio={mem_ratio:.1f}x")
`
  },
  typescript: {
    language: 'typescript',
    label: 'TypeScript',
    filename: 'growth-rates.ts',
    descriptionTr: 'TypeScript ile bağıl büyüme fonksiyonları, Big-O / Little-o karşılaştırması ve AI dikkat ölçeklemesi.',
    descriptionEn: 'TypeScript pure implementation of growth comparisons, Big-O / Little-o relations, and AI attention scaling.',
    code: `// Thomas' Calculus 13e Section 7.4 - Relative Rates of Growth
// Developer: Kenan AY

export function evaluateExponentialDominance(x = 10, k = 3) {
  const fVal = Math.exp(x);
  const gVal = Math.pow(x, k);
  const ratio = fVal / gVal;
  return { fVal, gVal, ratio };
}

export function evaluateLogarithmicSlowness(x = 100, a = 0.5) {
  const fVal = Math.log(x);
  const gVal = Math.pow(x, a);
  const ratio = fVal / gVal;
  return { fVal, gVal, ratio };
}

export function evaluateSameRate(x = 50, c = 5) {
  const fVal = Math.sqrt(x * x + c);
  const gVal = x;
  const ratio = fVal / gVal;
  return { fVal, gVal, ratio };
}

export function evaluateAttentionComplexity(n = 2048, d = 64) {
  const stdFlops = 2 * n * n * d;
  const linFlops = 2 * n * d * d;
  const memoryRatio = n / d;
  return { stdFlops, linFlops, memoryRatio };
}

const r1 = evaluateExponentialDominance();
const r2 = evaluateLogarithmicSlowness();
const r3 = evaluateSameRate();
const r4 = evaluateAttentionComplexity();

console.log(\`e^10/10^3 = \${r1.ratio.toFixed(4)}\`);
console.log(\`ln(100)/sqrt(100) = \${r2.ratio.toFixed(4)}\`);
console.log(\`sqrt(50^2+5)/50 = \${r3.ratio.toFixed(4)}\`);
console.log(\`Attention scaling ratio = \${r4.memoryRatio.toFixed(1)}x\`);
`
  },
  cpp: {
    language: 'cpp',
    label: 'C++17',
    filename: 'growth_rates.cpp',
    descriptionTr: 'Modern C++17 <cmath> ile bağıl büyüme oranları ve L\'Hôpital analizi.',
    descriptionEn: 'Modern C++17 std::exp, std::log relative growth rates and L\'Hôpital verification.',
    code: `// Thomas' Calculus 13e Section 7.4 - Relative Rates of Growth
// Developer: Kenan AY

#include <iostream>
#include <iomanip>
#include <cmath>

struct GrowthResult {
    double fVal;
    double gVal;
    double ratio;
};

GrowthResult compareExpPoly(double x = 10.0, double k = 3.0) {
    double f = std::exp(x);
    double g = std::pow(x, k);
    return {f, g, f / g};
}

GrowthResult compareLogPower(double x = 100.0, double a = 0.5) {
    double f = std::log(x);
    double g = std::pow(x, a);
    return {f, g, f / g};
}

GrowthResult compareSameRate(double x = 50.0, double c = 5.0) {
    double f = std::sqrt(x * x + c);
    double g = x;
    return {f, g, f / g};
}

int main() {
    auto expRes = compareExpPoly(10.0, 3.0);
    auto logRes = compareLogPower(100.0, 0.5);
    auto sameRes = compareSameRate(50.0, 5.0);

    std::cout << std::fixed << std::setprecision(4);
    std::cout << "--- Thomas 7.4 Relative Rates of Growth (C++17) ---" << std::endl;
    std::cout << "e^10 / 10^3 = " << expRes.ratio << " (Dominance)" << std::endl;
    std::cout << "ln(100) / sqrt(100) = " << logRes.ratio << " (Slowness)" << std::endl;
    std::cout << "sqrt(50^2+5) / 50 = " << sameRes.ratio << " (Same rate -> 1.0)" << std::endl;

    long long n = 2048;
    long long d = 64;
    long long std_flops = 2 * n * n * d;
    long long lin_flops = 2 * n * d * d;
    double ratio = static_cast<double>(n) / d;

    std::cout << "Attention Scaling (N=2048, d=64): Std=" << std_flops
              << ", Lin=" << lin_flops << ", Ratio=" << ratio << "x" << std::endl;

    return 0;
}
`
  },
  rust: {
    language: 'rust',
    label: 'Rust',
    filename: 'growth_rates.rs',
    descriptionTr: 'Rust sıfır maliyetli soyutlama ile bağıl büyüme limitleri ve Transformer bellek oranı.',
    descriptionEn: 'Zero-cost Rust implementation of relative growth limits and Transformer memory scaling.',
    code: `// Thomas' Calculus 13e Section 7.4 - Relative Rates of Growth
// Developer: Kenan AY

pub struct GrowthMetrics {
    pub f_val: f64,
    pub g_val: f64,
    pub ratio: f64,
}

pub fn exp_vs_poly(x: f64, k: f64) -> GrowthMetrics {
    let f_val = x.exp();
    let g_val = x.powf(k);
    let ratio = f_val / g_val;
    GrowthMetrics { f_val, g_val, ratio }
}

pub fn log_vs_power(x: f64, a: f64) -> GrowthMetrics {
    let f_val = x.ln();
    let g_val = x.powf(a);
    let ratio = f_val / g_val;
    GrowthMetrics { f_val, g_val, ratio }
}

pub fn same_rate(x: f64, c: f64) -> GrowthMetrics {
    let f_val = (x * x + c).sqrt();
    let g_val = x;
    let ratio = f_val / g_val;
    GrowthMetrics { f_val, g_val, ratio }
}

pub fn attention_complexity(n: u64, d: u64) -> (u64, u64, f64) {
    let std_flops = 2 * n * n * d;
    let lin_flops = 2 * n * d * d;
    let ratio = n as f64 / d as f64;
    (std_flops, lin_flops, ratio)
}

fn main() {
    let m1 = exp_vs_poly(10.0, 3.0);
    let m2 = log_vs_power(100.0, 0.5);
    let m3 = same_rate(50.0, 5.0);
    let (std_f, lin_f, mem_r) = attention_complexity(2048, 64);

    println!("--- Thomas 7.4 Relative Rates of Growth (Rust) ---");
    println!("e^10 / 10^3 = {:.4}", m1.ratio);
    println!("ln(100) / sqrt(100) = {:.4}", m2.ratio);
    println!("sqrt(50^2+5) / 50 = {:.4}", m3.ratio);
    println!("Attention FLOPs (N=2048): Std={}, Lin={}, Ratio={:.1}x", std_f, lin_f, mem_r);
}
`
  }
};
