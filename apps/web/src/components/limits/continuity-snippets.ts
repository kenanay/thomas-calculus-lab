export type SupportedLanguage = 'typescript' | 'python' | 'rust' | 'cpp' | 'c';

export type CodeSnippet = Readonly<{
  language: SupportedLanguage;
  label: string;
  compiler: string;
  code: string;
}>;

export const CONTINUITY_SNIPPETS: readonly CodeSnippet[] = [
  {
    language: 'typescript',
    label: 'TypeScript',
    compiler: 'TypeScript 6.0 (Node 22 / Bun)',
    code: `// Thomas' Calculus 13e §2.5 - Continuity, IVT & AI Smooth Surrogates
// 3-Condition Continuity Test:
// 1. f(c) is defined
// 2. lim_{x -> c} f(x) exists
// 3. lim_{x -> c} f(x) == f(c)

function checkContinuity(
  f: (x: number) => number | null,
  c: number,
  h = 1e-5,
  tol = 1e-4
) {
  const fc = f(c);
  const cond1Defined = fc !== null && Number.isFinite(fc);

  const leftLim = f(c - h);
  const rightLim = f(c + h);
  const cond2LimitExists = leftLim !== null && rightLim !== null && Math.abs(leftLim - rightLim) < tol;
  const limVal = cond2LimitExists ? (leftLim! + rightLim!) / 2.0 : null;

  const cond3Equals = cond1Defined && cond2LimitExists && Math.abs(limVal! - fc!) < tol;
  const isContinuous = cond1Defined && cond2LimitExists && cond3Equals;

  return { isContinuous, cond1Defined, cond2LimitExists, cond3Equals, fc, limVal };
}

// Theorem 11: Intermediate Value Theorem (IVT) root finding via Bisection
function ivtBisection(f: (x: number) => number, a: number, b: number, targetY = 0.0, maxIter = 20) {
  let left = Math.min(a, b);
  let right = Math.max(a, b);
  for (let i = 0; i < maxIter; i += 1) {
    const mid = (left + right) / 2.0;
    const gMid = f(mid) - targetY;
    if (Math.abs(gMid) < 1e-6) return mid;
    const gLeft = f(left) - targetY;
    if (gLeft * gMid <= 0) right = mid;
    else left = mid;
  }
  return (left + right) / 2.0;
}

// AI Smooth Surrogate: Temperature-scaled Sigmoid sigma(k * x)
function smoothSigmoid(x: number, k = 4.0) {
  const z = k * x;
  const sigmoid = 1.0 / (1.0 + Math.exp(-z));
  const grad = k * sigmoid * (1.0 - sigmoid); // Continuous gradient for backprop
  return { sigmoid, grad };
}

// Example: f(x) = x^3 - x - 1 on [1, 2]
const poly = (x: number) => x * x * x - x - 1.0;
console.log("Continuity of poly at 1:", checkContinuity(poly, 1.0));
console.log("IVT Root of poly in [1, 2]:", ivtBisection(poly, 1.0, 2.0, 0.0));
console.log("AI Smooth Sigmoid at 0.5 (k=4):", smoothSigmoid(0.5, 4.0));
`
  },
  {
    language: 'python',
    label: 'Python',
    compiler: 'Python 3.11+ / PyPy',
    code: `# Thomas' Calculus 13e §2.5 - Continuity, IVT & AI Smooth Surrogates
import math

def check_continuity(f, c: float, h: float = 1e-5, tol: float = 1e-4):
    fc = f(c)
    cond1 = fc is not None and math.isfinite(fc)

    l_lim = f(c - h)
    r_lim = f(c + h)
    cond2 = (l_lim is not None and r_lim is not None and abs(l_lim - r_lim) < tol)
    lim_val = (l_lim + r_lim) / 2.0 if cond2 else None

    cond3 = cond1 and cond2 and abs(lim_val - fc) < tol
    is_continuous = cond1 and cond2 and cond3
    return is_continuous, cond1, cond2, cond3, fc, lim_val

def ivt_bisection(f, a: float, b: float, target_y: float = 0.0, max_iter: int = 20) -> float:
    left, right = min(a, b), max(a, b)
    for _ in range(max_iter):
        mid = (left + right) / 2.0
        g_mid = f(mid) - target_y
        if abs(g_mid) < 1e-6:
            return mid
        if (f(left) - target_y) * g_mid <= 0:
            right = mid
        else:
            left = mid
    return (left + right) / 2.0

def smooth_sigmoid(x: float, k: float = 4.0):
    sig = 1.0 / (1.0 + math.exp(-k * x))
    grad = k * sig * (1.0 - sig)  # Non-zero gradient everywhere
    return sig, grad

if __name__ == "__main__":
    poly = lambda x: x**3 - x - 1.0
    c_root = ivt_bisection(poly, 1.0, 2.0, 0.0)
    print(f"IVT Bisection Root: c = {c_root:.5f}, f(c) = {poly(c_root):.6f}")

    is_cont, c1, c2, c3, _, _ = check_continuity(poly, 1.0)
    print(f"Continuity @ 1: {is_cont} (Cond1={c1}, Cond2={c2}, Cond3={c3})")

    sig, grad = smooth_sigmoid(0.0, k=4.0)
    print(f"Sigmoid @ 0: val={sig:.2f}, grad={grad:.2f}")
`
  },
  {
    language: 'rust',
    label: 'Rust',
    compiler: 'Rust 1.92+ (rustc / cargo)',
    code: `// Thomas' Calculus 13e §2.5 - Continuity, IVT & AI Smooth Surrogates

fn check_continuity<F: Fn(f64) -> Option<f64>>(f: F, c: f64, h: f64, tol: f64) -> bool {
    let fc = match f(c) {
        Some(v) if v.is_finite() => v,
        _ => return false, // Condition 1 fails
    };

    let l_lim = f(c - h);
    let r_lim = f(c + h);
    match (l_lim, r_lim) {
        (Some(l), Some(r)) if (l - r).abs() < tol => {
            let lim_val = (l + r) / 2.0;
            (lim_val - fc).abs() < tol // Condition 3
        }
        _ => false, // Condition 2 fails
    }
}

fn ivt_bisection<F: Fn(f64) -> f64>(f: F, mut left: f64, mut right: f64, target_y: f64) -> f64 {
    for _ in 0..22 {
        let mid = (left + right) / 2.0;
        let g_mid = f(mid) - target_y;
        if g_mid.abs() < 1e-6 {
            return mid;
        }
        if (f(left) - target_y) * g_mid <= 0.0 {
            right = mid;
        } else {
            left = mid;
        }
    }
    (left + right) / 2.0
}

fn smooth_sigmoid(x: f64, k: f64) -> (f64, f64) {
    let sig = 1.0 / (1.0 + (-k * x).exp());
    let grad = k * sig * (1.0 - sig);
    (sig, grad)
}

fn main() {
    let poly = |x: f64| x.powi(3) - x - 1.0;
    let root = ivt_bisection(poly, 1.0, 2.0, 0.0);
    println!("IVT Bisection Root: c = {:.5}", root);

    let is_cont = check_continuity(|x| Some(poly(x)), 1.0, 1e-5, 1e-4);
    println!("Poly continuity at 1: {}", is_cont);

    let (sig, grad) = smooth_sigmoid(0.0, 4.0);
    println!("Sigmoid at 0: val={:.2}, grad={:.2}", sig, grad);
}
`
  },
  {
    language: 'cpp',
    label: 'C++',
    compiler: 'C++20 (clang++ / g++)',
    code: `// Thomas' Calculus 13e §2.5 - Continuity, IVT & AI Smooth Surrogates
#include <iostream>
#include <cmath>
#include <optional>

bool check_continuity(double (*f)(double), double c, double h = 1e-5, double tol = 1e-4) {
    double fc = f(c);
    if (std::isnan(fc) || std::isinf(fc)) return false;

    double l_lim = f(c - h);
    double r_lim = f(c + h);
    if (std::abs(l_lim - r_lim) >= tol) return false;

    double lim_val = (l_lim + r_lim) / 2.0;
    return std::abs(lim_val - fc) < tol;
}

double ivt_bisection(double (*f)(double), double a, double b, double target_y = 0.0) {
    double left = std::min(a, b);
    double right = std::max(a, b);
    for (int i = 0; i < 22; ++i) {
        double mid = (left + right) / 2.0;
        double g_mid = f(mid) - target_y;
        if (std::abs(g_mid) < 1e-6) return mid;
        if ((f(left) - target_y) * g_mid <= 0.0) {
            right = mid;
        } else {
            left = mid;
        }
    }
    return (left + right) / 2.0;
}

std::pair<double, double> smooth_sigmoid(double x, double k = 4.0) {
    double sig = 1.0 / (1.0 + std::exp(-k * x));
    double grad = k * sig * (1.0 - sig);
    return {sig, grad};
}

double poly(double x) { return x * x * x - x - 1.0; }

int main() {
    double root = ivt_bisection(poly, 1.0, 2.0, 0.0);
    std::cout << "IVT Root: c = " << root << "\\n";
    std::cout << "Continuity: " << (check_continuity(poly, 1.0) ? "true" : "false") << "\\n";

    auto [sig, grad] = smooth_sigmoid(0.0, 4.0);
    std::cout << "Sigmoid: val=" << sig << ", grad=" << grad << "\\n";
    return 0;
}
`
  },
  {
    language: 'c',
    label: 'C',
    compiler: 'C11 (clang / gcc)',
    code: `// Thomas' Calculus 13e §2.5 - Continuity, IVT & AI Smooth Surrogates
#include <stdio.h>
#include <math.h>
#include <stdbool.h>

bool check_continuity(double (*f)(double), double c, double h, double tol) {
    double fc = f(c);
    if (isnan(fc) || isinf(fc)) return false;

    double l_lim = f(c - h);
    double r_lim = f(c + h);
    if (fabs(l_lim - r_lim) >= tol) return false;

    double lim_val = (l_lim + r_lim) / 2.0;
    return fabs(lim_val - fc) < tol;
}

double ivt_bisection(double (*f)(double), double a, double b, double target_y) {
    double left = (a < b) ? a : b;
    double right = (a > b) ? a : b;
    for (int i = 0; i < 22; ++i) {
        double mid = (left + right) / 2.0;
        double g_mid = f(mid) - target_y;
        if (fabs(g_mid) < 1e-6) return mid;
        if ((f(left) - target_y) * g_mid <= 0.0) {
            right = mid;
        } else {
            left = mid;
        }
    }
    return (left + right) / 2.0;
}

double poly(double x) {
    return x * x * x - x - 1.0;
}

int main(void) {
    double root = ivt_bisection(poly, 1.0, 2.0, 0.0);
    printf("IVT Bisection Root: c = %.5f\\n", root);

    bool is_cont = check_continuity(poly, 1.0, 1e-5, 1e-4);
    printf("Poly continuity at 1: %s\\n", is_cont ? "true" : "false");

    double k = 4.0;
    double sig = 1.0 / (1.0 + exp(-k * 0.0));
    double grad = k * sig * (1.0 - sig);
    printf("Sigmoid at 0: val=%.2f, grad=%.2f\\n", sig, grad);
    return 0;
}
`
  }
];
