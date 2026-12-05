/**
 * Thomas' Calculus 13e — Chapter 10.9: Convergence of Taylor Series
 * Polyglot Code Twins (Python, TypeScript, C++, Rust)
 * Computing the Golden Case at x = 1.0, order n = 6:
 * 1) Exponential Remainder Estimation (Theorems 23 & 24, M = e^1 = 2.7183):
 *    -> P_6(1.0) = 2.718056, |R_6| = 0.000226 <= Bound_6 = 0.000539 (M=2.7183)
 * 2) Sine Remainder Estimation (Theorem 24, M = 1.0000):
 *    -> P_6(1.0) = 0.841667, |R_6| = 0.000196 <= Bound_6 = 0.000198 (M=1.0000)
 *
 * @author Kenan AY
 */

export type TaylorConvergenceSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export interface TaylorConvergenceSnippet {
  lang: TaylorConvergenceSnippetLang;
  label: string;
  filename: string;
  code: string;
  expectedOutput: string;
}

const EXPECTED_OUTPUT = `Taylor Remainder exp(1.00) (n=6): P_6 = 2.718056, |R_6| = 0.000226 <= Bound_6 = 0.000539 (M=2.7183)
Taylor Remainder sin(1.00) (n=6): P_6 = 0.841667, |R_6| = 0.000196 <= Bound_6 = 0.000198 (M=1.0000)`;

export const TAYLOR_CONVERGENCE_SNIPPETS: Record<
  TaylorConvergenceSnippetLang,
  TaylorConvergenceSnippet
