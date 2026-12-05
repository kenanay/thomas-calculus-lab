/**
 * Thomas' Calculus 13e — Chapter 10.8: Taylor and Maclaurin Series
 * Polyglot Code Twins (Python, TypeScript, C++, Rust)
 * Computing the Golden Case at x = 1.0, order n = 6:
 * 1) Maclaurin Series for e^x = ∑_{k=0}^6 x^k / k!
 *    -> P_6(1.0) = 2.7181, f(1.0) = 2.7183, |f - P_6| = 0.0002
 * 2) Maclaurin Series for sin(x) = x - x^3/3! + x^5/5! (order n=6, degree 5)
 *    -> P_6(1.0) = 0.8417, f(1.0) = 0.8415, |f - P_6| = 0.0002
 * 3) Maclaurin Series for cos(x) = 1 - x^2/2! + x^4/4! - x^6/6! (order n=6, degree 6)
 *    -> P_6(1.0) = 0.5403, f(1.0) = 0.5403, |f - P_6| = 0.0000
 *
 * @author Kenan AY
 */

export type TaylorMaclaurinSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export interface TaylorMaclaurinSnippet {
  lang: TaylorMaclaurinSnippetLang;
  label: string;
  filename: string;
  code: string;
  expectedOutput: string;
}

const EXPECTED_OUTPUT = `Maclaurin exp(1.00) (n=6): P_6 = 2.7181, f(x) = 2.7183, |f - P_6| = 0.0002
Maclaurin sin(1.00) (n=6): P_6 = 0.8417, f(x) = 0.8415, |f - P_6| = 0.0002
Maclaurin cos(1.00) (n=6): P_6 = 0.5403, f(x) = 0.5403, |f - P_6| = 0.0000`;

export const TAYLOR_MACLAURIN_SNIPPETS: Record<
  TaylorMaclaurinSnippetLang,
  TaylorMaclaurinSnippet
