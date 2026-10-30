export type SupportedLanguage = 'typescript' | 'python' | 'rust' | 'cpp' | 'c';

export type CodeSnippet = Readonly<{
  language: SupportedLanguage;
  label: string;
  compiler: string;
  code: string;
}>;

export const LIMIT_SNIPPETS: readonly CodeSnippet[] = [
  {
    language: 'typescript',
    label: 'TypeScript',
    compiler: 'TypeScript 6.0 (Node 22 / Bun)',
    code: `// Thomas' Calculus 13e §2.2 - Limits & Numerical Stability
// f(x) = (sqrt(x^2 + 100) - 10) / x^2 as x -> 0 (Analytic Limit: 0.05)

function naiveLimit(x: number): number {
  return (Math.sqrt(x * x + 100) - 10) / (x * x);
}

function stabilizedLimit(x: number): number {
  // Rationalize numerator: multiply by (sqrt + 10)/(sqrt + 10)
  return 1 / (Math.sqrt(x * x + 100) + 10);
}

const testSteps = [1.0, 0.1, 1e-4, 1e-8];
console.log("Analytic Limit as x -> 0: 0.050000");

for (const x of testSteps) {
  const naive = naiveLimit(x);
  const stable = stabilizedLimit(x);
  console.log(\`x = \${x.toExponential(1)} -> Naive: \${naive.toFixed(6)} | Stabilized: \${stable.toFixed(6)}\`);
}
`
  },
  {
    language: 'python',
    label: 'Python',
    compiler: 'Python 3.11+ / PyPy',
    code: `# Thomas' Calculus 13e §2.2 - Limits & Numerical Stability
# f(x) = (sqrt(x^2 + 100) - 10) / x^2 as x -> 0 (Analytic Limit: 0.05)
import math

def naive_limit(x: float) -> float:
    return (math.sqrt(x * x + 100.0) - 10.0) / (x * x)

def stabilized_limit(x: float) -> float:
    # Rationalize numerator: 1 / (sqrt(x^2 + 100) + 10)
    return 1.0 / (math.sqrt(x * x + 100.0) + 10.0)

test_steps = [1.0, 0.1, 1e-4, 1e-8]
print("Analytic Limit as x -> 0: 0.050000")

for x in test_steps:
    naive = naive_limit(x)
    stable = stabilized_limit(x)
    print(f"x = {x:.1e} -> Naive: {naive:.6f} | Stabilized: {stable:.6f}")
`
  },
  {
    language: 'rust',
    label: 'Rust',
    compiler: 'Rust 1.92+ (rustc --edition=2021)',
    code: `// Thomas' Calculus 13e §2.2 - Limits & Numerical Stability
// f(x) = (sqrt(x^2 + 100) - 10) / x^2 as x -> 0 (Analytic Limit: 0.05)

pub fn naive_limit(x: f64) -> f64 {
    ( (x * x + 100.0).sqrt() - 10.0 ) / (x * x)
}

pub fn stabilized_limit(x: f64) -> f64 {
    // Rationalize numerator: 1 / (sqrt(x^2 + 100) + 10)
    1.0 / ( (x * x + 100.0).sqrt() + 10.0 )
}

fn main() {
    let test_steps = [1.0, 0.1, 1e-4, 1e-8];
    println!("Analytic Limit as x -> 0: 0.050000");

    for &x in &test_steps {
        let naive = naive_limit(x);
        let stable = stabilized_limit(x);
        println!("x = {:e} -> Naive: {:.6} | Stabilized: {:.6}", x, naive, stable);
    }
}
`
  },
  {
    language: 'cpp',
    label: 'C++',
    compiler: 'GCC 14 / Clang 19 (-std=c++20 -O3)',
    code: `// Thomas' Calculus 13e §2.2 - Limits & Numerical Stability
// f(x) = (sqrt(x^2 + 100) - 10) / x^2 as x -> 0 (Analytic Limit: 0.05)
#include <iostream>
#include <iomanip>
#include <cmath>
#include <vector>

double naive_limit(double x) {
    return (std::sqrt(x * x + 100.0) - 10.0) / (x * x);
}

double stabilized_limit(double x) {
    return 1.0 / (std::sqrt(x * x + 100.0) + 10.0);
}

int main() {
    std::cout << std::fixed << std::setprecision(6);
    std::cout << "Analytic Limit as x -> 0: 0.050000\\n";

    std::vector<double> test_steps = {1.0, 0.1, 1e-4, 1e-8};
    for (double x : test_steps) {
        double naive = naive_limit(x);
        double stable = stabilized_limit(x);
        std::cout << "x = " << std::scientific << std::setprecision(1) << x
                  << " -> Naive: " << std::fixed << std::setprecision(6) << naive
                  << " | Stabilized: " << stable << "\\n";
    }
    return 0;
}
`
  },
  {
    language: 'c',
    label: 'C',
    compiler: 'GCC 14 / Clang 19 (-std=c11 -O3 -lm)',
    code: `// Thomas' Calculus 13e §2.2 - Limits & Numerical Stability
// f(x) = (sqrt(x^2 + 100) - 10) / x^2 as x -> 0 (Analytic Limit: 0.05)
#include <stdio.h>
#include <math.h>

double naive_limit(double x) {
    return (sqrt(x * x + 100.0) - 10.0) / (x * x);
}

double stabilized_limit(double x) {
    return 1.0 / (sqrt(x * x + 100.0) + 10.0);
}

int main(void) {
    printf("Analytic Limit as x -> 0: 0.050000\\n");

    double test_steps[4] = {1.0, 0.1, 1e-4, 1e-8};
    for (int i = 0; i < 4; ++i) {
        double x = test_steps[i];
        double naive = naive_limit(x);
        double stable = stabilized_limit(x);
        printf("x = %.1e -> Naive: %.6f | Stabilized: %.6f\\n", x, naive, stable);
    }
    return 0;
}
`
  }
];
