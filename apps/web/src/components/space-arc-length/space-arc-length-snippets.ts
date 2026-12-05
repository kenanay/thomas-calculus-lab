export type SpaceArcLengthSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const SPACE_ARC_LENGTH_SNIPPETS: Record<
  SpaceArcLengthSnippetLang,
  string
> = {
  python: `# Author: Kenan AY
# Project: Thomas' Calculus 13e — Interactive Lab (Section 13.3 Arc Length in Space)

import math
from typing import Tuple

Vec3 = Tuple[float, float, float]

def norm3(v: Vec3) -> float:
    return math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2])

def helix_pos(t: float) -> Vec3:
    return (3.0 * math.cos(t), 3.0 * math.sin(t), 4.0 * t)

def conical_pos(t: float) -> Vec3:
    e = math.exp(t)
    return (e * math.cos(t), e * math.sin(t), e)

def polygonal_length(pos_fn, t_end: float, n: int) -> float:
    total = 0.0
    prev = pos_fn(0.0)
    for k in range(1, n + 1):
        curr = pos_fn((t_end * k) / n)
        total += norm3((curr[0] - prev[0], curr[1] - prev[1], curr[2] - prev[2]))
        prev = curr
    return total

if __name__ == "__main__":
    t_val = 1.00
    n_seg = 8
    l_helix = 5.0 * t_val
    p_helix = polygonal_length(helix_pos, t_val, n_seg)
    l_spiral = math.sqrt(3.0) * (math.exp(t_val) - 1.0)
    p_spiral = polygonal_length(conical_pos, t_val, n_seg)
    print(f"Helix345 (t={t_val:.2f}, n={n_seg}): L_exact={l_helix:.6f}, L_poly={p_helix:.6f}, err={abs(l_helix - p_helix):.6f}")
    print(f"ConicalSpiral (t={t_val:.2f}, n={n_seg}): L_exact={l_spiral:.6f}, L_poly={p_spiral:.6f}, err={abs(l_spiral - p_spiral):.6f}")
`,
  typescript: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 13.3 Arc Length in Space)

type Vec3 = readonly [number, number, number];

function norm3(v: Vec3): number {
  return Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
}

function helixPos(t: number): Vec3 {
  return [3.0 * Math.cos(t), 3.0 * Math.sin(t), 4.0 * t];
}

function conicalPos(t: number): Vec3 {
  const e = Math.exp(t);
  return [e * Math.cos(t), e * Math.sin(t), e];
}

function polygonalLength(posFn: (t: number) => Vec3, tEnd: number, n: number): number {
  let total = 0.0;
  let prev = posFn(0.0);
  for (let k = 1; k <= n; k++) {
    const curr = posFn((tEnd * k) / n);
    total += norm3([curr[0] - prev[0], curr[1] - prev[1], curr[2] - prev[2]]);
    prev = curr;
  }
  return total;
}

const tVal = 1.0;
const nSeg = 8;
const lHelix = 5.0 * tVal;
const pHelix = polygonalLength(helixPos, tVal, nSeg);
const lSpiral = Math.sqrt(3.0) * (Math.exp(tVal) - 1.0);
const pSpiral = polygonalLength(conicalPos, tVal, nSeg);

console.log(\`Helix345 (t=\${tVal.toFixed(2)}, n=\${nSeg}): L_exact=\${lHelix.toFixed(6)}, L_poly=\${pHelix.toFixed(6)}, err=\${Math.abs(lHelix - pHelix).toFixed(6)}\`);
console.log(\`ConicalSpiral (t=\${tVal.toFixed(2)}, n=\${nSeg}): L_exact=\${lSpiral.toFixed(6)}, L_poly=\${pSpiral.toFixed(6)}, err=\${Math.abs(lSpiral - pSpiral).toFixed(6)}\`);
`,
  cpp: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 13.3 Arc Length in Space)

