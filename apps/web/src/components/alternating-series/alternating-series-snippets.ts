/**
 * Thomas' Calculus 13e — Chapter 10.6: Alternating Series and Conditional Convergence
 * Polyglot Code Twins (Python, TypeScript, C++, Rust)
 * Computing the Golden Case:
 * 1) Alternating Harmonic (Conditionally Convergent, p=1): ∑ (-1)^(n-1)/n = ln 2 at N = 10
 *    -> s_10 = 0.6456, L = 0.6931, |L - s_10| = 0.0475 <= u_11 = 0.0909
 * 2) Alternating p=2 Series (Absolutely Convergent): ∑ (-1)^(n-1)/n^2 = pi^2/12 at N = 10
 *    -> s_10 = 0.8180, L = 0.8225, |L - s_10| = 0.0045 <= u_11 = 0.0083
 *
 * @author Kenan AY
 */

export type AlternatingSeriesSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export interface AlternatingSeriesSnippet {
  lang: AlternatingSeriesSnippetLang;
  label: string;
  filename: string;
  code: string;
  expectedOutput: string;
}

const EXPECTED_OUTPUT = `Alt. Harmonic (N=10): s_10 = 0.6456, L = 0.6931, |R_10| = 0.0475 <= u_11 = 0.0909
Alt. p=2      (N=10): s_10 = 0.8180, L = 0.8225, |R_10| = 0.0045 <= u_11 = 0.0083`;

export const ALTERNATING_SERIES_SNIPPETS: Record<
  AlternatingSeriesSnippetLang,
  AlternatingSeriesSnippet
