export type CompositionLangId = 'python' | 'c' | 'cpp' | 'rust' | 'typescript';

export type CompositionSnippet = Readonly<{
  id: CompositionLangId;
  name: string;
  compiler: string;
  filename: string;
  code: string;
}>;

export const COMPOSITION_SNIPPETS: Readonly<Record<CompositionLangId, CompositionSnippet>> = {
  python: {
    id: 'python',
    name: 'Python',
    compiler: 'Python 3.11+ / CPython',
    filename: 'function_composition.py',
    code: `import math
from typing import Callable, Optional

def compose(f: Callable[[float], Optional[float]], g: Callable[[float], Optional[float]]):
    """Returns the composite function (f ∘ g)(x) = f(g(x))."""
    def composite(x: float) -> Optional[float]:
        u = g(x)
        if u is None:
            return None  # x outside Dom(g)
        return f(u)     # None if u outside Dom(f)
    return composite

def transform(f: Callable[[float], Optional[float]], a: float, b: float, h: float, k: float):
    """Returns transformed function y = a * f(b * (x - h)) + k."""
    def transformed(x: float) -> Optional[float]:
        inner = b * (x - h)
        y = f(inner)
        if y is None:
            return None
        return a * y + k
    return transformed

# Test: f(u) = u^2, g(x) = x - 2; at x = 5: f(g(5)) = f(3) = 9
if __name__ == "__main__":
    sq = lambda u: u * u
    sub2 = lambda x: x - 2.0
    fog = compose(sq, sub2)
    print(f"(f ∘ g)(5) = {fog(5.0)}")  # 9.0
`
  },
  c: {
    id: 'c',
    name: 'C',
    compiler: 'Clang 16+ / C11 (-std=c11)',
    filename: 'function_composition.c',
    code: `#include <stdio.h>
#include <stdbool.h>

typedef struct {
    double value;
    bool is_defined;
} EvalResult;

EvalResult g_sub2(double x) {
    return (EvalResult){.value = x - 2.0, .is_defined = true};
}

EvalResult f_square(double u) {
    return (EvalResult){.value = u * u, .is_defined = true};
}

EvalResult compose_f_g(double x) {
    EvalResult u = g_sub2(x);
    if (!u.is_defined) return (EvalResult){.value = 0.0, .is_defined = false};
    return f_square(u.value);
}

int main(void) {
    EvalResult res = compose_f_g(5.0);
    if (res.is_defined) {
        printf("(f ∘ g)(5.0) = %.2f\\n", res.value); // 9.00
    }
    return 0;
}
`
  },
  cpp: {
    id: 'cpp',
    name: 'C++',
    compiler: 'Clang++ 16+ / C++20 (-std=c++20)',
    filename: 'function_composition.cpp',
    code: `#include <iostream>
#include <optional>
#include <functional>

template<typename F, typename G>
auto compose(F f, G g) {
    return [f, g](double x) -> std::optional<double> {
        auto u = g(x);
        if (!u.has_value()) return std::nullopt;
        return f(*u);
    };
}

int main() {
    auto f_square = [](double u) -> std::optional<double> { return u * u; };
    auto g_sub2   = [](double x) -> std::optional<double> { return x - 2.0; };

    auto fog = compose(f_square, g_sub2);
    auto res = fog(5.0);
    if (res) {
        std::cout << "(f ∘ g)(5.0) = " << *res << "\\n"; // 9
    }
    return 0;
}
`
  },
  rust: {
    id: 'rust',
    name: 'Rust',
    compiler: 'rustc 1.92+ (edition 2021)',
    filename: 'function_composition.rs',
    code: `fn compose<F, G>(f: F, g: G) -> impl Fn(f64) -> Option<f64>
where
    F: Fn(f64) -> Option<f64>,
    G: Fn(f64) -> Option<f64>,
{
    move |x: f64| g(x).and_then(&f)
}

fn transform<F>(f: F, a: f64, b: f64, h: f64, k: f64) -> impl Fn(f64) -> Option<f64>
where
    F: Fn(f64) -> Option<f64>,
{
    move |x: f64| f(b * (x - h)).map(|y| a * y + k)
}

fn main() {
    let f = |u: f64| Some(u * u);
    let g = |x: f64| Some(x - 2.0);
    let fog = compose(f, g);

    if let Some(y) = fog(5.0) {
        println!("(f ∘ g)(5.0) = {:.2}", y); // 9.00
    }
}
`
  },
  typescript: {
    id: 'typescript',
    name: 'TypeScript',
    compiler: 'TypeScript 6.0+ / Strict',
    filename: 'function_composition.ts',
    code: `export type Fn = (x: number) => number | null;

export function compose(f: Fn, g: Fn): Fn {
  return (x: number) => {
    const u = g(x);
    if (u === null) return null;
    return f(u);
  };
}

export function transform(f: Fn, a: number, b: number, h: number, k: number): Fn {
  return (x: number) => {
    const inner = b * (x - h);
    const y = f(inner);
    if (y === null) return null;
    return a * y + k;
  };
}

// Example
const sq: Fn = (u) => u * u;
const sub2: Fn = (x) => x - 2;
const fog = compose(sq, sub2);
console.log(\`(f ∘ g)(5) = \${fog(5)}\`); // 9
`
  }
};
