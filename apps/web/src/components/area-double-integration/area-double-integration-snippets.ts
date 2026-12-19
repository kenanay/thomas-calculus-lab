export type AreaDoubleSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const AREA_DOUBLE_GOLDEN_OUTPUT = `ParabolaLens: exact=2.666667, inner12x12=2.000000, mid12x12=2.777778, outer12x12=3.222222, p_unif=0.375000
HorizontalStrip: exact=4.500000, inner16x16=3.140625, mid16x16=4.593750, outer16x16=5.953125
QuarterEllipseAI: exact=1.570796, mid16x16=1.585938, p_unif=0.636620, p_est=0.630542`;

export const AREA_DOUBLE_SNIPPETS: Record<AreaDoubleSnippetLang, string> = {
  python: `# Thomas' Calculus 13e §15.3 — Area by Double Integration
# Author: Kenan AY | Verified 6-decimal golden parity
import math

EPS = 1e-12


def tile_area_bounds(in_region, x_min, x_max, y_min, y_max, n):
    dx = (x_max - x_min) / n
    dy = (y_max - y_min) / n
    dA = dx * dy
    inner_cnt = 0
    mid_cnt = 0
    outer_cnt = 0
    for i in range(n):
        x0 = x_min + i * dx
        x1 = x0 + dx
        cx = x0 + 0.5 * dx
        for j in range(n):
            y0 = y_min + j * dy
            y1 = y0 + dy
            cy = y0 + 0.5 * dy
            c_in = in_region(cx, cy)
            corners = (
                in_region(x0, y0),
                in_region(x1, y0),
                in_region(x0, y1),
                in_region(x1, y1),
            )
            if c_in and all(corners):
                inner_cnt += 1
            if c_in:
                mid_cnt += 1
            if c_in or any(corners):
                outer_cnt += 1
    return inner_cnt * dA, mid_cnt * dA, outer_cnt * dA


if __name__ == "__main__":
    l_in, l_mid, l_out = tile_area_bounds(
        lambda x, y: -1.0 - EPS <= x <= 1.0 + EPS and x * x - EPS <= y <= 2.0 - x * x + EPS,
        -1.0, 1.0, 0.0, 2.0, 12,
    )
    l_exact = 8.0 / 3.0
    print(
        f"ParabolaLens: exact={l_exact:.6f}, inner12x12={l_in:.6f}, "
        f"mid12x12={l_mid:.6f}, outer12x12={l_out:.6f}, p_unif={1.0 / l_exact:.6f}"
    )

    h_in, h_mid, h_out = tile_area_bounds(
        lambda x, y: -1.0 - EPS <= y <= 2.0 + EPS and y * y - EPS <= x <= y + 2.0 + EPS,
        0.0, 4.0, -1.0, 2.0, 16,
    )
    h_exact = 4.5
    print(
        f"HorizontalStrip: exact={h_exact:.6f}, inner16x16={h_in:.6f}, "
        f"mid16x16={h_mid:.6f}, outer16x16={h_out:.6f}"
    )

    _, e_mid, _ = tile_area_bounds(
        lambda x, y: x >= -EPS and y >= -EPS and (x * x) / 4.0 + y * y <= 1.0 + EPS,
        0.0, 2.0, 0.0, 1.0, 16,
    )
    e_exact = math.pi / 2.0
    print(
        f"QuarterEllipseAI: exact={e_exact:.6f}, mid16x16={e_mid:.6f}, "
        f"p_unif={1.0 / e_exact:.6f}, p_est={1.0 / e_mid:.6f}"
    )`,

  typescript: `// Thomas' Calculus 13e §15.3 — Area by Double Integration
// Author: Kenan AY | Verified 6-decimal golden parity
const EPS = 1e-12;

interface AreaBounds {
  inner: number;
  mid: number;
  outer: number;
}

function tileAreaBounds(
  inRegion: (x: number, y: number) => boolean,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  n: number
): AreaBounds {
  const dx = (xMax - xMin) / n;
  const dy = (yMax - yMin) / n;
  const dA = dx * dy;
  let innerCnt = 0;
  let midCnt = 0;
  let outerCnt = 0;

  for (let i = 0; i < n; i += 1) {
    const x0 = xMin + i * dx;
    const x1 = x0 + dx;
    const cx = x0 + 0.5 * dx;
    for (let j = 0; j < n; j += 1) {
      const y0 = yMin + j * dy;
      const y1 = y0 + dy;
      const cy = y0 + 0.5 * dy;
      const cIn = inRegion(cx, cy);
      const p00 = inRegion(x0, y0);
      const p10 = inRegion(x1, y0);
      const p01 = inRegion(x0, y1);
      const p11 = inRegion(x1, y1);
      if (cIn && p00 && p10 && p01 && p11) innerCnt += 1;
      if (cIn) midCnt += 1;
      if (cIn || p00 || p10 || p01 || p11) outerCnt += 1;
    }
  }
  return { inner: innerCnt * dA, mid: midCnt * dA, outer: outerCnt * dA };
}

const l = tileAreaBounds(
  (x, y) => x >= -1 - EPS && x <= 1 + EPS && y >= x * x - EPS && y <= 2 - x * x + EPS,
  -1, 1, 0, 2, 12
);
const lExact = 8 / 3;
console.log(
  \`ParabolaLens: exact=\${lExact.toFixed(6)}, inner12x12=\${l.inner.toFixed(6)}, mid12x12=\${l.mid.toFixed(6)}, outer12x12=\${l.outer.toFixed(6)}, p_unif=\${(1 / lExact).toFixed(6)}\`
);

const h = tileAreaBounds(
  (x, y) => y >= -1 - EPS && y <= 2 + EPS && x >= y * y - EPS && x <= y + 2 + EPS,
  0, 4, -1, 2, 16
);
const hExact = 4.5;
console.log(
  \`HorizontalStrip: exact=\${hExact.toFixed(6)}, inner16x16=\${h.inner.toFixed(6)}, mid16x16=\${h.mid.toFixed(6)}, outer16x16=\${h.outer.toFixed(6)}\`
);

const e = tileAreaBounds(
  (x, y) => x >= -EPS && y >= -EPS && (x * x) / 4 + y * y <= 1 + EPS,
  0, 2, 0, 1, 16
);
const eExact = Math.PI / 2;
console.log(
  \`QuarterEllipseAI: exact=\${eExact.toFixed(6)}, mid16x16=\${e.mid.toFixed(6)}, p_unif=\${(1 / eExact).toFixed(6)}, p_est=\${(1 / e.mid).toFixed(6)}\`
);`,

  cpp: `// Thomas' Calculus 13e §15.3 — Area by Double Integration
// Author: Kenan AY | Verified 6-decimal golden parity (g++ -std=c++17 -O2)
#include <cmath>
#include <iomanip>
#include <iostream>

constexpr double EPS = 1e-12;
constexpr double PI = 3.14159265358979323846;

struct AreaBounds {
  double inner;
  double mid;
  double outer;
};

template <typename Pred>
AreaBounds tile_area_bounds(Pred in_region,
                            double x_min, double x_max,
                            double y_min, double y_max, int n) {
  double dx = (x_max - x_min) / n;
  double dy = (y_max - y_min) / n;
  double dA = dx * dy;
  int inner_cnt = 0, mid_cnt = 0, outer_cnt = 0;
  for (int i = 0; i < n; ++i) {
    double x0 = x_min + i * dx;
    double x1 = x0 + dx;
    double cx = x0 + 0.5 * dx;
    for (int j = 0; j < n; ++j) {
      double y0 = y_min + j * dy;
      double y1 = y0 + dy;
      double cy = y0 + 0.5 * dy;
      bool c_in = in_region(cx, cy);
      bool p00 = in_region(x0, y0);
      bool p10 = in_region(x1, y0);
      bool p01 = in_region(x0, y1);
      bool p11 = in_region(x1, y1);
      if (c_in && p00 && p10 && p01 && p11) ++inner_cnt;
      if (c_in) ++mid_cnt;
      if (c_in || p00 || p10 || p01 || p11) ++outer_cnt;
    }
  }
  return {inner_cnt * dA, mid_cnt * dA, outer_cnt * dA};
}

int main() {
  std::cout << std::fixed << std::setprecision(6);

  auto l = tile_area_bounds(
      [](double x, double y) {
        return x >= -1.0 - EPS && x <= 1.0 + EPS &&
               y >= x * x - EPS && y <= 2.0 - x * x + EPS;
      },
      -1.0, 1.0, 0.0, 2.0, 12);
  double l_exact = 8.0 / 3.0;
  std::cout << "ParabolaLens: exact=" << l_exact << ", inner12x12=" << l.inner
            << ", mid12x12=" << l.mid << ", outer12x12=" << l.outer
            << ", p_unif=" << 1.0 / l_exact << "\\n";

  auto h = tile_area_bounds(
      [](double x, double y) {
        return y >= -1.0 - EPS && y <= 2.0 + EPS &&
               x >= y * y - EPS && x <= y + 2.0 + EPS;
      },
      0.0, 4.0, -1.0, 2.0, 16);
  double h_exact = 4.5;
  std::cout << "HorizontalStrip: exact=" << h_exact << ", inner16x16=" << h.inner
            << ", mid16x16=" << h.mid << ", outer16x16=" << h.outer << "\\n";

  auto e = tile_area_bounds(
      [](double x, double y) {
        return x >= -EPS && y >= -EPS && (x * x) / 4.0 + y * y <= 1.0 + EPS;
      },
      0.0, 2.0, 0.0, 1.0, 16);
  double e_exact = PI / 2.0;
  std::cout << "QuarterEllipseAI: exact=" << e_exact << ", mid16x16=" << e.mid
            << ", p_unif=" << 1.0 / e_exact << ", p_est=" << 1.0 / e.mid << "\\n";
  return 0;
}`,

  rust: `// Thomas' Calculus 13e §15.3 — Area by Double Integration
// Author: Kenan AY | Verified 6-decimal golden parity (rustc -O)
use std::f64::consts::PI;

const EPS: f64 = 1e-12;

fn tile_area_bounds<P>(
    in_region: P,
    x_min: f64,
    x_max: f64,
    y_min: f64,
    y_max: f64,
    n: usize,
) -> (f64, f64, f64)
where
    P: Fn(f64, f64) -> bool,
{
    let dx = (x_max - x_min) / (n as f64);
    let dy = (y_max - y_min) / (n as f64);
    let da = dx * dy;
    let mut inner_cnt = 0usize;
    let mut mid_cnt = 0usize;
    let mut outer_cnt = 0usize;
    for i in 0..n {
        let x0 = x_min + (i as f64) * dx;
        let x1 = x0 + dx;
        let cx = x0 + 0.5 * dx;
        for j in 0..n {
            let y0 = y_min + (j as f64) * dy;
            let y1 = y0 + dy;
            let cy = y0 + 0.5 * dy;
            let c_in = in_region(cx, cy);
            let p00 = in_region(x0, y0);
            let p10 = in_region(x1, y0);
            let p01 = in_region(x0, y1);
            let p11 = in_region(x1, y1);
            if c_in && p00 && p10 && p01 && p11 {
                inner_cnt += 1;
            }
            if c_in {
                mid_cnt += 1;
            }
            if c_in || p00 || p10 || p01 || p11 {
                outer_cnt += 1;
            }
        }
    }
    ((inner_cnt as f64) * da, (mid_cnt as f64) * da, (outer_cnt as f64) * da)
}

fn main() {
    let (l_in, l_mid, l_out) = tile_area_bounds(
        |x, y| x >= -1.0 - EPS && x <= 1.0 + EPS && y >= x * x - EPS && y <= 2.0 - x * x + EPS,
        -1.0, 1.0, 0.0, 2.0, 12,
    );
    let l_exact = 8.0 / 3.0;
    println!(
        "ParabolaLens: exact={:.6}, inner12x12={:.6}, mid12x12={:.6}, outer12x12={:.6}, p_unif={:.6}",
        l_exact, l_in, l_mid, l_out, 1.0 / l_exact
    );

    let (h_in, h_mid, h_out) = tile_area_bounds(
        |x, y| y >= -1.0 - EPS && y <= 2.0 + EPS && x >= y * y - EPS && x <= y + 2.0 + EPS,
        0.0, 4.0, -1.0, 2.0, 16,
    );
    let h_exact = 4.5;
    println!(
        "HorizontalStrip: exact={:.6}, inner16x16={:.6}, mid16x16={:.6}, outer16x16={:.6}",
        h_exact, h_in, h_mid, h_out
    );

    let (_, e_mid, _) = tile_area_bounds(
        |x, y| x >= -EPS && y >= -EPS && (x * x) / 4.0 + y * y <= 1.0 + EPS,
        0.0, 2.0, 0.0, 1.0, 16,
    );
    let e_exact = PI / 2.0;
    println!(
        "QuarterEllipseAI: exact={:.6}, mid16x16={:.6}, p_unif={:.6}, p_est={:.6}",
        e_exact, e_mid, 1.0 / e_exact, 1.0 / e_mid
    );
}`
};
