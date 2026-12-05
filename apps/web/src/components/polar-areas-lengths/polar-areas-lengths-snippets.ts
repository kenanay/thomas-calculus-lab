export type PolarAreasLengthsSnippetLanguage =
  | 'python'
  | 'typescript'
  | 'cpp'
  | 'rust';

export const POLAR_AREAS_LENGTHS_SNIPPETS: Record<
  PolarAreasLengthsSnippetLanguage,
  string
> = {
  python: `# Developer: Kenan AY
# Thomas' Calculus 13e — Section 11.5: Areas and Lengths in Polar Coordinates

import math

theta = 1.50

# 1. Cardioid: r = 1 - cos(theta), dr/dtheta = sin(theta)
r_card = 1.0 - math.cos(theta)
dr_card = math.sin(theta)
area_rate_card = 0.5 * r_card * r_card
arc_speed_card = math.hypot(r_card, dr_card)
area_card = 0.75 * theta - math.sin(theta) + 0.125 * math.sin(2.0 * theta)
length_card = 4.0 * (1.0 - math.cos(theta / 2.0))

# 2. Logarithmic Spiral: r = exp(0.2*theta), dr/dtheta = 0.2*exp(0.2*theta)
r_spir = math.exp(0.2 * theta)
dr_spir = 0.2 * r_spir
area_rate_spir = 0.5 * r_spir * r_spir
arc_speed_spir = math.hypot(r_spir, dr_spir)
area_spir = 1.25 * (math.exp(0.4 * theta) - 1.0)
length_spir = 5.0 * math.sqrt(1.04) * (math.exp(0.2 * theta) - 1.0)

print(
    f"Cardioid (theta=1.50): r={r_card:.6f}, 0.5*r^2={area_rate_card:.6f}, ds/dtheta={arc_speed_card:.6f}, Area={area_card:.6f}, Length={length_card:.6f}"
)
print(
    f"LogSpiral (theta=1.50): r={r_spir:.6f}, 0.5*r^2={area_rate_spir:.6f}, ds/dtheta={arc_speed_spir:.6f}, Area={area_spir:.6f}, Length={length_spir:.6f}"
)`,

  typescript: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 11.5: Areas and Lengths in Polar Coordinates

const theta = 1.50;

const rCard = 1.0 - Math.cos(theta);
const drCard = Math.sin(theta);
const areaRateCard = 0.5 * rCard * rCard;
const arcSpeedCard = Math.hypot(rCard, drCard);
const areaCard = 0.75 * theta - Math.sin(theta) + 0.125 * Math.sin(2.0 * theta);
const lengthCard = 4.0 * (1.0 - Math.cos(theta / 2.0));

const rSpir = Math.exp(0.2 * theta);
const drSpir = 0.2 * rSpir;
const areaRateSpir = 0.5 * rSpir * rSpir;
const arcSpeedSpir = Math.hypot(rSpir, drSpir);
const areaSpir = 1.25 * (Math.exp(0.4 * theta) - 1.0);
const lengthSpir = 5.0 * Math.sqrt(1.04) * (Math.exp(0.2 * theta) - 1.0);

console.log(
  \`Cardioid (theta=1.50): r=\${rCard.toFixed(6)}, 0.5*r^2=\${areaRateCard.toFixed(6)}, ds/dtheta=\${arcSpeedCard.toFixed(6)}, Area=\${areaCard.toFixed(6)}, Length=\${lengthCard.toFixed(6)}\`
);
console.log(
  \`LogSpiral (theta=1.50): r=\${rSpir.toFixed(6)}, 0.5*r^2=\${areaRateSpir.toFixed(6)}, ds/dtheta=\${arcSpeedSpir.toFixed(6)}, Area=\${areaSpir.toFixed(6)}, Length=\${lengthSpir.toFixed(6)}\`
);`,

  cpp: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 11.5: Areas and Lengths in Polar Coordinates

#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
  double theta = 1.50;

  double rCard = 1.0 - std::cos(theta);
  double drCard = std::sin(theta);
  double areaRateCard = 0.5 * rCard * rCard;
  double arcSpeedCard = std::hypot(rCard, drCard);
  double areaCard = 0.75 * theta - std::sin(theta) + 0.125 * std::sin(2.0 * theta);
  double lengthCard = 4.0 * (1.0 - std::cos(theta / 2.0));

  double rSpir = std::exp(0.2 * theta);
  double drSpir = 0.2 * rSpir;
  double areaRateSpir = 0.5 * rSpir * rSpir;
  double arcSpeedSpir = std::hypot(rSpir, drSpir);
  double areaSpir = 1.25 * (std::exp(0.4 * theta) - 1.0);
  double lengthSpir = 5.0 * std::sqrt(1.04) * (std::exp(0.2 * theta) - 1.0);

  std::cout << std::fixed << std::setprecision(6);
  std::cout << "Cardioid (theta=1.50): r=" << rCard << ", 0.5*r^2=" << areaRateCard
            << ", ds/dtheta=" << arcSpeedCard << ", Area=" << areaCard
            << ", Length=" << lengthCard << "\\n";
  std::cout << "LogSpiral (theta=1.50): r=" << rSpir << ", 0.5*r^2=" << areaRateSpir
            << ", ds/dtheta=" << arcSpeedSpir << ", Area=" << areaSpir
            << ", Length=" << lengthSpir << "\\n";
  return 0;
}`,

  rust: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 11.5: Areas and Lengths in Polar Coordinates

fn main() {
    let theta = 1.50_f64;

    let r_card = 1.0 - theta.cos();
    let dr_card = theta.sin();
    let area_rate_card = 0.5 * r_card * r_card;
    let arc_speed_card = r_card.hypot(dr_card);
    let area_card = 0.75 * theta - theta.sin() + 0.125 * (2.0 * theta).sin();
    let length_card = 4.0 * (1.0 - (theta / 2.0).cos());

    let r_spir = (0.2 * theta).exp();
    let dr_spir = 0.2 * r_spir;
    let area_rate_spir = 0.5 * r_spir * r_spir;
    let arc_speed_spir = r_spir.hypot(dr_spir);
    let area_spir = 1.25 * ((0.4 * theta).exp() - 1.0);
    let length_spir = 5.0 * (1.04_f64).sqrt() * ((0.2 * theta).exp() - 1.0);

    println!(
        "Cardioid (theta=1.50): r={:.6}, 0.5*r^2={:.6}, ds/dtheta={:.6}, Area={:.6}, Length={:.6}",
        r_card, area_rate_card, arc_speed_card, area_card, length_card
    );
    println!(
        "LogSpiral (theta=1.50): r={:.6}, 0.5*r^2={:.6}, ds/dtheta={:.6}, Area={:.6}, Length={:.6}",
        r_spir, area_rate_spir, arc_speed_spir, area_spir, length_spir
    );
}`
};

export const POLAR_AREAS_LENGTHS_EXPECTED_OUTPUT = [
  'Cardioid (theta=1.50): r=0.929263, 0.5*r^2=0.431765, ds/dtheta=1.363278, Area=0.145145, Length=1.073245',
  'LogSpiral (theta=1.50): r=1.349859, 0.5*r^2=0.911059, ds/dtheta=1.376591, Area=1.027649, Length=1.783937'
].join('\n');

