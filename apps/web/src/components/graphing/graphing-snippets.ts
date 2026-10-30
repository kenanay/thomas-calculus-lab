export type GraphingLangId = 'python' | 'c' | 'cpp' | 'rust' | 'typescript';

export type GraphingSnippet = Readonly<{
  id: GraphingLangId;
  name: string;
  compiler: string;
  filename: string;
  code: string;
}>;

export const GRAPHING_SNIPPETS: Readonly<Record<GraphingLangId, GraphingSnippet>> = {
  python: {
    id: 'python',
    name: 'Python',
    compiler: 'Python 3.11+ / CPython',
    filename: 'graphing_sampling.py',
    code: `import math

def sample_function(fn, x_min: float, x_max: float, n_points: int):
    """Samples a function and splits across vertical asymptotes."""
    step = (x_max - x_min) / (n_points - 1)
    points = []
    segments = [[]]
    prev_y = None

    for i in range(n_points):
        x = x_min + i * step
        try:
            y = fn(x)
            if y is None or math.isnan(y) or math.isinf(y):
                if segments[-1]:
                    segments.append([])
                prev_y = None
                continue
            
            # Detect asymptote jump: sign flip and huge jump
            if prev_y is not None and ((prev_y > 0 and y < 0) or (prev_y < 0 and y > 0)):
                if abs(y - prev_y) > 20.0:
                    segments.append([])
            
            segments[-1].append((x, y))
            points.append((x, y))
            prev_y = y
        except ZeroDivisionError:
            if segments[-1]:
                segments.append([])
            prev_y = None

    return [s for s in segments if s]

# Aliasing check using Nyquist-Shannon criterion
def is_aliased(frequency_rad: float, x_range: float, n_points: int) -> bool:
    period = (2.0 * math.pi) / frequency_rad
    step = x_range / (n_points - 1)
    # Nyquist requirement: step < period / 2
    return step > (period / 2.0)

if __name__ == "__main__":
    # Test 1: f(x) = 1 / (x - 2) over [-2, 6] with 200 points
    rational = lambda x: 1.0 / (x - 2.0) if abs(x - 2.0) > 1e-12 else None
    segs = sample_function(rational, -2.0, 6.0, 200)
    print(f"Rational function split into {len(segs)} continuous branches.")
    
    # Test 2: sin(50x) with 15 points vs 300 points
    print(f"sin(50x) with 15 pts aliased: {is_aliased(50.0, 2.0, 15)}")    # True
    print(f"sin(50x) with 300 pts aliased: {is_aliased(50.0, 2.0, 300)}")  # False
`
  },
  c: {
    id: 'c',
    name: 'C',
    compiler: 'Clang 16+ / C11 (-std=c11)',
    filename: 'graphing_sampling.c',
    code: `#include <stdio.h>
#include <math.h>
#include <stdbool.h>

#ifndef M_PI
#define M_PI 3.14159265358979323846
#endif

typedef struct {
    double x;
    double y;
    bool is_valid;
} SamplePoint;

bool check_aliasing(double freq_rad, double x_range, int n_points) {
    double period = (2.0 * M_PI) / freq_rad;
    double step = x_range / (double)(n_points - 1);
    return step > (period / 2.0); // Nyquist violation
}

SamplePoint eval_rational(double x) {
    double denom = x - 2.0;
    if (fabs(denom) < 1e-12) {
        return (SamplePoint){.x = x, .y = 0.0, .is_valid = false};
    }
    return (SamplePoint){.x = x, .y = 1.0 / denom, .is_valid = true};
}

int main(void) {
    bool aliased_15 = check_aliasing(50.0, 2.0, 15);
    bool aliased_300 = check_aliasing(50.0, 2.0, 300);
    printf("sin(50x) aliased at N=15: %s\\n", aliased_15 ? "true" : "false");
    printf("sin(50x) aliased at N=300: %s\\n", aliased_300 ? "true" : "false");
    return 0;
}
`
  },
  cpp: {
    id: 'cpp',
    name: 'C++',
    compiler: 'Clang++ 16+ / C++20 (-std=c++20)',
    filename: 'graphing_sampling.cpp',
    code: `#include <iostream>
#include <vector>
#include <cmath>
#include <numbers>
#include <optional>

struct Point2D {
    double x;
    double y;
};

bool is_aliased(double freq_rad, double x_range, int n_points) {
    double period = (2.0 * std::numbers::pi) / freq_rad;
    double step = x_range / static_cast<double>(n_points - 1);
    return step > (period / 2.0);
}

int main() {
    std::cout << std::boolalpha;
    std::cout << "sin(50x) aliased at N=15: " << is_aliased(50.0, 2.0, 15) << "\\n";
    std::cout << "sin(50x) aliased at N=300: " << is_aliased(50.0, 2.0, 300) << "\\n";
    return 0;
}
`
  },
  rust: {
    id: 'rust',
    name: 'Rust',
    compiler: 'rustc 1.92+ (edition 2021)',
    filename: 'graphing_sampling.rs',
    code: `use std::f64::consts::PI;

#[derive(Debug, Clone, Copy)]
pub struct Point2D {
    pub x: f64,
    pub y: f64,
}

pub fn is_aliased(freq_rad: f64, x_range: f64, n_points: usize) -> bool {
    let period = (2.0 * PI) / freq_rad;
    let step = x_range / (n_points - 1) as f64;
    step > (period / 2.0) // Nyquist violation
}

pub fn sample_rational(x: f64) -> Option<f64> {
    let denom = x - 2.0;
    if denom.abs() < 1e-12 {
        None
    } else {
        Some(1.0 / denom)
    }
}

fn main() {
    println!("sin(50x) aliased at N=15: {}", is_aliased(50.0, 2.0, 15));
    println!("sin(50x) aliased at N=300: {}", is_aliased(50.0, 2.0, 300));
}
`
  },
  typescript: {
    id: 'typescript',
    name: 'TypeScript',
    compiler: 'TypeScript 6.0+ / Strict',
    filename: 'graphing_sampling.ts',
    code: `export type Point2D = Readonly<{x: number; y: number}>;

export function isAliased(freqRad: number, xRange: number, nPoints: number): boolean {
  const period = (2 * Math.PI) / freqRad;
  const step = xRange / (nPoints - 1);
  return step > period / 2; // Violates Nyquist-Shannon sampling theorem
}

export function sampleRational(x: number): number | null {
  const denom = x - 2;
  return Math.abs(denom) < 1e-12 ? null : 1 / denom;
}

// Example
console.log('sin(50x) N=15 aliased:', isAliased(50, 2, 15));   // true
console.log('sin(50x) N=300 aliased:', isAliased(50, 2, 300)); // false
`
  }
};
