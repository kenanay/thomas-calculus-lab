export type AccelerationSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const ACCELERATION_COMPONENTS_SNIPPETS: Record<
  AccelerationSnippetLang,
  string
> = {
  python: `# Author: Kenan AY
# Project: Thomas' Calculus 13e — Interactive Lab (Section 13.5 Tangential and Normal Components of Acceleration)

import math
from typing import Tuple

Vec3 = Tuple[float, float, float]

def norm3(v: Vec3) -> float:
    return math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2])

def dot3(u: Vec3, v: Vec3) -> float:
    return u[0] * v[0] + u[1] * v[1] + u[2] * v[2]

def cross3(u: Vec3, v: Vec3) -> Vec3:
    return (
        u[1] * v[2] - u[2] * v[1],
        u[2] * v[0] - u[0] * v[2],
        u[0] * v[1] - u[1] * v[0],
    )

def analyze_tnb(v: Vec3, a: Vec3, j: Vec3):
    spd = norm3(v)
    v_cross_a = cross3(v, a)
    vca_norm = norm3(v_cross_a)
    a_t = dot3(v, a) / spd
    a_n = vca_norm / spd
    kappa = vca_norm / (spd ** 3)
    tau = dot3(v_cross_a, j) / (vca_norm ** 2) if vca_norm > 1e-12 else 0.0
    return spd, a_t, a_n, kappa, tau

if __name__ == "__main__":
    t = 1.00
    s1, at1, an1, k1, tau1 = analyze_tnb((1.0, 2.0 * t, 2.0 * t * t), (0.0, 2.0, 4.0 * t), (0.0, 0.0, 4.0))
    ct, st = math.cos(t), math.sin(t)
    s2, at2, an2, k2, tau2 = analyze_tnb((-3.0 * st, 3.0 * ct, 4.0), (-3.0 * ct, -3.0 * st, 0.0), (3.0 * st, -3.0 * ct, 0.0))
    print(f"TwistedCubic (t={t:.2f}): speed={s1:.6f}, a_T={at1:.6f}, a_N={an1:.6f}, kappa={k1:.6f}, tau={tau1:.6f}")
    print(f"Helix345 (t={t:.2f}): speed={s2:.6f}, a_T={at2:.6f}, a_N={an2:.6f}, kappa={k2:.6f}, tau={tau2:.6f}")
`,
  typescript: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 13.5 Tangential and Normal Components of Acceleration)

type Vec3 = readonly [number, number, number];

function norm3(v: Vec3): number {
  return Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
}

function dot3(u: Vec3, v: Vec3): number {
  return u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
}

function cross3(u: Vec3, v: Vec3): Vec3 {
  return [
    u[1] * v[2] - u[2] * v[1],
    u[2] * v[0] - u[0] * v[2],
    u[0] * v[1] - u[1] * v[0]
  ];
}

function analyzeTnb(v: Vec3, a: Vec3, j: Vec3) {
  const speed = norm3(v);
  const vca = cross3(v, a);
  const vcaNorm = norm3(vca);
  const aT = dot3(v, a) / speed;
  const aN = vcaNorm / speed;
  const kappa = vcaNorm / (speed * speed * speed);
  const tau = vcaNorm > 1e-12 ? dot3(vca, j) / (vcaNorm * vcaNorm) : 0.0;
  return { speed, aT, aN, kappa, tau };
}

const t = 1.0;
const m1 = analyzeTnb([1.0, 2.0 * t, 2.0 * t * t], [0.0, 2.0, 4.0 * t], [0.0, 0.0, 4.0]);
const ct = Math.cos(t);
const st = Math.sin(t);
const m2 = analyzeTnb([-3.0 * st, 3.0 * ct, 4.0], [-3.0 * ct, -3.0 * st, 0.0], [3.0 * st, -3.0 * ct, 0.0]);

console.log(\`TwistedCubic (t=\${t.toFixed(2)}): speed=\${m1.speed.toFixed(6)}, a_T=\${m1.aT.toFixed(6)}, a_N=\${m1.aN.toFixed(6)}, kappa=\${m1.kappa.toFixed(6)}, tau=\${m1.tau.toFixed(6)}\`);
console.log(\`Helix345 (t=\${t.toFixed(2)}): speed=\${m2.speed.toFixed(6)}, a_T=\${m2.aT.toFixed(6)}, a_N=\${m2.aN.toFixed(6)}, kappa=\${m2.kappa.toFixed(6)}, tau=\${m2.tau.toFixed(6)}\`);
`,
  cpp: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 13.5 Tangential and Normal Components of Acceleration)

#include <cmath>
#include <iomanip>
#include <iostream>

struct Vec3 {
  double x, y, z;
};

double norm3(const Vec3& v) {
  return std::sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
}

