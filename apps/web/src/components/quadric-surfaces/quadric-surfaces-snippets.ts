export type QuadricSurfacesSnippetLang =
  | 'python'
  | 'typescript'
  | 'cpp'
  | 'rust';

export const QUADRIC_SURFACES_SNIPPETS: Record<
  QuadricSurfacesSnippetLang,
  string
> = {
  python: `# Author: Kenan AY
# Project: Thomas' Calculus 13e — Interactive Lab (Section 12.6 Cylinders and Quadric Surfaces)

import math

def eval_ellipsoid_trace(a: float, b: float, c: float, s: float):
    k = 1.0 - (s * s) / (c * c)
    rk = math.sqrt(k)
    a_t, b_t = a * rk, b * rk
    area = math.pi * a_t * b_t
    return k, a_t, b_t, area

def eval_saddle_trace(a: float, b: float, s: float):
    z = (2.0 * 2.0) / (b * b) - (s * s) / (a * a)
    rk = math.sqrt(abs(z))
    a_t, b_t = a * rk, b * rk
    area = math.pi * a_t * b_t
    k_gauss = (-2.0 / (a * a)) * (2.0 / (b * b))
    return z, a_t, b_t, area, k_gauss

if __name__ == "__main__":
    s_param = 1.00
    k1, a1, b1, area1 = eval_ellipsoid_trace(2.0, 3.0, 4.0, s_param)
    z2, a2, b2, area2, kg2 = eval_saddle_trace(2.0, 2.0, s_param)
    print(f"Ellipsoid (s={s_param:.2f}): k={k1:.6f}, aTrace={a1:.6f}, bTrace={b1:.6f}, area={area1:.6f}")
    print(f"Saddle (s={s_param:.2f}): z={z2:.6f}, aTrace={a2:.6f}, bTrace={b2:.6f}, area={area2:.6f}, K={kg2:.6f}")
`,
  typescript: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 12.6 Cylinders and Quadric Surfaces)

function evalEllipsoidTrace(a: number, b: number, c: number, s: number) {
  const k = 1.0 - (s * s) / (c * c);
  const rk = Math.sqrt(k);
  const aTrace = a * rk;
  const bTrace = b * rk;
  const area = Math.PI * aTrace * bTrace;
  return { k, aTrace, bTrace, area };
}

function evalSaddleTrace(a: number, b: number, s: number) {
  const z = (2.0 * 2.0) / (b * b) - (s * s) / (a * a);
  const rk = Math.sqrt(Math.abs(z));
  const aTrace = a * rk;
  const bTrace = b * rk;
  const area = Math.PI * aTrace * bTrace;
  const kGauss = (-2.0 / (a * a)) * (2.0 / (b * b));
  return { z, aTrace, bTrace, area, kGauss };
}

const sParam = 1.0;
const r1 = evalEllipsoidTrace(2.0, 3.0, 4.0, sParam);
const r2 = evalSaddleTrace(2.0, 2.0, sParam);

console.log(\`Ellipsoid (s=\${sParam.toFixed(2)}): k=\${r1.k.toFixed(6)}, aTrace=\${r1.aTrace.toFixed(6)}, bTrace=\${r1.bTrace.toFixed(6)}, area=\${r1.area.toFixed(6)}\`);
console.log(\`Saddle (s=\${sParam.toFixed(2)}): z=\${r2.z.toFixed(6)}, aTrace=\${r2.aTrace.toFixed(6)}, bTrace=\${r2.bTrace.toFixed(6)}, area=\${r2.area.toFixed(6)}, K=\${r2.kGauss.toFixed(6)}\`);
`,
  cpp: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 12.6 Cylinders and Quadric Surfaces)

#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
  const double s = 1.00;
  const double pi = std::acos(-1.0);

  const double a1 = 2.0, b1 = 3.0, c1 = 4.0;
  const double k1 = 1.0 - (s * s) / (c1 * c1);
  const double rk1 = std::sqrt(k1);
  const double at1 = a1 * rk1, bt1 = b1 * rk1;
  const double area1 = pi * at1 * bt1;

  const double a2 = 2.0, b2 = 2.0;
  const double z2 = (2.0 * 2.0) / (b2 * b2) - (s * s) / (a2 * a2);
  const double rk2 = std::sqrt(std::abs(z2));
  const double at2 = a2 * rk2, bt2 = b2 * rk2;
  const double area2 = pi * at2 * bt2;
  const double kg2 = (-2.0 / (a2 * a2)) * (2.0 / (b2 * b2));

  std::cout << std::fixed << std::setprecision(2)
            << "Ellipsoid (s=" << s << "): "
            << std::setprecision(6)
            << "k=" << k1 << ", aTrace=" << at1 << ", bTrace=" << bt1 << ", area=" << area1 << "\\n"
            << std::setprecision(2)
            << "Saddle (s=" << s << "): "
            << std::setprecision(6)
            << "z=" << z2 << ", aTrace=" << at2 << ", bTrace=" << bt2 << ", area=" << area2 << ", K=" << kg2 << "\\n";
  return 0;
}
`,
  rust: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 12.6 Cylinders and Quadric Surfaces)

use std::f64::consts::PI;

fn main() {
    let s = 1.00_f64;

    let (a1, b1, c1) = (2.0_f64, 3.0_f64, 4.0_f64);
    let k1 = 1.0 - (s * s) / (c1 * c1);
    let rk1 = k1.sqrt();
    let (at1, bt1) = (a1 * rk1, b1 * rk1);
    let area1 = PI * at1 * bt1;

    let (a2, b2) = (2.0_f64, 2.0_f64);
    let z2 = (2.0 * 2.0) / (b2 * b2) - (s * s) / (a2 * a2);
    let rk2 = z2.abs().sqrt();
    let (at2, bt2) = (a2 * rk2, b2 * rk2);
    let area2 = PI * at2 * bt2;
    let kg2 = (-2.0 / (a2 * a2)) * (2.0 / (b2 * b2));

    println!(
        "Ellipsoid (s={:.2}): k={:.6}, aTrace={:.6}, bTrace={:.6}, area={:.6}",
        s, k1, at1, bt1, area1
    );
    println!(
        "Saddle (s={:.2}): z={:.6}, aTrace={:.6}, bTrace={:.6}, area={:.6}, K={:.6}",
        s, z2, at2, bt2, area2, kg2
    );
}
`
};

export const QUADRIC_SURFACES_GOLDEN_OUTPUT = `Ellipsoid (s=1.00): k=0.937500, aTrace=1.936492, bTrace=2.904738, area=17.671459
Saddle (s=1.00): z=0.750000, aTrace=1.732051, bTrace=1.732051, area=9.424778, K=-0.250000`;
