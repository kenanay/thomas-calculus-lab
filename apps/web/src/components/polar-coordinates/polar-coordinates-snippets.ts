export type PolarCoordinatesSnippetLanguage =
  | 'python'
  | 'typescript'
  | 'cpp'
  | 'rust';

export const POLAR_COORDINATES_SNIPPETS: Record<
  PolarCoordinatesSnippetLanguage,
  string
> = {
  python: `# Developer: Kenan AY
# Thomas' Calculus 13e — Section 11.3: Polar Coordinates

import math

r = 2.0
theta = 1.0

x = r * math.cos(theta)
y = r * math.sin(theta)
r_back = math.hypot(x, y)
theta_back = math.atan2(y, x)

alt_r = -r
alt_theta = theta + math.pi

c_cos = 4.0 * math.cos(theta)
c_sin = 4.0 * math.sin(theta)
c_line = 2.0 / (math.cos(theta) + math.sin(theta))

print(
    f"Polar (r={r:.2f}, theta={theta:.2f}): x={x:.6f}, y={y:.6f}, inv=({r_back:.6f}, {theta_back:.6f}), neg_r=({alt_r:.2f}, {alt_theta:.6f})"
)
print(
    f"Curves (theta=1.00): r_4cos={c_cos:.6f}, r_4sin={c_sin:.6f}, r_line={c_line:.6f}"
)`,

  typescript: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 11.3: Polar Coordinates

const r = 2.0;
const theta = 1.0;

const x = r * Math.cos(theta);
const y = r * Math.sin(theta);
const rBack = Math.hypot(x, y);
const thetaBack = Math.atan2(y, x);

const altR = -r;
const altTheta = theta + Math.PI;

const cCos = 4.0 * Math.cos(theta);
const cSin = 4.0 * Math.sin(theta);
const cLine = 2.0 / (Math.cos(theta) + Math.sin(theta));

console.log(
  \`Polar (r=\${r.toFixed(2)}, theta=\${theta.toFixed(2)}): x=\${x.toFixed(6)}, y=\${y.toFixed(6)}, inv=(\${rBack.toFixed(6)}, \${thetaBack.toFixed(6)}), neg_r=(\${altR.toFixed(2)}, \${altTheta.toFixed(6)})\`
);
console.log(
  \`Curves (theta=1.00): r_4cos=\${cCos.toFixed(6)}, r_4sin=\${cSin.toFixed(6)}, r_line=\${cLine.toFixed(6)}\`
);`,

  cpp: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 11.3: Polar Coordinates

#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
  double r = 2.0;
  double theta = 1.0;

  double x = r * std::cos(theta);
  double y = r * std::sin(theta);
  double rBack = std::hypot(x, y);
  double thetaBack = std::atan2(y, x);

  double altR = -r;
  double altTheta = theta + M_PI;

  double cCos = 4.0 * std::cos(theta);
  double cSin = 4.0 * std::sin(theta);
  double cLine = 2.0 / (std::cos(theta) + std::sin(theta));

  std::cout << std::fixed;
  std::cout << "Polar (r=" << std::setprecision(2) << r << ", theta=" << theta
            << "): x=" << std::setprecision(6) << x << ", y=" << y
            << ", inv=(" << rBack << ", " << thetaBack << "), neg_r=("
            << std::setprecision(2) << altR << ", " << std::setprecision(6)
            << altTheta << ")\\n";
  std::cout << "Curves (theta=1.00): r_4cos=" << cCos << ", r_4sin=" << cSin
            << ", r_line=" << cLine << "\\n";
  return 0;
}`,

  rust: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 11.3: Polar Coordinates

fn main() {
    let r = 2.0_f64;
    let theta = 1.0_f64;

    let x = r * theta.cos();
    let y = r * theta.sin();
    let r_back = x.hypot(y);
    let theta_back = y.atan2(x);

    let alt_r = -r;
    let alt_theta = theta + std::f64::consts::PI;

    let c_cos = 4.0 * theta.cos();
    let c_sin = 4.0 * theta.sin();
    let c_line = 2.0 / (theta.cos() + theta.sin());

    println!(
        "Polar (r={:.2}, theta={:.2}): x={:.6}, y={:.6}, inv=({:.6}, {:.6}), neg_r=({:.2}, {:.6})",
        r, theta, x, y, r_back, theta_back, alt_r, alt_theta
    );
    println!(
        "Curves (theta=1.00): r_4cos={:.6}, r_4sin={:.6}, r_line={:.6}",
        c_cos, c_sin, c_line
    );
}`
};

export const POLAR_COORDINATES_EXPECTED_OUTPUT = [
  'Polar (r=2.00, theta=1.00): x=1.080605, y=1.682942, inv=(2.000000, 1.000000), neg_r=(-2.00, 4.141593)',
  'Curves (theta=1.00): r_4cos=2.161209, r_4sin=3.365884, r_line=1.447415'
].join('\n');

