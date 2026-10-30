export type SupportedLanguage = 'typescript' | 'python' | 'rust' | 'cpp' | 'c';

export type CodeSnippet = Readonly<{
  language: SupportedLanguage;
  label: string;
  compiler: string;
  code: string;
}>;

export const ONE_SIDED_SNIPPETS: readonly CodeSnippet[] = [
  {
    language: 'typescript',
    label: 'TypeScript',
    compiler: 'TypeScript 6.0 (Node 22 / Bun)',
    code: `// Thomas' Calculus 13e §2.4 - One-Sided Limits & AI ReLU Subgradients
// Theorem 6: lim_{x -> c} f(x) = L <=> lim_{x -> c-} f(x) = lim_{x -> c+} f(x) = L

interface OneSidedResult {
  leftLimit: number;
  rightLimit: number;
  twoSidedLimit: number | null;
  twoSidedExists: boolean;
}

function evaluateHeaviside(h = 1e-5): OneSidedResult {
  const c = 0.0;
  const leftVal = (c - h) < 0.0 ? 0.0 : 1.0;
  const rightVal = (c + h) < 0.0 ? 0.0 : 1.0;
  const match = Math.abs(leftVal - rightVal) < 1e-4;
  return {
    leftLimit: leftVal,
    rightLimit: rightVal,
    twoSidedLimit: match ? leftVal : null,
    twoSidedExists: match
  };
}

function evaluatePiecewise(h = 1e-5): OneSidedResult {
  const c = 2.0;
  const f = (x: number) => (x < 2.0 ? x + 1.0 : 5.0 - x);
  const leftVal = f(c - h);
  const rightVal = f(c + h);
  const match = Math.abs(leftVal - rightVal) < 1e-4;
  return {
    leftLimit: leftVal,
    rightLimit: rightVal,
    twoSidedLimit: match ? (leftVal + rightVal) / 2 : null,
    twoSidedExists: match
  };
}

// AI ReLU directional derivatives at x = 0
function reluDirectionalDerivatives(h = 1e-5) {
  const relu = (x: number) => Math.max(0.0, x);
  const leftDeriv = (relu(0.0) - relu(-h)) / h; // 0.0
  const rightDeriv = (relu(h) - relu(0.0)) / h; // 1.0
  return { leftDeriv, rightDeriv, subgradient: [0.0, 1.0] as const };
}

console.log("Heaviside at 0:", evaluateHeaviside());
console.log("Piecewise at 2:", evaluatePiecewise());
console.log("ReLU at 0:", reluDirectionalDerivatives());
`
  },
  {
    language: 'python',
    label: 'Python',
    compiler: 'Python 3.11+ / PyPy',
    code: `# Thomas' Calculus 13e §2.4 - One-Sided Limits & AI ReLU Subgradients
# Theorem 6: lim_{x -> c} f(x) = L <=> lim_{x -> c-} f(x) = lim_{x -> c+} f(x) = L

def heaviside(x: float) -> float:
    return 0.0 if x < 0.0 else 1.0

def piecewise(x: float) -> float:
    return (x + 1.0) if x < 2.0 else (5.0 - x)

def check_two_sided(f, c: float, h: float = 1e-5):
    left_val = f(c - h)
    right_val = f(c + h)
    exists = abs(left_val - right_val) < 1e-4
    limit_val = (left_val + right_val) / 2.0 if exists else None
    return left_val, right_val, exists, limit_val

def relu_subgradient(h: float = 1e-5):
    relu = lambda x: max(0.0, x)
    left_deriv = (relu(0.0) - relu(-h)) / h
    right_deriv = (relu(h) - relu(0.0)) / h
    # Subdifferential at x=0 is the interval [0.0, 1.0]
    return left_deriv, right_deriv, (0.0, 1.0)

if __name__ == "__main__":
    h_left, h_right, h_exists, h_lim = check_two_sided(heaviside, 0.0)
    print(f"Heaviside @ 0: Left={h_left}, Right={h_right}, Exists={h_exists}")

    p_left, p_right, p_exists, p_lim = check_two_sided(piecewise, 2.0)
    print(f"Piecewise @ 2: Left={p_left:.4f}, Right={p_right:.4f}, Limit={p_lim:.4f}")

    d_left, d_right, subgrad = relu_subgradient()
    print(f"ReLU @ 0: LeftSlope={d_left:.1f}, RightSlope={d_right:.1f}, Subgrad={subgrad}")
`
  },
  {
    language: 'rust',
    label: 'Rust',
    compiler: 'Rust 1.92+ (rustc / cargo)',
    code: `// Thomas' Calculus 13e §2.4 - One-Sided Limits & AI ReLU Subgradients
// Theorem 6: Two-Sided Limit Existence

fn heaviside(x: f64) -> f64 {
    if x < 0.0 { 0.0 } else { 1.0 }
}

fn piecewise(x: f64) -> f64 {
    if x < 2.0 { x + 1.0 } else { 5.0 - x }
}

fn check_limit<F: Fn(f64) -> f64>(f: F, c: f64, h: f64) -> (f64, f64, Option<f64>) {
    let left = f(c - h);
    let right = f(c + h);
    if (left - right).abs() < 1e-4 {
        (left, right, Some((left + right) / 2.0))
    } else {
        (left, right, None)
    }
}

fn main() {
    let (h_l, h_r, h_lim) = check_limit(heaviside, 0.0, 1e-5);
    println!("Heaviside: Left={}, Right={}, Exists={}", h_l, h_r, h_lim.is_some());

    let (p_l, p_r, p_lim) = check_limit(piecewise, 2.0, 1e-5);
    println!("Piecewise: Left={:.4}, Right={:.4}, Limit={:?}", p_l, p_r, p_lim);

    // AI ReLU directional derivatives
    let relu = |x: f64| x.max(0.0);
    let h = 1e-5;
    let d_l = (relu(0.0) - relu(-h)) / h;
    let d_r = (relu(h) - relu(0.0)) / h;
    println!("ReLU: LeftSlope={:.1}, RightSlope={:.1}, Subdifferential=[0.0, 1.0]", d_l, d_r);
}
`
  },
  {
    language: 'cpp',
    label: 'C++',
    compiler: 'C++20 (clang++ / g++)',
    code: `// Thomas' Calculus 13e §2.4 - One-Sided Limits & AI ReLU Subgradients
#include <iostream>
#include <cmath>
#include <optional>
#include <algorithm>

double heaviside(double x) {
    return (x < 0.0) ? 0.0 : 1.0;
}

double piecewise(double x) {
    return (x < 2.0) ? (x + 1.0) : (5.0 - x);
}

std::optional<double> check_limit(double (*f)(double), double c, double h, double &left, double &right) {
    left = f(c - h);
    right = f(c + h);
    if (std::abs(left - right) < 1e-4) {
        return (left + right) / 2.0;
    }
    return std::nullopt;
}

int main() {
    double l1, r1, l2, r2;
    auto res1 = check_limit(heaviside, 0.0, 1e-5, l1, r1);
    std::cout << "Heaviside: Left=" << l1 << ", Right=" << r1
              << ", Exists=" << (res1.has_value() ? "true" : "false") << "\\n";

    auto res2 = check_limit(piecewise, 2.0, 1e-5, l2, r2);
    std::cout << "Piecewise: Left=" << l2 << ", Right=" << r2
              << ", Limit=" << res2.value_or(-1.0) << "\\n";

    // ReLU directional slopes
    auto relu = [](double x) { return std::max(0.0, x); };
    double h = 1e-5;
    double dl = (relu(0.0) - relu(-h)) / h;
    double dr = (relu(h) - relu(0.0)) / h;
    std::cout << "ReLU: LeftSlope=" << dl << ", RightSlope=" << dr
              << ", Subgrad=[0.0, 1.0]\\n";
    return 0;
}
`
  },
  {
    language: 'c',
    label: 'C',
    compiler: 'C11 (clang / gcc)',
    code: `// Thomas' Calculus 13e §2.4 - One-Sided Limits & AI ReLU Subgradients
#include <stdio.h>
#include <math.h>
#include <stdbool.h>

double heaviside(double x) {
    return (x < 0.0) ? 0.0 : 1.0;
}

double piecewise(double x) {
    return (x < 2.0) ? (x + 1.0) : (5.0 - x);
}

bool check_limit(double (*f)(double), double c, double h, double *left, double *right, double *limit) {
    *left = f(c - h);
    *right = f(c + h);
    if (fabs(*left - *right) < 1e-4) {
        *limit = (*left + *right) / 2.0;
        return true;
    }
    return false;
}

int main(void) {
    double l, r, lim;
    bool exists = check_limit(heaviside, 0.0, 1e-5, &l, &r, &lim);
    printf("Heaviside: Left=%.1f, Right=%.1f, Exists=%s\\n", l, r, exists ? "true" : "false");

    exists = check_limit(piecewise, 2.0, 1e-5, &l, &r, &lim);
    printf("Piecewise: Left=%.4f, Right=%.4f, Limit=%.4f\\n", l, r, lim);

    // AI ReLU directional slopes
    double h = 1e-5;
    double dl = (0.0 - 0.0) / h;
    double dr = (h - 0.0) / h;
    printf("ReLU @ 0: LeftSlope=%.1f, RightSlope=%.1f, Subdifferential=[0.0, 1.0]\\n", dl, dr);
    return 0;
}
`
  }
];
