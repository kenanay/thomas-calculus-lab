export type DirectionalGradientSnippetLang =
  | 'python'
  | 'typescript'
  | 'cpp'
  | 'rust';

export const DIRECTIONAL_GRADIENT_SNIPPETS: Record<
  DirectionalGradientSnippetLang,
  string
> = {
  python: `# Author: Kenan AY
# Project: Thomas' Calculus 13e — Interactive Lab (Section 14.5 Directional Derivatives and Gradient Vectors)

import math

def eval_directional(gx: float, gy: float, angle_deg: float):
    rad = math.radians(angle_deg)
    ux, uy = math.cos(rad), math.sin(rad)
    gnorm = math.hypot(gx, gy)
    du = gx * ux + gy * uy
    return gnorm, du, -gnorm

if __name__ == "__main__":
    g1, d1, sd1 = eval_directional(3.0, 4.0, 0.0)
    f2 = 4.0 * math.exp(-1.0)
    g2, d2, sd2 = eval_directional(-f2, 0.0, 180.0)
    print(f"EllipticBowl (3.00, 2.00, a=0): |grad|={g1:.6f}, D_u={d1:.6f}, descent={sd1:.6f}")
    print(f"GaussianPeak (2.00, 0.00, a=180): |grad|={g2:.6f}, D_u={d2:.6f}, descent={sd2:.6f}")
`,
  typescript: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 14.5 Directional Derivatives and Gradient Vectors)

function evalDirectional(gx: number, gy: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  const gnorm = Math.hypot(gx, gy);
  const du = gx * Math.cos(rad) + gy * Math.sin(rad);
  return { gnorm, du, descent: -gnorm };
}

const m1 = evalDirectional(3.0, 4.0, 0.0);
const f2 = 4.0 * Math.exp(-1.0);
const m2 = evalDirectional(-f2, 0.0, 180.0);

console.log(\`EllipticBowl (3.00, 2.00, a=0): |grad|=\${m1.gnorm.toFixed(6)}, D_u=\${m1.du.toFixed(6)}, descent=\${m1.descent.toFixed(6)}\`);
console.log(\`GaussianPeak (2.00, 0.00, a=180): |grad|=\${m2.gnorm.toFixed(6)}, D_u=\${m2.du.toFixed(6)}, descent=\${m2.descent.toFixed(6)}\`);
`,
  cpp: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 14.5 Directional Derivatives and Gradient Vectors)

#include <cmath>
#include <iomanip>
#include <iostream>

struct DirMetrics {
  double gnorm, du, descent;
};

DirMetrics eval_directional(double gx, double gy, double angle_deg) {
  constexpr double PI = 3.14159265358979323846;
  double rad = angle_deg * PI / 180.0;
  double gnorm = std::hypot(gx, gy);
  double du = gx * std::cos(rad) + gy * std::sin(rad);
  return {gnorm, du, -gnorm};
}

int main() {
  auto m1 = eval_directional(3.0, 4.0, 0.0);
  double f2 = 4.0 * std::exp(-1.0);
  auto m2 = eval_directional(-f2, 0.0, 180.0);
  std::cout << std::fixed << std::setprecision(6)
            << "EllipticBowl (3.00, 2.00, a=0): |grad|=" << m1.gnorm
            << ", D_u=" << m1.du << ", descent=" << m1.descent << "\\n"
            << "GaussianPeak (2.00, 0.00, a=180): |grad|=" << m2.gnorm
            << ", D_u=" << m2.du << ", descent=" << m2.descent << "\\n";
  return 0;
}
`,
  rust: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 14.5 Directional Derivatives and Gradient Vectors)

fn eval_directional(gx: f64, gy: f64, angle_deg: f64) -> (f64, f64, f64) {
    let rad = angle_deg.to_radians();
    let gnorm = gx.hypot(gy);
    let du = gx * rad.cos() + gy * rad.sin();
    (gnorm, du, -gnorm)
}

fn main() {
    let (g1, d1, sd1) = eval_directional(3.0, 4.0, 0.0);
    let f2 = 4.0 * (-1.0_f64).exp();
    let (g2, d2, sd2) = eval_directional(-f2, 0.0, 180.0);
    println!(
        "EllipticBowl (3.00, 2.00, a=0): |grad|={:.6}, D_u={:.6}, descent={:.6}",
        g1, d1, sd1
    );
    println!(
        "GaussianPeak (2.00, 0.00, a=180): |grad|={:.6}, D_u={:.6}, descent={:.6}",
        g2, d2, sd2
    );
}
`
};

export const DIRECTIONAL_GRADIENT_GOLDEN_OUTPUT = `EllipticBowl (3.00, 2.00, a=0): |grad|=5.000000, D_u=3.000000, descent=-5.000000
GaussianPeak (2.00, 0.00, a=180): |grad|=1.471518, D_u=1.471518, descent=-1.471518`;
