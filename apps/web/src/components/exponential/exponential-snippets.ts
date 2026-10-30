export type CodeLanguage = 'python' | 'c' | 'cpp' | 'rust' | 'typescript';

export type CodeSnippet = Readonly<{
  language: CodeLanguage;
  label: string;
  compiler: string;
  code: string;
}>;

export const EXPONENTIAL_SNIPPETS: Readonly<Record<CodeLanguage, CodeSnippet>> = {
  python: {
    language: 'python',
    label: 'Python 3.11',
    compiler: 'CPython 3.11.8',
    code: `import math

def evaluate_exponential(base: float, x: float) -> float:
    """Computes f(x) = a^x for base a > 0."""
    if base <= 0:
        raise ValueError("Exponential base must be strictly positive.")
    return base ** x

def stable_softmax(logits: list[float], temperature: float = 1.0) -> list[float]:
    """Numerically stable Softmax with temperature scaling.
    Subtracts max(logits) to avoid float overflow: exp(z - max)."""
    if temperature <= 0:
        raise ValueError("Temperature must be positive.")
    scaled = [z / temperature for z in logits]
    m = max(scaled)
    exps = [math.exp(z - m) for z in scaled]
    sum_exps = sum(exps)
    return [e / sum_exps for e in exps]

# Example
print("2^3 =", evaluate_exponential(2.0, 3.0)) # 8.0
print("e^1 =", evaluate_exponential(math.e, 1.0)) # 2.71828...
print("Softmax [2.0, 1.0, 0.1] =", stable_softmax([2.0, 1.0, 0.1]))
`
  },
  c: {
    language: 'c',
    label: 'C11',
    compiler: 'GCC 13.2 / Clang 17',
    code: `#include <stdio.h>
#include <math.h>

double evaluate_exponential(double base, double x) {
    return pow(base, x);
}

void stable_softmax(const double *logits, int n, double temp, double *probs) {
    double max_logit = logits[0] / temp;
    for (int i = 1; i < n; i++) {
        double val = logits[i] / temp;
        if (val > max_logit) max_logit = val;
    }
    double sum = 0.0;
    for (int i = 0; i < n; i++) {
        probs[i] = exp((logits[i] / temp) - max_logit);
        sum += probs[i];
    }
    for (int i = 0; i < n; i++) {
        probs[i] /= sum;
    }
}

int main(void) {
    printf("2^3 = %.1f\\n", evaluate_exponential(2.0, 3.0));
    double logits[3] = {2.0, 1.0, 0.1};
    double probs[3];
    stable_softmax(logits, 3, 1.0, probs);
    printf("P[0] = %.4f, P[1] = %.4f, P[2] = %.4f\\n", probs[0], probs[1], probs[2]);
    return 0;
}
`
  },
  cpp: {
    language: 'cpp',
    label: 'C++20',
    compiler: 'Clang 17 / GCC 13.2',
    code: `#include <iostream>
#include <vector>
#include <cmath>
#include <numeric>
#include <algorithm>

double evaluate_exponential(double base, double x) {
    return std::pow(base, x);
}

std::vector<double> stable_softmax(const std::vector<double>& logits, double temp = 1.0) {
    std::vector<double> scaled(logits.size());
    for (size_t i = 0; i < logits.size(); ++i) scaled[i] = logits[i] / temp;
    
    double max_val = *std::max_element(scaled.begin(), scaled.end());
    std::vector<double> probs(logits.size());
    double sum = 0.0;
    for (size_t i = 0; i < scaled.size(); ++i) {
        probs[i] = std::exp(scaled[i] - max_val);
        sum += probs[i];
    }
    for (double& p : probs) p /= sum;
    return probs;
}

int main() {
    std::cout << "2^3 = " << evaluate_exponential(2.0, 3.0) << "\\n";
    auto probs = stable_softmax({2.0, 1.0, 0.1});
    std::cout << "P[0]: " << probs[0] << ", P[1]: " << probs[1] << "\\n";
    return 0;
}
`
  },
  rust: {
    language: 'rust',
    label: 'Rust 1.92',
    compiler: 'rustc 1.92.0',
    code: `pub fn evaluate_exponential(base: f64, x: f64) -> f64 {
    base.powf(x)
}

pub fn stable_softmax(logits: &[f64], temperature: f64) -> Vec<f64> {
    assert!(temperature > 0.0, "Temperature must be positive");
    let scaled: Vec<f64> = logits.iter().map(|&z| z / temperature).collect();
    let max_logit = scaled.iter().cloned().fold(f64::NEG_INFINITY, f64::max);
    
    let exps: Vec<f64> = scaled.iter().map(|&z| (z - max_logit).exp()).collect();
    let sum_exps: f64 = exps.iter().sum();
    exps.iter().map(|&e| e / sum_exps).collect()
}

fn main() {
    println!("2^3 = {}", evaluate_exponential(2.0, 3.0));
    let probs = stable_softmax(&[2.0, 1.0, 0.1], 1.0);
    println!("P: {:?}", probs);
}
`
  },
  typescript: {
    language: 'typescript',
    label: 'TypeScript 6.0',
    compiler: 'tsc 6.0 (Strict / ES2023)',
    code: `export function evaluateExponential(base: number, x: number): number {
  if (base <= 0) throw new RangeError("Base must be positive");
  return Math.pow(base, x);
}

export function computeStableSoftmax(logits: readonly number[], temp = 1.0): number[] {
  if (temp <= 0) throw new RangeError("Temperature must be positive");
  const scaled = logits.map((z) => z / temp);
  const maxVal = Math.max(...scaled);
  const exps = scaled.map((z) => Math.exp(z - maxVal));
  const sum = exps.reduce((acc, curr) => acc + curr, 0);
  return exps.map((e) => e / sum);
}

// Example
console.log('2^3 =', evaluateExponential(2, 3)); // 8
console.log('Softmax:', computeStableSoftmax([2, 1, 0.1]));
`
  }
};
