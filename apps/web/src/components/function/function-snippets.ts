export type FunctionLangId = 'python' | 'c' | 'cpp' | 'rust' | 'typescript';

export type FunctionSnippet = Readonly<{
  id: FunctionLangId;
  name: string;
  compiler: string;
  filename: string;
  code: string;
}>;

export const FUNCTION_SNIPPETS: Readonly<Record<FunctionLangId, FunctionSnippet>> = {
  python: {
    id: 'python',
    name: 'Python',
    compiler: 'Python 3.11+ / CPython',
    filename: 'function_eval.py',
    code: `import math
from typing import Optional

def evaluate_fn(name: str, x: float) -> Optional[float]:
    """Safe evaluation of mathematical functions with domain checks."""
    if name == "square":
        return x * x
    elif name == "sqrt":
        if x < 0:
            return None  # Outside natural domain
        return math.sqrt(x)
    elif name == "reciprocal":
        if abs(x) < 1e-12:
            return None  # Division by zero
        return 1.0 / x
    elif name == "relu":
        return max(0.0, x)
    elif name == "sigmoid":
        return 1.0 / (1.0 + math.exp(-x))
    raise ValueError(f"Unknown function: {name}")

# Test with x = 4.0
if __name__ == "__main__":
    val = evaluate_fn("sqrt", 4.0)
    print(f"sqrt(4.0) = {val}")  # 2.0
`
  },
  c: {
    id: 'c',
    name: 'C',
    compiler: 'Clang 16+ / C11 (-std=c11)',
    filename: 'function_eval.c',
    code: `#include <stdio.h>
#include <math.h>
#include <stdbool.h>

typedef struct {
    double value;
    bool is_defined;
} EvalResult;

EvalResult evaluate_sqrt(double x) {
    if (x < 0.0) {
        return (EvalResult){.value = 0.0, .is_defined = false};
    }
    return (EvalResult){.value = sqrt(x), .is_defined = true};
}

int main(void) {
    EvalResult res = evaluate_sqrt(4.0);
    if (res.is_defined) {
        printf("sqrt(4.0) = %.2f\\n", res.value);
    } else {
        printf("Outside domain!\\n");
    }
    return 0;
}
`
  },
  cpp: {
    id: 'cpp',
    name: 'C++',
    compiler: 'Clang++ 16+ / C++20 (-std=c++20)',
    filename: 'function_eval.cpp',
    code: `#include <iostream>
#include <cmath>
#include <optional>

std::optional<double> evaluate_sqrt(double x) {
    if (x < 0.0) {
        return std::nullopt; // Outside natural domain
    }
    return std::sqrt(x);
}

int main() {
    auto res = evaluate_sqrt(4.0);
    if (res.has_value()) {
        std::cout << "sqrt(4.0) = " << *res << "\\n";
    }
    return 0;
}
`
  },
  rust: {
    id: 'rust',
    name: 'Rust',
    compiler: 'rustc 1.92+ (edition 2021)',
    filename: 'function_eval.rs',
    code: `fn evaluate_sqrt(x: f64) -> Option<f64> {
    if x < 0.0 {
        None // Outside natural domain [0, inf)
    } else {
        Some(x.sqrt())
    }
}

fn relu(x: f64) -> f64 {
    x.max(0.0)
}

fn main() {
    match evaluate_sqrt(4.0) {
        Some(y) => println!("sqrt(4.0) = {:.2}", y),
        None => println!("Outside domain!"),
    }
    println!("relu(-2.5) = {:.2}", relu(-2.5));
}
`
  },
  typescript: {
    id: 'typescript',
    name: 'TypeScript',
    compiler: 'TypeScript 6.0+ / Strict',
    filename: 'function_eval.ts',
    code: `export type EvalResult =
  | { ok: true; value: number }
  | { ok: false; reason: 'DOMAIN_ERROR' | 'DIVISION_BY_ZERO' };

export function evaluateSqrt(x: number): EvalResult {
  if (x < 0) return { ok: false, reason: 'DOMAIN_ERROR' };
  return { ok: true, value: Math.sqrt(x) };
}

export function relu(x: number): number {
  return Math.max(0, x);
}

// Example
const res = evaluateSqrt(4.0);
if (res.ok) {
  console.log(\`sqrt(4.0) = \${res.value}\`);
}
`
  }
};
