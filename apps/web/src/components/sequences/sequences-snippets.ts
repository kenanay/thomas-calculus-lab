/**
 * Polyglot Code Implementations for Section 10.1: Sequences
 * Evaluates the Canonical Compound Euler Limit Sequence Golden Case (Thomas 10.1 Theorem 5.5):
 *   a_n = (1 + x / n)^n,  x = 1.0,  Limit L = e^1 ≈ 2.7183
 *   At n = 20: a_20 = (1.05)^20 ≈ 2.6533, error |a_20 - e| ≈ 0.0650
 *   For tolerance ε = 0.05: Threshold N(0.05) = 27 (where a_27 ≈ 2.6696, |a_27 - e| ≈ 0.0487 < 0.05)
 *
 * Developer: Kenan AY
 */

export const SEQUENCES_SNIPPETS = {
  python: `"""
Thomas' Calculus 13e - Section 10.1: Sequences
Canonical Case: Compound Euler Limit Sequence & Epsilon-N Threshold (Theorem 5.5)
Developer: Kenan AY
"""
import math

def evaluate_euler_sequence(x: float = 1.0, n_eval: int = 20, epsilon: float = 0.05):
    """
    Evaluates a_n = (1 + x/n)^n and finds the smallest N where |a_n - e^x| < epsilon
    """
    limit_l = math.exp(x)
    a_n = (1.0 + x / n_eval) ** n_eval
    err_n = abs(a_n - limit_l)

    threshold_n = 1
    while threshold_n <= 500:
        term = (1.0 + x / threshold_n) ** threshold_n
        if abs(term - limit_l) < epsilon:
            break
        threshold_n += 1

    a_thresh = (1.0 + x / threshold_n) ** threshold_n
    return a_n, err_n, limit_l, threshold_n, a_thresh

if __name__ == "__main__":
    a20, err20, limit_val, n_thresh, a_thresh = evaluate_euler_sequence()
    print("Euler Sequence Evaluation (x = 1.0, eps = 0.05):")
    print(f"  Term a_20              = {a20:.4f} (expected ~2.6533)")
    print(f"  Error |a_20 - e|       = {err20:.4f} (expected ~0.0650)")
    print(f"  Exact Limit L = e^1    = {limit_val:.4f} (expected ~2.7183)")
    print(f"  Threshold Index N(0.05)= {n_thresh} (a_27 = {a_thresh:.4f})")
`,

  typescript: `/**
 * Thomas' Calculus 13e - Section 10.1: Sequences
 * Canonical Case: Compound Euler Limit Sequence & Epsilon-N Threshold (Theorem 5.5)
 * Developer: Kenan AY
 */

export interface EulerSequenceSummary {
  a20: number;
  error20: number;
  limitL: number;
  thresholdN: number;
  aThreshold: number;
}

export function evaluateEulerSequence(
  x: number = 1.0,
  nEval: number = 20,
  epsilon: number = 0.05
): EulerSequenceSummary {
  const limitL = Math.exp(x);
  const a20 = Math.pow(1.0 + x / nEval, nEval);
  const error20 = Math.abs(a20 - limitL);

  let thresholdN = 1;
  while (thresholdN <= 500) {
    const term = Math.pow(1.0 + x / thresholdN, thresholdN);
    if (Math.abs(term - limitL) < epsilon) {
      break;
    }
    thresholdN++;
  }

  const aThreshold = Math.pow(1.0 + x / thresholdN, thresholdN);
  return {
    a20: Math.round(a20 * 10000) / 10000,
    error20: Math.round(error20 * 10000) / 10000,
    limitL: Math.round(limitL * 10000) / 10000,
    thresholdN,
    aThreshold: Math.round(aThreshold * 10000) / 10000,
  };
}

const res = evaluateEulerSequence();
console.log(\`Euler Sequence: a_20=\${res.a20} (~2.6533), L=\${res.limitL} (~2.7183), N(0.05)=\${res.thresholdN}\`);
`,

  cpp: `/**
 * Thomas' Calculus 13e - Section 10.1: Sequences
 * Canonical Case: Compound Euler Limit Sequence & Epsilon-N Threshold (Theorem 5.5)
 * Developer: Kenan AY
 */
#include <iostream>
#include <cmath>
#include <iomanip>

struct SequenceSummary {
    double a20;
    double err20;
    double limit_l;
    int threshold_n;
    double a_thresh;
};

SequenceSummary evaluate_euler_sequence(double x = 1.0, int n_eval = 20, double eps = 0.05) {
    double limit_l = std::exp(x);
    double a20 = std::pow(1.0 + x / n_eval, n_eval);
    double err20 = std::abs(a20 - limit_l);

    int threshold_n = 1;
    while (threshold_n <= 500) {
        double term = std::pow(1.0 + x / threshold_n, threshold_n);
        if (std::abs(term - limit_l) < eps) {
            break;
        }
        ++threshold_n;
    }
    double a_thresh = std::pow(1.0 + x / threshold_n, threshold_n);
    return { a20, err20, limit_l, threshold_n, a_thresh };
}

int main() {
    SequenceSummary res = evaluate_euler_sequence();
    std::cout << std::fixed << std::setprecision(4);
    std::cout << "Euler Sequence Evaluation (x = 1.0, eps = 0.05):\\n";
    std::cout << "  Term a_20               = " << res.a20 << " (expected ~2.6533)\\n";
    std::cout << "  Error |a_20 - e|        = " << res.err20 << " (expected ~0.0650)\\n";
    std::cout << "  Exact Limit L = e^1     = " << res.limit_l << " (expected ~2.7183)\\n";
    std::cout << "  Threshold Index N(0.05) = " << res.threshold_n << " (a_27 = " << res.a_thresh << ")\\n";
    return 0;
}
`,

  rust: `/**
 * Thomas' Calculus 13e - Section 10.1: Sequences
 * Canonical Case: Compound Euler Limit Sequence & Epsilon-N Threshold (Theorem 5.5)
 * Developer: Kenan AY
 */

pub struct SequenceSummary {
    pub a20: f64,
    pub err20: f64,
    pub limit_l: f64,
    pub threshold_n: usize,
    pub a_thresh: f64,
}

pub fn evaluate_euler_sequence(x: f64, n_eval: usize, eps: f64) -> SequenceSummary {
    let limit_l = x.exp();
    let a20 = (1.0 + x / (n_eval as f64)).powi(n_eval as i32);
    let err20 = (a20 - limit_l).abs();

    let mut threshold_n: usize = 1;
    while threshold_n <= 500 {
        let term = (1.0 + x / (threshold_n as f64)).powi(threshold_n as i32);
        if (term - limit_l).abs() < eps {
            break;
        }
        threshold_n += 1;
    }
    let a_thresh = (1.0 + x / (threshold_n as f64)).powi(threshold_n as i32);

    SequenceSummary {
        a20,
        err20,
        limit_l,
        threshold_n,
        a_thresh,
    }
}

fn main() {
    let res = evaluate_euler_sequence(1.0, 20, 0.05);
    println!("Euler Sequence Evaluation (x = 1.0, eps = 0.05):");
    println!("  Term a_20               = {:.4} (expected ~2.6533)", res.a20);
    println!("  Error |a_20 - e|        = {:.4} (expected ~0.0650)", res.err20);
    println!("  Exact Limit L = e^1     = {:.4} (expected ~2.7183)", res.limit_l);
    println!("  Threshold Index N(0.05) = {} (a_27 = {:.4})", res.threshold_n, res.a_thresh);
}
`,
};

