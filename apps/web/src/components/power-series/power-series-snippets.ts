/**
 * Thomas' Calculus 13e — Chapter 10.7: Power Series
 * Polyglot Code Twins (Python, TypeScript, C++, Rust)
 * Computing the Golden Case at x = 0.5, N = 8:
 * 1) Geometric Power Series ∑_{n=0}^8 x^n = 1/(1-x) (R = 1, I = (-1, 1))
 *    -> P_8(0.5) = 1.9961, f(0.5) = 2.0000, P'_8(0.5) = 3.9219 (Thm 21), I_8(0.5) = 0.6930 (Thm 22)
 * 2) Logarithmic Power Series ∑_{n=1}^8 (-1)^(n-1) x^n / n = ln(1+x) (R = 1, I = (-1, 1])
 *    -> P_8(0.5) = 0.4053, f(0.5) = 0.4055, |f(0.5) - P_8(0.5)| = 0.0001
 *
 * @author Kenan AY
 */

export type PowerSeriesSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export interface PowerSeriesSnippet {
  lang: PowerSeriesSnippetLang;
  label: string;
  filename: string;
  code: string;
  expectedOutput: string;
}

const EXPECTED_OUTPUT = `Geom Power Series (x=0.50, N=8): P_8 = 1.9961, f(x) = 2.0000, P'_8 = 3.9219, I_8 = 0.6930
Log Power Series  (x=0.50, N=8): P_8 = 0.4053, f(x) = 0.4055, |f - P_8| = 0.0001`;

export const POWER_SERIES_SNIPPETS: Record<
  PowerSeriesSnippetLang,
  PowerSeriesSnippet
