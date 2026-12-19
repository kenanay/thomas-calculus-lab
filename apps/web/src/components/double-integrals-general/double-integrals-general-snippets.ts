export type DoubleGeneralSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const DOUBLE_GENERAL_GOLDEN_OUTPUT = `PrismTriangle: exact=5.333333, mid8x8=5.812500, strict8x8=4.812500, outer8x8=6.578125, err=0.479167
OrderReversal: exact=0.229849, mid16x16=0.239226, err=0.009377
AIProbCurved: exact=0.333333, mid16x16=0.326752, err=0.006582`;

export const DOUBLE_GENERAL_SNIPPETS: Record<DoubleGeneralSnippetLang, string> = {
  python: `# Thomas' Calculus 13e §15.2 — Double Integrals over General Regions
# Author: Kenan AY | Verified 6-decimal golden parity
import math

EPS = 1e-12


def masked_double_sum(f, in_region, x_min, x_max, y_min, y_max, n):
    dx = (x_max - x_min) / n
    dy = (y_max - y_min) / n
    dA = dx * dy
    mid_sum = 0.0
    strict_sum = 0.0
    outer_sum = 0.0
    for i in range(n):
        x0 = x_min + i * dx
        x1 = x0 + dx
        xc = x0 + 0.5 * dx
        for j in range(n):
            y0 = y_min + j * dy
            y1 = y0 + dy
            yc = y0 + 0.5 * dy
            c_in = in_region(xc, yc)
            corners = (
                in_region(x0, y0),
                in_region(x1, y0),
                in_region(x0, y1),
                in_region(x1, y1),
            )
            strict_in = c_in and all(corners)
            any_in = c_in or any(corners)
            if not any_in:
                continue
            vol = f(xc, yc) * dA
            outer_sum += vol
            if c_in:
                mid_sum += vol
            if strict_in:
                strict_sum += vol
    return mid_sum, strict_sum, outer_sum


if __name__ == "__main__":
    p_mid, p_strict, p_outer = masked_double_sum(
        lambda x, y: 4.0 - x - y,
        lambda x, y: -EPS <= x <= 2.0 + EPS and -EPS <= y <= 2.0 - x + EPS,
        0.0, 2.0, 0.0, 2.0, 8,
    )
    p_exact = 16.0 / 3.0
    print(
        f"PrismTriangle: exact={p_exact:.6f}, mid8x8={p_mid:.6f}, "
        f"strict8x8={p_strict:.6f}, outer8x8={p_outer:.6f}, err={abs(p_mid - p_exact):.6f}"
    )

    s_mid, _, _ = masked_double_sum(
        lambda x, y: math.sin(x * x),
        lambda x, y: -EPS <= x <= 1.0 + EPS and -EPS <= y <= x + EPS,
        0.0, 1.0, 0.0, 1.0, 16,
    )
    s_exact = (1.0 - math.cos(1.0)) / 2.0
    print(f"OrderReversal: exact={s_exact:.6f}, mid16x16={s_mid:.6f}, err={abs(s_mid - s_exact):.6f}")

    a_mid, _, _ = masked_double_sum(
        lambda x, y: 4.0 * x * y,
        lambda x, y: -EPS <= x <= 1.0 + EPS and -EPS <= y <= 1.0 - x * x + EPS,
        0.0, 1.0, 0.0, 1.0, 16,
    )
    a_exact = 1.0 / 3.0
    print(f"AIProbCurved: exact={a_exact:.6f}, mid16x16={a_mid:.6f}, err={abs(a_mid - a_exact):.6f}")`,

  typescript: `// Thomas' Calculus 13e §15.2 — Double Integrals over General Regions
// Author: Kenan AY | Verified 6-decimal golden parity
const EPS = 1e-12;

interface MaskSums {
  mid: number;
  strictIn: number;
  outer: number;
}

function maskedDoubleSum(
  f: (x: number, y: number) => number,
  inRegion: (x: number, y: number) => boolean,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  n: number
): MaskSums {
  const dx = (xMax - xMin) / n;
  const dy = (yMax - yMin) / n;
  const dA = dx * dy;
  let mid = 0;
  let strictIn = 0;
  let outer = 0;

  for (let i = 0; i < n; i += 1) {
    const x0 = xMin + i * dx;
    const x1 = x0 + dx;
    const xc = x0 + 0.5 * dx;
    for (let j = 0; j < n; j += 1) {
      const y0 = yMin + j * dy;
      const y1 = y0 + dy;
      const yc = y0 + 0.5 * dy;
      const cIn = inRegion(xc, yc);
      const c00 = inRegion(x0, y0);
      const c10 = inRegion(x1, y0);
      const c01 = inRegion(x0, y1);
      const c11 = inRegion(x1, y1);
      const isStrict = cIn && c00 && c10 && c01 && c11;
      const anyIn = cIn || c00 || c10 || c01 || c11;
      if (!anyIn) continue;
      const vol = f(xc, yc) * dA;
      outer += vol;
      if (cIn) mid += vol;
      if (isStrict) strictIn += vol;
    }
  }
  return { mid, strictIn, outer };
}

const p = maskedDoubleSum(
  (x, y) => 4 - x - y,
  (x, y) => x >= -EPS && x <= 2 + EPS && y >= -EPS && y <= 2 - x + EPS,
  0, 2, 0, 2, 8
);
const pExact = 16 / 3;
console.log(
  \`PrismTriangle: exact=\${pExact.toFixed(6)}, mid8x8=\${p.mid.toFixed(6)}, strict8x8=\${p.strictIn.toFixed(6)}, outer8x8=\${p.outer.toFixed(6)}, err=\${Math.abs(p.mid - pExact).toFixed(6)}\`
);

const s = maskedDoubleSum(
  (x) => Math.sin(x * x),
  (x, y) => x >= -EPS && x <= 1 + EPS && y >= -EPS && y <= x + EPS,
  0, 1, 0, 1, 16
);
const sExact = (1 - Math.cos(1)) / 2;
console.log(
  \`OrderReversal: exact=\${sExact.toFixed(6)}, mid16x16=\${s.mid.toFixed(6)}, err=\${Math.abs(s.mid - sExact).toFixed(6)}\`
);

const a = maskedDoubleSum(
  (x, y) => 4 * x * y,
  (x, y) => x >= -EPS && x <= 1 + EPS && y >= -EPS && y <= 1 - x * x + EPS,
  0, 1, 0, 1, 16
);
const aExact = 1 / 3;
console.log(
  \`AIProbCurved: exact=\${aExact.toFixed(6)}, mid16x16=\${a.mid.toFixed(6)}, err=\${Math.abs(a.mid - aExact).toFixed(6)}\`
);`,

  cpp: `// Thomas' Calculus 13e §15.2 — Double Integrals over General Regions
// Author: Kenan AY | Verified 6-decimal golden parity (g++ -std=c++17 -O2)
#include <cmath>
#include <iomanip>
#include <iostream>

constexpr double EPS = 1e-12;

struct MaskSums {
  double mid;
  double strict_in;
  double outer;
};

template <typename Fn, typename Pred>
MaskSums masked_double_sum(Fn f, Pred in_region,
                           double x_min, double x_max,
                           double y_min, double y_max, int n) {
  double dx = (x_max - x_min) / n;
  double dy = (y_max - y_min) / n;
  double dA = dx * dy;
  MaskSums out{0.0, 0.0, 0.0};
  for (int i = 0; i < n; ++i) {
    double x0 = x_min + i * dx;
    double x1 = x0 + dx;
    double xc = x0 + 0.5 * dx;
    for (int j = 0; j < n; ++j) {
      double y0 = y_min + j * dy;
      double y1 = y0 + dy;
      double yc = y0 + 0.5 * dy;
      bool c_in = in_region(xc, yc);
      bool c00 = in_region(x0, y0);
      bool c10 = in_region(x1, y0);
      bool c01 = in_region(x0, y1);
      bool c11 = in_region(x1, y1);
      bool strict_in = c_in && c00 && c10 && c01 && c11;
      bool any_in = c_in || c00 || c10 || c01 || c11;
      if (!any_in) continue;
      double vol = f(xc, yc) * dA;
      out.outer += vol;
      if (c_in) out.mid += vol;
      if (strict_in) out.strict_in += vol;
    }
  }
  return out;
}

int main() {
  std::cout << std::fixed << std::setprecision(6);

  auto p = masked_double_sum(
      [](double x, double y) { return 4.0 - x - y; },
      [](double x, double y) {
        return x >= -EPS && x <= 2.0 + EPS && y >= -EPS && y <= 2.0 - x + EPS;
      },
      0.0, 2.0, 0.0, 2.0, 8);
  double p_exact = 16.0 / 3.0;
  std::cout << "PrismTriangle: exact=" << p_exact << ", mid8x8=" << p.mid
            << ", strict8x8=" << p.strict_in << ", outer8x8=" << p.outer
            << ", err=" << std::fabs(p.mid - p_exact) << "\\n";

  auto s = masked_double_sum(
      [](double x, double) { return std::sin(x * x); },
      [](double x, double y) {
        return x >= -EPS && x <= 1.0 + EPS && y >= -EPS && y <= x + EPS;
      },
      0.0, 1.0, 0.0, 1.0, 16);
  double s_exact = (1.0 - std::cos(1.0)) / 2.0;
  std::cout << "OrderReversal: exact=" << s_exact << ", mid16x16=" << s.mid
            << ", err=" << std::fabs(s.mid - s_exact) << "\\n";

  auto a = masked_double_sum(
      [](double x, double y) { return 4.0 * x * y; },
      [](double x, double y) {
        return x >= -EPS && x <= 1.0 + EPS && y >= -EPS && y <= 1.0 - x * x + EPS;
      },
      0.0, 1.0, 0.0, 1.0, 16);
  double a_exact = 1.0 / 3.0;
  std::cout << "AIProbCurved: exact=" << a_exact << ", mid16x16=" << a.mid
            << ", err=" << std::fabs(a.mid - a_exact) << "\\n";
  return 0;
}`,

  rust: `// Thomas' Calculus 13e §15.2 — Double Integrals over General Regions
// Author: Kenan AY | Verified 6-decimal golden parity (rustc -O)
const EPS: f64 = 1e-12;

fn masked_double_sum<F, P>(
    f: F,
    in_region: P,
    x_min: f64,
    x_max: f64,
    y_min: f64,
    y_max: f64,
    n: usize,
) -> (f64, f64, f64)
where
    F: Fn(f64, f64) -> f64,
    P: Fn(f64, f64) -> bool,
{
    let dx = (x_max - x_min) / (n as f64);
    let dy = (y_max - y_min) / (n as f64);
    let da = dx * dy;
    let mut mid_sum = 0.0;
    let mut strict_sum = 0.0;
    let mut outer_sum = 0.0;
    for i in 0..n {
        let x0 = x_min + (i as f64) * dx;
        let x1 = x0 + dx;
        let xc = x0 + 0.5 * dx;
        for j in 0..n {
            let y0 = y_min + (j as f64) * dy;
            let y1 = y0 + dy;
            let yc = y0 + 0.5 * dy;
            let c_in = in_region(xc, yc);
            let c00 = in_region(x0, y0);
            let c10 = in_region(x1, y0);
            let c01 = in_region(x0, y1);
            let c11 = in_region(x1, y1);
            let strict_in = c_in && c00 && c10 && c01 && c11;
            let any_in = c_in || c00 || c10 || c01 || c11;
            if !any_in {
                continue;
            }
            let vol = f(xc, yc) * da;
            outer_sum += vol;
            if c_in {
                mid_sum += vol;
            }
            if strict_in {
                strict_sum += vol;
            }
        }
    }
    (mid_sum, strict_sum, outer_sum)
}

fn main() {
    let (p_mid, p_strict, p_outer) = masked_double_sum(
        |x, y| 4.0 - x - y,
        |x, y| x >= -EPS && x <= 2.0 + EPS && y >= -EPS && y <= 2.0 - x + EPS,
        0.0, 2.0, 0.0, 2.0, 8,
    );
    let p_exact = 16.0 / 3.0;
    println!(
        "PrismTriangle: exact={:.6}, mid8x8={:.6}, strict8x8={:.6}, outer8x8={:.6}, err={:.6}",
        p_exact, p_mid, p_strict, p_outer, (p_mid - p_exact).abs()
    );

    let (s_mid, _, _) = masked_double_sum(
        |x, _| (x * x).sin(),
        |x, y| x >= -EPS && x <= 1.0 + EPS && y >= -EPS && y <= x + EPS,
        0.0, 1.0, 0.0, 1.0, 16,
    );
    let s_exact = (1.0 - 1.0_f64.cos()) / 2.0;
    println!(
        "OrderReversal: exact={:.6}, mid16x16={:.6}, err={:.6}",
        s_exact, s_mid, (s_mid - s_exact).abs()
    );

    let (a_mid, _, _) = masked_double_sum(
        |x, y| 4.0 * x * y,
        |x, y| x >= -EPS && x <= 1.0 + EPS && y >= -EPS && y <= 1.0 - x * x + EPS,
        0.0, 1.0, 0.0, 1.0, 16,
    );
    let a_exact = 1.0 / 3.0;
    println!(
        "AIProbCurved: exact={:.6}, mid16x16={:.6}, err={:.6}",
        a_exact, a_mid, (a_mid - a_exact).abs()
    );
}`
};
