export type TrigLangId = 'python' | 'c' | 'cpp' | 'rust' | 'typescript';

export type TrigSnippet = Readonly<{
  id: TrigLangId;
  name: string;
  compiler: string;
  filename: string;
  code: string;
}>;

export const TRIG_SNIPPETS: Readonly<Record<TrigLangId, TrigSnippet>> = {
  python: {
    id: 'python',
    name: 'Python',
    compiler: 'Python 3.11+ / CPython',
    filename: 'trigonometry_pe.py',
    code: `import math

def evaluate_trig(theta_rad: float):
    """Calculates sin, cos, tan, and verifies Pythagorean identity."""
    c = math.cos(theta_rad)
    s = math.sin(theta_rad)
    # Check for asymptote (cos(theta) == 0)
    t = s / c if abs(c) > 1e-12 else None
    pythagorean = c * c + s * s
    return {"cos": c, "sin": s, "tan": t, "pythagorean": pythagorean}

def transformer_positional_encoding(pos: int, d_model: int = 4):
    """Transformer Positional Encoding: PE(pos, 2i)=sin, PE(pos, 2i+1)=cos."""
    pe = []
    for i in range(0, d_model, 2):
        denom = 10000.0 ** (2 * i / d_model)
        pe.append(math.sin(pos / denom))
        if i + 1 < d_model:
            pe.append(math.cos(pos / denom))
    return pe

if __name__ == "__main__":
    theta = math.pi / 3  # 60 degrees
    res = evaluate_trig(theta)
    print(f"theta = pi/3: cos={res['cos']:.4f}, sin={res['sin']:.4f}, tan={res['tan']:.4f}")
    print(f"cos^2 + sin^2 = {res['pythagorean']:.4f}")
    
    pe = transformer_positional_encoding(pos=1, d_model=4)
    print(f"Transformer PE(pos=1): {[round(x, 4) for x in pe]}")
`
  },
  c: {
    id: 'c',
    name: 'C',
    compiler: 'Clang 16+ / C11 (-std=c11)',
    filename: 'trigonometry_pe.c',
    code: `#include <stdio.h>
#include <math.h>
#include <stdbool.h>

#ifndef M_PI
#define M_PI 3.14159265358979323846
#endif

typedef struct {
    double cos_val;
    double sin_val;
    double tan_val;
    bool is_tan_defined;
    double pythagorean;
} TrigResult;

TrigResult evaluate_trig(double theta) {
    double c = cos(theta);
    double s = sin(theta);
    bool tan_ok = fabs(c) > 1e-12;
    double t = tan_ok ? (s / c) : 0.0;
    return (TrigResult){
        .cos_val = c,
        .sin_val = s,
        .tan_val = t,
        .is_tan_defined = tan_ok,
        .pythagorean = c * c + s * s
    };
}

int main(void) {
    double theta = M_PI / 3.0; // 60 degrees
    TrigResult r = evaluate_trig(theta);
    printf("theta = pi/3: cos=%.4f, sin=%.4f, tan=%.4f\\n", r.cos_val, r.sin_val, r.tan_val);
    printf("cos^2 + sin^2 = %.4f\\n", r.pythagorean);
    return 0;
}
`
  },
  cpp: {
    id: 'cpp',
    name: 'C++',
    compiler: 'Clang++ 16+ / C++20 (-std=c++20)',
    filename: 'trigonometry_pe.cpp',
    code: `#include <iostream>
#include <cmath>
#include <numbers>
#include <vector>
#include <optional>

struct TrigResult {
    double cos_val;
    double sin_val;
    std::optional<double> tan_val;
    double pythagorean;
};

TrigResult evaluate_trig(double theta) {
    double c = std::cos(theta);
    double s = std::sin(theta);
    std::optional<double> t = (std::abs(c) > 1e-12) ? std::optional(s / c) : std::nullopt;
    return {c, s, t, c * c + s * s};
}

std::vector<double> transformer_pe(int pos, int d_model = 4) {
    std::vector<double> pe;
    pe.reserve(d_model);
    for (int i = 0; i < d_model; i += 2) {
        double denom = std::pow(10000.0, static_cast<double>(2 * i) / d_model);
        pe.push_back(std::sin(pos / denom));
        if (i + 1 < d_model) {
            pe.push_back(std::cos(pos / denom));
        }
    }
    return pe;
}

int main() {
    double theta = std::numbers::pi / 3.0;
    auto r = evaluate_trig(theta);
    std::cout << "theta = pi/3: cos=" << r.cos_val << ", sin=" << r.sin_val << "\\n";
    std::cout << "cos^2 + sin^2 = " << r.pythagorean << "\\n";
    return 0;
}
`
  },
  rust: {
    id: 'rust',
    name: 'Rust',
    compiler: 'rustc 1.92+ (edition 2021)',
    filename: 'trigonometry_pe.rs',
    code: `use std::f64::consts::PI;

pub struct TrigResult {
    pub cos: f64,
    pub sin: f64,
    pub tan: Option<f64>,
    pub pythagorean: f64,
}

pub fn evaluate_trig(theta: f64) -> TrigResult {
    let c = theta.cos();
    let s = theta.sin();
    let tan = if c.abs() > 1e-12 { Some(s / c) } else { None };
    TrigResult {
        cos: c,
        sin: s,
        tan,
        pythagorean: c * c + s * s,
    }
}

pub fn transformer_pe(pos: usize, d_model: usize) -> Vec<f64> {
    let mut pe = Vec::with_capacity(d_model);
    for i in (0..d_model).step_by(2) {
        let denom = 10000.0_f64.powf((2 * i) as f64 / d_model as f64);
        pe.push((pos as f64 / denom).sin());
        if i + 1 < d_model {
            pe.push((pos as f64 / denom).cos());
        }
    }
    pe
}

fn main() {
    let theta = PI / 3.0;
    let r = evaluate_trig(theta);
    println!("theta = pi/3: cos={:.4}, sin={:.4}", r.cos, r.sin);
    println!("cos^2 + sin^2 = {:.4}", r.pythagorean);
}
`
  },
  typescript: {
    id: 'typescript',
    name: 'TypeScript',
    compiler: 'TypeScript 6.0+ / Strict',
    filename: 'trigonometry_pe.ts',
    code: `export type TrigResult = Readonly<{
  cos: number;
  sin: number;
  tan: number | null;
  pythagorean: number;
}>;

export function evaluateTrig(theta: number): TrigResult {
  const cos = Math.cos(theta);
  const sin = Math.sin(theta);
  const tan = Math.abs(cos) > 1e-12 ? sin / cos : null;
  return {
    cos,
    sin,
    tan,
    pythagorean: cos * cos + sin * sin
  };
}

export function transformerPE(pos: number, dModel = 4): readonly number[] {
  const pe: number[] = [];
  for (let i = 0; i < dModel; i += 2) {
    const denom = Math.pow(10000, (2 * i) / dModel);
    pe.push(Math.sin(pos / denom));
    if (i + 1 < dModel) {
      pe.push(Math.cos(pos / denom));
    }
  }
  return pe;
}

// Example: theta = pi / 3
const theta = Math.PI / 3;
const r = evaluateTrig(theta);
console.log(\`cos=\${r.cos.toFixed(4)}, sin=\${r.sin.toFixed(4)}, pythagorean=\${r.pythagorean.toFixed(4)}\`);
`
  }
};
