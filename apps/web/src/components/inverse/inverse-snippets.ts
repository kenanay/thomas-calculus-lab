export type CodeLanguage = 'python' | 'c' | 'cpp' | 'rust' | 'typescript';

export type CodeSnippet = Readonly<{
  language: CodeLanguage;
  label: string;
  compiler: string;
  code: string;
}>;

export const INVERSE_SNIPPETS: Readonly<Record<CodeLanguage, CodeSnippet>> = {
  python: {
    language: 'python',
    label: 'Python 3.11',
    compiler: 'CPython 3.11.8',
    code: `import math

def reflect_point(x: float, y: float) -> tuple[float, float]:
    """Reflects point (x, y) across line y = x to obtain inverse point (y, x)."""
    return (y, x)

def binary_cross_entropy(y_true: int, p_pred: float, eps: float = 1e-15) -> float:
    """Computes Binary Cross-Entropy (Log Loss).
    L(y, p) = - [y * ln(p) + (1-y) * ln(1-p)]"""
    p = max(eps, min(1.0 - eps, p_pred))
    return -math.log(p) if y_true == 1 else -math.log(1.0 - p)

# Example
orig = (1.0, math.e)
inv = reflect_point(*orig)
print("Point on f(x)=e^x:", orig)
print("Point on f^-1(x)=ln(x):", inv) # (e, 1.0)
print("BCE Loss (y=1, p=0.9):", binary_cross_entropy(1, 0.9)) # ~0.105
print("BCE Loss (y=1, p=0.01):", binary_cross_entropy(1, 0.01)) # ~4.605
`
  },
  c: {
    language: 'c',
    label: 'C11',
    compiler: 'GCC 13.2 / Clang 17',
    code: `#include <stdio.h>
#include <math.h>

typedef struct { double x, y; } Point2D;

Point2D reflect_point(Point2D p) {
    Point2D r = {p.y, p.x};
    return r;
}

double binary_cross_entropy(int y_true, double p_pred, double eps) {
    if (p_pred < eps) p_pred = eps;
    if (p_pred > 1.0 - eps) p_pred = 1.0 - eps;
    return (y_true == 1) ? -log(p_pred) : -log(1.0 - p_pred);
}

int main(void) {
    Point2D p = {1.0, exp(1.0)};
    Point2D inv = reflect_point(p);
    printf("Original: (%.4f, %.4f)\\n", p.x, p.y);
    printf("Reflected on y=x: (%.4f, %.4f)\\n", inv.x, inv.y);
    printf("BCE Loss (y=1, p=0.9): %.4f\\n", binary_cross_entropy(1, 0.9, 1e-15));
    return 0;
}
`
  },
  cpp: {
    language: 'cpp',
    label: 'C++20',
    compiler: 'Clang 17 / GCC 13.2',
    code: `#include <iostream>
#include <cmath>
#include <algorithm>

struct Point2D { double x, y; };

Point2D reflect_point(const Point2D& p) {
    return Point2D{p.y, p.x};
}

double binary_cross_entropy(int y_true, double p_pred, double eps = 1e-15) {
    double p = std::clamp(p_pred, eps, 1.0 - eps);
    return (y_true == 1) ? -std::log(p) : -std::log(1.0 - p);
}

int main() {
    Point2D p{1.0, std::exp(1.0)};
    Point2D inv = reflect_point(p);
    std::cout << "Original: (" << p.x << ", " << p.y << ")\\n";
    std::cout << "Reflected: (" << inv.x << ", " << inv.y << ")\\n";
    std::cout << "BCE Loss (y=1, p=0.9): " << binary_cross_entropy(1, 0.9) << "\\n";
    return 0;
}
`
  },
  rust: {
    language: 'rust',
    label: 'Rust 1.92',
    compiler: 'rustc 1.92.0',
    code: `#[derive(Debug, Clone, Copy, PartialEq)]
pub struct Point2D { pub x: f64, pub y: f64 }

pub fn reflect_point(p: Point2D) -> Point2D {
    Point2D { x: p.y, y: p.x }
}

pub fn binary_cross_entropy(y_true: u8, p_pred: f64, eps: f64) -> f64 {
    let p = p_pred.clamp(eps, 1.0 - eps);
    if y_true == 1 { -p.ln() } else { -(1.0 - p).ln() }
}

fn main() {
    let p = Point2D { x: 1.0, y: 1.0_f64.exp() };
    let inv = reflect_point(p);
    println!("Original: {:?}, Reflected: {:?}", p, inv);
    println!("BCE Loss: {}", binary_cross_entropy(1, 0.9, 1e-15));
}
`
  },
  typescript: {
    language: 'typescript',
    label: 'TypeScript 6.0',
    compiler: 'tsc 6.0 (Strict / ES2023)',
    code: `export type Point2D = Readonly<{x: number; y: number}>;

export function reflectPoint(p: Point2D): Point2D {
  return {x: p.y, y: p.x};
}

export function computeBCE(yTrue: 0 | 1, pPred: number, eps = 1e-15): number {
  const p = Math.max(eps, Math.min(1 - eps, pPred));
  return yTrue === 1 ? -Math.log(p) : -Math.log(1 - p);
}

// Example
const pt: Point2D = {x: 1, y: Math.E};
console.log('Reflected on y=x:', reflectPoint(pt)); // {x: 2.718..., y: 1}
console.log('BCE (y=1, p=0.9):', computeBCE(1, 0.9));
`
  }
};
