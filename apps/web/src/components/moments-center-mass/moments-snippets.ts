/**
 * Polyglot Code Snippets for Thomas 6.6 - Moments and Centers of Mass (Momentler ve Kütle Merkezleri)
 *
 * Evaluates the Golden Case (Thomas 6.6 Example 3):
 * Parabolic lamina bounded by y = 4 - x^2 and y = 0 on [-2, 2].
 *
 * Area: A = \int_{-2}^2 (4 - x^2)\,dx = 32/3 = 10.666667
 * Moment My = \int_{-2}^2 x (4 - x^2)\,dx = 0  =>  x_bar = 0.000000
 * Moment Mx = (1/2) \int_{-2}^2 (4 - x^2)^2\,dx = 256/15 = 17.066667  =>  y_bar = 8/5 = 1.600000
 * Centroid: (x_bar, y_bar) = (0.000000, 1.600000)
 * Revolved Pappus Volume about x-axis: V = 2 * pi * y_bar * A = 512*pi / 15 = 107.233029
 *
 * Developer: Kenan AY
 */

export interface MomentsCodeSnippet {
  readonly language: 'python' | 'typescript' | 'cpp' | 'rust';
  readonly filename: string;
  readonly code: string;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
}

export const MOMENTS_SNIPPET_GOLDEN_CASE = {
  modelName: 'moments-parabola-symmetric',
  curve: 'y = 4 - x^2',
  interval: '[-2, 2]',
  exactArea: 32 / 3,
  exactXBar: 0.0,
  exactYBar: 1.6,
  exactPappusVolume: (512 * Math.PI) / 15,
};

export const MOMENTS_POLYGLOT_SNIPPETS: Record<
  'python' | 'typescript' | 'cpp' | 'rust',
  MomentsCodeSnippet
