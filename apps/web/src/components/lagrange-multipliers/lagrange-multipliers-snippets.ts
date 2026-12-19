export type LagrangeSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const LAGRANGE_GOLDEN_OUTPUT = `ThomasEx1Max: x=2.000000, y=1.000000, f=2.000000, lambda=2.000000, cross=0.000000
RidgeL2Min: x=1.493927, y=1.329730, f=3.166779, lambda=-1.008130, cross=0.000000`;

export const LAGRANGE_SNIPPETS: Record<LagrangeSnippetLang, string> = {
  python: `# Kenan AY - Thomas' Calculus 13e §14.8 Lagrange Multipliers
def solve_ridge_lambda() -> float:
    lo, hi = -5.0, 0.0
    for _ in range(80):
        mid = 0.5 * (lo + hi)
        val = 9.0 / ((1.0 - mid) ** 2) + 16.0 / ((2.0 - mid) ** 2) - 4.0
        if val < 0.0:
            lo = mid
        else:
            hi = mid
    return 0.5 * (lo + hi)

if __name__ == "__main__":
    # Thomas §14.8 Example 1: f(x, y) = xy, g(x, y) = x^2/8 + y^2/2 - 1 = 0 at (2, 1)
    x1, y1 = 2.0, 1.0
    fx1, fy1 = y1, x1
    gx1, gy1 = x1 / 4.0, y1
    lam1 = (fx1 * gx1 + fy1 * gy1) / (gx1 * gx1 + gy1 * gy1)
    cross1 = fx1 * gy1 - fy1 * gx1
    print(f"ThomasEx1Max: x={x1:.6f}, y={y1:.6f}, f={x1*y1:.6f}, lambda={lam1:.6f}, cross={cross1:.6f}")

    # AI Ridge L2: min (x-3)^2 + 2(y-2)^2 s.t. x^2 + y^2 = 4
    lam2 = solve_ridge_lambda()
    x2, y2 = 3.0 / (1.0 - lam2), 4.0 / (2.0 - lam2)
    f2 = (x2 - 3.0) ** 2 + 2.0 * (y2 - 2.0) ** 2
    cross2 = 2.0 * (x2 - 3.0) * (2.0 * y2) - 4.0 * (y2 - 2.0) * (2.0 * x2)
    if abs(cross2) < 1e-12:
        cross2 = 0.0
    print(f"RidgeL2Min: x={x2:.6f}, y={y2:.6f}, f={f2:.6f}, lambda={lam2:.6f}, cross={cross2:.6f}")`,

  typescript: `// Kenan AY - Thomas' Calculus 13e §14.8 Lagrange Multipliers
function solveRidgeLambda(): number {
  let lo = -5.0;
  let hi = 0.0;
  for (let i = 0; i < 80; i++) {
    const mid = 0.5 * (lo + hi);
    const val = 9 / Math.pow(1 - mid, 2) + 16 / Math.pow(2 - mid, 2) - 4;
    if (val < 0) lo = mid;
    else hi = mid;
  }
  return 0.5 * (lo + hi);
}

const x1 = 2.0;
const y1 = 1.0;
const fx1 = y1;
const fy1 = x1;
const gx1 = x1 / 4.0;
const gy1 = y1;
const lam1 = (fx1 * gx1 + fy1 * gy1) / (gx1 * gx1 + gy1 * gy1);
const cross1 = fx1 * gy1 - fy1 * gx1;
console.log(
  \`ThomasEx1Max: x=\${x1.toFixed(6)}, y=\${y1.toFixed(6)}, f=\${(x1 * y1).toFixed(6)}, lambda=\${lam1.toFixed(6)}, cross=\${cross1.toFixed(6)}\`
);

const lam2 = solveRidgeLambda();
const x2 = 3 / (1 - lam2);
const y2 = 4 / (2 - lam2);
const f2 = Math.pow(x2 - 3, 2) + 2 * Math.pow(y2 - 2, 2);
let cross2 = 2 * (x2 - 3) * (2 * y2) - 4 * (y2 - 2) * (2 * x2);
if (Math.abs(cross2) < 1e-12) cross2 = 0;
console.log(
  \`RidgeL2Min: x=\${x2.toFixed(6)}, y=\${y2.toFixed(6)}, f=\${f2.toFixed(6)}, lambda=\${lam2.toFixed(6)}, cross=\${cross2.toFixed(6)}\`
);`,

  cpp: `// Kenan AY - Thomas' Calculus 13e §14.8 Lagrange Multipliers
#include <cmath>
#include <iomanip>
#include <iostream>

double solve_ridge_lambda() {
  double lo = -5.0, hi = 0.0;
  for (int i = 0; i < 80; ++i) {
    double mid = 0.5 * (lo + hi);
    double val = 9.0 / std::pow(1.0 - mid, 2) + 16.0 / std::pow(2.0 - mid, 2) - 4.0;
    if (val < 0.0) lo = mid;
    else hi = mid;
  }
  return 0.5 * (lo + hi);
}

int main() {
  std::cout << std::fixed << std::setprecision(6);

  double x1 = 2.0, y1 = 1.0;
  double fx1 = y1, fy1 = x1, gx1 = x1 / 4.0, gy1 = y1;
  double lam1 = (fx1 * gx1 + fy1 * gy1) / (gx1 * gx1 + gy1 * gy1);
  double cross1 = fx1 * gy1 - fy1 * gx1;
  std::cout << "ThomasEx1Max: x=" << x1 << ", y=" << y1 << ", f=" << (x1 * y1)
            << ", lambda=" << lam1 << ", cross=" << cross1 << "\\n";

  double lam2 = solve_ridge_lambda();
  double x2 = 3.0 / (1.0 - lam2), y2 = 4.0 / (2.0 - lam2);
  double f2 = std::pow(x2 - 3.0, 2) + 2.0 * std::pow(y2 - 2.0, 2);
  double cross2 = 2.0 * (x2 - 3.0) * (2.0 * y2) - 4.0 * (y2 - 2.0) * (2.0 * x2);
  if (std::abs(cross2) < 1e-12) cross2 = 0.0;
  std::cout << "RidgeL2Min: x=" << x2 << ", y=" << y2 << ", f=" << f2
            << ", lambda=" << lam2 << ", cross=" << cross2 << "\\n";
  return 0;
}`,

  rust: `// Kenan AY - Thomas' Calculus 13e §14.8 Lagrange Multipliers
fn solve_ridge_lambda() -> f64 {
    let (mut lo, mut hi) = (-5.0_f64, 0.0_f64);
    for _ in 0..80 {
        let mid = 0.5 * (lo + hi);
        let val = 9.0 / (1.0 - mid).powi(2) + 16.0 / (2.0 - mid).powi(2) - 4.0;
        if val < 0.0 {
            lo = mid;
        } else {
            hi = mid;
        }
    }
    0.5 * (lo + hi)
}

fn main() {
    let (x1, y1) = (2.0_f64, 1.0_f64);
    let (fx1, fy1, gx1, gy1) = (y1, x1, x1 / 4.0, y1);
    let lam1 = (fx1 * gx1 + fy1 * gy1) / (gx1 * gx1 + gy1 * gy1);
    let cross1 = fx1 * gy1 - fy1 * gx1;
    println!(
        "ThomasEx1Max: x={x1:.6}, y={y1:.6}, f={:.6}, lambda={lam1:.6}, cross={cross1:.6}",
        x1 * y1
    );

    let lam2 = solve_ridge_lambda();
    let (x2, y2) = (3.0 / (1.0 - lam2), 4.0 / (2.0 - lam2));
    let f2 = (x2 - 3.0).powi(2) + 2.0 * (y2 - 2.0).powi(2);
    let mut cross2 = 2.0 * (x2 - 3.0) * (2.0 * y2) - 4.0 * (y2 - 2.0) * (2.0 * x2);
    if cross2.abs() < 1e-12 {
        cross2 = 0.0;
    }
    println!(
        "RidgeL2Min: x={x2:.6}, y={y2:.6}, f={f2:.6}, lambda={lam2:.6}, cross={cross2:.6}"
    );
}`
};
