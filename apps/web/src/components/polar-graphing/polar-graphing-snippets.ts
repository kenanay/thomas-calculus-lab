export type PolarGraphingSnippetLanguage = 'python' | 'typescript' | 'cpp' | 'rust';

export const POLAR_GRAPHING_SNIPPETS: Record<
  PolarGraphingSnippetLanguage,
  string
> = {
  python: `# Developer: Kenan AY
# Thomas' Calculus 13e — Section 11.4: Graphing Polar Coordinate Equations

import math

theta = 0.50

# 1. Four-Leaved Rose: r = 2*cos(2*theta), dr/dtheta = -4*sin(2*theta)
r_rose = 2.0 * math.cos(2.0 * theta)
dr_rose = -4.0 * math.sin(2.0 * theta)
x_rose = r_rose * math.cos(theta)
y_rose = r_rose * math.sin(theta)
dydx_rose = (dr_rose * math.sin(theta) + r_rose * math.cos(theta)) / (
    dr_rose * math.cos(theta) - r_rose * math.sin(theta)
)

# 2. Cardioid: r = 1 - cos(theta), dr/dtheta = sin(theta)
r_card = 1.0 - math.cos(theta)
dr_card = math.sin(theta)
x_card = r_card * math.cos(theta)
y_card = r_card * math.sin(theta)
dydx_card = (dr_card * math.sin(theta) + r_card * math.cos(theta)) / (
    dr_card * math.cos(theta) - r_card * math.sin(theta)
)

print(
    f"Rose (theta=0.50): r={r_rose:.6f}, dr/dtheta={dr_rose:.6f}, xy=({x_rose:.6f}, {y_rose:.6f}), dy/dx={dydx_rose:.6f}"
)
print(
    f"Cardioid (theta=0.50): r={r_card:.6f}, dr/dtheta={dr_card:.6f}, xy=({x_card:.6f}, {y_card:.6f}), dy/dx={dydx_card:.6f}"
)`,

  typescript: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 11.4: Graphing Polar Coordinate Equations

const theta = 0.50;

const rRose = 2.0 * Math.cos(2.0 * theta);
const drRose = -4.0 * Math.sin(2.0 * theta);
const xRose = rRose * Math.cos(theta);
const yRose = rRose * Math.sin(theta);
const dydxRose =
  (drRose * Math.sin(theta) + rRose * Math.cos(theta)) /
  (drRose * Math.cos(theta) - rRose * Math.sin(theta));

const rCard = 1.0 - Math.cos(theta);
const drCard = Math.sin(theta);
const xCard = rCard * Math.cos(theta);
const yCard = rCard * Math.sin(theta);
const dydxCard =
  (drCard * Math.sin(theta) + rCard * Math.cos(theta)) /
  (drCard * Math.cos(theta) - rCard * Math.sin(theta));

console.log(
  \`Rose (theta=0.50): r=\${rRose.toFixed(6)}, dr/dtheta=\${drRose.toFixed(6)}, xy=(\${xRose.toFixed(6)}, \${yRose.toFixed(6)}), dy/dx=\${dydxRose.toFixed(6)}\`
);
console.log(
  \`Cardioid (theta=0.50): r=\${rCard.toFixed(6)}, dr/dtheta=\${drCard.toFixed(6)}, xy=(\${xCard.toFixed(6)}, \${yCard.toFixed(6)}), dy/dx=\${dydxCard.toFixed(6)}\`
);`,

  cpp: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 11.4: Graphing Polar Coordinate Equations

#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
  double theta = 0.50;

  double rRose = 2.0 * std::cos(2.0 * theta);
  double drRose = -4.0 * std::sin(2.0 * theta);
  double xRose = rRose * std::cos(theta);
  double yRose = rRose * std::sin(theta);
  double dydxRose = (drRose * std::sin(theta) + rRose * std::cos(theta)) /
                    (drRose * std::cos(theta) - rRose * std::sin(theta));

  double rCard = 1.0 - std::cos(theta);
  double drCard = std::sin(theta);
  double xCard = rCard * std::cos(theta);
  double yCard = rCard * std::sin(theta);
  double dydxCard = (drCard * std::sin(theta) + rCard * std::cos(theta)) /
                    (drCard * std::cos(theta) - rCard * std::sin(theta));

  std::cout << std::fixed << std::setprecision(6);
  std::cout << "Rose (theta=0.50): r=" << rRose << ", dr/dtheta=" << drRose
            << ", xy=(" << xRose << ", " << yRose << "), dy/dx=" << dydxRose
            << "\\n";
  std::cout << "Cardioid (theta=0.50): r=" << rCard << ", dr/dtheta=" << drCard
            << ", xy=(" << xCard << ", " << yCard << "), dy/dx=" << dydxCard
            << "\\n";
  return 0;
}`,

  rust: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 11.4: Graphing Polar Coordinate Equations

fn main() {
    let theta = 0.50_f64;

    let r_rose = 2.0 * (2.0 * theta).cos();
    let dr_rose = -4.0 * (2.0 * theta).sin();
    let x_rose = r_rose * theta.cos();
    let y_rose = r_rose * theta.sin();
    let dydx_rose = (dr_rose * theta.sin() + r_rose * theta.cos())
        / (dr_rose * theta.cos() - r_rose * theta.sin());

    let r_card = 1.0 - theta.cos();
    let dr_card = theta.sin();
    let x_card = r_card * theta.cos();
    let y_card = r_card * theta.sin();
    let dydx_card = (dr_card * theta.sin() + r_card * theta.cos())
        / (dr_card * theta.cos() - r_card * theta.sin());

    println!(
        "Rose (theta=0.50): r={:.6}, dr/dtheta={:.6}, xy=({:.6}, {:.6}), dy/dx={:.6}",
        r_rose, dr_rose, x_rose, y_rose, dydx_rose
    );
    println!(
        "Cardioid (theta=0.50): r={:.6}, dr/dtheta={:.6}, xy=({:.6}, {:.6}), dy/dx={:.6}",
        r_card, dr_card, x_card, y_card, dydx_card
    );
}`
};

export const POLAR_GRAPHING_EXPECTED_OUTPUT = [
  'Rose (theta=0.50): r=1.080605, dr/dtheta=-3.365884, xy=(0.948320, 0.518069), dy/dx=0.191644',
  'Cardioid (theta=0.50): r=0.122417, dr/dtheta=0.479426, xy=(0.107431, 0.058690), dy/dx=0.931596'
].join('\n');

