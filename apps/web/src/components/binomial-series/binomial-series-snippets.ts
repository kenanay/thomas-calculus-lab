export type BinomialSeriesSnippetLanguage = 'python' | 'typescript' | 'cpp' | 'rust';

export const BINOMIAL_SERIES_SNIPPETS: Record<BinomialSeriesSnippetLanguage, string> = {
  python: `# Developer: Kenan AY
# Thomas' Calculus 13e — Section 10.10: The Binomial Series & Taylor Applications

import math

def binom_coeff(m: float, k: int) -> float:
    c = 1.0
    for i in range(k):
        c *= (m - i) / (i + 1)
    return c

def eval_binomial(m: float, x: float, n: int) -> tuple[float, float, float]:
    p_n = sum(binom_coeff(m, k) * (x ** k) for k in range(n + 1))
    exact = (1.0 + x) ** m
    return p_n, exact, abs(exact - p_n)

def eval_gaussian_integral(x: float, n: int) -> float:
    return sum(
        ((-1.0) ** k) * (x ** (2 * k + 1)) / ((2 * k + 1) * math.factorial(k))
        for k in range(n + 1)
    )

p_sqrt, ex_sqrt, err_sqrt = eval_binomial(0.5, 0.5, 4)
p_rsqrt, ex_rsqrt, err_rsqrt = eval_binomial(-0.5, 0.5, 4)
s_gauss = eval_gaussian_integral(0.5, 4)

print(f"Binomial (1+0.50)^(0.5) (n=4): P_4 = {p_sqrt:.6f}, exact = {ex_sqrt:.6f}, |err| = {err_sqrt:.6f}")
print(f"Binomial (1+0.50)^(-0.5) (n=4): P_4 = {p_rsqrt:.6f}, exact = {ex_rsqrt:.6f}, |err| = {err_rsqrt:.6f}")
print(f"Gaussian Integral int_0^0.50 exp(-t^2)dt (n=4): S_4 = {s_gauss:.6f}")`,

  typescript: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 10.10: The Binomial Series & Taylor Applications

function binomCoeff(m: number, k: number): number {
  let c = 1;
  for (let i = 0; i < k; i += 1) {
    c *= (m - i) / (i + 1);
  }
  return c;
}

function fact(n: number): number {
  let r = 1;
  for (let i = 2; i <= n; i += 1) r *= i;
  return r;
}

const x = 0.5;
const n = 4;
let pSqrt = 0;
let pRsqrt = 0;
let sGauss = 0;

for (let k = 0; k <= n; k += 1) {
  pSqrt += binomCoeff(0.5, k) * Math.pow(x, k);
  pRsqrt += binomCoeff(-0.5, k) * Math.pow(x, k);
  const sign = k % 2 === 0 ? 1 : -1;
  sGauss += (sign * Math.pow(x, 2 * k + 1)) / ((2 * k + 1) * fact(k));
}

const exSqrt = Math.pow(1 + x, 0.5);
const exRsqrt = Math.pow(1 + x, -0.5);

console.log(\`Binomial (1+0.50)^(0.5) (n=4): P_4 = \${pSqrt.toFixed(6)}, exact = \${exSqrt.toFixed(6)}, |err| = \${Math.abs(exSqrt - pSqrt).toFixed(6)}\`);
console.log(\`Binomial (1+0.50)^(-0.5) (n=4): P_4 = \${pRsqrt.toFixed(6)}, exact = \${exRsqrt.toFixed(6)}, |err| = \${Math.abs(exRsqrt - pRsqrt).toFixed(6)}\`);
console.log(\`Gaussian Integral int_0^0.50 exp(-t^2)dt (n=4): S_4 = \${sGauss.toFixed(6)}\`);`,

  cpp: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 10.10: The Binomial Series & Taylor Applications

#include <cmath>
#include <iomanip>
#include <iostream>

double binomCoeff(double m, int k) {
  double c = 1.0;
  for (int i = 0; i < k; ++i) {
    c *= (m - i) / (i + 1);
  }
  return c;
}

double fact(int n) {
  double r = 1.0;
  for (int i = 2; i <= n; ++i) r *= i;
  return r;
}

int main() {
  double x = 0.5;
  int n = 4;
  double pSqrt = 0.0, pRsqrt = 0.0, sGauss = 0.0;
  for (int k = 0; k <= n; ++k) {
    pSqrt += binomCoeff(0.5, k) * std::pow(x, k);
    pRsqrt += binomCoeff(-0.5, k) * std::pow(x, k);
    double sign = (k % 2 == 0) ? 1.0 : -1.0;
    sGauss += sign * std::pow(x, 2 * k + 1) / ((2 * k + 1) * fact(k));
  }
  double exSqrt = std::pow(1.0 + x, 0.5);
  double exRsqrt = std::pow(1.0 + x, -0.5);

  std::cout << std::fixed << std::setprecision(6);
  std::cout << "Binomial (1+0.50)^(0.5) (n=4): P_4 = " << pSqrt
            << ", exact = " << exSqrt << ", |err| = " << std::fabs(exSqrt - pSqrt) << "\\n";
  std::cout << "Binomial (1+0.50)^(-0.5) (n=4): P_4 = " << pRsqrt
            << ", exact = " << exRsqrt << ", |err| = " << std::fabs(exRsqrt - pRsqrt) << "\\n";
  std::cout << "Gaussian Integral int_0^0.50 exp(-t^2)dt (n=4): S_4 = " << sGauss << "\\n";
  return 0;
}`,

  rust: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 10.10: The Binomial Series & Taylor Applications

fn binom_coeff(m: f64, k: usize) -> f64 {
    let mut c = 1.0_f64;
    for i in 0..k {
        c *= (m - (i as f64)) / ((i + 1) as f64);
    }
    c
}

fn fact(n: usize) -> f64 {
    (1..=n).fold(1.0_f64, |acc, v| acc * (v as f64))
}

fn main() {
    let x = 0.5_f64;
    let n = 4_usize;
    let mut p_sqrt = 0.0_f64;
    let mut p_rsqrt = 0.0_f64;
    let mut s_gauss = 0.0_f64;

    for k in 0..=n {
        p_sqrt += binom_coeff(0.5, k) * x.powi(k as i32);
        p_rsqrt += binom_coeff(-0.5, k) * x.powi(k as i32);
        let sign = if k % 2 == 0 { 1.0 } else { -1.0 };
        let power = (2 * k + 1) as i32;
        s_gauss += sign * x.powi(power) / ((power as f64) * fact(k));
    }

    let ex_sqrt = (1.0 + x).powf(0.5);
    let ex_rsqrt = (1.0 + x).powf(-0.5);

    println!(
        "Binomial (1+0.50)^(0.5) (n=4): P_4 = {:.6}, exact = {:.6}, |err| = {:.6}",
        p_sqrt, ex_sqrt, (ex_sqrt - p_sqrt).abs()
    );
    println!(
        "Binomial (1+0.50)^(-0.5) (n=4): P_4 = {:.6}, exact = {:.6}, |err| = {:.6}",
        p_rsqrt, ex_rsqrt, (ex_rsqrt - p_rsqrt).abs()
    );
    println!(
        "Gaussian Integral int_0^0.50 exp(-t^2)dt (n=4): S_4 = {:.6}",
        s_gauss
    );
}`
};

export const BINOMIAL_SERIES_EXPECTED_OUTPUT = [
  'Binomial (1+0.50)^(0.5) (n=4): P_4 = 1.224121, exact = 1.224745, |err| = 0.000624',
  'Binomial (1+0.50)^(-0.5) (n=4): P_4 = 0.821777, exact = 0.816497, |err| = 0.005281',
  'Gaussian Integral int_0^0.50 exp(-t^2)dt (n=4): S_4 = 0.461281'
].join('\n');

