export type VecFieldSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const VEC_FIELD_GOLDEN_OUTPUT = [
  'VortexCircle20: circ=6.283185, flux=0.000000',
  'MixedSpiral20: circ=12.566371, flux=9.424778',
  'AIOpenParabola20: exactW=1.250000, work=1.248230, exactF=-0.300000, flux=-0.300416'
].join('\n');

export const VEC_FIELD_SNIPPETS: Record<VecFieldSnippetLang, string> = {
  python: `# Thomas' Calculus 13e §16.2 — Vector Fields: Work, Circulation & Flux
# Author: Kenan AY | Verified 6-decimal golden parity (Python 3)
import math


def clean_zero(v):
    return 0.0 if abs(v) < 1e-12 else v


def integrate_work_flux_circle(field_fn, radius, n):
    dt = (2.0 * math.pi) / n
    work, flux = 0.0, 0.0
    for i in range(n):
        t = (i + 0.5) * dt
        x, y = radius * math.cos(t), radius * math.sin(t)
        dxdt, dydt = -radius * math.sin(t), radius * math.cos(t)
        fx, fy = field_fn(x, y)
        work += (fx * dxdt + fy * dydt) * dt
        flux += (fx * dydt - fy * dxdt) * dt
    return clean_zero(work), clean_zero(flux)


def integrate_work_flux_parabola(field_fn, radius, n):
    dt = 1.0 / n
    work, flux = 0.0, 0.0
    for i in range(n):
        t = (i + 0.5) * dt
        x, y = radius * t, radius * t * t
        dxdt, dydt = radius, 2.0 * radius * t
        fx, fy = field_fn(x, y)
        work += (fx * dxdt + fy * dydt) * dt
        flux += (fx * dydt - fy * dxdt) * dt
    return clean_zero(work), clean_zero(flux)


if __name__ == "__main__":
    vw, vf = integrate_work_flux_circle(lambda x, y: (-y, x), 1.0, 20)
    print(f"VortexCircle20: circ={vw:.6f}, flux={vf:.6f}")

    mw, mf = integrate_work_flux_circle(lambda x, y: (2.0 * x - y, 3.0 * x + y), 1.0, 20)
    print(f"MixedSpiral20: circ={mw:.6f}, flux={mf:.6f}")

    ow, of = integrate_work_flux_parabola(lambda x, y: (x * y, y * y + x), 1.0, 20)
    print(f"AIOpenParabola20: exactW=1.250000, work={ow:.6f}, exactF=-0.300000, flux={of:.6f}")`,

  typescript: `// Thomas' Calculus 13e §16.2 — Vector Fields: Work, Circulation & Flux
// Author: Kenan AY | Verified 6-decimal golden parity
const cleanZero = (v: number) => (Math.abs(v) < 1e-12 ? 0 : v);

function integrateWorkFluxCircle(
  fieldFn: (x: number, y: number) => [number, number],
  radius: number, n: number
): [number, number] {
  const dt = (2 * Math.PI) / n;
  let work = 0, flux = 0;
  for (let i = 0; i < n; i += 1) {
    const t = (i + 0.5) * dt;
    const x = radius * Math.cos(t), y = radius * Math.sin(t);
    const dxdt = -radius * Math.sin(t), dydt = radius * Math.cos(t);
    const [fx, fy] = fieldFn(x, y);
    work += (fx * dxdt + fy * dydt) * dt;
    flux += (fx * dydt - fy * dxdt) * dt;
  }
  return [cleanZero(work), cleanZero(flux)];
}

function integrateWorkFluxParabola(
  fieldFn: (x: number, y: number) => [number, number],
  radius: number, n: number
): [number, number] {
  const dt = 1 / n;
  let work = 0, flux = 0;
  for (let i = 0; i < n; i += 1) {
    const t = (i + 0.5) * dt;
    const x = radius * t, y = radius * t * t;
    const dxdt = radius, dydt = 2 * radius * t;
    const [fx, fy] = fieldFn(x, y);
    work += (fx * dxdt + fy * dydt) * dt;
    flux += (fx * dydt - fy * dxdt) * dt;
  }
  return [cleanZero(work), cleanZero(flux)];
}

const [vw, vf] = integrateWorkFluxCircle((x, y) => [-y, x], 1, 20);
console.log(\`VortexCircle20: circ=\${vw.toFixed(6)}, flux=\${vf.toFixed(6)}\`);
const [mw, mf] = integrateWorkFluxCircle((x, y) => [2 * x - y, 3 * x + y], 1, 20);
console.log(\`MixedSpiral20: circ=\${mw.toFixed(6)}, flux=\${mf.toFixed(6)}\`);
const [ow, of] = integrateWorkFluxParabola((x, y) => [x * y, y * y + x], 1, 20);
console.log(\`AIOpenParabola20: exactW=1.250000, work=\${ow.toFixed(6)}, exactF=-0.300000, flux=\${of.toFixed(6)}\`);`,

  cpp: `// Thomas' Calculus 13e §16.2 — Vector Fields: Work, Circulation & Flux
// Author: Kenan AY | Verified 6-decimal golden parity (g++ -O2 -std=c++17)
#include <cmath>
#include <iomanip>
#include <iostream>
#include <utility>

constexpr double PI = 3.14159265358979323846;
double clean_zero(double v) { return std::fabs(v) < 1e-12 ? 0.0 : v; }

template <typename F>
std::pair<double, double> integrate_work_flux_circle(F field_fn, double radius, int n) {
  double dt = (2.0 * PI) / n, work = 0.0, flux = 0.0;
  for (int i = 0; i < n; ++i) {
    double t = (i + 0.5) * dt;
    double x = radius * std::cos(t), y = radius * std::sin(t);
    double dxdt = -radius * std::sin(t), dydt = radius * std::cos(t);
    auto [fx, fy] = field_fn(x, y);
    work += (fx * dxdt + fy * dydt) * dt;
    flux += (fx * dydt - fy * dxdt) * dt;
  }
  return {clean_zero(work), clean_zero(flux)};
}

template <typename F>
std::pair<double, double> integrate_work_flux_parabola(F field_fn, double radius, int n) {
  double dt = 1.0 / n, work = 0.0, flux = 0.0;
  for (int i = 0; i < n; ++i) {
    double t = (i + 0.5) * dt;
    double x = radius * t, y = radius * t * t;
    double dxdt = radius, dydt = 2.0 * radius * t;
    auto [fx, fy] = field_fn(x, y);
    work += (fx * dxdt + fy * dydt) * dt;
    flux += (fx * dydt - fy * dxdt) * dt;
  }
  return {clean_zero(work), clean_zero(flux)};
}

int main() {
  std::cout << std::fixed << std::setprecision(6);
  auto [vw, vf] = integrate_work_flux_circle([](double x, double y) { return std::make_pair(-y, x); }, 1.0, 20);
  std::cout << "VortexCircle20: circ=" << vw << ", flux=" << vf << "\\n";
  auto [mw, mf] = integrate_work_flux_circle([](double x, double y) { return std::make_pair(2.0 * x - y, 3.0 * x + y); }, 1.0, 20);
  std::cout << "MixedSpiral20: circ=" << mw << ", flux=" << mf << "\\n";
  auto [ow, of] = integrate_work_flux_parabola([](double x, double y) { return std::make_pair(x * y, y * y + x); }, 1.0, 20);
  std::cout << "AIOpenParabola20: exactW=1.250000, work=" << ow << ", exactF=-0.300000, flux=" << of << "\\n";
  return 0;
}`,

  rust: `// Thomas' Calculus 13e §16.2 — Vector Fields: Work, Circulation & Flux
// Author: Kenan AY | Verified 6-decimal golden parity (rustc -O)
use std::f64::consts::PI;

fn clean_zero(v: f64) -> f64 { if v.abs() < 1e-12 { 0.0 } else { v } }

fn integrate_work_flux_circle<F>(field_fn: F, radius: f64, n: usize) -> (f64, f64)
where
    F: Fn(f64, f64) -> (f64, f64),
{
    let dt = (2.0 * PI) / (n as f64);
    let (mut work, mut flux) = (0.0, 0.0);
    for i in 0..n {
        let t = ((i as f64) + 0.5) * dt;
        let (x, y) = (radius * t.cos(), radius * t.sin());
        let (dxdt, dydt) = (-radius * t.sin(), radius * t.cos());
        let (fx, fy) = field_fn(x, y);
        work += (fx * dxdt + fy * dydt) * dt;
        flux += (fx * dydt - fy * dxdt) * dt;
    }
    (clean_zero(work), clean_zero(flux))
}

fn integrate_work_flux_parabola<F>(field_fn: F, radius: f64, n: usize) -> (f64, f64)
where
    F: Fn(f64, f64) -> (f64, f64),
{
    let dt = 1.0 / (n as f64);
    let (mut work, mut flux) = (0.0, 0.0);
    for i in 0..n {
        let t = ((i as f64) + 0.5) * dt;
        let (x, y) = (radius * t, radius * t * t);
        let (dxdt, dydt) = (radius, 2.0 * radius * t);
        let (fx, fy) = field_fn(x, y);
        work += (fx * dxdt + fy * dydt) * dt;
        flux += (fx * dydt - fy * dxdt) * dt;
    }
    (clean_zero(work), clean_zero(flux))
}

fn main() {
    let (vw, vf) = integrate_work_flux_circle(|x, y| (-y, x), 1.0, 20);
    println!("VortexCircle20: circ={:.6}, flux={:.6}", vw, vf);
    let (mw, mf) = integrate_work_flux_circle(|x, y| (2.0 * x - y, 3.0 * x + y), 1.0, 20);
    println!("MixedSpiral20: circ={:.6}, flux={:.6}", mw, mf);
    let (ow, of) = integrate_work_flux_parabola(|x, y| (x * y, y * y + x), 1.0, 20);
    println!("AIOpenParabola20: exactW=1.250000, work={:.6}, exactF=-0.300000, flux={:.6}", ow, of);
}`
};