double dot3(const Vec3& u, const Vec3& v) {
  return u.x * v.x + u.y * v.y + u.z * v.z;
}

Vec3 cross3(const Vec3& u, const Vec3& v) {
  return {
      u.y * v.z - u.z * v.y,
      u.z * v.x - u.x * v.z,
      u.x * v.y - u.y * v.x};
}

struct TnbMetrics {
  double speed, a_t, a_n, kappa, tau;
};

TnbMetrics analyze_tnb(const Vec3& v, const Vec3& a, const Vec3& j) {
  double spd = norm3(v);
  Vec3 vca = cross3(v, a);
  double vca_norm = norm3(vca);
  double a_t = dot3(v, a) / spd;
  double a_n = vca_norm / spd;
  double kappa = vca_norm / (spd * spd * spd);
  double tau = (vca_norm > 1e-12) ? (dot3(vca, j) / (vca_norm * vca_norm)) : 0.0;
  return {spd, a_t, a_n, kappa, tau};
}

int main() {
  const double t = 1.00;
  auto m1 = analyze_tnb({1.0, 2.0 * t, 2.0 * t * t}, {0.0, 2.0, 4.0 * t}, {0.0, 0.0, 4.0});
  double ct = std::cos(t), st = std::sin(t);
  auto m2 = analyze_tnb({-3.0 * st, 3.0 * ct, 4.0}, {-3.0 * ct, -3.0 * st, 0.0}, {3.0 * st, -3.0 * ct, 0.0});

  std::cout << std::fixed << std::setprecision(2)
            << "TwistedCubic (t=" << t << "): " << std::setprecision(6)
            << "speed=" << m1.speed << ", a_T=" << m1.a_t << ", a_N=" << m1.a_n
            << ", kappa=" << m1.kappa << ", tau=" << m1.tau << "\\n"
            << std::setprecision(2)
            << "Helix345 (t=" << t << "): " << std::setprecision(6)
            << "speed=" << m2.speed << ", a_T=" << m2.a_t << ", a_N=" << m2.a_n
            << ", kappa=" << m2.kappa << ", tau=" << m2.tau << "\\n";
  return 0;
}
`,
  rust: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 13.5 Tangential and Normal Components of Acceleration)

type Vec3 = (f64, f64, f64);

fn norm3(v: Vec3) -> f64 {
    (v.0 * v.0 + v.1 * v.1 + v.2 * v.2).sqrt()
}

fn dot3(u: Vec3, v: Vec3) -> f64 {
    u.0 * v.0 + u.1 * v.1 + u.2 * v.2
}

fn cross3(u: Vec3, v: Vec3) -> Vec3 {
    (
        u.1 * v.2 - u.2 * v.1,
        u.2 * v.0 - u.0 * v.2,
        u.0 * v.1 - u.1 * v.0,
    )
}

fn analyze_tnb(v: Vec3, a: Vec3, j: Vec3) -> (f64, f64, f64, f64, f64) {
    let spd = norm3(v);
    let vca = cross3(v, a);
    let vca_norm = norm3(vca);
    let a_t = dot3(v, a) / spd;
    let a_n = vca_norm / spd;
    let kappa = vca_norm / (spd * spd * spd);
    let tau = if vca_norm > 1e-12 {
        dot3(vca, j) / (vca_norm * vca_norm)
    } else {
        0.0
    };
    (spd, a_t, a_n, kappa, tau)
}

fn main() {
    let t = 1.00_f64;
    let (s1, at1, an1, k1, tau1) = analyze_tnb(
        (1.0, 2.0 * t, 2.0 * t * t),
        (0.0, 2.0, 4.0 * t),
        (0.0, 0.0, 4.0),
    );
    let (ct, st) = (t.cos(), t.sin());
    let (s2, at2, an2, k2, tau2) = analyze_tnb(
        (-3.0 * st, 3.0 * ct, 4.0),
        (-3.0 * ct, -3.0 * st, 0.0),
        (3.0 * st, -3.0 * ct, 0.0),
    );
    println!(
        "TwistedCubic (t={:.2}): speed={:.6}, a_T={:.6}, a_N={:.6}, kappa={:.6}, tau={:.6}",
        t, s1, at1, an1, k1, tau1
    );
    println!(
        "Helix345 (t={:.2}): speed={:.6}, a_T={:.6}, a_N={:.6}, kappa={:.6}, tau={:.6}",
        t, s2, at2, an2, k2, tau2
    );
}
`
};

export const ACCELERATION_COMPONENTS_GOLDEN_OUTPUT = `TwistedCubic (t=1.00): speed=3.000000, a_T=4.000000, a_N=2.000000, kappa=0.222222, tau=0.222222
Helix345 (t=1.00): speed=5.000000, a_T=0.000000, a_N=3.000000, kappa=0.120000, tau=0.160000`;
