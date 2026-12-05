/**
 * Thomas' Calculus 13e — Chapter 10.5: Absolute Convergence; The Ratio and Root Tests
 * Polyglot Code Twins (Python, TypeScript, C++, Rust)
 * Computing the Golden Case:
 * 1) Ratio Test (Theorem 13): a_n = 2^n / n! at N = 10
 *    -> s_10 = 6.3890, ratio r_10 = |a_11/a_10| = 0.1818 -> limit rho = 0.0000 < 1
 * 2) Root Test (Theorem 14, Ex. 4): a_n = (n / (2n + 1))^n at N = 10
 *    -> s_10 = 0.6492, root q_10 = |a_10|^(1/10) = 0.4762 -> limit rho = 0.5000 < 1
 *
 * @author Kenan AY
 */

export type RatioRootTestsSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export interface RatioRootTestsSnippet {
  lang: RatioRootTestsSnippetLang;
  label: string;
  filename: string;
  code: string;
  expectedOutput: string;
}

const EXPECTED_OUTPUT = `Ratio Test (N=10): s_10 = 6.3890, r_10 = 0.1818 -> rho = 0.0000 < 1 (Abs. Convergent)
Root Test  (N=10): s_10 = 0.6492, q_10 = 0.4762 -> rho = 0.5000 < 1 (Abs. Convergent)`;

export const RATIO_ROOT_TESTS_SNIPPETS: Record<
  RatioRootTestsSnippetLang,
  RatioRootTestsSnippet
> = {
  python: {
    lang: 'python',
    label: 'Python 3',
    filename: 'ratio_root_tests_solver.py',
    expectedOutput: EXPECTED_OUTPUT,
    code: `# Developer: Kenan AY — Thomas' Calculus 13e §10.5 Ratio and Root Tests
import math

def solve_ratio_root_tests(n_terms: int = 10) -> None:
    s_ratio = sum((2.0 ** n) / math.factorial(n) for n in range(1, n_terms + 1))
    r_10 = 2.0 / (n_terms + 1)

    s_root = sum((n / (2.0 * n + 1.0)) ** n for n in range(1, n_terms + 1))
    q_10 = n_terms / (2.0 * n_terms + 1.0)

    print(f"Ratio Test (N={n_terms}): s_{n_terms} = {s_ratio:.4f}, r_{n_terms} = {r_10:.4f} -> rho = 0.0000 < 1 (Abs. Convergent)")
    print(f"Root Test  (N={n_terms}): s_{n_terms} = {s_root:.4f}, q_{n_terms} = {q_10:.4f} -> rho = 0.5000 < 1 (Abs. Convergent)")

if __name__ == "__main__":
    solve_ratio_root_tests(10)
`,
  },

  typescript: {
    lang: 'typescript',
    label: 'TypeScript',
    filename: 'ratioRootTestsSolver.ts',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.5 Ratio and Root Tests
export function solveRatioRootTests(nTerms = 10): string {
  let sRatio = 0;
  let sRoot = 0;
  let fact = 1;
  for (let n = 1; n <= nTerms; n++) {
    fact *= n;
    sRatio += Math.pow(2.0, n) / fact;
    sRoot += Math.pow(n / (2.0 * n + 1.0), n);
  }
  const r10 = 2.0 / (nTerms + 1.0);
  const q10 = nTerms / (2.0 * nTerms + 1.0);

  return [
    \`Ratio Test (N=\${nTerms}): s_\${nTerms} = \${sRatio.toFixed(4)} , r_\${nTerms} = \${r10.toFixed(4)} -> rho = 0.0000 < 1 (Abs. Convergent)\`.replace(' ,', ','),
    \`Root Test  (N=\${nTerms}): s_\${nTerms} = \${sRoot.toFixed(4)}, q_\${nTerms} = \${q10.toFixed(4)} -> rho = 0.5000 < 1 (Abs. Convergent)\`,
  ].join('\\n');
}

console.log(solveRatioRootTests(10));
`,
  },

  cpp: {
    lang: 'cpp',
    label: 'C++17',
    filename: 'ratio_root_tests_solver.cpp',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.5 Ratio and Root Tests
#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    int n_terms = 10;
    double s_ratio = 0.0, s_root = 0.0, fact = 1.0;

    for (int n = 1; n <= n_terms; ++n) {
        double nd = static_cast<double>(n);
        fact *= nd;
        s_ratio += std::pow(2.0, nd) / fact;
        s_root += std::pow(nd / (2.0 * nd + 1.0), nd);
    }

    double nd = static_cast<double>(n_terms);
    double r_10 = 2.0 / (nd + 1.0);
    double q_10 = nd / (2.0 * nd + 1.0);

    std::cout << std::fixed << std::setprecision(4);
    std::cout << "Ratio Test (N=" << n_terms << "): s_" << n_terms << " = " << s_ratio
              << ", r_" << n_terms << " = " << r_10
              << " -> rho = 0.0000 < 1 (Abs. Convergent)\\n";
    std::cout << "Root Test  (N=" << n_terms << "): s_" << n_terms << " = " << s_root
              << ", q_" << n_terms << " = " << q_10
              << " -> rho = 0.5000 < 1 (Abs. Convergent)\\n";
    return 0;
}
`,
  },

  rust: {
    lang: 'rust',
    label: 'Rust',
    filename: 'ratio_root_tests_solver.rs',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.5 Ratio and Root Tests
fn main() {
    let n_terms: usize = 10;
    let mut s_ratio: f64 = 0.0;
    let mut s_root: f64 = 0.0;
    let mut fact: f64 = 1.0;

    for n in 1..=n_terms {
        let nd = n as f64;
        fact *= nd;
        s_ratio += 2.0_f64.powf(nd) / fact;
        s_root += (nd / (2.0 * nd + 1.0)).powf(nd);
    }

    let nd = n_terms as f64;
    let r_10 = 2.0 / (nd + 1.0);
    let q_10 = nd / (2.0 * nd + 1.0);

    println!(
        "Ratio Test (N={0}): s_{0} = {1:.4}, r_{0} = {2:.4} -> rho = 0.0000 < 1 (Abs. Convergent)",
        n_terms, s_ratio, r_10
    );
    println!(
        "Root Test  (N={0}): s_{0} = {1:.4}, q_{0} = {2:.4} -> rho = 0.5000 < 1 (Abs. Convergent)",
        n_terms, s_root, q_10
    );
}
`,
  },
};
