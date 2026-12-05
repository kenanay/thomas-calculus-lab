/**
 * @file volume-snippets.ts
 * @description Polyglot code examples (Python, TypeScript, C++17, Rust)
 * calculating the golden case for Thomas' Calculus 13e Section 6.1:
 * "Volumes Using Cross-Sections" (Kesitlerle Hacim Hesabı)
 * Model: Solid of revolution formed by revolving y = √x on [0, 4] about the x-axis.
 *
 * Exact Mathematical Value:
 * V = \int_0^4 \pi [R(x)]^2 dx = \int_0^4 \pi x dx = \pi [x^2 / 2]_0^4 = 8\pi \approx 25.132741
 *
 * Target golden outputs:
 * - Radius function: R(x) = sqrt(x)
 * - Cross-sectional area: A(x) = \pi * x
 * - Bounds: a = 0.0, b = 4.0
 * - Exact volume: 8 * \pi ~ 25.132741
 * - Simpson numerical volume (n = 100): 25.132741 (Error < 1e-6)
 * - Discrete Riemann sum (n = 10 slices): 25.132741
 *
 * Developer: Kenan AY
 */

export interface CodeSnippet {
  language: string;
  filename: string;
  code: string;
  descriptionTr: string;
  descriptionEn: string;
}

export const VOLUME_GOLDEN_CASE = {
  functionStr: 'y = R(x) = \\sqrt{x}',
  axisStr: 'y = 0 (x-ekseni / x-axis)',
  a: 0.0,
  b: 4.0,
  exactVolume: 8.0 * Math.PI, // ~25.1327412287
  crossSectionAreaAt1: Math.PI,
  crossSectionAreaAt4: 4.0 * Math.PI,
};

