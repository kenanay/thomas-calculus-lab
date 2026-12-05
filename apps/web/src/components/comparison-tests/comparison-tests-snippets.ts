/**
 * Thomas' Calculus 13e — Chapter 10.4: Comparison Tests
 * Polyglot Code Twins (Python, TypeScript, C++, Rust)
 * Computing the Golden Case:
 * 1) Direct Comparison: a_n = (2 + cos n)/n^2 <= b_n = 3/n^2 at N = 10
 *    -> s_10^(a) = 3.4164, s_10^(b) = 4.6493, tail bound R_10 <= 0.3000
 * 2) Limit Comparison (Ex. 3): a_n = (2n+1)/(n^3+n+1) vs b_n = 1/n^2 at N = 10
 *    -> s_10^(a) = 2.0749, ratio a_10/b_10 = 2.0772, limit c = 2.0000
 *
 * @author Kenan AY
 */

export type ComparisonTestsSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export interface ComparisonTestsSnippet {
  lang: ComparisonTestsSnippetLang;
  label: string;
  filename: string;
  code: string;
  expectedOutput: string;
}

const EXPECTED_OUTPUT = `DCT (N=10): s_10(a) = 3.4164 <= s_10(b) = 4.6493, Tail Bound <= 0.3000
LCT (N=10): s_10(a) = 2.0749, a_10/b_10 = 2.0772 -> limit c = 2.0000`;

export const COMPARISON_TESTS_SNIPPETS: Record<
  ComparisonTestsSnippetLang,
  ComparisonTestsSnippet
> = {
  python: {
    lang: 'python',
    label: 'Python 3',
    filename: 'comparison_tests_solver.py',
    expectedOutput: EXPECTED_OUTPUT,
    code: `# Developer: Kenan AY — Thomas' Calculus 13e §10.4 Comparison Tests
import math

def solve_comparison_tests(n_terms: int = 10) -> None:
    s_dct_a = sum((2.0 + math.cos(n)) / (n * n) for n in range(1, n_terms + 1))
    s_dct_b = sum(3.0 / (n * n) for n in range(1, n_terms + 1))
    tail_bound = 3.0 / n_terms

    s_lct_a = sum((2.0 * n + 1.0) / (n ** 3 + n + 1.0) for n in range(1, n_terms + 1))
    a_10 = (2.0 * n_terms + 1.0) / (n_terms ** 3 + n_terms + 1.0)
    b_10 = 1.0 / (n_terms * n_terms)
    ratio_10 = a_10 / b_10

    print(f"DCT (N={n_terms}): s_{n_terms}(a) = {s_dct_a:.4f} <= s_{n_terms}(b) = {s_dct_b:.4f}, Tail Bound <= {tail_bound:.4f}")
    print(f"LCT (N={n_terms}): s_{n_terms}(a) = {s_lct_a:.4f}, a_{n_terms}/b_{n_terms} = {ratio_10:.4f} -> limit c = 2.0000")

if __name__ == "__main__":
    solve_comparison_tests(10)
`,
  },

  typescript: {
    lang: 'typescript',
    label: 'TypeScript',
    filename: 'comparisonTestsSolver.ts',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.4 Comparison Tests
export function solveComparisonTests(nTerms = 10): string {
  let sDctA = 0;
  let sDctB = 0;
  let sLctA = 0;
  for (let n = 1; n <= nTerms; n++) {
    sDctA += (2.0 + Math.cos(n)) / (n * n);
    sDctB += 3.0 / (n * n);
    sLctA += (2.0 * n + 1.0) / (n * n * n + n + 1.0);
  }
  const tailBound = 3.0 / nTerms;
  const a10 = (2.0 * nTerms + 1.0) / (nTerms * nTerms * nTerms + nTerms + 1.0);
  const b10 = 1.0 / (nTerms * nTerms);
  const ratio10 = a10 / b10;

  return [
    \`DCT (N=\${nTerms}): s_\${nTerms}(a) = \${sDctA.toFixed(4)} <= s_\${nTerms}(b) = \${sDctB.toFixed(4)}, Tail Bound <= \${tailBound.toFixed(4)}\`,
    \`LCT (N=\${nTerms}): s_\${nTerms}(a) = \${sLctA.toFixed(4)}, a_\${nTerms}/b_\${nTerms} = \${ratio10.toFixed(4)} -> limit c = 2.0000\`,
  ].join('\\n');
}

console.log(solveComparisonTests(10));
`,
  },

  cpp: {
    lang: 'cpp',
    label: 'C++17',
    filename: 'comparison_tests_solver.cpp',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.4 Comparison Tests
#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    int n_terms = 10;
    double s_dct_a = 0.0, s_dct_b = 0.0, s_lct_a = 0.0;

    for (int n = 1; n <= n_terms; ++n) {
        double nd = static_cast<double>(n);
        s_dct_a += (2.0 + std::cos(nd)) / (nd * nd);
        s_dct_b += 3.0 / (nd * nd);
        s_lct_a += (2.0 * nd + 1.0) / (nd * nd * nd + nd + 1.0);
    }

    double nd = static_cast<double>(n_terms);
    double tail_bound = 3.0 / nd;
    double a_10 = (2.0 * nd + 1.0) / (nd * nd * nd + nd + 1.0);
    double b_10 = 1.0 / (nd * nd);
    double ratio_10 = a_10 / b_10;

    std::cout << std::fixed << std::setprecision(4);
    std::cout << "DCT (N=" << n_terms << "): s_" << n_terms << "(a) = " << s_dct_a
              << " <= s_" << n_terms << "(b) = " << s_dct_b
              << ", Tail Bound <= " << tail_bound << "\\n";
    std::cout << "LCT (N=" << n_terms << "): s_" << n_terms << "(a) = " << s_lct_a
              << ", a_" << n_terms << "/b_" << n_terms << " = " << ratio_10
              << " -> limit c = 2.0000\\n";
    return 0;
}
`,
  },

  rust: {
    lang: 'rust',
    label: 'Rust',
    filename: 'comparison_tests_solver.rs',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.4 Comparison Tests
fn main() {
    let n_terms: usize = 10;
    let mut s_dct_a: f64 = 0.0;
    let mut s_dct_b: f64 = 0.0;
    let mut s_lct_a: f64 = 0.0;

    for n in 1..=n_terms {
        let nd = n as f64;
        s_dct_a += (2.0 + nd.cos()) / (nd * nd);
        s_dct_b += 3.0 / (nd * nd);
        s_lct_a += (2.0 * nd + 1.0) / (nd * nd * nd + nd + 1.0);
    }

    let nd = n_terms as f64;
    let tail_bound = 3.0 / nd;
    let a_10 = (2.0 * nd + 1.0) / (nd * nd * nd + nd + 1.0);
    let b_10 = 1.0 / (nd * nd);
    let ratio_10 = a_10 / b_10;

    println!(
        "DCT (N={0}): s_{0}(a) = {1:.4} <= s_{0}(b) = {2:.4}, Tail Bound <= {3:.4}",
        n_terms, s_dct_a, s_dct_b, tail_bound
    );
    println!(
        "LCT (N={0}): s_{0}(a) = {1:.4}, a_{0}/b_{0} = {2:.4} -> limit c = 2.0000",
        n_terms, s_lct_a, ratio_10
    );
}
`,
  },
};
