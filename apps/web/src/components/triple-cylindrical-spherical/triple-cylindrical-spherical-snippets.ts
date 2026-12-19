export type TripleCoordSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const TRIPLE_COORD_GOLDEN_OUTPUT = `IceCreamCone10: exact=4.907473, cart=4.992000, cyl=4.932733, sph=4.896463
ParaboloidCyl12: exact=33.510322, cyl=33.569206, err=0.058885
AISphericalPDF10: exact=0.323324, cart=0.332899, sph=0.324663, err=0.001340`;

export const TRIPLE_COORD_SNIPPETS: Record<TripleCoordSnippetLang, string> = {
  python: `# Thomas' Calculus 13e §15.7 — Triple Integrals in Cylindrical & Spherical Coordinates
# Author: Kenan AY | Verified 6-decimal golden parity
import math

EPS = 1e-12


def integrate_cartesian(f, in_d, r_lim, z_min, z_max, n):
    dx = (2.0 * r_lim) / n
    dz = (z_max - z_min) / n
    dV = dx * dx * dz
    s = 0.0
    for i in range(n):
        x = -r_lim + (i + 0.5) * dx
        for j in range(n):
            y = -r_lim + (j + 0.5) * dx
            for k in range(n):
                z = z_min + (k + 0.5) * dz
                if in_d(x, y, z):
                    s += f(x, y, z) * dV
    return s


def integrate_cylindrical(f, z_bounds, r_max, n):
    dr = r_max / n
    dth = (2.0 * math.pi) / n
    s = 0.0
    for i in range(n):
        r = (i + 0.5) * dr
        z_lo, z_hi = z_bounds(r)
        dz = (z_hi - z_lo) / n
        if dz <= 0.0:
            continue
        for j in range(n):
            th = (j + 0.5) * dth
            x, y = r * math.cos(th), r * math.sin(th)
            for k in range(n):
                z = z_lo + (k + 0.5) * dz
                s += f(x, y, z) * r * dr * dth * dz
    return s


def integrate_spherical(f, in_d, rho_max, phi_max, n):
    drho = rho_max / n
    dphi = phi_max / n
    dth = (2.0 * math.pi) / n
    s = 0.0
    for i in range(n):
        rho = (i + 0.5) * drho
        for j in range(n):
            phi = (j + 0.5) * dphi
            sp, cp = math.sin(phi), math.cos(phi)
            jac = rho * rho * sp
            for k in range(n):
                th = (k + 0.5) * dth
                x, y, z = rho * sp * math.cos(th), rho * sp * math.sin(th), rho * cp
                if in_d(x, y, z):
                    s += f(x, y, z) * jac * drho * dphi * dth
    return s


if __name__ == "__main__":
    in_cone = lambda x, y, z: z >= math.sqrt(x * x + y * y) - EPS and x * x + y * y + z * z <= 4.0 + EPS
    cone_exact = (8.0 * math.pi / 3.0) * (2.0 - math.sqrt(2.0))
    c_cart = integrate_cartesian(lambda x, y, z: 1.0, in_cone, math.sqrt(2.0), 0.0, 2.0, 10)
    c_cyl = integrate_cylindrical(lambda x, y, z: 1.0, lambda r: (r, math.sqrt(max(0.0, 4.0 - r * r))), math.sqrt(2.0), 10)
    c_sph = integrate_spherical(lambda x, y, z: 1.0, in_cone, 2.0, math.pi / 4.0, 10)
    print(f"IceCreamCone10: exact={cone_exact:.6f}, cart={c_cart:.6f}, cyl={c_cyl:.6f}, sph={c_sph:.6f}")

    parab_exact = 32.0 * math.pi / 3.0
    p_cyl = integrate_cylindrical(lambda x, y, z: z, lambda r: (0.0, max(0.0, 4.0 - r * r)), 2.0, 12)
    print(f"ParaboloidCyl12: exact={parab_exact:.6f}, cyl={p_cyl:.6f}, err={abs(p_cyl - parab_exact):.6f}")

    in_ball = lambda x, y, z: x * x + y * y + z * z <= 4.0 + EPS
    ai_f = lambda x, y, z: math.exp(-math.sqrt(x * x + y * y + z * z)) / (8.0 * math.pi)
    ai_exact = 1.0 - 5.0 * math.exp(-2.0)
    a_cart = integrate_cartesian(ai_f, in_ball, 2.0, -2.0, 2.0, 10)
    a_sph = integrate_spherical(ai_f, in_ball, 2.0, math.pi, 10)
    print(f"AISphericalPDF10: exact={ai_exact:.6f}, cart={a_cart:.6f}, sph={a_sph:.6f}, err={abs(a_sph - ai_exact):.6f}")`,

  typescript: `// Thomas' Calculus 13e §15.7 — Triple Integrals in Cylindrical & Spherical Coordinates
// Author: Kenan AY | Verified 6-decimal golden parity
const EPS = 1e-12;

function integrateCartesian(
  f: (x: number, y: number, z: number) => number,
  inD: (x: number, y: number, z: number) => boolean,
  rLim: number, zMin: number, zMax: number, n: number
): number {
  const dx = (2 * rLim) / n, dz = (zMax - zMin) / n, dV = dx * dx * dz;
  let s = 0;
  for (let i = 0; i < n; i += 1) {
    const x = -rLim + (i + 0.5) * dx;
    for (let j = 0; j < n; j += 1) {
      const y = -rLim + (j + 0.5) * dx;
      for (let k = 0; k < n; k += 1) {
        const z = zMin + (k + 0.5) * dz;
        if (inD(x, y, z)) s += f(x, y, z) * dV;
      }
    }
  }
  return s;
}

function integrateCylindrical(
  f: (x: number, y: number, z: number) => number,
  zBounds: (r: number) => [number, number],
  rMax: number, n: number
): number {
  const dr = rMax / n, dth = (2 * Math.PI) / n;
  let s = 0;
  for (let i = 0; i < n; i += 1) {
    const r = (i + 0.5) * dr;
    const [zLo, zHi] = zBounds(r);
    const dz = (zHi - zLo) / n;
    if (dz <= 0) continue;
    for (let j = 0; j < n; j += 1) {
      const th = (j + 0.5) * dth;
      const x = r * Math.cos(th), y = r * Math.sin(th);
      for (let k = 0; k < n; k += 1) {
        const z = zLo + (k + 0.5) * dz;
        s += f(x, y, z) * r * dr * dth * dz;
      }
    }
  }
  return s;
}

function integrateSpherical(
  f: (x: number, y: number, z: number) => number,
  inD: (x: number, y: number, z: number) => boolean,
  rhoMax: number, phiMax: number, n: number
): number {
  const drho = rhoMax / n, dphi = phiMax / n, dth = (2 * Math.PI) / n;
  let s = 0;
  for (let i = 0; i < n; i += 1) {
    const rho = (i + 0.5) * drho;
    for (let j = 0; j < n; j += 1) {
      const phi = (j + 0.5) * dphi;
      const sp = Math.sin(phi), cp = Math.cos(phi), jac = rho * rho * sp;
      for (let k = 0; k < n; k += 1) {
        const th = (k + 0.5) * dth;
        const x = rho * sp * Math.cos(th), y = rho * sp * Math.sin(th), z = rho * cp;
        if (inD(x, y, z)) s += f(x, y, z) * jac * drho * dphi * dth;
      }
    }
  }
  return s;
}

const inCone = (x: number, y: number, z: number) =>
  z >= Math.hypot(x, y) - EPS && x * x + y * y + z * z <= 4 + EPS;
const coneExact = ((8 * Math.PI) / 3) * (2 - Math.SQRT2);
console.log(
  \`IceCreamCone10: exact=\${coneExact.toFixed(6)}, cart=\${integrateCartesian(() => 1, inCone, Math.SQRT2, 0, 2, 10).toFixed(6)}, cyl=\${integrateCylindrical(() => 1, (r) => [r, Math.sqrt(Math.max(0, 4 - r * r))], Math.SQRT2, 10).toFixed(6)}, sph=\${integrateSpherical(() => 1, inCone, 2, Math.PI / 4, 10).toFixed(6)}\`
);

const parabExact = (32 * Math.PI) / 3;
const pCyl = integrateCylindrical((_x, _y, z) => z, (r) => [0, Math.max(0, 4 - r * r)], 2, 12);
console.log(\`ParaboloidCyl12: exact=\${parabExact.toFixed(6)}, cyl=\${pCyl.toFixed(6)}, err=\${Math.abs(pCyl - parabExact).toFixed(6)}\`);

const inBall = (x: number, y: number, z: number) => x * x + y * y + z * z <= 4 + EPS;
const aiF = (x: number, y: number, z: number) => Math.exp(-Math.hypot(x, y, z)) / (8 * Math.PI);
const aiExact = 1 - 5 * Math.exp(-2);
const aCart = integrateCartesian(aiF, inBall, 2, -2, 2, 10);
const aSph = integrateSpherical(aiF, inBall, 2, Math.PI, 10);
console.log(\`AISphericalPDF10: exact=\${aiExact.toFixed(6)}, cart=\${aCart.toFixed(6)}, sph=\${aSph.toFixed(6)}, err=\${Math.abs(aSph - aiExact).toFixed(6)}\`);`,

  cpp: `// Thomas' Calculus 13e §15.7 — Triple Integrals in Cylindrical & Spherical Coordinates
// Author: Kenan AY | Verified 6-decimal golden parity (g++ -std=c++17 -O2)
#include <algorithm>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <utility>

constexpr double EPS = 1e-12;
constexpr double PI = 3.14159265358979323846;

template <typename Fn, typename Pred>
double integrate_cartesian(Fn f, Pred in_d, double r_lim, double z_min, double z_max, int n) {
  double dx = (2.0 * r_lim) / n, dz = (z_max - z_min) / n, dV = dx * dx * dz, s = 0.0;
  for (int i = 0; i < n; ++i) {
    double x = -r_lim + (i + 0.5) * dx;
    for (int j = 0; j < n; ++j) {
      double y = -r_lim + (j + 0.5) * dx;
      for (int k = 0; k < n; ++k) {
        double z = z_min + (k + 0.5) * dz;
        if (in_d(x, y, z)) s += f(x, y, z) * dV;
      }
    }
  }
  return s;
}

template <typename Fn, typename ZBounds>
double integrate_cylindrical(Fn f, ZBounds z_bounds, double r_max, int n) {
  double dr = r_max / n, dth = (2.0 * PI) / n, s = 0.0;
  for (int i = 0; i < n; ++i) {
    double r = (i + 0.5) * dr;
    auto [z_lo, z_hi] = z_bounds(r);
    double dz = (z_hi - z_lo) / n;
    if (dz <= 0.0) continue;
    for (int j = 0; j < n; ++j) {
      double th = (j + 0.5) * dth;
      double x = r * std::cos(th), y = r * std::sin(th);
      for (int k = 0; k < n; ++k) {
        double z = z_lo + (k + 0.5) * dz;
        s += f(x, y, z) * r * dr * dth * dz;
      }
    }
  }
  return s;
}

template <typename Fn, typename Pred>
double integrate_spherical(Fn f, Pred in_d, double rho_max, double phi_max, int n) {
  double drho = rho_max / n, dphi = phi_max / n, dth = (2.0 * PI) / n, s = 0.0;
  for (int i = 0; i < n; ++i) {
    double rho = (i + 0.5) * drho;
    for (int j = 0; j < n; ++j) {
      double phi = (j + 0.5) * dphi;
      double sp = std::sin(phi), cp = std::cos(phi), jac = rho * rho * sp;
      for (int k = 0; k < n; ++k) {
        double th = (k + 0.5) * dth;
        double x = rho * sp * std::cos(th), y = rho * sp * std::sin(th), z = rho * cp;
        if (in_d(x, y, z)) s += f(x, y, z) * jac * drho * dphi * dth;
      }
    }
  }
  return s;
}

int main() {
  std::cout << std::fixed << std::setprecision(6);

  auto in_cone = [](double x, double y, double z) {
    return z >= std::sqrt(x * x + y * y) - EPS && x * x + y * y + z * z <= 4.0 + EPS;
  };
  double cone_exact = (8.0 * PI / 3.0) * (2.0 - std::sqrt(2.0));
  double c_cart = integrate_cartesian([](double, double, double) { return 1.0; }, in_cone, std::sqrt(2.0), 0.0, 2.0, 10);
  double c_cyl = integrate_cylindrical([](double, double, double) { return 1.0; },
      [](double r) { return std::make_pair(r, std::sqrt(std::max(0.0, 4.0 - r * r))); }, std::sqrt(2.0), 10);
  double c_sph = integrate_spherical([](double, double, double) { return 1.0; }, in_cone, 2.0, PI / 4.0, 10);
  std::cout << "IceCreamCone10: exact=" << cone_exact << ", cart=" << c_cart
            << ", cyl=" << c_cyl << ", sph=" << c_sph << "\\n";

  double parab_exact = 32.0 * PI / 3.0;
  double p_cyl = integrate_cylindrical([](double, double, double z) { return z; },
      [](double r) { return std::make_pair(0.0, std::max(0.0, 4.0 - r * r)); }, 2.0, 12);
  std::cout << "ParaboloidCyl12: exact=" << parab_exact << ", cyl=" << p_cyl
            << ", err=" << std::fabs(p_cyl - parab_exact) << "\\n";

  auto in_ball = [](double x, double y, double z) { return x * x + y * y + z * z <= 4.0 + EPS; };
  auto ai_f = [](double x, double y, double z) { return std::exp(-std::sqrt(x * x + y * y + z * z)) / (8.0 * PI); };
  double ai_exact = 1.0 - 5.0 * std::exp(-2.0);
  double a_cart = integrate_cartesian(ai_f, in_ball, 2.0, -2.0, 2.0, 10);
  double a_sph = integrate_spherical(ai_f, in_ball, 2.0, PI, 10);
  std::cout << "AISphericalPDF10: exact=" << ai_exact << ", cart=" << a_cart
            << ", sph=" << a_sph << ", err=" << std::fabs(a_sph - ai_exact) << "\\n";
  return 0;
}`,

  rust: `// Thomas' Calculus 13e §15.7 — Triple Integrals in Cylindrical & Spherical Coordinates
// Author: Kenan AY | Verified 6-decimal golden parity (rustc -O)
use std::f64::consts::PI;

const EPS: f64 = 1e-12;

fn integrate_cartesian<F, P>(f: F, in_d: P, r_lim: f64, z_min: f64, z_max: f64, n: usize) -> f64
where
    F: Fn(f64, f64, f64) -> f64,
    P: Fn(f64, f64, f64) -> bool,
{
    let dx = (2.0 * r_lim) / (n as f64);
    let dz = (z_max - z_min) / (n as f64);
    let dv = dx * dx * dz;
    let mut s = 0.0;
    for i in 0..n {
        let x = -r_lim + ((i as f64) + 0.5) * dx;
        for j in 0..n {
            let y = -r_lim + ((j as f64) + 0.5) * dx;
            for k in 0..n {
                let z = z_min + ((k as f64) + 0.5) * dz;
                if in_d(x, y, z) { s += f(x, y, z) * dv; }
            }
        }
    }
    s
}

fn integrate_cylindrical<F, B>(f: F, z_bounds: B, r_max: f64, n: usize) -> f64
where
    F: Fn(f64, f64, f64) -> f64,
    B: Fn(f64) -> (f64, f64),
{
    let dr = r_max / (n as f64);
    let dth = (2.0 * PI) / (n as f64);
    let mut s = 0.0;
    for i in 0..n {
        let r = ((i as f64) + 0.5) * dr;
        let (z_lo, z_hi) = z_bounds(r);
        let dz = (z_hi - z_lo) / (n as f64);
        if dz <= 0.0 { continue; }
        for j in 0..n {
            let th = ((j as f64) + 0.5) * dth;
            let (x, y) = (r * th.cos(), r * th.sin());
            for k in 0..n {
                let z = z_lo + ((k as f64) + 0.5) * dz;
                s += f(x, y, z) * r * dr * dth * dz;
            }
        }
    }
    s
}

fn integrate_spherical<F, P>(f: F, in_d: P, rho_max: f64, phi_max: f64, n: usize) -> f64
where
    F: Fn(f64, f64, f64) -> f64,
    P: Fn(f64, f64, f64) -> bool,
{
    let drho = rho_max / (n as f64);
    let dphi = phi_max / (n as f64);
    let dth = (2.0 * PI) / (n as f64);
    let mut s = 0.0;
    for i in 0..n {
        let rho = ((i as f64) + 0.5) * drho;
        for j in 0..n {
            let phi = ((j as f64) + 0.5) * dphi;
            let (sp, cp) = (phi.sin(), phi.cos());
            let jac = rho * rho * sp;
            for k in 0..n {
                let th = ((k as f64) + 0.5) * dth;
                let (x, y, z) = (rho * sp * th.cos(), rho * sp * th.sin(), rho * cp);
                if in_d(x, y, z) { s += f(x, y, z) * jac * drho * dphi * dth; }
            }
        }
    }
    s
}

fn main() {
    let in_cone = |x: f64, y: f64, z: f64| z >= (x * x + y * y).sqrt() - EPS && x * x + y * y + z * z <= 4.0 + EPS;
    let cone_exact = (8.0 * PI / 3.0) * (2.0 - 2.0_f64.sqrt());
    let c_cart = integrate_cartesian(|_, _, _| 1.0, in_cone, 2.0_f64.sqrt(), 0.0, 2.0, 10);
    let c_cyl = integrate_cylindrical(|_, _, _| 1.0, |r| (r, (4.0 - r * r).max(0.0).sqrt()), 2.0_f64.sqrt(), 10);
    let c_sph = integrate_spherical(|_, _, _| 1.0, in_cone, 2.0, PI / 4.0, 10);
    println!("IceCreamCone10: exact={:.6}, cart={:.6}, cyl={:.6}, sph={:.6}", cone_exact, c_cart, c_cyl, c_sph);

    let parab_exact = 32.0 * PI / 3.0;
    let p_cyl = integrate_cylindrical(|_, _, z| z, |r| (0.0, (4.0 - r * r).max(0.0)), 2.0, 12);
    println!("ParaboloidCyl12: exact={:.6}, cyl={:.6}, err={:.6}", parab_exact, p_cyl, (p_cyl - parab_exact).abs());

    let in_ball = |x: f64, y: f64, z: f64| x * x + y * y + z * z <= 4.0 + EPS;
    let ai_f = |x: f64, y: f64, z: f64| (-(x * x + y * y + z * z).sqrt()).exp() / (8.0 * PI);
    let ai_exact = 1.0 - 5.0 * (-2.0_f64).exp();
    let a_cart = integrate_cartesian(ai_f, in_ball, 2.0, -2.0, 2.0, 10);
    let a_sph = integrate_spherical(ai_f, in_ball, 2.0, PI, 10);
    println!("AISphericalPDF10: exact={:.6}, cart={:.6}, sph={:.6}, err={:.6}", ai_exact, a_cart, a_sph, (a_sph - ai_exact).abs());
}`
};
