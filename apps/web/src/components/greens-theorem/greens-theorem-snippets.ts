export type GreensSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const GREENS_GOLDEN_OUTPUT = [
  'RectGreen12: circB=1.000000, circI=1.000000, fluxB=6.000000, fluxI=6.000000',
  'DiskFlux12: exact=4.712389, fluxB=4.712389, fluxI=4.696027',
  'TaylorGreenCFD12: exact=2.546479, circB=2.553766, circI=2.561073'
].join('\n');

export const GREENS_SNIPPETS: Record<GreensSnippetLang, string> = {
  python: `# Thomas' Calculus 13e §16.4 — Green's Theorem in the Plane
# Author: Kenan AY | Verified 6-decimal golden parity (Python 3)
import math


def seg_integral(field_fn, x0, y0, x1, y1, n, is_flux=False):
    dt = 1.0 / n
    dx, dy = x1 - x0, y1 - y0
    total = 0.0
    for i in range(n):
        t = (i + 0.5) * dt
        fx, fy = field_fn(x0 + t * dx, y0 + t * dy)
        total += ((fx * dy - fy * dx) if is_flux else (fx * dx + fy * dy)) * dt
    return total


def rect_boundary(field_fn, a, h, n, is_flux=False):
    return (
        seg_integral(field_fn, 0.0, 0.0, a, 0.0, n, is_flux)
        + seg_integral(field_fn, a, 0.0, a, h, n, is_flux)
        + seg_integral(field_fn, a, h, 0.0, h, n, is_flux)
        + seg_integral(field_fn, 0.0, h, 0.0, 0.0, n, is_flux)
    )


def rect_interior(density_fn, a, h, n):
    dx, dy = a / n, h / n
    dA, total = dx * dy, 0.0
    for i in range(n):
        x = (i + 0.5) * dx
        for j in range(n):
            total += density_fn(x, (j + 0.5) * dy) * dA
    return total


if __name__ == "__main__":
    rect_f = lambda x, y: (x * y, x * x + y * y)
    rc_b = rect_boundary(rect_f, 1.0, 2.0, 12, False)
    rc_i = rect_interior(lambda x, y: x, 1.0, 2.0, 12)
    rf_b = rect_boundary(rect_f, 1.0, 2.0, 12, True)
    rf_i = rect_interior(lambda x, y: 3.0 * y, 1.0, 2.0, 12)
    print(f"RectGreen12: circB={rc_b:.6f}, circI={rc_i:.6f}, fluxB={rf_b:.6f}, fluxI={rf_i:.6f}")

    steps = 48
    dt, df_b = (2.0 * math.pi) / steps, 0.0
    for i in range(steps):
        t = (i + 0.5) * dt
        x, y = math.cos(t), math.sin(t)
        df_b += ((x ** 3 - y) * math.cos(t) - (x + y ** 3) * (-math.sin(t))) * dt
    dr, dth, df_i = 1.0 / 12, (2.0 * math.pi) / 12, 0.0
    for i in range(12):
        r = (i + 0.5) * dr
        for j in range(12):
            df_i += (3.0 * r * r) * r * dr * dth
    print(f"DiskFlux12: exact={1.5 * math.pi:.6f}, fluxB={df_b:.6f}, fluxI={df_i:.6f}")

    tg_f = lambda x, y: (math.cos(math.pi * y) * math.sin(math.pi * x), -math.sin(math.pi * y) * math.cos(math.pi * x))
    tg_b = rect_boundary(tg_f, 1.0, 1.0, 12, False)
    tg_i = rect_interior(lambda x, y: 2.0 * math.pi * math.sin(math.pi * x) * math.sin(math.pi * y), 1.0, 1.0, 12)
    print(f"TaylorGreenCFD12: exact={8.0 / math.pi:.6f}, circB={tg_b:.6f}, circI={tg_i:.6f}")`,

  typescript: `// Thomas' Calculus 13e §16.4 — Green's Theorem in the Plane
// Author: Kenan AY | Verified 6-decimal golden parity
function segIntegral(
  fieldFn: (x: number, y: number) => [number, number],
  x0: number, y0: number, x1: number, y1: number, n: number, isFlux = false
): number {
  const dt = 1 / n, dx = x1 - x0, dy = y1 - y0;
  let total = 0;
  for (let i = 0; i < n; i += 1) {
    const t = (i + 0.5) * dt;
    const [fx, fy] = fieldFn(x0 + t * dx, y0 + t * dy);
    total += (isFlux ? fx * dy - fy * dx : fx * dx + fy * dy) * dt;
  }
  return total;
}

function rectBoundary(
  fieldFn: (x: number, y: number) => [number, number],
  a: number, h: number, n: number, isFlux = false
): number {
  return (
    segIntegral(fieldFn, 0, 0, a, 0, n, isFlux) +
    segIntegral(fieldFn, a, 0, a, h, n, isFlux) +
    segIntegral(fieldFn, a, h, 0, h, n, isFlux) +
    segIntegral(fieldFn, 0, h, 0, 0, n, isFlux)
  );
}

function rectInterior(densityFn: (x: number, y: number) => number, a: number, h: number, n: number): number {
  const dx = a / n, dy = h / n, dA = dx * dy;
  let total = 0;
  for (let i = 0; i < n; i += 1) {
    const x = (i + 0.5) * dx;
    for (let j = 0; j < n; j += 1) total += densityFn(x, (j + 0.5) * dy) * dA;
  }
  return total;
}

const rectF = (x: number, y: number): [number, number] => [x * y, x * x + y * y];
console.log(\`RectGreen12: circB=\${rectBoundary(rectF, 1, 2, 12, false).toFixed(6)}, circI=\${rectInterior((x) => x, 1, 2, 12).toFixed(6)}, fluxB=\${rectBoundary(rectF, 1, 2, 12, true).toFixed(6)}, fluxI=\${rectInterior((_, y) => 3 * y, 1, 2, 12).toFixed(6)}\`);

let dfB = 0, dfI = 0;
const dt = (2 * Math.PI) / 48, dr = 1 / 12, dth = (2 * Math.PI) / 12;
for (let i = 0; i < 48; i += 1) {
  const t = (i + 0.5) * dt, x = Math.cos(t), y = Math.sin(t);
  dfB += ((x ** 3 - y) * Math.cos(t) - (x + y ** 3) * (-Math.sin(t))) * dt;
}
for (let i = 0; i < 12; i += 1) {
  const r = (i + 0.5) * dr;
  for (let j = 0; j < 12; j += 1) dfI += 3 * r * r * r * dr * dth;
}
console.log(\`DiskFlux12: exact=\${(1.5 * Math.PI).toFixed(6)}, fluxB=\${dfB.toFixed(6)}, fluxI=\${dfI.toFixed(6)}\`);

const tgF = (x: number, y: number): [number, number] => [Math.cos(Math.PI * y) * Math.sin(Math.PI * x), -Math.sin(Math.PI * y) * Math.cos(Math.PI * x)];
console.log(\`TaylorGreenCFD12: exact=\${(8 / Math.PI).toFixed(6)}, circB=\${rectBoundary(tgF, 1, 1, 12, false).toFixed(6)}, circI=\${rectInterior((x, y) => 2 * Math.PI * Math.sin(Math.PI * x) * Math.sin(Math.PI * y), 1, 1, 12).toFixed(6)}\`);`,

  cpp: `// Thomas' Calculus 13e §16.4 — Green's Theorem in the Plane
// Author: Kenan AY | Verified 6-decimal golden parity (g++ -O2 -std=c++17)
#include <cmath>
#include <iomanip>
#include <iostream>
#include <utility>

constexpr double PI = 3.14159265358979323846;

template <typename F>
double seg_integral(F field_fn, double x0, double y0, double x1, double y1, int n, bool is_flux) {
  double dt = 1.0 / n, dx = x1 - x0, dy = y1 - y0, total = 0.0;
  for (int i = 0; i < n; ++i) {
    double t = (i + 0.5) * dt;
    auto [fx, fy] = field_fn(x0 + t * dx, y0 + t * dy);
    total += (is_flux ? (fx * dy - fy * dx) : (fx * dx + fy * dy)) * dt;
  }
  return total;
}

template <typename F>
double rect_boundary(F field_fn, double a, double h, int n, bool is_flux) {
  return seg_integral(field_fn, 0.0, 0.0, a, 0.0, n, is_flux) +
         seg_integral(field_fn, a, 0.0, a, h, n, is_flux) +
         seg_integral(field_fn, a, h, 0.0, h, n, is_flux) +
         seg_integral(field_fn, 0.0, h, 0.0, 0.0, n, is_flux);
}

template <typename D>
double rect_interior(D density_fn, double a, double h, int n) {
  double dx = a / n, dy = h / n, dA = dx * dy, total = 0.0;
  for (int i = 0; i < n; ++i)
    for (int j = 0; j < n; ++j)
      total += density_fn((i + 0.5) * dx, (j + 0.5) * dy) * dA;
  return total;
}

int main() {
  std::cout << std::fixed << std::setprecision(6);
  auto rect_f = [](double x, double y) { return std::make_pair(x * y, x * x + y * y); };
  std::cout << "RectGreen12: circB=" << rect_boundary(rect_f, 1.0, 2.0, 12, false)
            << ", circI=" << rect_interior([](double x, double) { return x; }, 1.0, 2.0, 12)
            << ", fluxB=" << rect_boundary(rect_f, 1.0, 2.0, 12, true)
            << ", fluxI=" << rect_interior([](double, double y) { return 3.0 * y; }, 1.0, 2.0, 12) << "\\n";

  double dt = (2.0 * PI) / 48.0, df_b = 0.0, dr = 1.0 / 12.0, dth = (2.0 * PI) / 12.0, df_i = 0.0;
  for (int i = 0; i < 48; ++i) {
    double t = (i + 0.5) * dt, x = std::cos(t), y = std::sin(t);
    df_b += ((x * x * x - y) * std::cos(t) - (x + y * y * y) * (-std::sin(t))) * dt;
  }
  for (int i = 0; i < 12; ++i) {
    double r = (i + 0.5) * dr;
    for (int j = 0; j < 12; ++j) df_i += (3.0 * r * r) * r * dr * dth;
  }
  std::cout << "DiskFlux12: exact=" << (1.5 * PI) << ", fluxB=" << df_b << ", fluxI=" << df_i << "\\n";

  auto tg_f = [](double x, double y) { return std::make_pair(std::cos(PI * y) * std::sin(PI * x), -std::sin(PI * y) * std::cos(PI * x)); };
  std::cout << "TaylorGreenCFD12: exact=" << (8.0 / PI)
            << ", circB=" << rect_boundary(tg_f, 1.0, 1.0, 12, false)
            << ", circI=" << rect_interior([](double x, double y) { return 2.0 * PI * std::sin(PI * x) * std::sin(PI * y); }, 1.0, 1.0, 12) << "\\n";
  return 0;
}`,

  rust: `// Thomas' Calculus 13e §16.4 — Green's Theorem in the Plane
// Author: Kenan AY | Verified 6-decimal golden parity (rustc -O)
use std::f64::consts::PI;

fn seg_integral<F: Fn(f64, f64) -> (f64, f64)>(f: &F, x0: f64, y0: f64, x1: f64, y1: f64, n: usize, is_flux: bool) -> f64 {
    let dt = 1.0 / (n as f64);
    let (dx, dy) = (x1 - x0, y1 - y0);
    let mut total = 0.0;
    for i in 0..n {
        let t = ((i as f64) + 0.5) * dt;
        let (fx, fy) = f(x0 + t * dx, y0 + t * dy);
        total += (if is_flux { fx * dy - fy * dx } else { fx * dx + fy * dy }) * dt;
    }
    total
}

fn rect_boundary<F: Fn(f64, f64) -> (f64, f64)>(f: F, a: f64, h: f64, n: usize, is_flux: bool) -> f64 {
    seg_integral(&f, 0.0, 0.0, a, 0.0, n, is_flux)
        + seg_integral(&f, a, 0.0, a, h, n, is_flux)
        + seg_integral(&f, a, h, 0.0, h, n, is_flux)
        + seg_integral(&f, 0.0, h, 0.0, 0.0, n, is_flux)
}

fn rect_interior<D: Fn(f64, f64) -> f64>(d: D, a: f64, h: f64, n: usize) -> f64 {
    let (dx, dy) = (a / (n as f64), h / (n as f64));
    let da = dx * dy;
    let mut total = 0.0;
    for i in 0..n {
        let x = ((i as f64) + 0.5) * dx;
        for j in 0..n { total += d(x, ((j as f64) + 0.5) * dy) * da; }
    }
    total
}

fn main() {
    let rect_f = |x: f64, y: f64| (x * y, x * x + y * y);
    println!("RectGreen12: circB={:.6}, circI={:.6}, fluxB={:.6}, fluxI={:.6}",
        rect_boundary(rect_f, 1.0, 2.0, 12, false), rect_interior(|x, _| x, 1.0, 2.0, 12),
        rect_boundary(rect_f, 1.0, 2.0, 12, true), rect_interior(|_, y| 3.0 * y, 1.0, 2.0, 12));

    let (dt, dr, dth) = ((2.0 * PI) / 48.0, 1.0 / 12.0, (2.0 * PI) / 12.0);
    let (mut df_b, mut df_i) = (0.0, 0.0);
    for i in 0..48 {
        let t = ((i as f64) + 0.5) * dt;
        let (x, y) = (t.cos(), t.sin());
        df_b += ((x * x * x - y) * t.cos() - (x + y * y * y) * (-t.sin())) * dt;
    }
    for i in 0..12 {
        let r = ((i as f64) + 0.5) * dr;
        for _ in 0..12 { df_i += (3.0 * r * r) * r * dr * dth; }
    }
    println!("DiskFlux12: exact={:.6}, fluxB={:.6}, fluxI={:.6}", 1.5 * PI, df_b, df_i);

    let tg_f = |x: f64, y: f64| ((PI * y).cos() * (PI * x).sin(), -(PI * y).sin() * (PI * x).cos());
    println!("TaylorGreenCFD12: exact={:.6}, circB={:.6}, circI={:.6}", 8.0 / PI,
        rect_boundary(tg_f, 1.0, 1.0, 12, false),
        rect_interior(|x, y| 2.0 * PI * (PI * x).sin() * (PI * y).sin(), 1.0, 1.0, 12));
}`
};
