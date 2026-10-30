export type SupportedLanguage = 'typescript' | 'python' | 'rust' | 'cpp' | 'c';

export type CodeSnippet = Readonly<{
  language: SupportedLanguage;
  label: string;
  compiler: string;
  code: string;
}>;

export const DERIVATIVE_EXPECTED = {
  a: 1.0,
  exactDerivative: 2.0,
  tangentIntercept: -1.0,
  hSteps: [0.5, 0.1, 0.001],
  slopesH05: {left: 1.5, right: 2.5},
  slopesH01: {left: 1.9, right: 2.1},
  slopesH001: {left: 1.999, right: 2.001},
  cornerLeft: -1.0,
  cornerRight: 1.0,
  lossAt5: 5.0,
  gradAt5: 4.0,
  updatedWeight: 4.6,
  updatedLoss: 3.56
} as const;

export const DERIVATIVE_SNIPPETS: readonly CodeSnippet[] = [
  {
    language: 'typescript',
    label: 'TypeScript',
    compiler: 'TypeScript 6.0 (Node 22 / Bun)',
    code: `// Thomas' Calculus 13e §3.1 - Tangents and the Derivative at a Point
// Golden Case: f(x) = x^2 at a = 1.0, f'(1) = 2.0; Tangent: y = 2x - 1

function f(x: number): number {
  return x * x;
}

function differenceQuotient(
  fn: (x: number) => number,
  a: number,
  h: number
): number | null {
  if (Math.abs(h) < 1e-12) return null; // 0/0 singular
  return (fn(a + h) - fn(a)) / h;
}

const a = 1.0;
const exactDerivative = 2.0 * a; // 2.0
const hSteps = [0.5, 0.1, 0.001];

console.log("=== Golden Case 1: f(x)=x^2 at a=1.0 ===");
console.log("Analytic Tangent Slope f'(1):", exactDerivative.toFixed(4));
console.log("Tangent Line Equation: y = 2x - 1");

for (const h of hSteps) {
  const leftSlope = differenceQuotient(f, a, -h);
  const rightSlope = differenceQuotient(f, a, h);
  console.log(\`h = \${h.toFixed(3)} -> Left: \${leftSlope?.toFixed(4)}, Right: \${rightSlope?.toFixed(4)}\`);
}

// Corner Case: f(x) = |x| at 0.0
const absFn = (x: number) => Math.abs(x);
const absLeft = differenceQuotient(absFn, 0.0, -0.01);  // -1.0
const absRight = differenceQuotient(absFn, 0.0, 0.01);  // +1.0
console.log(\`Corner |x| at 0 -> Left: \${absLeft?.toFixed(1)}, Right: \${absRight?.toFixed(1)} (Derivative DNE)\`);

// AI Bridge: Single-parameter loss gradient descent step
// L(w) = (w - 3)^2 + 1, dL/dw = 2*(w - 3)
const w = 5.0;
const lr = 0.1;
const loss = (w - 3) ** 2 + 1; // 5.0
const grad = 2 * (w - 3);      // 4.0
const nextW = w - lr * grad;   // 4.6
const nextLoss = (nextW - 3) ** 2 + 1; // 3.56
console.log(\`Loss at w=5: \${loss.toFixed(2)}, Grad: \${grad.toFixed(2)} -> Next w: \${nextW.toFixed(2)}, Next Loss: \${nextLoss.toFixed(2)}\`);
`
  },
  {
    language: 'python',
    label: 'Python',
    compiler: 'Python 3.11+ / PyPy',
    code: `# Thomas' Calculus 13e §3.1 - Tangents and the Derivative at a Point
# Golden Case: f(x) = x^2 at a = 1.0, f'(1) = 2.0; Tangent: y = 2x - 1
from typing import Callable, Optional

def f(x: float) -> float:
    return x * x

def difference_quotient(fn: Callable[[float], float], a: float, h: float) -> Optional[float]:
    if abs(h) < 1e-12:
        return None  # 0/0 singular
    return (fn(a + h) - fn(a)) / h

a = 1.0
exact_derivative = 2.0 * a  # 2.0
h_steps = [0.5, 0.1, 0.001]

print("=== Golden Case 1: f(x)=x^2 at a=1.0 ===")
print(f"Analytic Tangent Slope f'(1): {exact_derivative:.4f}")
print("Tangent Line Equation: y = 2x - 1")

for h in h_steps:
    left_slope = difference_quotient(f, a, -h)
    right_slope = difference_quotient(f, a, h)
    print(f"h = {h:.3f} -> Left: {left_slope:.4f}, Right: {right_slope:.4f}")

# Corner Case: f(x) = |x| at 0.0
abs_fn = lambda x: abs(x)
abs_left = difference_quotient(abs_fn, 0.0, -0.01)  # -1.0
abs_right = difference_quotient(abs_fn, 0.0, 0.01)  # +1.0
print(f"Corner |x| at 0 -> Left: {abs_left:.1f}, Right: {abs_right:.1f} (Derivative DNE)")

# AI Bridge: Single-parameter loss gradient descent step
w = 5.0
lr = 0.1
loss = (w - 3.0) ** 2 + 1.0  # 5.0
grad = 2.0 * (w - 3.0)       # 4.0
next_w = w - lr * grad       # 4.6
next_loss = (next_w - 3.0) ** 2 + 1.0  # 3.56
print(f"Loss at w=5: {loss:.2f}, Grad: {grad:.2f} -> Next w: {next_w:.2f}, Next Loss: {next_loss:.2f}")
`
  },
  {
    language: 'rust',
    label: 'Rust',
    compiler: 'Rust 1.92+ (rustc --edition=2021)',
    code: `// Thomas' Calculus 13e §3.1 - Tangents and the Derivative at a Point
// Golden Case: f(x) = x^2 at a = 1.0, f'(1) = 2.0; Tangent: y = 2x - 1

fn f(x: f64) -> f64 {
    x * x
}

pub fn difference_quotient<F: Fn(f64) -> f64>(fn_ref: &F, a: f64, h: f64) -> Option<f64> {
    if h.abs() < 1e-12 {
        None // 0/0 singular
    } else {
        Some((fn_ref(a + h) - fn_ref(a)) / h)
    }
}

fn main() {
    let a = 1.0;
    let exact_derivative = 2.0 * a; // 2.0
    let h_steps = [0.5, 0.1, 0.001];

    println!("=== Golden Case 1: f(x)=x^2 at a=1.0 ===");
    println!("Analytic Tangent Slope f'(1): {:.4}", exact_derivative);
    println!("Tangent Line Equation: y = 2x - 1");

    for &h in &h_steps {
        let left_slope = difference_quotient(&f, a, -h).unwrap();
        let right_slope = difference_quotient(&f, a, h).unwrap();
        println!("h = {:.3} -> Left: {:.4}, Right: {:.4}", h, left_slope, right_slope);
    }

    // Corner Case: f(x) = |x| at 0.0
    let abs_fn = |x: f64| x.abs();
    let abs_left = difference_quotient(&abs_fn, 0.0, -0.01).unwrap();
    let abs_right = difference_quotient(&abs_fn, 0.0, 0.01).unwrap();
    println!("Corner |x| at 0 -> Left: {:.1}, Right: {:.1} (Derivative DNE)", abs_left, abs_right);

    // AI Bridge: Single-parameter loss gradient descent step
    let w = 5.0;
    let lr = 0.1;
    let loss = (w - 3.0).powi(2) + 1.0; // 5.0
    let grad = 2.0 * (w - 3.0);         // 4.0
    let next_w = w - lr * grad;         // 4.6
    let next_loss = (next_w - 3.0).powi(2) + 1.0; // 3.56
    println!("Loss at w=5: {:.2}, Grad: {:.2} -> Next w: {:.2}, Next Loss: {:.2}", loss, grad, next_w, next_loss);
}
`
  },
  {
    language: 'cpp',
    label: 'C++',
    compiler: 'C++20 (clang++ / g++)',
    code: `// Thomas' Calculus 13e §3.1 - Tangents and the Derivative at a Point
// Golden Case: f(x) = x^2 at a = 1.0, f'(1) = 2.0; Tangent: y = 2x - 1
#include <iostream>
#include <iomanip>
#include <cmath>
#include <functional>
#include <optional>

double f(double x) {
    return x * x;
}

std::optional<double> difference_quotient(const std::function<double(double)>& fn, double a, double h) {
    if (std::abs(h) < 1e-12) return std::nullopt; // 0/0 singular
    return (fn(a + h) - fn(a)) / h;
}

int main() {
    double a = 1.0;
    double exact_derivative = 2.0 * a; // 2.0
    double h_steps[] = {0.5, 0.1, 0.001};

    std::cout << std::fixed << std::setprecision(4);
    std::cout << "=== Golden Case 1: f(x)=x^2 at a=1.0 ===" << std::endl;
    std::cout << "Analytic Tangent Slope f'(1): " << exact_derivative << std::endl;
    std::cout << "Tangent Line Equation: y = 2x - 1" << std::endl;

    for (double h : h_steps) {
        double left = difference_quotient(f, a, -h).value();
        double right = difference_quotient(f, a, h).value();
        std::cout << "h = " << std::setprecision(3) << h 
                  << std::setprecision(4) << " -> Left: " << left << ", Right: " << right << std::endl;
    }

    // Corner Case: f(x) = |x| at 0.0
    auto abs_fn = [](double x) { return std::abs(x); };
    double abs_left = difference_quotient(abs_fn, 0.0, -0.01).value();
    double abs_right = difference_quotient(abs_fn, 0.0, 0.01).value();
    std::cout << "Corner |x| at 0 -> Left: " << std::setprecision(1) << abs_left 
              << ", Right: " << abs_right << " (Derivative DNE)" << std::endl;

    // AI Bridge: Single-parameter loss gradient descent step
    double w = 5.0;
    double lr = 0.1;
    double loss = std::pow(w - 3.0, 2) + 1.0; // 5.0
    double grad = 2.0 * (w - 3.0);            // 4.0
    double next_w = w - lr * grad;            // 4.6
    double next_loss = std::pow(next_w - 3.0, 2) + 1.0; // 3.56
    std::cout << std::setprecision(2);
    std::cout << "Loss at w=5: " << loss << ", Grad: " << grad 
              << " -> Next w: " << next_w << ", Next Loss: " << next_loss << std::endl;
    return 0;
}
`
  },
  {
    language: 'c',
    label: 'C',
    compiler: 'C11 (clang / gcc -lm)',
    code: `// Thomas' Calculus 13e §3.1 - Tangents and the Derivative at a Point
// Golden Case: f(x) = x^2 at a = 1.0, f'(1) = 2.0; Tangent: y = 2x - 1
#include <stdio.h>
#include <math.h>

double f(double x) {
    return x * x;
}

double abs_f(double x) {
    return fabs(x);
}

int difference_quotient(double (*fn)(double), double a, double h, double* out) {
    if (fabs(h) < 1e-12) return 0; // 0/0 singular
    *out = (fn(a + h) - fn(a)) / h;
    return 1;
}

int main(void) {
    double a = 1.0;
    double exact_derivative = 2.0 * a; // 2.0
    double h_steps[] = {0.5, 0.1, 0.001};

    printf("=== Golden Case 1: f(x)=x^2 at a=1.0 ===\\n");
    printf("Analytic Tangent Slope f'(1): %.4f\\n", exact_derivative);
    printf("Tangent Line Equation: y = 2x - 1\\n");

    for (int i = 0; i < 3; i++) {
        double h = h_steps[i];
        double left, right;
        difference_quotient(f, a, -h, &left);
        difference_quotient(f, a, h, &right);
        printf("h = %.3f -> Left: %.4f, Right: %.4f\\n", h, left, right);
    }

    // Corner Case: f(x) = |x| at 0.0
    double abs_left, abs_right;
    difference_quotient(abs_f, 0.0, -0.01, &abs_left);
    difference_quotient(abs_f, 0.0, 0.01, &abs_right);
    printf("Corner |x| at 0 -> Left: %.1f, Right: %.1f (Derivative DNE)\\n", abs_left, abs_right);

    // AI Bridge: Single-parameter loss gradient descent step
    double w = 5.0;
    double lr = 0.1;
    double loss = (w - 3.0) * (w - 3.0) + 1.0; // 5.0
    double grad = 2.0 * (w - 3.0);              // 4.0
    double next_w = w - lr * grad;              // 4.6
    double next_loss = (next_w - 3.0) * (next_w - 3.0) + 1.0; // 3.56
    printf("Loss at w=5: %.2f, Grad: %.2f -> Next w: %.2f, Next Loss: %.2f\\n", loss, grad, next_w, next_loss);
    return 0;
}
`
  }
];