> = {
  python: {
    lang: 'python',
    label: 'Python 3',
    filename: 'power_series_solver.py',
    expectedOutput: EXPECTED_OUTPUT,
    code: `# Developer: Kenan AY — Thomas' Calculus 13e §10.7 Power Series
import math

def solve_power_series(x: float = 0.5, degree_n: int = 8) -> None:
    p_geom = sum(x ** n for n in range(degree_n + 1))
    f_geom = 1.0 / (1.0 - x)
    dp_geom = sum(n * (x ** (n - 1)) for n in range(1, degree_n + 1))
    ip_geom = sum((x ** (n + 1)) / (n + 1) for n in range(degree_n + 1))

    p_log = sum((((-1.0) ** (n - 1)) * (x ** n)) / n for n in range(1, degree_n + 1))
    f_log = math.log(1.0 + x)
    err_log = abs(f_log - p_log)

    print(f"Geom Power Series (x={x:.2f}, N={degree_n}): P_{degree_n} = {p_geom:.4f}, f(x) = {f_geom:.4f}, P'_{degree_n} = {dp_geom:.4f}, I_{degree_n} = {ip_geom:.4f}")
    print(f"Log Power Series  (x={x:.2f}, N={degree_n}): P_{degree_n} = {p_log:.4f}, f(x) = {f_log:.4f}, |f - P_{degree_n}| = {err_log:.4f}")

if __name__ == "__main__":
    solve_power_series(0.5, 8)
`,
  },

  typescript: {
    lang: 'typescript',
    label: 'TypeScript',
    filename: 'powerSeriesSolver.ts',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.7 Power Series
export function solvePowerSeries(x = 0.5, degreeN = 8): string {
  let pGeom = 0;
  let dpGeom = 0;
  let ipGeom = 0;
  let pLog = 0;

  for (let n = 0; n <= degreeN; n++) {
    pGeom += Math.pow(x, n);
    if (n >= 1) {
      dpGeom += n * Math.pow(x, n - 1);
      const sign = n % 2 === 1 ? 1.0 : -1.0;
      pLog += (sign * Math.pow(x, n)) / n;
    }
    ipGeom += Math.pow(x, n + 1) / (n + 1);
  }

  const fGeom = 1.0 / (1.0 - x);
  const fLog = Math.log(1.0 + x);
  const errLog = Math.abs(fLog - pLog);

  return [
    \`Geom Power Series (x=\${x.toFixed(2)}, N=\${degreeN}): P_\${degreeN} = \${pGeom.toFixed(4)}, f(x) = \${fGeom.toFixed(4)}, P'_\${degreeN} = \${dpGeom.toFixed(4)}, I_\${degreeN} = \${ipGeom.toFixed(4)}\`,
    \`Log Power Series  (x=\${x.toFixed(2)}, N=\${degreeN}): P_\${degreeN} = \${pLog.toFixed(4)}, f(x) = \${fLog.toFixed(4)}, |f - P_\${degreeN}| = \${errLog.toFixed(4)}\`,
  ].join('\\n');
}

console.log(solvePowerSeries(0.5, 8));
`,
  },

  cpp: {
    lang: 'cpp',
    label: 'C++17',
    filename: 'power_series_solver.cpp',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.7 Power Series
#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    double x = 0.5;
    int degree_n = 8;
    double p_geom = 0.0, dp_geom = 0.0, ip_geom = 0.0, p_log = 0.0;

    for (int n = 0; n <= degree_n; ++n) {
        p_geom += std::pow(x, n);
        if (n >= 1) {
            dp_geom += n * std::pow(x, n - 1);
            double sign = (n % 2 == 1) ? 1.0 : -1.0;
            p_log += (sign * std::pow(x, n)) / n;
        }
        ip_geom += std::pow(x, n + 1) / (n + 1);
    }

    double f_geom = 1.0 / (1.0 - x);
    double f_log = std::log(1.0 + x);
    double err_log = std::abs(f_log - p_log);

    std::cout << std::fixed << std::setprecision(4);
    std::cout << "Geom Power Series (x=0.50, N=" << degree_n << "): P_" << degree_n << " = " << p_geom
              << ", f(x) = " << f_geom << ", P'_" << degree_n << " = " << dp_geom
              << ", I_" << degree_n << " = " << ip_geom << "\\n";
    std::cout << "Log Power Series  (x=0.50, N=" << degree_n << "): P_" << degree_n << " = " << p_log
              << ", f(x) = " << f_log << ", |f - P_" << degree_n << "| = " << err_log << "\\n";
    return 0;
}
`,
  },

  rust: {
    lang: 'rust',
    label: 'Rust',
    filename: 'power_series_solver.rs',
    expectedOutput: EXPECTED_OUTPUT,
    code: `// Developer: Kenan AY — Thomas' Calculus 13e §10.7 Power Series
fn main() {
    let x: f64 = 0.5;
    let degree_n: i32 = 8;
    let mut p_geom: f64 = 0.0;
    let mut dp_geom: f64 = 0.0;
    let mut ip_geom: f64 = 0.0;
    let mut p_log: f64 = 0.0;

    for n in 0..=degree_n {
        let nf = n as f64;
        p_geom += x.powi(n);
        if n >= 1 {
            dp_geom += nf * x.powi(n - 1);
            let sign = if n % 2 == 1 { 1.0 } else { -1.0 };
            p_log += (sign * x.powi(n)) / nf;
        }
        ip_geom += x.powi(n + 1) / (nf + 1.0);
    }

    let f_geom = 1.0 / (1.0 - x);
    let f_log = (1.0 + x).ln();
    let err_log = (f_log - p_log).abs();

    println!(
        "Geom Power Series (x={:.2}, N={}): P_{} = {:.4}, f(x) = {:.4}, P'_{} = {:.4}, I_{} = {:.4}",
        x, degree_n, degree_n, p_geom, f_geom, degree_n, dp_geom, degree_n, ip_geom
    );
    println!(
        "Log Power Series  (x={:.2}, N={}): P_{} = {:.4}, f(x) = {:.4}, |f - P_{}| = {:.4}",
        x, degree_n, degree_n, p_log, f_log, degree_n, err_log
    );
}
`,
  },
};
