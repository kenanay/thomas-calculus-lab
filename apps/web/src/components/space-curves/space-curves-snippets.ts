export type SpaceCurvesSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const SPACE_CURVES_SNIPPETS: Record<SpaceCurvesSnippetLang, string> = {
  python: `# Author: Kenan AY
# Project: Thomas' Calculus 13e — Interactive Lab (Section 13.1 Curves in Space and Their Tangents)

import math
from typing import Tuple

Vec3 = Tuple[float, float, float]

def norm3(v: Vec3) -> float:
    return math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2])

def eval_helix(t: float):
    r = (2.0 * math.cos(t), 2.0 * math.sin(t), 1.5 * t)
    v = (-2.0 * math.sin(t), 2.0 * math.cos(t), 1.5)
    a = (-2.0 * math.cos(t), -2.0 * math.sin(t), 0.0)
    spd = norm3(v)
    unit_t = (v[0] / spd, v[1] / spd, v[2] / spd)
    return r, spd, unit_t, norm3(a)

def eval_twisted_cubic(t: float):
    r = (t, t * t, (2.0 / 3.0) * t * t * t)
    v = (1.0, 2.0 * t, 2.0 * t * t)
    a = (0.0, 2.0, 4.0 * t)
    spd = norm3(v)
    unit_t = (v[0] / spd, v[1] / spd, v[2] / spd)
    return r, spd, unit_t, norm3(a)

if __name__ == "__main__":
    t_param = 1.00
    r1, s1, ut1, an1 = eval_helix(t_param)
    r2, s2, ut2, an2 = eval_twisted_cubic(t_param)
    print(f"Helix (t={t_param:.2f}): r=({r1[0]:.6f}, {r1[1]:.6f}, {r1[2]:.6f}), speed={s1:.6f}, T=({ut1[0]:.6f}, {ut1[1]:.6f}, {ut1[2]:.6f}), |a|={an1:.6f}")
    print(f"TwistedCubic (t={t_param:.2f}): r=({r2[0]:.6f}, {r2[1]:.6f}, {r2[2]:.6f}), speed={s2:.6f}, T=({ut2[0]:.6f}, {ut2[1]:.6f}, {ut2[2]:.6f}), |a|={an2:.6f}")
`,
  typescript: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 13.1 Curves in Space and Their Tangents)

type Vec3 = readonly [number, number, number];

function norm3(v: Vec3): number {
  return Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
}

function evalHelix(t: number) {
  const r: Vec3 = [2.0 * Math.cos(t), 2.0 * Math.sin(t), 1.5 * t];
  const v: Vec3 = [-2.0 * Math.sin(t), 2.0 * Math.cos(t), 1.5];
  const a: Vec3 = [-2.0 * Math.cos(t), -2.0 * Math.sin(t), 0.0];
  const speed = norm3(v);
  const unitT: Vec3 = [v[0] / speed, v[1] / speed, v[2] / speed];
  return { r, speed, unitT, accelNorm: norm3(a) };
}

function evalTwistedCubic(t: number) {
  const r: Vec3 = [t, t * t, (2.0 / 3.0) * t * t * t];
  const v: Vec3 = [1.0, 2.0 * t, 2.0 * t * t];
  const a: Vec3 = [0.0, 2.0, 4.0 * t];
  const speed = norm3(v);
  const unitT: Vec3 = [v[0] / speed, v[1] / speed, v[2] / speed];
  return { r, speed, unitT, accelNorm: norm3(a) };
}

const tParam = 1.0;
const h = evalHelix(tParam);
const c = evalTwistedCubic(tParam);

console.log(\`Helix (t=\${tParam.toFixed(2)}): r=(\${h.r[0].toFixed(6)}, \${h.r[1].toFixed(6)}, \${h.r[2].toFixed(6)}), speed=\${h.speed.toFixed(6)}, T=(\${h.unitT[0].toFixed(6)}, \${h.unitT[1].toFixed(6)}, \${h.unitT[2].toFixed(6)}), |a|=\${h.accelNorm.toFixed(6)}\`);
console.log(\`TwistedCubic (t=\${tParam.toFixed(2)}): r=(\${c.r[0].toFixed(6)}, \${c.r[1].toFixed(6)}, \${c.r[2].toFixed(6)}), speed=\${c.speed.toFixed(6)}, T=(\${c.unitT[0].toFixed(6)}, \${c.unitT[1].toFixed(6)}, \${c.unitT[2].toFixed(6)}), |a|=\${c.accelNorm.toFixed(6)}\`);
`,
  cpp: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 13.1 Curves in Space and Their Tangents)

