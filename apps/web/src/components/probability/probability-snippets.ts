/**
 * Polyglot code implementations for Thomas' Calculus 13e Section 8.9: Probability
 * Developer: Kenan AY
 */

export interface PolyglotSnippet {
  language: string;
  filename: string;
  explanationTr: string;
  explanationEn: string;
  code: string;
}

export const PROBABILITY_SNIPPETS: Record<string, PolyglotSnippet> = {
  python: {
    language: 'Python',
    filename: 'probability_density.py',
    explanationTr:
      'Python ile sürekli olasılık yoğunluk fonksiyonları (PDF), kümülatif dağılım (CDF), beklenen değer ve varyans hesabı.',
    explanationEn:
      'Continuous probability density (PDF), cumulative distribution (CDF), expected value, and variance in Python.',
    code: `"""
Thomas' Calculus 13e - Section 8.9: Probability
Geliştirici / Developer: Kenan AY

Golden Cases:
  1. Exponential (c = 0.5): mu = 2.0, P(0 <= X <= 2) = 1 - e^(-1) ~ 0.632121
  2. Uniform on [0, 4]: mu = 2.0, Var = 4/3 ~ 1.333333, P(1 <= X <= 3) = 0.5
"""

import math

def exponential_cdf(c: float, x: float) -> float:
    return 1.0 - math.exp(-c * x) if x > 0 else 0.0

def exponential_prob(c: float, a: float, b: float) -> tuple[float, float, float]:
    """Returns (prob, mean, variance) for Exponential(c)."""
    prob = exponential_cdf(c, b) - exponential_cdf(c, a)
    mean = 1.0 / c
    var = 1.0 / (c * c)
    return prob, mean, var

def uniform_cdf(B: float, x: float) -> float:
    if x <= 0: return 0.0
    if x >= B: return 1.0
    return x / B

def uniform_prob(B: float, a: float, b: float) -> tuple[float, float, float]:
    """Returns (prob, mean, variance) for Uniform on [0, B]."""
    prob = uniform_cdf(B, b) - uniform_cdf(B, a)
    mean = B / 2.0
    var = (B * B) / 12.0
    return prob, mean, var

if __name__ == "__main__":
    # Case 1: Exponential(c = 0.5) on [0, 2]
    p_exp, mu_exp, var_exp = exponential_prob(0.5, 0.0, 2.0)
    print(f"Exponential(0.5) [0, 2]: P={p_exp:.6f}, E[X]={mu_exp:.2f}, Var={var_exp:.2f}")

    # Case 2: Uniform on [0, 4] on [1, 3]
    p_uni, mu_uni, var_uni = uniform_prob(4.0, 1.0, 3.0)
    print(f"Uniform[0, 4] [1, 3]: P={p_uni:.6f}, E[X]={mu_uni:.2f}, Var={var_uni:.6f}")
`
  },
  typescript: {
    language: 'TypeScript',
    filename: 'probability-density.ts',
    explanationTr:
      'TypeScript tip güvenli arayüzlerle analitik CDF, aralık olasılığı, ortalama ve varyans motoru.',
    explanationEn:
      'Type-safe evaluation of continuous probability density and cumulative distribution in TypeScript.',
    code: `/**
 * Thomas' Calculus 13e - Section 8.9: Probability
 * Geliştirici / Developer: Kenan AY
 *
 * Golden Cases:
 *   1. Exponential (c = 0.5): mu = 2.0, P(0 <= X <= 2) = 1 - e^(-1) ~ 0.632121
 *   2. Uniform on [0, 4]: mu = 2.0, Var = 4/3 ~ 1.333333, P(1 <= X <= 3) = 0.5
 */

export interface ProbabilityResult {
  intervalProbability: number;
  mean: number;
  variance: number;
  standardDeviation: number;
}

export function exponentialProb(c: number, a: number, b: number): ProbabilityResult {
  const cdf = (x: number) => (x <= 0 ? 0 : 1 - Math.exp(-c * x));
  const intervalProbability = Math.max(0, cdf(b) - cdf(a));
  const mean = 1.0 / c;
  const variance = 1.0 / (c * c);
  return { intervalProbability, mean, variance, standardDeviation: Math.sqrt(variance) };
}

export function uniformProb(B: number, a: number, b: number): ProbabilityResult {
  const cdf = (x: number) => (x <= 0 ? 0 : x >= B ? 1.0 : x / B);
  const intervalProbability = Math.max(0, cdf(b) - cdf(a));
  const mean = B / 2.0;
  const variance = (B * B) / 12.0;
  return { intervalProbability, mean, variance, standardDeviation: Math.sqrt(variance) };
}

const resExp = exponentialProb(0.5, 0.0, 2.0);
console.log(\`Exponential(0.5) [0, 2]: P=\${resExp.intervalProbability.toFixed(6)}, mu=\${resExp.mean.toFixed(2)}\`);

const resUni = uniformProb(4.0, 1.0, 3.0);
console.log(\`Uniform[0, 4] [1, 3]: P=\${resUni.intervalProbability.toFixed(6)}, Var=\${resUni.variance.toFixed(6)}\`);
`
  },
  cpp: {
    language: 'C++17',
    filename: 'probability_density.cpp',
    explanationTr:
      'C++17 yüksek performanslı matematiksel fonksiyonlarla sürekli olasılık ve varyans hesabı.',
    explanationEn:
      'High-performance C++17 implementation for continuous probability density and moments.',
    code: `// Thomas' Calculus 13e - Section 8.9: Probability
// Geliştirici / Developer: Kenan AY
// Golden Cases:
//   1. Exponential (c = 0.5): mu = 2.0, P(0 <= X <= 2) = 1 - e^(-1) ~ 0.632121
//   2. Uniform on [0, 4]: mu = 2.0, Var = 4/3 ~ 1.333333, P(1 <= X <= 3) = 0.5

#include <iostream>
#include <cmath>
#include <iomanip>

struct ProbResult {
    double prob;
    double mean;
    double variance;
};

ProbResult exponential_prob(double c, double a, double b) {
    auto cdf = [c](double x) { return x <= 0.0 ? 0.0 : 1.0 - std::exp(-c * x); };
    double p = cdf(b) - cdf(a);
    double mu = 1.0 / c;
    double var = 1.0 / (c * c);
    return { p, mu, var };
}

ProbResult uniform_prob(double B, double a, double b) {
    auto cdf = [B](double x) {
        if (x <= 0.0) return 0.0;
        if (x >= B) return 1.0;
        return x / B;
    };
    double p = cdf(b) - cdf(a);
    double mu = B / 2.0;
    double var = (B * B) / 12.0;
    return { p, mu, var };
}

int main() {
    std::cout << std::fixed << std::setprecision(6);
    auto e = exponential_prob(0.5, 0.0, 2.0);
    std::cout << "Exponential(0.5) [0, 2]: P = " << e.prob << ", mu = " << e.mean << std::endl;

    auto u = uniform_prob(4.0, 1.0, 3.0);
    std::cout << "Uniform[0, 4] [1, 3]: P = " << u.prob << ", Var = " << u.variance << std::endl;
    return 0;
}
`
  },
  rust: {
    language: 'Rust',
    filename: 'probability_density.rs',
    explanationTr:
      'Rust ile sıfır maliyetli soyutlamalarla sürekli rastgele değişken yoğunlukları ve olasılık integralleri.',
    explanationEn:
      'Zero-cost abstractions in Rust for continuous random variable densities and probability integrals.',
    code: `// Thomas' Calculus 13e - Section 8.9: Probability
// Geliştirici / Developer: Kenan AY
// Golden Cases:
//   1. Exponential (c = 0.5): mu = 2.0, P(0 <= X <= 2) = 1 - e^(-1) ~ 0.632121
//   2. Uniform on [0, 4]: mu = 2.0, Var = 4/3 ~ 1.333333, P(1 <= X <= 3) = 0.5

pub struct ProbResult {
    pub prob: f64,
    pub mean: f64,
    pub variance: f64,
}

pub fn exponential_prob(c: f64, a: f64, b: f64) -> ProbResult {
    let cdf = |x: f64| if x <= 0.0 { 0.0 } else { 1.0 - (-c * x).exp() };
    let prob = (cdf(b) - cdf(a)).max(0.0);
    let mean = 1.0 / c;
    let variance = 1.0 / (c * c);
    ProbResult { prob, mean, variance }
}

pub fn uniform_prob(b_val: f64, a: f64, b: f64) -> ProbResult {
    let cdf = |x: f64| {
        if x <= 0.0 { 0.0 }
        else if x >= b_val { 1.0 }
        else { x / b_val }
    };
    let prob = (cdf(b) - cdf(a)).max(0.0);
    let mean = b_val / 2.0;
    let variance = (b_val * b_val) / 12.0;
    ProbResult { prob, mean, variance }
}

fn main() {
    let e = exponential_prob(0.5, 0.0, 2.0);
    println!("Exponential(0.5) [0, 2]: P = {:.6}, mu = {:.2}", e.prob, e.mean);

    let u = uniform_prob(4.0, 1.0, 3.0);
    println!("Uniform[0, 4] [1, 3]: P = {:.6}, Var = {:.6}", u.prob, u.variance);
}
`
  }
};
