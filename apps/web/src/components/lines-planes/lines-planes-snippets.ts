export type LinesPlanesSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const LINES_PLANES_SNIPPETS: Record<LinesPlanesSnippetLang, string> = {
  python: `# Author: Kenan AY
# Project: Thomas' Calculus 13e — Interactive Lab (Section 12.5 Lines and Planes in Space)

import math
from typing import Tuple

Vec3 = Tuple[float, float, float]

def dot3(u: Vec3, v: Vec3) -> float:
    return u[0] * v[0] + u[1] * v[1] + u[2] * v[2]

def sub3(a: Vec3, b: Vec3) -> Vec3:
    return (a[0] - b[0], a[1] - b[1], a[2] - b[2])

def cross3(u: Vec3, v: Vec3) -> Vec3:
    return (
        u[1] * v[2] - u[2] * v[1],
        u[2] * v[0] - u[0] * v[2],
        u[0] * v[1] - u[1] * v[0],
    )

def norm3(v: Vec3) -> float:
    return math.sqrt(dot3(v, v))

def eval_line_plane(p0: Vec3, v: Vec3, s: Vec3, n: Vec3, d_val: float, t: float):
    rt = (p0[0] + t * v[0], p0[1] + t * v[1], p0[2] + t * v[2])
    d_line = norm3(cross3(sub3(s, p0), v)) / norm3(v)
    t_hit = (d_val - dot3(n, p0)) / dot3(n, v)
    d_plane = abs(dot3(n, rt) - d_val) / norm3(n)
    return rt, d_line, t_hit, d_plane

if __name__ == "__main__":
    t_param = 1.00
    rt1, dl1, th1, dp1 = eval_line_plane(
        (1.0, 3.0, 0.0), (1.0, -1.0, 2.0), (1.0, 1.0, 5.0), (2.0, 1.0, 2.0), 15.0, t_param
    )
    rt2, dl2, _, dp2 = eval_line_plane(
        (3.0, -1.0, 0.0), (1.0, 2.0, 2.0), (1.0, 3.0, 2.0), (3.0, -6.0, -2.0), 15.0, t_param
    )
    n1, n2 = (3.0, -6.0, -2.0), (2.0, 1.0, -2.0)
    angle_deg = math.degrees(math.acos(abs(dot3(n1, n2)) / (norm3(n1) * norm3(n2))))
    print(f"RayPlane (t={t_param:.2f}): r(t)=({rt1[0]:.2f}, {rt1[1]:.2f}, {rt1[2]:.2f}), dLine={dl1:.6f}, tHit={th1:.6f}, dPlane={dp1:.6f}")
    print(f"Dihedral (t={t_param:.2f}): r(t)=({rt2[0]:.2f}, {rt2[1]:.2f}, {rt2[2]:.2f}), dLine={dl2:.6f}, angle={angle_deg:.6f} deg, dPlane={dp2:.6f}")
`,
  typescript: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 12.5 Lines and Planes in Space)

type Vec3 = readonly [number, number, number];

function dot3(u: Vec3, v: Vec3): number {
  return u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
}

function sub3(a: Vec3, b: Vec3): Vec3 {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}

function cross3(u: Vec3, v: Vec3): Vec3 {
  return [
    u[1] * v[2] - u[2] * v[1],
    u[2] * v[0] - u[0] * v[2],
    u[0] * v[1] - u[1] * v[0]
  ];
}

function norm3(v: Vec3): number {
  return Math.sqrt(dot3(v, v));
}

function evalLinePlane(p0: Vec3, v: Vec3, s: Vec3, n: Vec3, dVal: number, t: number) {
  const rt: Vec3 = [p0[0] + t * v[0], p0[1] + t * v[1], p0[2] + t * v[2]];
  const dLine = norm3(cross3(sub3(s, p0), v)) / norm3(v);
  const tHit = (dVal - dot3(n, p0)) / dot3(n, v);
  const dPlane = Math.abs(dot3(n, rt) - dVal) / norm3(n);
  return { rt, dLine, tHit, dPlane };
}

const tParam = 1.0;
const r1 = evalLinePlane([1, 3, 0], [1, -1, 2], [1, 1, 5], [2, 1, 2], 15, tParam);
const r2 = evalLinePlane([3, -1, 0], [1, 2, 2], [1, 3, 2], [3, -6, -2], 15, tParam);
const n1: Vec3 = [3, -6, -2];
const n2: Vec3 = [2, 1, -2];
const angleDeg = (Math.acos(Math.abs(dot3(n1, n2)) / (norm3(n1) * norm3(n2))) * 180) / Math.PI;

console.log(\`RayPlane (t=\${tParam.toFixed(2)}): r(t)=(\${r1.rt[0].toFixed(2)}, \${r1.rt[1].toFixed(2)}, \${r1.rt[2].toFixed(2)}), dLine=\${r1.dLine.toFixed(6)}, tHit=\${r1.tHit.toFixed(6)}, dPlane=\${r1.dPlane.toFixed(6)}\`);
console.log(\`Dihedral (t=\${tParam.toFixed(2)}): r(t)=(\${r2.rt[0].toFixed(2)}, \${r2.rt[1].toFixed(2)}, \${r2.rt[2].toFixed(2)}), dLine=\${r2.dLine.toFixed(6)}, angle=\${angleDeg.toFixed(6)} deg, dPlane=\${r2.dPlane.toFixed(6)}\`);
`,
  cpp: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 12.5 Lines and Planes in Space)

#include <cmath>
#include <iomanip>
#include <iostream>

struct Vec3 {
  double x;
  double y;
  double z;
};