> = {
  python: {
    language: 'python',
    filename: 'moments_centroid.py',
    descriptionTr:
      'Python 3 ile y = 4 - x² parabolik levhasının alanı, eksen momentleri (My, Mx) ve ağırlık merkezi (0.000000, 1.600000) analitik ve Simpson sayısal integrasyonu ile hesaplanır.',
    descriptionEn:
      'Python 3 script computing the planar lamina area, moments My, Mx and centroid (0.000000, 1.600000) for y = 4 - x^2 via analytical calculus and Simpson quadrature.',
    code: `"""
Thomas' Calculus 13e Section 6.6 - Moments and Centers of Mass
Parabolic Lamina: y = 4 - x^2 on [-2, 2]
Area = 32/3 ~ 10.666667
My = 0 => x_bar = 0.000000
Mx = 256/15 ~ 17.066667 => y_bar = 8/5 = 1.600000
Centroid: (x_bar, y_bar) = (0.000000, 1.600000)

Developer: Kenan AY
"""

import math

def exact_parabolic_centroid(a: float = -2.0, b: float = 2.0):
    """Analytical calculus evaluations for y = 4 - x^2."""
    area = (4.0 * b - (b**3) / 3.0) - (4.0 * a - (a**3) / 3.0)
    my = (2.0 * b**2 - (b**4) / 4.0) - (2.0 * a**2 - (a**4) / 4.0)
    mx = (8.0 * b - (4.0/3.0) * b**3 + (b**5) / 10.0) - (8.0 * a - (4.0/3.0) * a**3 + (a**5) / 10.0)
    
    x_bar = my / area if area != 0 else 0.0
    y_bar = mx / area if area != 0 else 0.0
    pappus_vol = 2.0 * math.pi * mx
    return area, my, mx, x_bar, y_bar, pappus_vol

def simpson_centroid(a: float = -2.0, b: float = 2.0, n: int = 100):
    """Composite Simpson's Rule for area, My and Mx."""
    if n % 2 != 0:
        n += 1
    dx = (b - a) / n
    def f(x: float) -> float:
        return max(0.0, 4.0 - x * x)

    sum_a = f(a) + f(b)
    sum_my = a * f(a) + b * f(b)
    sum_mx = 0.5 * f(a)**2 + 0.5 * f(b)**2

    for i in range(1, n):
        x = a + i * dx
        factor = 4.0 if i % 2 != 0 else 2.0
        y = f(x)
        sum_a += factor * y
        sum_my += factor * (x * y)
        sum_mx += factor * (0.5 * y * y)

    area = (dx / 3.0) * sum_a
    my = (dx / 3.0) * sum_my
    mx = (dx / 3.0) * sum_mx
    return area, my / area, mx / area

if __name__ == "__main__":
    area, my, mx, xb, yb, vol = exact_parabolic_centroid(-2.0, 2.0)
    num_a, num_xb, num_yb = simpson_centroid(-2.0, 2.0, 100)

    print("Thomas 6.6 Parabolic Centroid (Golden Case)")
    print(f"Area     : {area:.6f} (Simpson: {num_a:.6f})")
    print(f"Centroid : ({xb:.6f}, {yb:.6f})")
    print(f"Simpson  : ({num_xb:.6f}, {num_yb:.6f})")
    print(f"Pappus V : {vol:.6f}")
`,
  },

  typescript: {
    language: 'typescript',
    filename: 'moments-centroid.ts',
    descriptionTr:
      'TypeScript (Node / Modern Web) ile düzlemsel levha kütle merkezi, eksen momentleri ve Pappus dönel hacmi hesaplama motoru; (0.000000, 1.600000) altın durumunu doğrular.',
    descriptionEn:
      'TypeScript implementation of planar lamina moments, centroid (0.000000, 1.600000), and Pappus revolved volume evaluating the canonical golden case.',
    code: `/**
 * Thomas' Calculus 13e Section 6.6 - Moments and Centers of Mass
 * Parabolic Lamina: y = 4 - x^2 on [-2, 2]
 * Area = 32/3, Centroid = (0.000000, 1.600000)
 *
 * Developer: Kenan AY
 */

export function exactParabolicCentroid(a = -2.0, b = 2.0) {
  const intArea = (x: number) => 4 * x - (x * x * x) / 3;
  const area = intArea(b) - intArea(a);

  const intMy = (x: number) => 2 * x * x - (x * x * x * x) / 4;
  const momentY = intMy(b) - intMy(a);

  const intMx = (x: number) => 8 * x - (4 / 3) * (x * x * x) + (x * x * x * x * x) / 10;
  const momentX = intMx(b) - intMx(a);

  return {
    area,
    momentY,
    momentX,
    xBar: area !== 0 ? momentY / area : 0,
    yBar: area !== 0 ? momentX / area : 0,
    pappusVolume: 2 * Math.PI * momentX,
  };
}

export function simpsonCentroid(a = -2.0, b = 2.0, intervals = 100) {
  const n = intervals % 2 === 0 ? intervals : intervals + 1;
  const dx = (b - a) / n;
  const f = (x: number) => Math.max(0, 4 - x * x);

  let sumA = f(a) + f(b);
  let sumMy = a * f(a) + b * f(b);
  let sumMx = 0.5 * (f(a) ** 2) + 0.5 * (f(b) ** 2);

  for (let i = 1; i < n; i++) {
    const x = a + i * dx;
    const factor = i % 2 !== 0 ? 4 : 2;
    const y = f(x);
    sumA += factor * y;
    sumMy += factor * (x * y);
    sumMx += factor * (0.5 * y * y);
  }

  const area = (dx / 3) * sumA;
  const my = (dx / 3) * sumMy;
  const mx = (dx / 3) * sumMx;
  return {
    area,
    xBar: my / area,
    yBar: mx / area,
  };
}

const exact = exactParabolicCentroid(-2, 2);
const num = simpsonCentroid(-2, 2, 100);

console.log('Thomas 6.6 Moments & Centroid (TypeScript)');
console.log(\`Exact Area     : \${exact.area.toFixed(6)}\`);
console.log(\`Exact Centroid : (\${exact.xBar.toFixed(6)}, \${exact.yBar.toFixed(6)})\`);
console.log(\`Simpson Centroid: (\${num.xBar.toFixed(6)}, \${num.yBar.toFixed(6)})\`);
console.log(\`Pappus Volume  : \${exact.pappusVolume.toFixed(6)}\`);
`,
  },

  cpp: {
    language: 'cpp',
    filename: 'moments_centroid.cpp',
    descriptionTr:
      'C++17 standardında çift duyarlıklı (double) düzlemsel moment integrasyonu ve ağırlık merkezi hesabı; (0.000000, 1.600000) altın sonucunu doğrular.',
    descriptionEn:
      'C++17 high-performance double precision lamina moment and centroid computation evaluating to (0.000000, 1.600000).',
    code: `/**
 * Thomas' Calculus 13e Section 6.6 - Moments and Centers of Mass
 * Parabolic Lamina: y = 4 - x^2 on [-2, 2]
 * Centroid = (0.000000, 1.600000), Area = 10.666667
 *
 * Compile: g++ -O3 -std=c++17 moments_centroid.cpp -o moments_centroid
 * Developer: Kenan AY
 */

#include <iostream>
#include <iomanip>
#include <cmath>
#include <algorithm>

struct CentroidResult {
    double area;
    double momentY;
    double momentX;
    double xBar;
    double yBar;
    double pappusVolume;
};

CentroidResult exact_parabolic_centroid(double a = -2.0, double b = 2.0) {
    auto intA = [](double x) { return 4.0 * x - (x * x * x) / 3.0; };
    double area = intA(b) - intA(a);

    auto intMy = [](double x) { return 2.0 * x * x - (x * x * x * x) / 4.0; };
    double my = intMy(b) - intMy(a);

    auto intMx = [](double x) { return 8.0 * x - (4.0 / 3.0) * (x * x * x) + (x * x * x * x * x) / 10.0; };
    double mx = intMx(b) - intMx(a);

    double xb = (area != 0.0) ? my / area : 0.0;
    double yb = (area != 0.0) ? mx / area : 0.0;
    double pappus = 2.0 * M_PI * mx;

    return {area, my, mx, xb, yb, pappus};
}

int main() {
    auto res = exact_parabolic_centroid(-2.0, 2.0);

    std::cout << std::fixed << std::setprecision(6);
    std::cout << "Thomas 6.6 Moments & Centroid (C++17)\\n";
    std::cout << "Area     : " << res.area << "\\n";
    std::cout << "Centroid : (" << res.xBar << ", " << res.yBar << ")\\n";
    std::cout << "Pappus V : " << res.pappusVolume << "\\n";
    return 0;
}
`,
  },

  rust: {
    language: 'rust',
    filename: 'moments_centroid.rs',
    descriptionTr:
      'Rust ile bellek güvenliği ve sıfır maliyetli soyutlama sağlayan moment ve ağırlık merkezi hesabı; (0.000000, 1.600000) altın sonucunu üretir.',
    descriptionEn:
      'Rust implementation of planar lamina centroid and Pappus theorem integration evaluating to (0.000000, 1.600000).',
    code: `//! Thomas' Calculus 13e Section 6.6 - Moments and Centers of Mass
//! Parabolic Lamina: y = 4 - x^2 on [-2, 2]
//! Area = 32/3 ~ 10.666667, Centroid = (0.000000, 1.600000)
//!
//! Developer: Kenan AY

use std::f64::consts::PI;

pub struct CentroidResult {
    pub area: f64,
    pub moment_y: f64,
    pub moment_x: f64,
    pub x_bar: f64,
    pub y_bar: f64,
    pub pappus_volume: f64,
}

pub fn exact_parabolic_centroid(a: f64, b: f64) -> CentroidResult {
    let int_a = |x: f64| 4.0 * x - (x * x * x) / 3.0;
    let area = int_a(b) - int_a(a);

    let int_my = |x: f64| 2.0 * x * x - (x.powi(4)) / 4.0;
    let my = int_my(b) - int_my(a);

    let int_mx = |x: f64| 8.0 * x - (4.0 / 3.0) * x.powi(3) + (x.powi(5)) / 10.0;
    let mx = int_mx(b) - int_mx(a);

    let x_bar = if area != 0.0 { my / area } else { 0.0 };
    let y_bar = if area != 0.0 { mx / area } else { 0.0 };
    let pappus_volume = 2.0 * PI * mx;

    CentroidResult {
        area,
        moment_y: my,
        moment_x: mx,
        x_bar,
        y_bar,
        pappus_volume,
    }
}

fn main() {
    let res = exact_parabolic_centroid(-2.0, 2.0);

    println!("Thomas 6.6 Moments & Centroid (Rust)");
    println!("Area     : {:.6}", res.area);
    println!("Centroid : ({:.6}, {:.6})", res.x_bar, res.y_bar);
    println!("Pappus V : {:.6}", res.pappus_volume);
}
`,
  },
};
