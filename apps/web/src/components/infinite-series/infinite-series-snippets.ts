/**
 * Thomas' Calculus 13e — Chapter 10.2: Infinite Series
 * Polyglot Code Twins (Python, TypeScript, C++, Rust)
 * Computing the Golden Case: Geometric Series ∑_{n=1}^∞ a·r^(n-1)
 * with a = 1.0, r = 0.5 at N = 10 -> s_10 = 1.9980, S = 2.0000, R_10 = 0.0020
 * and Telescoping Series ∑_{n=1}^∞ 1 / [n(n+1)] -> s_10 = 0.9091, S = 1.0000.
 *
 * @author Kenan AY
 */

export type InfiniteSeriesSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export interface InfiniteSeriesSnippet {
  lang: InfiniteSeriesSnippetLang;
  label: string;
  filename: string;
  code: string;
  expectedOutput: string;
}

const EXPECTED_OUTPUT = `Geometric N=10: s_10 = 1.9980, S = 2.0000, |S - s_10| = 0.0020
Telescoping N=10: s_10 = 0.9091, S = 1.0000, |S - s_10| = 0.0909`;

export const INFINITE_SERIES_SNIPPETS: Record<
  InfiniteSeriesSnippetLang,
  InfiniteSeriesSnippet
> = {
  python: {
    lang: 'python',
    label: 'Python 3',
    filename: 'infinite_series_solver.py',
    expectedOutput: EXPECTED_OUTPUT,
    code: `# Developer: Kenan AY — Thomas' Calculus 13e §10.2 Infinite Series
def solve_geometric_series(a: float = 1.0, r: float = 0.5, n_terms: int = 10) -> None:
    s_n = sum(a * (r ** (k - 1)) for k in range(1, n_terms + 1))
    exact_s = a / (1.0 - r)
    rem = abs(exact_s - s_n)
    print(f"Geometric N={n_terms}: s_{n_terms} = {s_n:.4f}, S = {exact_s:.4f}, |S - s_{n_terms}| = {rem:.4f}")

def solve_telescoping_series(a: float = 1.0, n_terms: int = 10) -> None:
    s_n = sum(a / (k * (k + 1)) for k in range(1, n_terms + 1))
    exact_s = a
    rem = abs(exact_s - s_n)
    print(f"Telescoping N={n_terms}: s_{n_terms} = {s_n:.4f}, S = {exact_s:.4f}, |S - s_{n_terms}| = {rem:.4f}")

if __name__ == "__main__":
    solve_geometric_series(1.0, 0.5, 10)
    solve_telescoping_series(1.0, 10)
`,
  },

  typescript: {
    lang: 'typescript',
    label: 'TypeScript',
    filename: 'infiniteSeriesSolver.ts',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.2 Infinite Series
export function solveInfiniteSeriesGolden(a = 1.0, r = 0.5, nTerms = 10): string {
  let sGeo = 0;
  let sTel = 0;
  for (let k = 1; k <= nTerms; k++) {
    sGeo += a * Math.pow(r, k - 1);
    sTel += a / (k * (k + 1));
  }
  const exactGeo = a / (1.0 - r);
  const remGeo = Math.abs(exactGeo - sGeo);
  const exactTel = a;
  const remTel = Math.abs(exactTel - sTel);

  return [
    \`Geometric N=\${nTerms}: s_\${nTerms} = \${sGeo.toFixed(4)}, S = \${exactGeo.toFixed(4)}, |S - s_\${nTerms}| = \${remGeo.toFixed(4)}\`,
    \`Telescoping N=\${nTerms}: s_\${nTerms} = \${sTel.toFixed(4)}, S = \${exactTel.toFixed(4)}, |S - s_\${nTerms}| = \${remTel.toFixed(4)}\`,
  ].join('\\n');
}

console.log(solveInfiniteSeriesGolden(1.0, 0.5, 10));
`,
  },

  cpp: {
    lang: 'cpp',
    label: 'C++17',
    filename: 'infinite_series_solver.cpp',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.2 Infinite Series
#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    double a = 1.0, r = 0.5;
    int n_terms = 10;
    double s_geo = 0.0, s_tel = 0.0;

    for (int k = 1; k <= n_terms; ++k) {
        s_geo += a * std::pow(r, k - 1);
        s_tel += a / (static_cast<double>(k) * (k + 1));
    }

    double exact_geo = a / (1.0 - r);
    double rem_geo = std::fabs(exact_geo - s_geo);
    double exact_tel = a;
    double rem_tel = std::fabs(exact_tel - s_tel);

    std::cout << std::fixed << std::setprecision(4);
    std::cout << "Geometric N=" << n_terms << ": s_" << n_terms << " = " << s_geo
              << ", S = " << exact_geo << ", |S - s_" << n_terms << "| = " << rem_geo << "\\n";
    std::cout << "Telescoping N=" << n_terms << ": s_" << n_terms << " = " << s_tel
              << ", S = " << exact_tel << ", |S - s_" << n_terms << "| = " << rem_tel << "\\n";
    return 0;
}
`,
  },

  rust: {
    lang: 'rust',
    label: 'Rust',
    filename: 'infinite_series_solver.rs',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.2 Infinite Series
fn main() {
    let a: f64 = 1.0;
    let r: f64 = 0.5;
    let n_terms: usize = 10;
    let mut s_geo: f64 = 0.0;
    let mut s_tel: f64 = 0.0;

    for k in 1..=n_terms {
        s_geo += a * r.powi((k as i32) - 1);
        s_tel += a / ((k as f64) * ((k + 1) as f64));
    }

    let exact_geo = a / (1.0 - r);
    let rem_geo = (exact_geo - s_geo).abs();
    let exact_tel = a;
    let rem_tel = (exact_tel - s_tel).abs();

    println!(
        "Geometric N={0}: s_{0} = {1:.4}, S = {2:.4}, |S - s_{0}| = {3:.4}",
        n_terms, s_geo, exact_geo, rem_geo
    );
    println!(
        "Telescoping N={0}: s_{0} = {1:.4}, S = {2:.4}, |S - s_{0}| = {3:.4}",
        n_terms, s_tel, exact_tel, rem_tel
    );
}
`,
  },
};