> = {
  python: {
    lang: 'python',
    label: 'Python 3',
    filename: 'taylor_convergence_solver.py',
    expectedOutput: EXPECTED_OUTPUT,
    code: `# Developer: Kenan AY — Thomas' Calculus 13e §10.9 Convergence of Taylor Series
import math

def solve_taylor_convergence(x: float = 1.0, order_n: int = 6) -> None:
    p_exp = sum((x ** k) / math.factorial(k) for k in range(order_n + 1))
    r_exp = abs(math.exp(x) - p_exp)
    m_exp = math.exp(max(0.0, x))
    b_exp = m_exp * (abs(x) ** (order_n + 1)) / math.factorial(order_n + 1)

    p_sin = sum(
        ((1.0 if (k % 4 == 1) else -1.0 if (k % 4 == 3) else 0.0) * (x ** k)) / math.factorial(k)
        for k in range(order_n + 1)
    )
    r_sin = abs(math.sin(x) - p_sin)
    m_sin = 1.0
    b_sin = m_sin * (abs(x) ** (order_n + 1)) / math.factorial(order_n + 1)

    print(f"Taylor Remainder exp({x:.2f}) (n={order_n}): P_{order_n} = {p_exp:.6f}, |R_{order_n}| = {r_exp:.6f} <= Bound_{order_n} = {b_exp:.6f} (M={m_exp:.4f})")
    print(f"Taylor Remainder sin({x:.2f}) (n={order_n}): P_{order_n} = {p_sin:.6f}, |R_{order_n}| = {r_sin:.6f} <= Bound_{order_n} = {b_sin:.6f} (M={m_sin:.4f})")

if __name__ == "__main__":
    solve_taylor_convergence(1.0, 6)
`,
  },

  typescript: {
    lang: 'typescript',
    label: 'TypeScript',
    filename: 'taylorConvergenceSolver.ts',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.9 Convergence of Taylor Series
export function solveTaylorConvergence(x = 1.0, orderN = 6): string {
  let pExp = 0;
  let pSin = 0;
  let fact = 1;

  for (let k = 0; k <= orderN; k++) {
    if (k > 0) fact *= k;
    const xk = Math.pow(x, k);
    pExp += xk / fact;
    const dSin = k % 4 === 1 ? 1 : k % 4 === 3 ? -1 : 0;
    pSin += (dSin * xk) / fact;
  }

  const nextFact = fact * (orderN + 1);
  const nextPow = Math.pow(Math.abs(x), orderN + 1);
  const mExp = Math.exp(Math.max(0, x));
  const rExp = Math.abs(Math.exp(x) - pExp);
  const bExp = (mExp * nextPow) / nextFact;

  const mSin = 1.0;
  const rSin = Math.abs(Math.sin(x) - pSin);
  const bSin = (mSin * nextPow) / nextFact;

  return [
    \`Taylor Remainder exp(\${x.toFixed(2)}) (n=\${orderN}): P_\${orderN} = \${pExp.toFixed(6)}, |R_\${orderN}| = \${rExp.toFixed(6)} <= Bound_\${orderN} = \${bExp.toFixed(6)} (M=\${mExp.toFixed(4)})\`,
    \`Taylor Remainder sin(\${x.toFixed(2)}) (n=\${orderN}): P_\${orderN} = \${pSin.toFixed(6)}, |R_\${orderN}| = \${rSin.toFixed(6)} <= Bound_\${orderN} = \${bSin.toFixed(6)} (M=\${mSin.toFixed(4)})\`,
  ].join('\\n');
}

console.log(solveTaylorConvergence(1.0, 6));
`,
  },

  cpp: {
    lang: 'cpp',
    label: 'C++17',
    filename: 'taylor_convergence_solver.cpp',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.9 Convergence of Taylor Series
#include <algorithm>
#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    double x = 1.0;
    int order_n = 6;
    double p_exp = 0.0, p_sin = 0.0, fact = 1.0;

    for (int k = 0; k <= order_n; ++k) {
        if (k > 0) fact *= k;
        double xk = std::pow(x, k);
        p_exp += xk / fact;
        double d_sin = (k % 4 == 1) ? 1.0 : (k % 4 == 3) ? -1.0 : 0.0;
        p_sin += (d_sin * xk) / fact;
    }

    double next_fact = fact * (order_n + 1);
    double next_pow = std::pow(std::abs(x), order_n + 1);
    double m_exp = std::exp(std::max(0.0, x));
    double r_exp = std::abs(std::exp(x) - p_exp);
    double b_exp = (m_exp * next_pow) / next_fact;

    double m_sin = 1.0;
    double r_sin = std::abs(std::sin(x) - p_sin);
    double b_sin = (m_sin * next_pow) / next_fact;

    std::cout << std::fixed << std::setprecision(6);
    std::cout << "Taylor Remainder exp(1.00) (n=" << order_n << "): P_" << order_n << " = " << p_exp
              << ", |R_" << order_n << "| = " << r_exp << " <= Bound_" << order_n << " = " << b_exp
              << std::setprecision(4) << " (M=" << m_exp << ")\\n";
    std::cout << std::setprecision(6);
    std::cout << "Taylor Remainder sin(1.00) (n=" << order_n << "): P_" << order_n << " = " << p_sin
              << ", |R_" << order_n << "| = " << r_sin << " <= Bound_" << order_n << " = " << b_sin
              << std::setprecision(4) << " (M=" << m_sin << ")\\n";
    return 0;
}
`,
  },

  rust: {
    lang: 'rust',
    label: 'Rust',
    filename: 'taylor_convergence_solver.rs',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.9 Convergence of Taylor Series
fn main() {
    let x: f64 = 1.0;
    let order_n: i32 = 6;
    let mut p_exp: f64 = 0.0;
    let mut p_sin: f64 = 0.0;
    let mut fact: f64 = 1.0;

    for k in 0..=order_n {
        if k > 0 {
            fact *= k as f64;
        }
        let xk = x.powi(k);
        p_exp += xk / fact;
        let d_sin = if k % 4 == 1 { 1.0 } else if k % 4 == 3 { -1.0 } else { 0.0 };
        p_sin += (d_sin * xk) / fact;
    }

    let next_fact = fact * ((order_n + 1) as f64);
    let next_pow = x.abs().powi(order_n + 1);
    let m_exp = x.max(0.0).exp();
    let r_exp = (x.exp() - p_exp).abs();
    let b_exp = (m_exp * next_pow) / next_fact;

    let m_sin: f64 = 1.0;
    let r_sin = (x.sin() - p_sin).abs();
    let b_sin = (m_sin * next_pow) / next_fact;

    println!(
        "Taylor Remainder exp({:.2}) (n={}): P_{} = {:.6}, |R_{}| = {:.6} <= Bound_{} = {:.6} (M={:.4})",
        x, order_n, order_n, p_exp, order_n, r_exp, order_n, b_exp, m_exp
    );
    println!(
        "Taylor Remainder sin({:.2}) (n={}): P_{} = {:.6}, |R_{}| = {:.6} <= Bound_{} = {:.6} (M={:.4})",
        x, order_n, order_n, p_sin, order_n, r_sin, order_n, b_sin, m_sin
    );
}
`,
  },
};