#include <cmath>
#include <iomanip>
#include <iostream>

struct Vec3 {
  double x;
  double y;
  double z;
};

double norm3(const Vec3& v) {
  return std::sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
}

int main() {
  const double t = 1.00;

  Vec3 r1{2.0 * std::cos(t), 2.0 * std::sin(t), 1.5 * t};
  Vec3 v1{-2.0 * std::sin(t), 2.0 * std::cos(t), 1.5};
  Vec3 a1{-2.0 * std::cos(t), -2.0 * std::sin(t), 0.0};
  double s1 = norm3(v1);
  Vec3 ut1{v1.x / s1, v1.y / s1, v1.z / s1};
  double an1 = norm3(a1);

  Vec3 r2{t, t * t, (2.0 / 3.0) * t * t * t};
  Vec3 v2{1.0, 2.0 * t, 2.0 * t * t};
  Vec3 a2{0.0, 2.0, 4.0 * t};
  double s2 = norm3(v2);
  Vec3 ut2{v2.x / s2, v2.y / s2, v2.z / s2};
  double an2 = norm3(a2);

  std::cout << std::fixed << std::setprecision(2)
            << "Helix (t=" << t << "): "
            << std::setprecision(6)
            << "r=(" << r1.x << ", " << r1.y << ", " << r1.z << "), "
            << "speed=" << s1 << ", "
            << "T=(" << ut1.x << ", " << ut1.y << ", " << ut1.z << "), "
            << "|a|=" << an1 << "\\n"
            << std::setprecision(2)
            << "TwistedCubic (t=" << t << "): "
            << std::setprecision(6)
            << "r=(" << r2.x << ", " << r2.y << ", " << r2.z << "), "
            << "speed=" << s2 << ", "
            << "T=(" << ut2.x << ", " << ut2.y << ", " << ut2.z << "), "
            << "|a|=" << an2 << "\\n";
  return 0;
}
`,
  rust: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 13.1 Curves in Space and Their Tangents)

type Vec3 = (f64, f64, f64);

fn norm3(v: Vec3) -> f64 {
    (v.0 * v.0 + v.1 * v.1 + v.2 * v.2).sqrt()
}

fn main() {
    let t = 1.00_f64;

    let r1 = (2.0 * t.cos(), 2.0 * t.sin(), 1.5 * t);
    let v1 = (-2.0 * t.sin(), 2.0 * t.cos(), 1.5);
    let a1 = (-2.0 * t.cos(), -2.0 * t.sin(), 0.0);
    let s1 = norm3(v1);
    let ut1 = (v1.0 / s1, v1.1 / s1, v1.2 / s1);
    let an1 = norm3(a1);

    let r2 = (t, t * t, (2.0 / 3.0) * t * t * t);
    let v2 = (1.0, 2.0 * t, 2.0 * t * t);
    let a2 = (0.0, 2.0, 4.0 * t);
    let s2 = norm3(v2);
    let ut2 = (v2.0 / s2, v2.1 / s2, v2.2 / s2);
    let an2 = norm3(a2);

    println!(
        "Helix (t={:.2}): r=({:.6}, {:.6}, {:.6}), speed={:.6}, T=({:.6}, {:.6}, {:.6}), |a|={:.6}",
        t, r1.0, r1.1, r1.2, s1, ut1.0, ut1.1, ut1.2, an1
    );
    println!(
        "TwistedCubic (t={:.2}): r=({:.6}, {:.6}, {:.6}), speed={:.6}, T=({:.6}, {:.6}, {:.6}), |a|={:.6}",
        t, r2.0, r2.1, r2.2, s2, ut2.0, ut2.1, ut2.2, an2
    );
}
`
};

export const SPACE_CURVES_GOLDEN_OUTPUT = `Helix (t=1.00): r=(1.080605, 1.682942, 1.500000), speed=2.500000, T=(-0.673177, 0.432242, 0.600000), |a|=2.000000
TwistedCubic (t=1.00): r=(1.000000, 1.000000, 0.666667), speed=3.000000, T=(0.333333, 0.666667, 0.666667), |a|=4.472136`;
