/**
 * Polyglot Code Snippets for Thomas 7.1 - The Logarithm Defined as an Integral (İntegral Olarak Tanımlanan Logaritma)
 *
 * Evaluates the Golden Case (Thomas 7.1 Example 1 & Euler constant e):
 * \ln(x) = \int_1^x \frac{1}{t}\,dt, \quad x > 0
 * \ln(2) = \int_1^2 \frac{1}{t}\,dt \approx 0.69314718056
 * Derivative at x = 2: d/dx ln(x) = 1/x = 0.5
 * Root solving for e: \int_1^e \frac{1}{t}\,dt = 1 => e \approx 2.71828182846
 * Log-Sum-Exp stabilization demo.
 *
 * Developer: Kenan AY
 */

export interface LogarithmCodeSnippet {
  readonly language: 'python' | 'typescript' | 'cpp' | 'rust';
  readonly filename: string;
  readonly code: string;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
}

export const LOGARITHM_SNIPPET_GOLDEN_CASE = {
  modelName: 'log-integral-ln2',
  integrand: 'f(t) = 1/t',
  interval: '[1, 2]',
  exactLn2: Math.LN2,
  derivativeAt2: 0.5,
  eulerE: Math.E,
};

export const LOGARITHM_POLYGLOT_SNIPPETS: Record<
  'python' | 'typescript' | 'cpp' | 'rust',
  LogarithmCodeSnippet
