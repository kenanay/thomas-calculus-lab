export type PartialDerivativeSnippetLang =
  | 'python'
  | 'typescript'
  | 'cpp'
  | 'rust';

export const PARTIAL_DERIVATIVES_SNIPPETS: Record<
  PartialDerivativeSnippetLang,
  string
> = {
  python: `# Author: Kenan AY
# Project: Thomas' Calculus 13e — Interactive Lab (Section 14.3 Partial Derivatives)

import math

def eval_thomas_ex1(x: float, y: float):
    z = x * x + 3.0 * x * y + y - 1.0
    fx = 2.0 * x + 3.0 * y
    fy = 3.0 * x + 1.0
    fxy = 3.0
    lap = 2.0
    return z, fx, fy, fxy, lap

def eval_harmonic(x: float, y: float):
    ex = math.exp(x)
    cy, sy = math.cos(y), math.sin(y)
    z = ex * cy
    fx = ex * cy
    fy = -ex * sy
    fxy = -ex * sy
    lap = 0.0 if abs((ex * cy) + (-ex * cy)) < 1e-12 else (ex * cy) + (-ex * cy)
    return z, fx, fy, fxy, lap

if __name__ == "__main__":
    z1, fx1, fy1, fxy1, lap1 = eval_thomas_ex1(1.0, 2.0)
    z2, fx2, fy2, fxy2, lap2 = eval_harmonic(0.5, 1.0)
    print(f"ThomasEx1 (1.00, 2.00): z={z1:.6f}, fx={fx1:.6f}, fy={fy1:.6f}, fxy={fxy1:.6f}, laplacian={lap1:.6f}")
    print(f"Harmonic (0.50, 1.00): z={z2:.6f}, fx={fx2:.6f}, fy={fy2:.6f}, fxy={fxy2:.6f}, laplacian={lap2:.6f}")
`,
  typescript: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 14.3 Partial Derivatives)

function evalThomasEx1(x: number, y: number) {
  return {
    z: x * x + 3.0 * x * y + y - 1.0,
    fx: 2.0 * x + 3.0 * y,
    fy: 3.0 * x + 1.0,
    fxy: 3.0,
    lap: 2.0
  };
}

function evalHarmonic(x: number, y: number) {
  const ex = Math.exp(x);
  const cy = Math.cos(y);
  const sy = Math.sin(y);
  const rawLap = ex * cy - ex * cy;
  return {
    z: ex * cy,
    fx: ex * cy,
    fy: -ex * sy,
    fxy: -ex * sy,
    lap: Math.abs(rawLap) < 1e-12 ? 0.0 : rawLap
  };
}

const m1 = evalThomasEx1(1.0, 2.0);
const m2 = evalHarmonic(0.5, 1.0);

console.log(\`ThomasEx1 (1.00, 2.00): z=\${m1.z.toFixed(6)}, fx=\${m1.fx.toFixed(6)}, fy=\${m1.fy.toFixed(6)}, fxy=\${m1.fxy.toFixed(6)}, laplacian=\${m1.lap.toFixed(6)}\`);
console.log(\`Harmonic (0.50, 1.00): z=\${m2.z.toFixed(6)}, fx=\${m2.fx.toFixed(6)}, fy=\${m2.fy.toFixed(6)}, fxy=\${m2.fxy.toFixed(6)}, laplacian=\${m2.lap.toFixed(6)}\`);
`,
  cpp: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 14.3 Partial Derivatives)

#include <cmath>
#include <iomanip>
#include <iostream>

struct PartialMetrics {
  double z, fx, fy, fxy, lap;
};

PartialMetrics eval_thomas_ex1(double x, double y) {
  return {x * x + 3.0 * x * y + y - 1.0, 2.0 * x + 3.0 * y, 3.0 * x + 1.0, 3.0, 2.0};
}

PartialMetrics eval_harmonic(double x, double y) {
  double ex = std::exp(x);
  double cy = std::cos(y);
  double sy = std::sin(y);
  double raw_lap = (ex * cy) + (-ex * cy);
  double lap = (std::abs(raw_lap) < 1e-12) ? 0.0 : raw_lap;
  return {ex * cy, ex * cy, -ex * sy, -ex * sy, lap};
}

int main() {
  auto m1 = eval_thomas_ex1(1.0, 2.0);
  auto m2 = eval_harmonic(0.5, 1.0);
  std::cout << std::fixed << std::setprecision(6)
            << "ThomasEx1 (1.00, 2.00): z=" << m1.z << ", fx=" << m1.fx
            << ", fy=" << m1.fy << ", fxy=" << m1.fxy << ", laplacian=" << m1.lap << "\\n"
            << "Harmonic (0.50, 1.00): z=" << m2.z << ", fx=" << m2.fx
            << ", fy=" << m2.fy << ", fxy=" << m2.fxy << ", laplacian=" << m2.lap << "\\n";
  return 0;
}
`,
  rust: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 14.3 Partial Derivatives)

fn eval_thomas_ex1(x: f64, y: f64) -> (f64, f64, f64, f64, f64) {
    (
        x * x + 3.0 * x * y + y - 1.0,
        2.0 * x + 3.0 * y,
        3.0 * x + 1.0,
        3.0,
        2.0,
    )
}

fn eval_harmonic(x: f64, y: f64) -> (f64, f64, f64, f64, f64) {
    let ex = x.exp();
    let cy = y.cos();
    let sy = y.sin();
    let raw_lap = (ex * cy) - (ex * cy);
    let lap = if raw_lap.abs() < 1e-12 { 0.0 } else { raw_lap };
    (ex * cy, ex * cy, -ex * sy, -ex * sy, lap)
}

fn main() {
    let (z1, fx1, fy1, fxy1, lap1) = eval_thomas_ex1(1.0, 2.0);
    let (z2, fx2, fy2, fxy2, lap2) = eval_harmonic(0.5, 1.0);
    println!(
        "ThomasEx1 (1.00, 2.00): z={:.6}, fx={:.6}, fy={:.6}, fxy={:.6}, laplacian={:.6}",
        z1, fx1, fy1, fxy1, lap1
    );
    println!(
        "Harmonic (0.50, 1.00): z={:.6}, fx={:.6}, fy={:.6}, fxy={:.6}, laplacian={:.6}",
        z2, fx2, fy2, fxy2, lap2
    );
}
`
};

export const PARTIAL_DERIVATIVES_GOLDEN_OUTPUT = `ThomasEx1 (1.00, 2.00): z=8.000000, fx=8.000000, fy=4.000000, fxy=3.000000, laplacian=2.000000
Harmonic (0.50, 1.00): z=0.890808, fx=0.890808, fy=-1.387351, fxy=-1.387351, laplacian=0.000000`;
