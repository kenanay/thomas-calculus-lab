export type DoublePolarSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const DOUBLE_POLAR_GOLDEN_OUTPUT = `DiskGaussian: exact=3.084052, withR=3.102674, omitR=5.543458, err=0.018621
CardioidArea: exact=4.712389, withR=4.712389, omitR=6.283185, err=0.000000
AIRadialGauss: exact=0.864665, withR=0.865581, omitR=1.196464, err=0.000916`;

export const DOUBLE_POLAR_SNIPPETS: Record<DoublePolarSnippetLang, string> = {
  python: `# Thomas' Calculus 13e §15.4 — Double Integrals in Polar Form
# Author: Kenan AY | Verified 6-decimal golden parity
import math


def polar_midpoint_sum(f, r_bounds, theta_min, theta_max, nr, n_theta):
    d_theta = (theta_max - theta_min) / n_theta
    with_r = 0.0
    without_r = 0.0
    for j in range(n_theta):
        th_mid = theta_min + (j + 0.5) * d_theta
        r_min, r_max = r_bounds(th_mid)
        dr = (r_max - r_min) / nr
        if dr <= 0.0:
            continue
        for i in range(nr):
            r_mid = r_min + (i + 0.5) * dr
            val = f(r_mid, th_mid)
            with_r += val * r_mid * dr * d_theta
            without_r += val * dr * d_theta
    return with_r, without_r


if __name__ == "__main__":
    g_w, g_no = polar_midpoint_sum(
        lambda r, th: math.exp(-(r * r)),
        lambda th: (0.0, 2.0),
        0.0, 2.0 * math.pi, 8, 16,
    )
    g_exact = math.pi * (1.0 - math.exp(-4.0))
    print(f"DiskGaussian: exact={g_exact:.6f}, withR={g_w:.6f}, omitR={g_no:.6f}, err={abs(g_w - g_exact):.6f}")

    c_w, c_no = polar_midpoint_sum(
        lambda r, th: 1.0,
        lambda th: (0.0, max(0.0, 1.0 + math.cos(th))),
        0.0, 2.0 * math.pi, 8, 16,
    )
    c_exact = 1.5 * math.pi
    print(f"CardioidArea: exact={c_exact:.6f}, withR={c_w:.6f}, omitR={c_no:.6f}, err={abs(c_w - c_exact):.6f}")

    a_w, a_no = polar_midpoint_sum(
        lambda r, th: math.exp(-0.5 * r * r) / (2.0 * math.pi),
        lambda th: (0.0, 2.0),
        0.0, 2.0 * math.pi, 16, 32,
    )
    a_exact = 1.0 - math.exp(-2.0)
    print(f"AIRadialGauss: exact={a_exact:.6f}, withR={a_w:.6f}, omitR={a_no:.6f}, err={abs(a_w - a_exact):.6f}")`,

  typescript: `// Thomas' Calculus 13e §15.4 — Double Integrals in Polar Form
// Author: Kenan AY | Verified 6-decimal golden parity
interface PolarSums {
  withR: number;
  withoutR: number;
}

function polarMidpointSum(
  f: (r: number, theta: number) => number,
  rBounds: (theta: number) => [number, number],
  thetaMin: number,
  thetaMax: number,
  nr: number,
  nTheta: number
): PolarSums {
  const dTheta = (thetaMax - thetaMin) / nTheta;
  let withR = 0;
  let withoutR = 0;
  for (let j = 0; j < nTheta; j += 1) {
    const thMid = thetaMin + (j + 0.5) * dTheta;
    const [rMin, rMax] = rBounds(thMid);
    const dr = (rMax - rMin) / nr;
    if (dr <= 0) continue;
    for (let i = 0; i < nr; i += 1) {
      const rMid = rMin + (i + 0.5) * dr;
      const val = f(rMid, thMid);
      withR += val * rMid * dr * dTheta;
      withoutR += val * dr * dTheta;
    }
  }
  return { withR, withoutR };
}

const g = polarMidpointSum((r) => Math.exp(-(r * r)), () => [0, 2], 0, 2 * Math.PI, 8, 16);
const gExact = Math.PI * (1 - Math.exp(-4));
console.log(
  \`DiskGaussian: exact=\${gExact.toFixed(6)}, withR=\${g.withR.toFixed(6)}, omitR=\${g.withoutR.toFixed(6)}, err=\${Math.abs(g.withR - gExact).toFixed(6)}\`
);

const c = polarMidpointSum(
  () => 1,
  (th) => [0, Math.max(0, 1 + Math.cos(th))],
  0, 2 * Math.PI, 8, 16
);
const cExact = 1.5 * Math.PI;
console.log(
  \`CardioidArea: exact=\${cExact.toFixed(6)}, withR=\${c.withR.toFixed(6)}, omitR=\${c.withoutR.toFixed(6)}, err=\${Math.abs(c.withR - cExact).toFixed(6)}\`
);

const a = polarMidpointSum(
  (r) => Math.exp(-0.5 * r * r) / (2 * Math.PI),
  () => [0, 2],
  0, 2 * Math.PI, 16, 32
);
const aExact = 1 - Math.exp(-2);
console.log(
  \`AIRadialGauss: exact=\${aExact.toFixed(6)}, withR=\${a.withR.toFixed(6)}, omitR=\${a.withoutR.toFixed(6)}, err=\${Math.abs(a.withR - aExact).toFixed(6)}\`
);`,

  cpp: `// Thomas' Calculus 13e §15.4 — Double Integrals in Polar Form
// Author: Kenan AY | Verified 6-decimal golden parity (g++ -std=c++17 -O2)
#include <algorithm>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <utility>

constexpr double PI = 3.14159265358979323846;

struct PolarSums {
  double with_r;
  double without_r;
};

template <typename Fn, typename Bounds>
PolarSums polar_midpoint_sum(Fn f, Bounds r_bounds,
                             double theta_min, double theta_max,
                             int nr, int n_theta) {
  double d_theta = (theta_max - theta_min) / n_theta;
  PolarSums out{0.0, 0.0};
  for (int j = 0; j < n_theta; ++j) {
    double th_mid = theta_min + (j + 0.5) * d_theta;
    auto [r_min, r_max] = r_bounds(th_mid);
    double dr = (r_max - r_min) / nr;
    if (dr <= 0.0) continue;
    for (int i = 0; i < nr; ++i) {
      double r_mid = r_min + (i + 0.5) * dr;
      double val = f(r_mid, th_mid);
      out.with_r += val * r_mid * dr * d_theta;
      out.without_r += val * dr * d_theta;
    }
  }
  return out;
}

int main() {
  std::cout << std::fixed << std::setprecision(6);

  auto g = polar_midpoint_sum(
      [](double r, double) { return std::exp(-(r * r)); },
      [](double) { return std::make_pair(0.0, 2.0); },
      0.0, 2.0 * PI, 8, 16);
  double g_exact = PI * (1.0 - std::exp(-4.0));
  std::cout << "DiskGaussian: exact=" << g_exact << ", withR=" << g.with_r
            << ", omitR=" << g.without_r << ", err=" << std::fabs(g.with_r - g_exact) << "\\n";

  auto c = polar_midpoint_sum(
      [](double, double) { return 1.0; },
      [](double th) { return std::make_pair(0.0, std::max(0.0, 1.0 + std::cos(th))); },
      0.0, 2.0 * PI, 8, 16);
  double c_exact = 1.5 * PI;
  std::cout << "CardioidArea: exact=" << c_exact << ", withR=" << c.with_r
            << ", omitR=" << c.without_r << ", err=" << std::fabs(c.with_r - c_exact) << "\\n";

  auto a = polar_midpoint_sum(
      [](double r, double) { return std::exp(-0.5 * r * r) / (2.0 * PI); },
      [](double) { return std::make_pair(0.0, 2.0); },
      0.0, 2.0 * PI, 16, 32);
  double a_exact = 1.0 - std::exp(-2.0);
  std::cout << "AIRadialGauss: exact=" << a_exact << ", withR=" << a.with_r
            << ", omitR=" << a.without_r << ", err=" << std::fabs(a.with_r - a_exact) << "\\n";
  return 0;
}`,

  rust: `// Thomas' Calculus 13e §15.4 — Double Integrals in Polar Form
// Author: Kenan AY | Verified 6-decimal golden parity (rustc -O)
use std::f64::consts::PI;

fn polar_midpoint_sum<F, B>(
    f: F,
    r_bounds: B,
    theta_min: f64,
    theta_max: f64,
    nr: usize,
    n_theta: usize,
) -> (f64, f64)
where
    F: Fn(f64, f64) -> f64,
    B: Fn(f64) -> (f64, f64),
{
    let d_theta = (theta_max - theta_min) / (n_theta as f64);
    let mut with_r = 0.0;
    let mut without_r = 0.0;
    for j in 0..n_theta {
        let th_mid = theta_min + ((j as f64) + 0.5) * d_theta;
        let (r_min, r_max) = r_bounds(th_mid);
        let dr = (r_max - r_min) / (nr as f64);
        if dr <= 0.0 {
            continue;
        }
        for i in 0..nr {
            let r_mid = r_min + ((i as f64) + 0.5) * dr;
            let val = f(r_mid, th_mid);
            with_r += val * r_mid * dr * d_theta;
            without_r += val * dr * d_theta;
        }
    }
    (with_r, without_r)
}

fn main() {
    let (g_w, g_no) = polar_midpoint_sum(
        |r, _| (-(r * r)).exp(),
        |_| (0.0, 2.0),
        0.0, 2.0 * PI, 8, 16,
    );
    let g_exact = PI * (1.0 - (-4.0_f64).exp());
    println!(
        "DiskGaussian: exact={:.6}, withR={:.6}, omitR={:.6}, err={:.6}",
        g_exact, g_w, g_no, (g_w - g_exact).abs()
    );

    let (c_w, c_no) = polar_midpoint_sum(
        |_, _| 1.0,
        |th| (0.0, (1.0 + th.cos()).max(0.0)),
        0.0, 2.0 * PI, 8, 16,
    );
    let c_exact = 1.5 * PI;
    println!(
        "CardioidArea: exact={:.6}, withR={:.6}, omitR={:.6}, err={:.6}",
        c_exact, c_w, c_no, (c_w - c_exact).abs()
    );

    let (a_w, a_no) = polar_midpoint_sum(
        |r, _| (-0.5 * r * r).exp() / (2.0 * PI),
        |_| (0.0, 2.0),
        0.0, 2.0 * PI, 16, 32,
    );
    let a_exact = 1.0 - (-2.0_f64).exp();
    println!(
        "AIRadialGauss: exact={:.6}, withR={:.6}, omitR={:.6}, err={:.6}",
        a_exact, a_w, a_no, (a_w - a_exact).abs()
    );
}`
};
