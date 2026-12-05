/**
 * Thomas' Calculus 13e — Chapter 10.3: The Integral Test
 * Polyglot Code Twins (Python, TypeScript, C++, Rust)
 * Computing the Golden Case: p-Series ∑_{n=1}^∞ 1 / n^p (Thomas Ex. 6)
 * with p = 2.0, n = 10 -> s_10 = 1.5498, R_10 in [0.0909, 0.1000],
 * S in [1.6407, 1.6498].
 *
 * @author Kenan AY
 */

export type IntegralTestSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export interface IntegralTestSnippet {
  lang: IntegralTestSnippetLang;
  label: string;
  filename: string;
  code: string;
  expectedOutput: string;
}

const EXPECTED_OUTPUT = `p-Series (p=2.0, n=10): s_10 = 1.5498, R_10 in [0.0909, 0.1000]
Sum Bound: 1.6407 <= S <= 1.6498 (Midpoint = 1.6452)`;

export const INTEGRAL_TEST_SNIPPETS: Record<
  IntegralTestSnippetLang,
  IntegralTestSnippet
> = {
  python: {
    lang: 'python',
    label: 'Python 3',
    filename: 'integral_test_solver.py',
    expectedOutput: EXPECTED_OUTPUT,
    code: `# Developer: Kenan AY — Thomas' Calculus 13e §10.3 The Integral Test
def solve_p_series_bounds(p: float = 2.0, n: int = 10) -> None:
    s_n = sum(1.0 / (k ** p) for k in range(1, n + 1))
    rem_low = 1.0 / ((p - 1.0) * ((n + 1) ** (p - 1.0)))
    rem_high = 1.0 / ((p - 1.0) * (n ** (p - 1.0)))
    s_low = s_n + rem_low
    s_high = s_n + rem_high
    s_mid = 0.5 * (s_low + s_high)
    print(f"p-Series (p={p:.1f}, n={n}): s_{n} = {s_n:.4f}, R_{n} in [{rem_low:.4f}, {rem_high:.4f}]")
    print(f"Sum Bound: {s_low:.4f} <= S <= {s_high:.4f} (Midpoint = {s_mid:.4f})")

if __name__ == "__main__":
    solve_p_series_bounds(2.0, 10)
`,
  },

  typescript: {
    lang: 'typescript',
    label: 'TypeScript',
    filename: 'integralTestSolver.ts',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.3 The Integral Test
export function solvePSeriesBounds(p = 2.0, n = 10): string {
  let sN = 0;
  for (let k = 1; k <= n; k++) {
    sN += 1.0 / Math.pow(k, p);
  }
  const remLow = 1.0 / ((p - 1.0) * Math.pow(n + 1, p - 1.0));
  const remHigh = 1.0 / ((p - 1.0) * Math.pow(n, p - 1.0));
  const sLow = sN + remLow;
  const sHigh = sN + remHigh;
  const sMid = 0.5 * (sLow + sHigh);

  return [
    \`p-Series (p=\${p.toFixed(1)}, n=\${n}): s_\${n} = \${sN.toFixed(4)}, R_\${n} in [\${remLow.toFixed(4)}, \${remHigh.toFixed(4)}]\`,
    \`Sum Bound: \${sLow.toFixed(4)} <= S <= \${sHigh.toFixed(4)} (Midpoint = \${sMid.toFixed(4)})\`,
  ].join('\\n');
}

console.log(solvePSeriesBounds(2.0, 10));
`,
  },

  cpp: {
    lang: 'cpp',
    label: 'C++17',
    filename: 'integral_test_solver.cpp',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.3 The Integral Test
#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    double p = 2.0;
    int n = 10;
    double s_n = 0.0;

    for (int k = 1; k <= n; ++k) {
        s_n += 1.0 / std::pow(static_cast<double>(k), p);
    }

    double rem_low = 1.0 / ((p - 1.0) * std::pow(static_cast<double>(n + 1), p - 1.0));
    double rem_high = 1.0 / ((p - 1.0) * std::pow(static_cast<double>(n), p - 1.0));
    double s_low = s_n + rem_low;
    double s_high = s_n + rem_high;
    double s_mid = 0.5 * (s_low + s_high);

    std::cout << std::fixed << std::setprecision(1);
    std::cout << "p-Series (p=" << p << ", n=" << n << "): ";
    std::cout << std::setprecision(4);
    std::cout << "s_" << n << " = " << s_n << ", R_" << n << " in ["
              << rem_low << ", " << rem_high << "]\\n";
    std::cout << "Sum Bound: " << s_low << " <= S <= " << s_high
              << " (Midpoint = " << s_mid << ")\\n";
    return 0;
}
`,
  },

  rust: {
    lang: 'rust',
    label: 'Rust',
    filename: 'integral_test_solver.rs',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.3 The Integral Test
fn main() {
    let p: f64 = 2.0;
    let n: usize = 10;
    let mut s_n: f64 = 0.0;

    for k in 1..=n {
        s_n += 1.0 / (k as f64).powf(p);
    }

    let rem_low = 1.0 / ((p - 1.0) * ((n + 1) as f64).powf(p - 1.0));
    let rem_high = 1.0 / ((p - 1.0) * (n as f64).powf(p - 1.0));
    let s_low = s_n + rem_low;
    let s_high = s_n + rem_high;
    let s_mid = 0.5 * (s_low + s_high);

    println!(
        "p-Series (p={0:.1}, n={1}): s_{1} = {2:.4}, R_{1} in [{3:.4}, {4:.4}]",
        p, n, s_n, rem_low, rem_high
    );
    println!(
        "Sum Bound: {0:.4} <= S <= {1:.4} (Midpoint = {2:.4})",
        s_low, s_high, s_mid
    );
}
`,
  },
};

