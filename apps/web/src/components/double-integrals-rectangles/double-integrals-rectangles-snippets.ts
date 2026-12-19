export type DoubleRectSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const DOUBLE_RECT_GOLDEN_OUTPUT = `ParaboloidVol: exact=48.000000, mid4x4=48.250000, err=0.250000
Density2D: exact=0.373823, mid8x8=0.371882, err=0.001941`;

export const DOUBLE_RECT_SNIPPETS: Record<DoubleRectSnippetLang, string> = {
  python: `# Kenan AY - Thomas' Calculus 13e §15.1 Double & Iterated Integrals over Rectangles
import math

def midpoint_2d(fn, a: float, b: float, c: float, d: float, nx: int, ny: int) -> float:
    dx, dy = (b - a) / nx, (d - c) / ny
    total = 0.0
    for i in range(nx):
        x = a + (i + 0.5) * dx
        for j in range(ny):
            y = c + (j + 0.5) * dy
            total += fn(x, y)
    return total * dx * dy

if __name__ == "__main__":
    p_exact = 48.0
    p_mid = midpoint_2d(lambda x, y: 16.0 - x * x - 2.0 * y * y, 0.0, 2.0, 0.0, 2.0, 4, 4)
    print(f"ParaboloidVol: exact={p_exact:.6f}, mid4x4={p_mid:.6f}, err={abs(p_mid - p_exact):.6f}")

    d_exact = 0.5 * ((1.0 - math.exp(-2.0)) ** 2)
    d_mid = midpoint_2d(lambda x, y: math.exp(-x - 2.0 * y), 0.0, 2.0, 0.0, 1.0, 8, 8)
    print(f"Density2D: exact={d_exact:.6f}, mid8x8={d_mid:.6f}, err={abs(d_mid - d_exact):.6f}")`,

  typescript: `// Kenan AY - Thomas' Calculus 13e §15.1 Double & Iterated Integrals over Rectangles
function midpoint2D(
  fn: (x: number, y: number) => number,
  a: number,
  b: number,
  c: number,
  d: number,
  nx: number,
  ny: number
): number {
  const dx = (b - a) / nx;
  const dy = (d - c) / ny;
  let total = 0;
  for (let i = 0; i < nx; i++) {
    const x = a + (i + 0.5) * dx;
    for (let j = 0; j < ny; j++) {
      const y = c + (j + 0.5) * dy;
      total += fn(x, y);
    }
  }
  return total * dx * dy;
}

const pExact = 48.0;
const pMid = midpoint2D((x, y) => 16 - x * x - 2 * y * y, 0, 2, 0, 2, 4, 4);
console.log(
  \`ParaboloidVol: exact=\${pExact.toFixed(6)}, mid4x4=\${pMid.toFixed(6)}, err=\${Math.abs(pMid - pExact).toFixed(6)}\`
);

const dExact = 0.5 * Math.pow(1 - Math.exp(-2), 2);
const dMid = midpoint2D((x, y) => Math.exp(-x - 2 * y), 0, 2, 0, 1, 8, 8);
console.log(
  \`Density2D: exact=\${dExact.toFixed(6)}, mid8x8=\${dMid.toFixed(6)}, err=\${Math.abs(dMid - dExact).toFixed(6)}\`
);`,

  cpp: `// Kenan AY - Thomas' Calculus 13e §15.1 Double & Iterated Integrals over Rectangles
#include <cmath>
#include <iomanip>
#include <iostream>

template <typename Fn>
double midpoint_2d(Fn fn, double a, double b, double c, double d, int nx, int ny) {
  double dx = (b - a) / nx, dy = (d - c) / ny;
  double total = 0.0;
  for (int i = 0; i < nx; ++i) {
    double x = a + (i + 0.5) * dx;
    for (int j = 0; j < ny; ++j) {
      double y = c + (j + 0.5) * dy;
      total += fn(x, y);
    }
  }
  return total * dx * dy;
}

int main() {
  std::cout << std::fixed << std::setprecision(6);

  double p_exact = 48.0;
  double p_mid = midpoint_2d(
      [](double x, double y) { return 16.0 - x * x - 2.0 * y * y; },
      0.0, 2.0, 0.0, 2.0, 4, 4);
  std::cout << "ParaboloidVol: exact=" << p_exact << ", mid4x4=" << p_mid
            << ", err=" << std::abs(p_mid - p_exact) << "\\n";

  double d_exact = 0.5 * std::pow(1.0 - std::exp(-2.0), 2);
  double d_mid = midpoint_2d(
      [](double x, double y) { return std::exp(-x - 2.0 * y); },
      0.0, 2.0, 0.0, 1.0, 8, 8);
  std::cout << "Density2D: exact=" << d_exact << ", mid8x8=" << d_mid
            << ", err=" << std::abs(d_mid - d_exact) << "\\n";
  return 0;
}`,

  rust: `// Kenan AY - Thomas' Calculus 13e §15.1 Double & Iterated Integrals over Rectangles
fn midpoint_2d<F: Fn(f64, f64) -> f64>(
    f: F,
    a: f64,
    b: f64,
    c: f64,
    d: f64,
    nx: usize,
    ny: usize,
) -> f64 {
    let dx = (b - a) / (nx as f64);
    let dy = (d - c) / (ny as f64);
    let mut total = 0.0;
    for i in 0..nx {
        let x = a + (i as f64 + 0.5) * dx;
        for j in 0..ny {
            let y = c + (j as f64 + 0.5) * dy;
            total += f(x, y);
        }
    }
    total * dx * dy
}

fn main() {
    let p_exact = 48.0_f64;
    let p_mid = midpoint_2d(|x, y| 16.0 - x * x - 2.0 * y * y, 0.0, 2.0, 0.0, 2.0, 4, 4);
    println!(
        "ParaboloidVol: exact={p_exact:.6}, mid4x4={p_mid:.6}, err={:.6}",
        (p_mid - p_exact).abs()
    );

    let d_exact = 0.5 * (1.0 - (-2.0_f64).exp()).powi(2);
    let d_mid = midpoint_2d(|x, y| (-x - 2.0 * y).exp(), 0.0, 2.0, 0.0, 1.0, 8, 8);
    println!(
        "Density2D: exact={d_exact:.6}, mid8x8={d_mid:.6}, err={:.6}",
        (d_mid - d_exact).abs()
    );
}`
};