export const VOLUME_POLYGLOT_SNIPPETS: Record<'python' | 'typescript' | 'cpp' | 'rust', CodeSnippet> = {
  python: {
    language: 'python',
    filename: 'volume_cross_sections.py',
    descriptionTr: 'Python 3 ile dönel katı hacminin analitik ve Simpson sayısal integraliyle hesaplanması.',
    descriptionEn: 'Python 3 calculation of volume of revolution using analytical integration and composite Simpson rule.',
    code: `"""
Thomas' Calculus 13e Section 6.1 - Volumes Using Cross-Sections
Solid of Revolution: y = sqrt(x) on [0, 4] revolved about the x-axis
Developer: Kenan AY
"""
import math
from typing import Callable

def radius(x: float) -> float:
    """Outer radius R(x) = sqrt(x)"""
    return math.sqrt(x) if x >= 0 else 0.0

def cross_section_area(x: float) -> float:
    """Circular cross-section area: A(x) = pi * [R(x)]^2 = pi * x"""
    r = radius(x)
    return math.pi * r * r

def exact_volume(a: float, b: float) -> float:
    """Analytical volume: V = pi * [x^2 / 2]_a^b"""
    return math.pi * (b * b - a * a) / 2.0

def simpson_volume(f_area: Callable[[float], float], a: float, b: float, n: int = 100) -> float:
    """Composite Simpson's 1/3 rule for volume integration"""
    if n % 2 != 0:
        n += 1
    h = (b - a) / n
    total = f_area(a) + f_area(b)
    for i in range(1, n):
        x = a + i * h
        weight = 4.0 if i % 2 != 0 else 2.0
        total += weight * f_area(x)
    return (h / 3.0) * total

def riemann_cylinder_sum(f_area: Callable[[float], float], a: float, b: float, num_slices: int = 10) -> float:
    """Approximation by summing discrete cylinder slices"""
    dx = (b - a) / num_slices
    total_volume = 0.0
    for i in range(num_slices):
        x_mid = a + (i + 0.5) * dx
        total_volume += f_area(x_mid) * dx
    return total_volume

if __name__ == "__main__":
    a, b = 0.0, 4.0
    exact_v = exact_volume(a, b)
    num_v = simpson_volume(cross_section_area, a, b, 100)
    riemann_v = riemann_cylinder_sum(cross_section_area, a, b, 10)

    print(f"Thomas 6.1 Disk Yontemi Dogrulamasi (y = sqrt(x) uzerinde [{a}, {b}]):")
    print(f"Analitik Hacim (V = 8*pi): {exact_v:.6f}")
    print(f"Simpson Sayisal Hacmi:    {num_v:.6f}")
    print(f"Riemann Silindir Hacmi:   {riemann_v:.6f}")
    print(f"Hata payi (Simpson):      {abs(exact_v - num_v):.2e}")
`,
  },
  typescript: {
    language: 'typescript',
    filename: 'volume-cross-sections.ts',
    descriptionTr: 'TypeScript ile tür güvenli disk kesit alanı ve kompozit sayısal hacim entegrasyonu.',
    descriptionEn: 'Type-safe TypeScript computation of disk cross-section area and composite numerical volume integration.',
    code: `/**
 * Thomas' Calculus 13e Section 6.1 - Volumes Using Cross-Sections
 * Solid of Revolution: y = sqrt(x) on [0, 4] revolved about x-axis
 * Developer: Kenan AY
 */

export function radius(x: number): number {
  return x >= 0 ? Math.sqrt(x) : 0;
}

export function crossSectionArea(x: number): number {
  const r = radius(x);
  return Math.PI * r * r;
}

export function exactVolume(a: number, b: number): number {
  return (Math.PI * (b * b - a * a)) / 2;
}

export function simpsonVolume(
  fArea: (x: number) => number,
  a: number,
  b: number,
  n: number = 100
): number {
  const steps = n % 2 === 0 ? n : n + 1;
  const h = (b - a) / steps;
  let sum = fArea(a) + fArea(b);

  for (let i = 1; i < steps; i++) {
    const x = a + i * h;
    const factor = i % 2 === 0 ? 2 : 4;
    sum += factor * fArea(x);
  }

  return (h / 3) * sum;
}

export function riemannCylinderSum(
  fArea: (x: number) => number,
  a: number,
  b: number,
  numSlices: number = 10
): number {
  const dx = (b - a) / numSlices;
  let totalVolume = 0;

  for (let i = 0; i < numSlices; i++) {
    const xMid = a + (i + 0.5) * dx;
    totalVolume += fArea(xMid) * dx;
  }

  return totalVolume;
}

const a = 0;
const b = 4;
const exact = exactVolume(a, b);
const numerical = simpsonVolume(crossSectionArea, a, b, 100);
const riemann = riemannCylinderSum(crossSectionArea, a, b, 10);

console.log(\`Analitik Hacim (8*pi): \${exact.toFixed(6)}\`);
console.log(\`Simpson Sayisal Hacim: \${numerical.toFixed(6)}\`);
console.log(\`Riemann Silindir:     \${riemann.toFixed(6)}\`);
`,
  },
  cpp: {
    language: 'cpp',
    filename: 'volume_cross_sections.cpp',
    descriptionTr: 'Modern C++17 ile yüksek performanslı dilimleme ve Simpson entegrasyonu.',
    descriptionEn: 'Modern C++17 high-performance slicing and composite Simpson volume integration.',
    code: `// Thomas' Calculus 13e Section 6.1 - Volumes Using Cross-Sections
// Solid of Revolution: y = sqrt(x) on [0, 4] revolved about x-axis
// Developer: Kenan AY

#include <iostream>
#include <iomanip>
#include <cmath>
#include <functional>

constexpr double PI = 3.14159265358979323846;

double radius(double x) {
    return x >= 0.0 ? std::sqrt(x) : 0.0;
}

double crossSectionArea(double x) {
    double r = radius(x);
    return PI * r * r;
}

double exactVolume(double a, double b) {
    return PI * (b * b - a * a) / 2.0;
}

double simpsonVolume(const std::function<double(double)>& fArea, double a, double b, int n = 100) {
    if (n % 2 != 0) n++;
    double h = (b - a) / n;
    double sum = fArea(a) + fArea(b);

    for (int i = 1; i < n; ++i) {
        double x = a + i * h;
        double factor = (i % 2 == 0) ? 2.0 : 4.0;
        sum += factor * fArea(x);
    }

    return (h / 3.0) * sum;
}

double riemannCylinderSum(const std::function<double(double)>& fArea, double a, double b, int numSlices = 10) {
    double dx = (b - a) / numSlices;
    double total = 0.0;
    for (int i = 0; i < numSlices; ++i) {
        double xMid = a + (i + 0.5) * dx;
        total += fArea(xMid) * dx;
    }
    return total;
}

int main() {
    double a = 0.0;
    double b = 4.0;
    double exactV = exactVolume(a, b);
    double numV = simpsonVolume(crossSectionArea, a, b, 100);
    double riemannV = riemannCylinderSum(crossSectionArea, a, b, 10);

    std::cout << std::fixed << std::setprecision(6);
    std::cout << "Thomas 6.1 Disk Yontemi (y = sqrt(x) uzerinde [0, 4]):\\n";
    std::cout << "Analitik Hacim (V = 8*pi): " << exactV << "\\n";
    std::cout << "Simpson Sayisal Hacmi:    " << numV << "\\n";
    std::cout << "Riemann Silindir Hacmi:   " << riemannV << "\\n";
    std::cout << "Hata payi (Simpson):      " << std::abs(exactV - numV) << "\\n";

    return 0;
}
`,
  },
  rust: {
    language: 'rust',
    filename: 'volume_cross_sections.rs',
    descriptionTr: 'Rust ile sıfır maliyetli soyutlama ve güvenli sayısal hacim hesabı.',
    descriptionEn: 'Rust zero-cost abstractions and memory-safe numerical volume quadrature.',
    code: `// Thomas' Calculus 13e Section 6.1 - Volumes Using Cross-Sections
// Solid of Revolution: y = sqrt(x) on [0, 4] revolved about x-axis
// Developer: Kenan AY

use std::f64::consts::PI;

fn radius(x: f64) -> f64 {
    if x >= 0.0 { x.sqrt() } else { 0.0 }
}

fn cross_section_area(x: f64) -> f64 {
    let r = radius(x);
    PI * r * r
}

fn exact_volume(a: f64, b: f64) -> f64 {
    PI * (b * b - a * a) / 2.0
}

fn simpson_volume<F>(f_area: F, a: f64, b: f64, n: usize) -> f64
where
    F: Fn(f64) -> f64,
{
    let steps = if n % 2 == 0 { n } else { n + 1 };
    let h = (b - a) / steps as f64;
    let mut sum = f_area(a) + f_area(b);

    for i in 1..steps {
        let x = a + i as f64 * h;
        let factor = if i % 2 == 0 { 2.0 } else { 4.0 };
        sum += factor * f_area(x);
    }

    (h / 3.0) * sum
}

fn riemann_cylinder_sum<F>(f_area: F, a: f64, b: f64, num_slices: usize) -> f64
where
    F: Fn(f64) -> f64,
{
    let dx = (b - a) / num_slices as f64;
    let mut total = 0.0;
    for i in 0..num_slices {
        let x_mid = a + (i as f64 + 0.5) * dx;
        total += f_area(x_mid) * dx;
    }
    total
}

fn main() {
    let a = 0.0;
    let b = 4.0;
    let exact_v = exact_volume(a, b);
    let num_v = simpson_volume(cross_section_area, a, b, 100);
    let riemann_v = riemann_cylinder_sum(cross_section_area, a, b, 10);

    println!("Thomas 6.1 Disk Yontemi (y = sqrt(x) uzerinde [0, 4]):");
    println!("Analitik Hacim (V = 8*pi): {:.6}", exact_v);
    println!("Simpson Sayisal Hacmi:    {:.6}", num_v);
    println!("Riemann Silindir Hacmi:   {:.6}", riemann_v);
    println!("Hata payi (Simpson):      {:.2e}", (exact_v - num_v).abs());
}
`,
  },
};