> = {
  python: {
    language: 'python',
    filename: 'logarithm_integral.py',
    descriptionTr:
      'Python 3 ile ln(2) = ∫₁² (1/t) dt integralinin Simpson kuralı ile hesabı, d/dx ln(x) türevi, Newton-Raphson ile e sayısı ve yapay zekâ Log-Sum-Exp kararlılık hilesi.',
    descriptionEn:
      'Python 3 script computing ln(2) = ∫₁² (1/t) dt via Simpson quadrature, derivative d/dx ln(x), root solving for Euler e, and the AI Log-Sum-Exp stabilization trick.',
    code: `"""
Thomas' Calculus 13e Section 7.1 - The Logarithm Defined as an Integral
Golden Case: ln(2) = \int_1^2 (1/t) dt ~ 0.69314718056
Derivative: d/dx ln(x) |_{x=2} = 1/2 = 0.5
Euler constant e: root of ln(x) = 1 => e ~ 2.71828182846

Developer: Kenan AY
"""

import math

def simpson_ln(x: float, n: int = 64) -> float:
    """Computes ln(x) = integral from 1 to x of 1/t dt using Simpson's rule."""
    if x <= 0:
        raise ValueError("Domain error: x must be > 0")
    if abs(x - 1.0) < 1e-15:
        return 0.0
    
    n_steps = n if n % 2 == 0 else n + 1
    dt = (x - 1.0) / n_steps
    total = (1.0 / 1.0) + (1.0 / x)
    
    for i in range(1, n_steps):
        t = 1.0 + i * dt
        weight = 4.0 if i % 2 != 0 else 2.0
        total += weight * (1.0 / t)
        
    return (total * dt) / 3.0

def newton_euler_e(max_steps: int = 5) -> float:
    """Solves ln(x) = 1 using Newton-Raphson: x_{k+1} = x_k * (2 - ln(x_k))."""
    x = 2.0
    for _ in range(max_steps):
        ln_val = math.log(x)
        x = x * (2.0 - ln_val)
    return x

def log_sum_exp(logits: list[float]) -> float:
    """AI Bridge: Stabilized Log-Sum-Exp trick to prevent overflow."""
    max_z = max(logits)
    sum_exp = sum(math.exp(z - max_z) for z in logits)
    return max_z + math.log(sum_exp)

if __name__ == "__main__":
    ln2_approx = simpson_ln(2.0, 64)
    exact_ln2 = math.log(2.0)
    deriv_at_2 = 1.0 / 2.0
    e_approx = newton_euler_e()
    
    logits = [1000.5, 1002.3, 998.1, 1004.8, 1001.2]
    lse = log_sum_exp(logits)

    print("--- Thomas 7.1 The Logarithm Defined as an Integral ---")
    print(f"ln(2) Simpson (N=64): {ln2_approx:.8f}")
    print(f"ln(2) Exact:          {exact_ln2:.8f}")
    print(f"Absolute Error:       {abs(ln2_approx - exact_ln2):.2e}")
    print(f"d/dx ln(x) at x=2:    {deriv_at_2:.6f}")
    print(f"Euler e estimate:     {e_approx:.10f} (Exact: {math.e:.10f})")
    print(f"AI Log-Sum-Exp:       {lse:.6f}")
`
  },
  typescript: {
    language: 'typescript',
    filename: 'logarithm-integral.ts',
    descriptionTr:
      'TypeScript (Node.js/Browser) ile tür güvenli ln(2) integral hesabı, türev analizi, e sayısı Newton-Raphson çözücüsü ve Log-Sum-Exp kararlılık fonksiyonu.',
    descriptionEn:
      'Type-safe TypeScript implementation calculating ln(2) integral, derivative evaluation, Euler e Newton-Raphson root solver, and Log-Sum-Exp stabilizer.',
    code: `/**
 * Thomas' Calculus 13e Section 7.1 - The Logarithm Defined as an Integral
 * Golden Case: ln(2) = \\int_1^2 (1/t) dt ~ 0.69314718056
 *
 * Developer: Kenan AY
 */

export function simpsonLn(x: number, n: number = 64): number {
  if (x <= 0) throw new RangeError('Domain error: x must be > 0');
  if (Math.abs(x - 1.0) < 1e-15) return 0.0;

  const intervals = n % 2 === 0 ? n : n + 1;
  const dt = (x - 1.0) / intervals;
  let sum = (1.0 / 1.0) + (1.0 / x);

  for (let i = 1; i < intervals; i++) {
    const t = 1.0 + i * dt;
    const factor = i % 2 !== 0 ? 4 : 2;
    sum += factor * (1.0 / t);
  }

  return (sum * dt) / 3;
}

export function newtonEulerE(maxSteps: number = 5): number {
  let x = 2.0;
  for (let step = 0; step < maxSteps; step++) {
    const lnVal = Math.log(x);
    x = x * (2.0 - lnVal);
  }
  return x;
}

export function logSumExp(logits: readonly number[]): number {
  const maxZ = Math.max(...logits);
  let sumExp = 0;
  for (const z of logits) {
    sumExp += Math.exp(z - maxZ);
  }
  return maxZ + Math.log(sumExp);
}

// Verification
const approx = simpsonLn(2.0, 64);
const exact = Math.LN2;
const eEst = newtonEulerE();
const logits = [1000.5, 1002.3, 998.1, 1004.8, 1001.2];
const lseVal = logSumExp(logits);

console.log('ln(2) Simpson:', approx.toFixed(8));
console.log('ln(2) Exact:  ', exact.toFixed(8));
console.log('Error:        ', Math.abs(approx - exact).toExponential(2));
console.log('Euler e:      ', eEst.toFixed(10));
console.log('Log-Sum-Exp:  ', lseVal.toFixed(6));
`
  },
  cpp: {
    language: 'cpp',
    filename: 'logarithm_integral.cpp',
    descriptionTr:
      'C++17 standardı ile ln(2) sayısal integrasyonu, 1/x türevi, Newton-Raphson e hesabı ve sayısal taşmayı önleyen log_sum_exp optimizasyonu.',
    descriptionEn:
      'C++17 implementation computing ln(2) via Simpson quadrature, 1/x derivative, Euler e root solver, and overflow-safe log_sum_exp optimization.',
    code: `/**
 * Thomas' Calculus 13e Section 7.1 - The Logarithm Defined as an Integral
 * Golden Case: ln(2) = \\int_1^2 (1/t) dt ~ 0.69314718056
 *
 * Developer: Kenan AY
 */

#include <iostream>
#include <iomanip>
#include <vector>
#include <cmath>
#include <algorithm>
#include <stdexcept>

double simpson_ln(double x, int n = 64) {
    if (x <= 0.0) throw std::domain_error("x must be > 0");
    if (std::abs(x - 1.0) < 1e-15) return 0.0;

    int intervals = (n % 2 == 0) ? n : n + 1;
    double dt = (x - 1.0) / intervals;
    double sum = (1.0 / 1.0) + (1.0 / x);

    for (int i = 1; i < intervals; ++i) {
        double t = 1.0 + i * dt;
        double factor = (i % 2 != 0) ? 4.0 : 2.0;
        sum += factor * (1.0 / t);
    }

    return (sum * dt) / 3.0;
}

double newton_euler_e(int max_steps = 5) {
    double x = 2.0;
    for (int i = 0; i < max_steps; ++i) {
        double ln_val = std::log(x);
        x = x * (2.0 - ln_val);
    }
    return x;
}

double log_sum_exp(const std::vector<double>& logits) {
    if (logits.empty()) return 0.0;
    double max_z = *std::max_element(logits.begin(), logits.end());
    double sum_exp = 0.0;
    for (double z : logits) {
        sum_exp += std::exp(z - max_z);
    }
    return max_z + std::log(sum_exp);
}

int main() {
    double approx = simpson_ln(2.0, 64);
    double exact = std::log(2.0);
    double deriv = 1.0 / 2.0;
    double e_approx = newton_euler_e();
    std::vector<double> logits = {1000.5, 1002.3, 998.1, 1004.8, 1001.2};
    double lse = log_sum_exp(logits);

    std::cout << std::fixed << std::setprecision(8);
    std::cout << "ln(2) Simpson: " << approx << "\\n";
    std::cout << "ln(2) Exact:   " << exact << "\\n";
    std::cout << "d/dx at x=2:   " << deriv << "\\n";
    std::cout << "Euler e:       " << std::setprecision(10) << e_approx << "\\n";
    std::cout << "Log-Sum-Exp:   " << std::setprecision(6) << lse << "\\n";
    return 0;
}
`
  },
  rust: {
    language: 'rust',
    filename: 'logarithm_integral.rs',
    descriptionTr:
      'Rust 2021 edition ile sıfır maliyetli soyutlama, ln(2) integrali, e sayısı kök bulma ve güvenli log_sum_exp hesaplaması.',
    descriptionEn:
      'Rust 2021 edition implementation with zero-cost abstractions computing ln(2) quadrature, Euler e convergence, and robust log_sum_exp stabilization.',
    code: `/**
 * Thomas' Calculus 13e Section 7.1 - The Logarithm Defined as an Integral
 * Golden Case: ln(2) = \\int_1^2 (1/t) dt ~ 0.69314718056
 *
 * Developer: Kenan AY
 */

pub fn simpson_ln(x: f64, n: usize) -> Result<f64, &'static str> {
    if x <= 0.0 {
        return Err("Domain error: x must be > 0");
    }
    if (x - 1.0).abs() < 1e-15 {
        return Ok(0.0);
    }

    let intervals = if n % 2 == 0 { n } else { n + 1 };
    let dt = (x - 1.0) / (intervals as f64);
    let mut sum = (1.0 / 1.0) + (1.0 / x);

    for i in 1..intervals {
        let t = 1.0 + (i as f64) * dt;
        let factor = if i % 2 != 0 { 4.0 } else { 2.0 };
        sum += factor * (1.0 / t);
    }

    Ok((sum * dt) / 3.0)
}

pub fn newton_euler_e(max_steps: usize) -> f64 {
    let mut x = 2.0;
    for _ in 0..max_steps {
        let ln_val = x.ln();
        x *= 2.0 - ln_val;
    }
    x
}

pub fn log_sum_exp(logits: &[f64]) -> f64 {
    if logits.is_empty() {
        return 0.0;
    }
    let max_z = logits.iter().cloned().fold(f64::NEG_INFINITY, f64::max);
    let sum_exp: f64 = logits.iter().map(|&z| (z - max_z).exp()).sum();
    max_z + sum_exp.ln()
}

fn main() {
    let approx = simpson_ln(2.0, 64).expect("Calculation failed");
    let exact = 2.0_f64.ln();
    let deriv = 1.0 / 2.0;
    let e_approx = newton_euler_e(5);
    let logits = [1000.5, 1002.3, 998.1, 1004.8, 1001.2];
    let lse = log_sum_exp(&logits);

    println!("ln(2) Simpson: {:.8}", approx);
    println!("ln(2) Exact:   {:.8}", exact);
    println!("d/dx at x=2:   {:.6}", deriv);
    println!("Euler e:       {:.10}", e_approx);
    println!("Log-Sum-Exp:   {:.6}", lse);
}
`
  }
};