> = {
  python: {
    lang: 'python',
    label: 'Python 3',
    filename: 'taylor_maclaurin_solver.py',
    expectedOutput: EXPECTED_OUTPUT,
    code: `# Developer: Kenan AY — Thomas' Calculus 13e §10.8 Taylor and Maclaurin Series
import math

def solve_taylor_maclaurin(x: float = 1.0, order_n: int = 6) -> None:
    p_exp = sum((x ** k) / math.factorial(k) for k in range(order_n + 1))
    p_sin = sum(
        ((1.0 if (k % 4 == 1) else -1.0 if (k % 4 == 3) else 0.0) * (x ** k)) / math.factorial(k)
        for k in range(order_n + 1)
    )
    p_cos = sum(
        ((1.0 if (k % 4 == 0) else -1.0 if (k % 4 == 2) else 0.0) * (x ** k)) / math.factorial(k)
        for k in range(order_n + 1)
    )

    f_exp, f_sin, f_cos = math.exp(x), math.sin(x), math.cos(x)
    print(f"Maclaurin exp({x:.2f}) (n={order_n}): P_{order_n} = {p_exp:.4f}, f(x) = {f_exp:.4f}, |f - P_{order_n}| = {abs(f_exp - p_exp):.4f}")
    print(f"Maclaurin sin({x:.2f}) (n={order_n}): P_{order_n} = {p_sin:.4f}, f(x) = {f_sin:.4f}, |f - P_{order_n}| = {abs(f_sin - p_sin):.4f}")
    print(f"Maclaurin cos({x:.2f}) (n={order_n}): P_{order_n} = {p_cos:.4f}, f(x) = {f_cos:.4f}, |f - P_{order_n}| = {abs(f_cos - p_cos):.4f}")

if __name__ == "__main__":
    solve_taylor_maclaurin(1.0, 6)
`,
  },

  typescript: {
    lang: 'typescript',
    label: 'TypeScript',
    filename: 'taylorMaclaurinSolver.ts',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.8 Taylor and Maclaurin Series
export function solveTaylorMaclaurin(x = 1.0, orderN = 6): string {
  let pExp = 0;
  let pSin = 0;
  let pCos = 0;
  let fact = 1;

  for (let k = 0; k <= orderN; k++) {
    if (k > 0) fact *= k;
    const xk = Math.pow(x, k);
    pExp += xk / fact;
    const dSin = k % 4 === 1 ? 1 : k % 4 === 3 ? -1 : 0;
    const dCos = k % 4 === 0 ? 1 : k % 4 === 2 ? -1 : 0;
    pSin += (dSin * xk) / fact;
    pCos += (dCos * xk) / fact;
  }

  const fExp = Math.exp(x);
  const fSin = Math.sin(x);
  const fCos = Math.cos(x);

  return [
    \`Maclaurin exp(\${x.toFixed(2)}) (n=\${orderN}): P_\${orderN} = \${pExp.toFixed(4)}, f(x) = \${fExp.toFixed(4)}, |f - P_\${orderN}| = \${Math.abs(fExp - pExp).toFixed(4)}\`,
    \`Maclaurin sin(\${x.toFixed(2)}) (n=\${orderN}): P_\${orderN} = \${pSin.toFixed(4)}, f(x) = \${fSin.toFixed(4)}, |f - P_\${orderN}| = \${Math.abs(fSin - pSin).toFixed(4)}\`,
    \`Maclaurin cos(\${x.toFixed(2)}) (n=\${orderN}): P_\${orderN} = \${pCos.toFixed(4)}, f(x) = \${fCos.toFixed(4)}, |f - P_\${orderN}| = \${Math.abs(fCos - pCos).toFixed(4)}\`,
  ].join('\\n');
}

console.log(solveTaylorMaclaurin(1.0, 6));
`,
  },

  cpp: {
    lang: 'cpp',
    label: 'C++17',
    filename: 'taylor_maclaurin_solver.cpp',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.8 Taylor and Maclaurin Series
#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    double x = 1.0;
    int order_n = 6;
    double p_exp = 0.0, p_sin = 0.0, p_cos = 0.0;
    double fact = 1.0;

    for (int k = 0; k <= order_n; ++k) {
        if (k > 0) fact *= k;
        double xk = std::pow(x, k);
        p_exp += xk / fact;
        double d_sin = (k % 4 == 1) ? 1.0 : (k % 4 == 3) ? -1.0 : 0.0;
        double d_cos = (k % 4 == 0) ? 1.0 : (k % 4 == 2) ? -1.0 : 0.0;
        p_sin += (d_sin * xk) / fact;
        p_cos += (d_cos * xk) / fact;
    }

    double f_exp = std::exp(x), f_sin = std::sin(x), f_cos = std::cos(x);
    std::cout << std::fixed << std::setprecision(4);
    std::cout << "Maclaurin exp(1.00) (n=" << order_n << "): P_" << order_n << " = " << p_exp
              << ", f(x) = " << f_exp << ", |f - P_" << order_n << "| = " << std::abs(f_exp - p_exp) << "\\n";
    std::cout << "Maclaurin sin(1.00) (n=" << order_n << "): P_" << order_n << " = " << p_sin
              << ", f(x) = " << f_sin << ", |f - P_" << order_n << "| = " << std::abs(f_sin - p_sin) << "\\n";
    std::cout << "Maclaurin cos(1.00) (n=" << order_n << "): P_" << order_n << " = " << p_cos
              << ", f(x) = " << f_cos << ", |f - P_" << order_n << "| = " << std::abs(f_cos - p_cos) << "\\n";
    return 0;
}
`,
  },

  rust: {
    lang: 'rust',
    label: 'Rust',
    filename: 'taylor_maclaurin_solver.rs',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.8 Taylor and Maclaurin Series
fn main() {
    let x: f64 = 1.0;
    let order_n: i32 = 6;
    let mut p_exp: f64 = 0.0;
    let mut p_sin: f64 = 0.0;
    let mut p_cos: f64 = 0.0;
    let mut fact: f64 = 1.0;

    for k in 0..=order_n {
        if k > 0 {
            fact *= k as f64;
        }
        let xk = x.powi(k);
        p_exp += xk / fact;
        let d_sin = if k % 4 == 1 { 1.0 } else if k % 4 == 3 { -1.0 } else { 0.0 };
        let d_cos = if k % 4 == 0 { 1.0 } else if k % 4 == 2 { -1.0 } else { 0.0 };
        p_sin += (d_sin * xk) / fact;
        p_cos += (d_cos * xk) / fact;
    }

    let f_exp = x.exp();
    let f_sin = x.sin();
    let f_cos = x.cos();

    println!(
        "Maclaurin exp({:.2}) (n={}): P_{} = {:.4}, f(x) = {:.4}, |f - P_{}| = {:.4}",
        x, order_n, order_n, p_exp, f_exp, order_n, (f_exp - p_exp).abs()
    );
    println!(
        "Maclaurin sin({:.2}) (n={}): P_{} = {:.4}, f(x) = {:.4}, |f - P_{}| = {:.4}",
        x, order_n, order_n, p_sin, f_sin, order_n, (f_sin - p_sin).abs()
    );
    println!(
        "Maclaurin cos({:.2}) (n={}): P_{} = {:.4}, f(x) = {:.4}, |f - P_{}| = {:.4}",
        x, order_n, order_n, p_cos, f_cos, order_n, (f_cos - p_cos).abs()
    );
}
`,
  },
};