> = {
  python: {
    lang: 'python',
    label: 'Python 3',
    filename: 'alternating_series_solver.py',
    expectedOutput: EXPECTED_OUTPUT,
    code: `# Developer: Kenan AY — Thomas' Calculus 13e §10.6 Alternating Series
import math

def solve_alternating_series(n_terms: int = 10) -> None:
    s_harm = sum(((-1.0) ** (n - 1)) / n for n in range(1, n_terms + 1))
    l_harm = math.log(2.0)
    err_harm = abs(l_harm - s_harm)
    u11_harm = 1.0 / (n_terms + 1)

    s_p2 = sum(((-1.0) ** (n - 1)) / (n * n) for n in range(1, n_terms + 1))
    l_p2 = (math.pi ** 2) / 12.0
    err_p2 = abs(l_p2 - s_p2)
    u11_p2 = 1.0 / ((n_terms + 1) ** 2)

    print(f"Alt. Harmonic (N={n_terms}): s_{n_terms} = {s_harm:.4f}, L = {l_harm:.4f}, |R_{n_terms}| = {err_harm:.4f} <= u_{n_terms+1} = {u11_harm:.4f}")
    print(f"Alt. p=2      (N={n_terms}): s_{n_terms} = {s_p2:.4f}, L = {l_p2:.4f}, |R_{n_terms}| = {err_p2:.4f} <= u_{n_terms+1} = {u11_p2:.4f}")

if __name__ == "__main__":
    solve_alternating_series(10)
`,
  },

  typescript: {
    lang: 'typescript',
    label: 'TypeScript',
    filename: 'alternatingSeriesSolver.ts',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.6 Alternating Series
export function solveAlternatingSeries(nTerms = 10): string {
  let sHarm = 0;
  let sP2 = 0;
  for (let n = 1; n <= nTerms; n++) {
    const sign = n % 2 === 1 ? 1.0 : -1.0;
    sHarm += sign / n;
    sP2 += sign / (n * n);
  }
  const lHarm = Math.LN2;
  const errHarm = Math.abs(lHarm - sHarm);
  const u11Harm = 1.0 / (nTerms + 1);

  const lP2 = (Math.PI * Math.PI) / 12.0;
  const errP2 = Math.abs(lP2 - sP2);
  const u11P2 = 1.0 / ((nTerms + 1) * (nTerms + 1));

  return [
    \`Alt. Harmonic (N=\${nTerms}): s_\${nTerms} = \${sHarm.toFixed(4)}, L = \${lHarm.toFixed(4)}, |R_\${nTerms}| = \${errHarm.toFixed(4)} <= u_\${nTerms + 1} = \${u11Harm.toFixed(4)}\`,
    \`Alt. p=2      (N=\${nTerms}): s_\${nTerms} = \${sP2.toFixed(4)}, L = \${lP2.toFixed(4)}, |R_\${nTerms}| = \${errP2.toFixed(4)} <= u_\${nTerms + 1} = \${u11P2.toFixed(4)}\`,
  ].join('\\n');
}

console.log(solveAlternatingSeries(10));
`,
  },

  cpp: {
    lang: 'cpp',
    label: 'C++17',
    filename: 'alternating_series_solver.cpp',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.6 Alternating Series
#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    int n_terms = 10;
    double s_harm = 0.0, s_p2 = 0.0;

    for (int n = 1; n <= n_terms; ++n) {
        double sign = (n % 2 == 1) ? 1.0 : -1.0;
        double nd = static_cast<double>(n);
        s_harm += sign / nd;
        s_p2 += sign / (nd * nd);
    }

    const double pi = 3.14159265358979323846;
    double l_harm = std::log(2.0);
    double err_harm = std::abs(l_harm - s_harm);
    double u11_harm = 1.0 / static_cast<double>(n_terms + 1);

    double l_p2 = (pi * pi) / 12.0;
    double err_p2 = std::abs(l_p2 - s_p2);
    double u11_p2 = 1.0 / static_cast<double>((n_terms + 1) * (n_terms + 1));

    std::cout << std::fixed << std::setprecision(4);
    std::cout << "Alt. Harmonic (N=" << n_terms << "): s_" << n_terms << " = " << s_harm
              << ", L = " << l_harm << ", |R_" << n_terms << "| = " << err_harm
              << " <= u_" << (n_terms + 1) << " = " << u11_harm << "\\n";
    std::cout << "Alt. p=2      (N=" << n_terms << "): s_" << n_terms << " = " << s_p2
              << ", L = " << l_p2 << ", |R_" << n_terms << "| = " << err_p2
              << " <= u_" << (n_terms + 1) << " = " << u11_p2 << "\\n";
    return 0;
}
`,
  },

  rust: {
    lang: 'rust',
    label: 'Rust',
    filename: 'alternating_series_solver.rs',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.6 Alternating Series
use std::f64::consts::{LN_2, PI};

fn main() {
    let n_terms: usize = 10;
    let mut s_harm: f64 = 0.0;
    let mut s_p2: f64 = 0.0;

    for n in 1..=n_terms {
        let sign = if n % 2 == 1 { 1.0 } else { -1.0 };
        let nd = n as f64;
        s_harm += sign / nd;
        s_p2 += sign / (nd * nd);
    }

    let l_harm = LN_2;
    let err_harm = (l_harm - s_harm).abs();
    let u11_harm = 1.0 / ((n_terms + 1) as f64);

    let l_p2 = (PI * PI) / 12.0;
    let err_p2 = (l_p2 - s_p2).abs();
    let u11_p2 = 1.0 / (((n_terms + 1) * (n_terms + 1)) as f64);

    println!(
        "Alt. Harmonic (N={0}): s_{0} = {1:.4}, L = {2:.4}, |R_{0}| = {3:.4} <= u_{4} = {5:.4}",
        n_terms, s_harm, l_harm, err_harm, n_terms + 1, u11_harm
    );
    println!(
        "Alt. p=2      (N={0}): s_{0} = {1:.4}, L = {2:.4}, |R_{0}| = {3:.4} <= u_{4} = {5:.4}",
        n_terms, s_p2, l_p2, err_p2, n_terms + 1, u11_p2
    );
}
`,
  },
};

