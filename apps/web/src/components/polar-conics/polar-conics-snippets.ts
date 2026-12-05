export type PolarConicsSnippetLanguage =
  | 'python'
  | 'typescript'
  | 'cpp'
  | 'rust';

export const POLAR_CONICS_SNIPPETS: Record<
  PolarConicsSnippetLanguage,
  string
> = {
  python: `# Developer: Kenan AY
# Thomas' Calculus 13e — Section 11.7: Conics in Polar Coordinates

import math

theta = 1.00

# 1. Keplerian Ellipse: r = ke / (1 + e*cos(theta)), e = 0.5, k = 6.0
e1, k1 = 0.5, 6.0
r1 = (k1 * e1) / (1.0 + e1 * math.cos(theta))
x1 = r1 * math.cos(theta)
y1 = r1 * math.sin(theta)
pd1 = abs(k1 - x1)
rmin1 = (k1 * e1) / (1.0 + e1)
rmax1 = (k1 * e1) / (1.0 - e1)

# 2. Hyperbolic Flyby: r = ke / (1 + e*cos(theta)), e = 1.5, k = 2.0
e2, k2 = 1.5, 2.0
r2 = (k2 * e2) / (1.0 + e2 * math.cos(theta))
x2 = r2 * math.cos(theta)
y2 = r2 * math.sin(theta)
pd2 = abs(k2 - x2)
rmin2 = (k2 * e2) / (1.0 + e2)

print(
    f"KeplerEllipse (theta=1.00): r={r1:.6f}, xy=({x1:.6f}, {y1:.6f}), r/PD={r1/pd1:.6f}, r_min={rmin1:.6f}, r_max={rmax1:.6f}"
)
print(
    f"HyperbolaFlyby (theta=1.00): r={r2:.6f}, xy=({x2:.6f}, {y2:.6f}), r/PD={r2/pd2:.6f}, r_min={rmin2:.6f}"
)`,

  typescript: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 11.7: Conics in Polar Coordinates

const theta = 1.00;

const e1 = 0.5;
const k1 = 6.0;
const r1 = (k1 * e1) / (1.0 + e1 * Math.cos(theta));
const x1 = r1 * Math.cos(theta);
const y1 = r1 * Math.sin(theta);
const pd1 = Math.abs(k1 - x1);
const rmin1 = (k1 * e1) / (1.0 + e1);
const rmax1 = (k1 * e1) / (1.0 - e1);

const e2 = 1.5;
const k2 = 2.0;
const r2 = (k2 * e2) / (1.0 + e2 * Math.cos(theta));
const x2 = r2 * Math.cos(theta);
const y2 = r2 * Math.sin(theta);
const pd2 = Math.abs(k2 - x2);
const rmin2 = (k2 * e2) / (1.0 + e2);

console.log(
  \`KeplerEllipse (theta=1.00): r=\${r1.toFixed(6)}, xy=(\${x1.toFixed(6)}, \${y1.toFixed(6)}), r/PD=\${(r1 / pd1).toFixed(6)}, r_min=\${rmin1.toFixed(6)}, r_max=\${rmax1.toFixed(6)}\`
);
console.log(
  \`HyperbolaFlyby (theta=1.00): r=\${r2.toFixed(6)}, xy=(\${x2.toFixed(6)}, \${y2.toFixed(6)}), r/PD=\${(r2 / pd2).toFixed(6)}, r_min=\${rmin2.toFixed(6)}\`
);`,

  cpp: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 11.7: Conics in Polar Coordinates

#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
  double theta = 1.00;

  double e1 = 0.5, k1 = 6.0;
  double r1 = (k1 * e1) / (1.0 + e1 * std::cos(theta));
  double x1 = r1 * std::cos(theta);
  double y1 = r1 * std::sin(theta);
  double pd1 = std::fabs(k1 - x1);
  double rmin1 = (k1 * e1) / (1.0 + e1);
  double rmax1 = (k1 * e1) / (1.0 - e1);

  double e2 = 1.5, k2 = 2.0;
  double r2 = (k2 * e2) / (1.0 + e2 * std::cos(theta));
  double x2 = r2 * std::cos(theta);
  double y2 = r2 * std::sin(theta);
  double pd2 = std::fabs(k2 - x2);
  double rmin2 = (k2 * e2) / (1.0 + e2);

  std::cout << std::fixed << std::setprecision(6);
  std::cout << "KeplerEllipse (theta=1.00): r=" << r1 << ", xy=(" << x1 << ", "
            << y1 << "), r/PD=" << (r1 / pd1) << ", r_min=" << rmin1
            << ", r_max=" << rmax1 << "\\n";
  std::cout << "HyperbolaFlyby (theta=1.00): r=" << r2 << ", xy=(" << x2
            << ", " << y2 << "), r/PD=" << (r2 / pd2) << ", r_min=" << rmin2
            << "\\n";
  return 0;
}`,

  rust: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 11.7: Conics in Polar Coordinates

fn main() {
    let theta = 1.00_f64;

    let (e1, k1) = (0.5_f64, 6.0_f64);
    let r1 = (k1 * e1) / (1.0 + e1 * theta.cos());
    let x1 = r1 * theta.cos();
    let y1 = r1 * theta.sin();
    let pd1 = (k1 - x1).abs();
    let rmin1 = (k1 * e1) / (1.0 + e1);
    let rmax1 = (k1 * e1) / (1.0 - e1);

    let (e2, k2) = (1.5_f64, 2.0_f64);
    let r2 = (k2 * e2) / (1.0 + e2 * theta.cos());
    let x2 = r2 * theta.cos();
    let y2 = r2 * theta.sin();
    let pd2 = (k2 - x2).abs();
    let rmin2 = (k2 * e2) / (1.0 + e2);

    println!(
        "KeplerEllipse (theta=1.00): r={:.6}, xy=({:.6}, {:.6}), r/PD={:.6}, r_min={:.6}, r_max={:.6}",
        r1, x1, y1, r1 / pd1, rmin1, rmax1
    );
    println!(
        "HyperbolaFlyby (theta=1.00): r={:.6}, xy=({:.6}, {:.6}), r/PD={:.6}, r_min={:.6}",
        r2, x2, y2, r2 / pd2, rmin2
    );
}`
};

export const POLAR_CONICS_EXPECTED_OUTPUT = [
  'KeplerEllipse (theta=1.00): r=2.361924, xy=(1.276153, 1.987490), r/PD=0.500000, r_min=2.000000, r_max=6.000000',
  'HyperbolaFlyby (theta=1.00): r=1.657043, xy=(0.895304, 1.394354), r/PD=1.500000, r_min=1.200000'
].join('\n');