double dot3(const Vec3& u, const Vec3& v) {
  return u.x * v.x + u.y * v.y + u.z * v.z;
}

Vec3 sub3(const Vec3& a, const Vec3& b) {
  return {a.x - b.x, a.y - b.y, a.z - b.z};
}

Vec3 cross3(const Vec3& u, const Vec3& v) {
  return {
      u.y * v.z - u.z * v.y,
      u.z * v.x - u.x * v.z,
      u.x * v.y - u.y * v.x,
  };
}

double norm3(const Vec3& v) { return std::sqrt(dot3(v, v)); }

int main() {
  const double t = 1.00;
  const double pi = std::acos(-1.0);
  Vec3 p0_1{1.0, 3.0, 0.0}, v1{1.0, -1.0, 2.0}, s1{1.0, 1.0, 5.0}, n1{2.0, 1.0, 2.0};
  Vec3 rt1{p0_1.x + t * v1.x, p0_1.y + t * v1.y, p0_1.z + t * v1.z};
  double dl1 = norm3(cross3(sub3(s1, p0_1), v1)) / norm3(v1);
  double th1 = (15.0 - dot3(n1, p0_1)) / dot3(n1, v1);
  double dp1 = std::abs(dot3(n1, rt1) - 15.0) / norm3(n1);

  Vec3 p0_2{3.0, -1.0, 0.0}, v2{1.0, 2.0, 2.0}, s2{1.0, 3.0, 2.0}, na{3.0, -6.0, -2.0}, nb{2.0, 1.0, -2.0};
  Vec3 rt2{p0_2.x + t * v2.x, p0_2.y + t * v2.y, p0_2.z + t * v2.z};
  double dl2 = norm3(cross3(sub3(s2, p0_2), v2)) / norm3(v2);
  double dp2 = std::abs(dot3(na, rt2) - 15.0) / norm3(na);
  double angle_deg = std::acos(std::abs(dot3(na, nb)) / (norm3(na) * norm3(nb))) * 180.0 / pi;

  std::cout << std::fixed << std::setprecision(2)
            << "RayPlane (t=" << t << "): r(t)=(" << rt1.x << ", " << rt1.y << ", " << rt1.z << "), "
            << std::setprecision(6)
            << "dLine=" << dl1 << ", tHit=" << th1 << ", dPlane=" << dp1 << "\\n"
            << std::setprecision(2)
            << "Dihedral (t=" << t << "): r(t)=(" << rt2.x << ", " << rt2.y << ", " << rt2.z << "), "
            << std::setprecision(6)
            << "dLine=" << dl2 << ", angle=" << angle_deg << " deg, dPlane=" << dp2 << "\\n";
  return 0;
}
`,
  rust: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 12.5 Lines and Planes in Space)

type Vec3 = (f64, f64, f64);

fn dot3(u: Vec3, v: Vec3) -> f64 {
    u.0 * v.0 + u.1 * v.1 + u.2 * v.2
}

fn sub3(a: Vec3, b: Vec3) -> Vec3 {
    (a.0 - b.0, a.1 - b.1, a.2 - b.2)
}

fn cross3(u: Vec3, v: Vec3) -> Vec3 {
    (
        u.1 * v.2 - u.2 * v.1,
        u.2 * v.0 - u.0 * v.2,
        u.0 * v.1 - u.1 * v.0,
    )
}

fn norm3(v: Vec3) -> f64 {
    dot3(v, v).sqrt()
}

fn main() {
    let t = 1.00_f64;
    let (p0_1, v1, s1, n1) = ((1.0, 3.0, 0.0), (1.0, -1.0, 2.0), (1.0, 1.0, 5.0), (2.0, 1.0, 2.0));
    let rt1 = (p0_1.0 + t * v1.0, p0_1.1 + t * v1.1, p0_1.2 + t * v1.2);
    let dl1 = norm3(cross3(sub3(s1, p0_1), v1)) / norm3(v1);
    let th1 = (15.0 - dot3(n1, p0_1)) / dot3(n1, v1);
    let dp1 = (dot3(n1, rt1) - 15.0).abs() / norm3(n1);

    let (p0_2, v2, s2, na, nb) = ((3.0, -1.0, 0.0), (1.0, 2.0, 2.0), (1.0, 3.0, 2.0), (3.0, -6.0, -2.0), (2.0, 1.0, -2.0));
    let rt2 = (p0_2.0 + t * v2.0, p0_2.1 + t * v2.1, p0_2.2 + t * v2.2);
    let dl2 = norm3(cross3(sub3(s2, p0_2), v2)) / norm3(v2);
    let dp2 = (dot3(na, rt2) - 15.0).abs() / norm3(na);
    let angle_deg = ((dot3(na, nb).abs()) / (norm3(na) * norm3(nb))).acos().to_degrees();

    println!(
        "RayPlane (t={:.2}): r(t)=({:.2}, {:.2}, {:.2}), dLine={:.6}, tHit={:.6}, dPlane={:.6}",
        t, rt1.0, rt1.1, rt1.2, dl1, th1, dp1
    );
    println!(
        "Dihedral (t={:.2}): r(t)=({:.2}, {:.2}, {:.2}), dLine={:.6}, angle={:.6} deg, dPlane={:.6}",
        t, rt2.0, rt2.1, rt2.2, dl2, angle_deg, dp2
    );
}
`
};

export const LINES_PLANES_GOLDEN_OUTPUT = `RayPlane (t=1.00): r(t)=(2.00, 2.00, 2.00), dLine=2.236068, tHit=2.000000, dPlane=1.666667
Dihedral (t=1.00): r(t)=(4.00, 1.00, 2.00), dLine=3.590110, angle=79.019425 deg, dPlane=1.857143`;