#include <cmath>
#include <iomanip>
#include <iostream>

struct Vec3 {
  double x, y, z;
};

double norm3(const Vec3& v) {
  return std::sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
}

Vec3 helix_pos(double t) {
  return {3.0 * std::cos(t), 3.0 * std::sin(t), 4.0 * t};
}

Vec3 conical_pos(double t) {
  double e = std::exp(t);
  return {e * std::cos(t), e * std::sin(t), e};
}

template <typename Fn>
double polygonal_length(Fn pos_fn, double t_end, int n) {
  double total = 0.0;
  Vec3 prev = pos_fn(0.0);
  for (int k = 1; k <= n; ++k) {
    Vec3 curr = pos_fn((t_end * k) / n);
    total += norm3({curr.x - prev.x, curr.y - prev.y, curr.z - prev.z});
    prev = curr;
  }
  return total;
}

int main() {
  const double t = 1.00;
  const int n = 8;
  double l_helix = 5.0 * t;
  double p_helix = polygonal_length(helix_pos, t, n);
  double l_spiral = std::sqrt(3.0) * (std::exp(t) - 1.0);
  double p_spiral = polygonal_length(conical_pos, t, n);

  std::cout << std::fixed << std::setprecision(2)
            << "Helix345 (t=" << t << ", n=" << n << "): " << std::setprecision(6)
            << "L_exact=" << l_helix << ", L_poly=" << p_helix
            << ", err=" << std::abs(l_helix - p_helix) << "\\n"
            << std::setprecision(2)
            << "ConicalSpiral (t=" << t << ", n=" << n << "): " << std::setprecision(6)
            << "L_exact=" << l_spiral << ", L_poly=" << p_spiral
            << ", err=" << std::abs(l_spiral - p_spiral) << "\\n";
  return 0;
}
`,
  rust: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 13.3 Arc Length in Space)

type Vec3 = (f64, f64, f64);

fn norm3(v: Vec3) -> f64 {
    (v.0 * v.0 + v.1 * v.1 + v.2 * v.2).sqrt()
}

fn helix_pos(t: f64) -> Vec3 {
    (3.0 * t.cos(), 3.0 * t.sin(), 4.0 * t)
}

fn conical_pos(t: f64) -> Vec3 {
    let e = t.exp();
    (e * t.cos(), e * t.sin(), e)
}

fn polygonal_length<F: Fn(f64) -> Vec3>(pos_fn: F, t_end: f64, n: usize) -> f64 {
    let mut total = 0.0;
    let mut prev = pos_fn(0.0);
    for k in 1..=n {
        let curr = pos_fn((t_end * (k as f64)) / (n as f64));
        total += norm3((curr.0 - prev.0, curr.1 - prev.1, curr.2 - prev.2));
        prev = curr;
    }
    total
}

fn main() {
    let t = 1.00_f64;
    let n = 8_usize;
    let l_helix = 5.0 * t;
    let p_helix = polygonal_length(helix_pos, t, n);
    let l_spiral = 3.0_f64.sqrt() * (t.exp() - 1.0);
    let p_spiral = polygonal_length(conical_pos, t, n);

    println!(
        "Helix345 (t={:.2}, n={}): L_exact={:.6}, L_poly={:.6}, err={:.6}",
        t, n, l_helix, p_helix, (l_helix - p_helix).abs()
    );
    println!(
        "ConicalSpiral (t={:.2}, n={}): L_exact={:.6}, L_poly={:.6}, err={:.6}",
        t, n, l_spiral, p_spiral, (l_spiral - p_spiral).abs()
    );
}
`
};

export const SPACE_ARC_LENGTH_GOLDEN_OUTPUT = `Helix345 (t=1.00, n=8): L_exact=5.000000, L_poly=4.998829, err=0.001171
ConicalSpiral (t=1.00, n=8): L_exact=2.976151, L_poly=2.974861, err=0.001290`;
