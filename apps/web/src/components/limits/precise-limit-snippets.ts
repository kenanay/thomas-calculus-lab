export type SupportedLanguage = 'typescript' | 'python' | 'rust' | 'cpp' | 'c';

export type CodeSnippet = Readonly<{
  language: SupportedLanguage;
  label: string;
  compiler: string;
  code: string;
}>;

export const PRECISE_LIMIT_SNIPPETS: readonly CodeSnippet[] = [
  {
    language: 'typescript',
    label: 'TypeScript',
    compiler: 'TypeScript 6.0 (Node 22 / Bun)',
    code: `// Thomas' Calculus 13e §2.3 - The Precise Definition of a Limit
// Given epsilon > 0, find delta > 0 such that 0 < |x - c| < delta => |f(x) - L| < epsilon

// Case 1: Linear f(x) = 2x - 1, c = 4, L = 7 => delta = epsilon / 2
function findLinearDelta(epsilon: number): number {
  return epsilon / 2.0;
}

// Case 2: Asymmetric f(x) = sqrt(x), c = 4, L = 2 (Thomas p. 79)
function findSqrtDelta(epsilon: number): {delta: number; deltaLeft: number; deltaRight: number} {
  const deltaLeft = 4.0 - Math.pow(2.0 - epsilon, 2);
  const deltaRight = Math.pow(2.0 + epsilon, 2) - 4.0;
  return {
    delta: Math.min(deltaLeft, deltaRight),
    deltaLeft,
    deltaRight
  };
}

const epsilons = [1.0, 0.5, 0.1, 0.01];
console.log("--- Epsilon-Delta Verification ---");

for (const eps of epsilons) {
  const dLinear = findLinearDelta(eps);
  const sqrtRes = findSqrtDelta(eps);
  console.log(\`eps = \${eps.toFixed(2)} | Linear delta = \${dLinear.toFixed(4)} | Sqrt delta = \${sqrtRes.delta.toFixed(4)} (left: \${sqrtRes.deltaLeft.toFixed(4)}, right: \${sqrtRes.deltaRight.toFixed(4)})\`);
}
`
  },
  {
    language: 'python',
    label: 'Python',
    compiler: 'Python 3.11+ / PyPy',
    code: `# Thomas' Calculus 13e §2.3 - The Precise Definition of a Limit
# Given epsilon > 0, find delta > 0: 0 < |x - c| < delta => |f(x) - L| < epsilon

def find_linear_delta(epsilon: float) -> float:
    # f(x) = 2x - 1 at c = 4, L = 7
    return epsilon / 2.0

def find_sqrt_delta(epsilon: float) -> tuple[float, float, float]:
    # f(x) = sqrt(x) at c = 4, L = 2 (Thomas p. 79)
    delta_left = 4.0 - (2.0 - epsilon) ** 2
    delta_right = (2.0 + epsilon) ** 2 - 4.0
    return min(delta_left, delta_right), delta_left, delta_right

epsilons = [1.0, 0.5, 0.1, 0.01]
print("--- Epsilon-Delta Verification ---")

for eps in epsilons:
    d_lin = find_linear_delta(eps)
    d_sqrt, d_l, d_r = find_sqrt_delta(eps)
    print(f"eps = {eps:.2f} | Linear delta = {d_lin:.4f} | Sqrt delta = {d_sqrt:.4f} (left: {d_l:.4f}, right: {d_r:.4f})")
`
  },
  {
    language: 'rust',
    label: 'Rust',
    compiler: 'Rustc 1.92+ (Edition 2024)',
    code: `// Thomas' Calculus 13e §2.3 - The Precise Definition of a Limit
// Given epsilon > 0, find delta > 0: 0 < |x - c| < delta => |f(x) - L| < epsilon

pub fn find_linear_delta(epsilon: f64) -> f64 {
    epsilon / 2.0
}

pub fn find_sqrt_delta(epsilon: f64) -> (f64, f64, f64) {
    let delta_left = 4.0 - (2.0 - epsilon).powi(2);
    let delta_right = (2.0 + epsilon).powi(2) - 4.0;
    (delta_left.min(delta_right), delta_left, delta_right)
}

fn main() {
    let epsilons = [1.0, 0.5, 0.1, 0.01];
    println!("--- Epsilon-Delta Verification ---");

    for &eps in &epsilons {
        let d_lin = find_linear_delta(eps);
        let (d_sqrt, d_l, d_r) = find_sqrt_delta(eps);
        println!("eps = {:.2} | Linear delta = {:.4} | Sqrt delta = {:.4} (left: {:.4}, right: {:.4})",
                 eps, d_lin, d_sqrt, d_l, d_r);
    }
}
`
  },
  {
    language: 'cpp',
    label: 'C++',
    compiler: 'GCC 14 / Clang 19 (-std=c++20)',
    code: `// Thomas' Calculus 13e §2.3 - The Precise Definition of a Limit
#include <iostream>
#include <iomanip>
#include <cmath>
#include <algorithm>

double find_linear_delta(double epsilon) {
    return epsilon / 2.0;
}

struct SqrtDeltaResult {
    double delta;
    double delta_left;
    double delta_right;
};

SqrtDeltaResult find_sqrt_delta(double epsilon) {
    double left = 4.0 - std::pow(2.0 - epsilon, 2);
    double right = std::pow(2.0 + epsilon, 2) - 4.0;
    return {std::min(left, right), left, right};
}

int main() {
    double epsilons[] = {1.0, 0.5, 0.1, 0.01};
    std::cout << std::fixed << std::setprecision(4);

    for (double eps : epsilons) {
        double d_lin = find_linear_delta(eps);
        auto res = find_sqrt_delta(eps);
        std::cout << "eps = " << eps << " | Linear delta = " << d_lin
                  << " | Sqrt delta = " << res.delta << " (left: " << res.delta_left << ", right: " << res.delta_right << ")\\n";
    }
    return 0;
}
`
  },
  {
    language: 'c',
    label: 'C',
    compiler: 'C11 (GCC 14 / Clang 19)',
    code: `// Thomas' Calculus 13e §2.3 - The Precise Definition of a Limit
#include <stdio.h>
#include <math.h>

double find_linear_delta(double epsilon) {
    return epsilon / 2.0;
}

void find_sqrt_delta(double epsilon, double *delta, double *left, double *right) {
    *left = 4.0 - pow(2.0 - epsilon, 2.0);
    *right = pow(2.0 + epsilon, 2.0) - 4.0;
    *delta = (*left < *right) ? *left : *right;
}

int main(void) {
    double epsilons[] = {1.0, 0.5, 0.1, 0.01};

    for (int i = 0; i < 4; i++) {
        double eps = epsilons[i];
        double d_lin = find_linear_delta(eps);
        double d_sqrt, d_l, d_r;
        find_sqrt_delta(eps, &d_sqrt, &d_l, &d_r);
        printf("eps = %.2f | Linear delta = %.4f | Sqrt delta = %.4f (left: %.4f, right: %.4f)\\n",
               eps, d_lin, d_sqrt, d_l, d_r);
    }
    return 0;
}
`
  }
];
