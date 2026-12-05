export type ParametricCalculusSnippetLanguage = 'python' | 'typescript' | 'cpp' | 'rust';

export const PARAMETRIC_CALCULUS_SNIPPETS: Record<
  ParametricCalculusSnippetLanguage,
  string
> = {
  python: `# Developer: Kenan AY
# Thomas' Calculus 13e — Section 11.2: Calculus with Parametric Curves

import math

t = 1.0

# 1. Cycloid: x = t - sin(t), y = 1 - cos(t)
c_dx = 1.0 - math.cos(t)
c_dy = math.sin(t)
c_dydx = c_dy / c_dx
c_d2ydx2 = -1.0 / (c_dx ** 2)
c_len = 4.0 * (1.0 - math.cos(t / 2.0))

# 2. Astroid: x = cos^3(t), y = sin^3(t)
a_dx = -3.0 * (math.cos(t) ** 2) * math.sin(t)
a_dy = 3.0 * (math.sin(t) ** 2) * math.cos(t)
a_dydx = a_dy / a_dx
a_len = 1.5 * (math.sin(t) ** 2)

print(
    f"Cycloid (t=1.00): dx/dt={c_dx:.6f}, dy/dt={c_dy:.6f}, dy/dx={c_dydx:.6f}, d2y/dx2={c_d2ydx2:.6f}, L={c_len:.6f}"
)
print(
    f"Astroid (t=1.00): dx/dt={a_dx:.6f}, dy/dt={a_dy:.6f}, dy/dx={a_dydx:.6f}, L={a_len:.6f}"
)`,

  typescript: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 11.2: Calculus with Parametric Curves

const t = 1.0;

// 1. Cycloid: x = t - sin(t), y = 1 - cos(t)
const cDx = 1.0 - Math.cos(t);
const cDy = Math.sin(t);
const cDyDx = cDy / cDx;
const cD2yDx2 = -1.0 / (cDx * cDx);
const cLen = 4.0 * (1.0 - Math.cos(t / 2.0));

// 2. Astroid: x = cos^3(t), y = sin^3(t)
const aDx = -3.0 * Math.pow(Math.cos(t), 2) * Math.sin(t);
const aDy = 3.0 * Math.pow(Math.sin(t), 2) * Math.cos(t);
const aDyDx = aDy / aDx;
const aLen = 1.5 * Math.pow(Math.sin(t), 2);

console.log(
  \`Cycloid (t=1.00): dx/dt=\${cDx.toFixed(6)}, dy/dt=\${cDy.toFixed(6)}, dy/dx=\${cDyDx.toFixed(6)}, d2y/dx2=\${cD2yDx2.toFixed(6)}, L=\${cLen.toFixed(6)}\`
);
console.log(
  \`Astroid (t=1.00): dx/dt=\${aDx.toFixed(6)}, dy/dt=\${aDy.toFixed(6)}, dy/dx=\${aDyDx.toFixed(6)}, L=\${aLen.toFixed(6)}\`
);`,

  cpp: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 11.2: Calculus with Parametric Curves

#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
  double t = 1.0;

  double cDx = 1.0 - std::cos(t);
  double cDy = std::sin(t);
  double cDyDx = cDy / cDx;
  double cD2yDx2 = -1.0 / (cDx * cDx);
  double cLen = 4.0 * (1.0 - std::cos(t / 2.0));

  double aDx = -3.0 * std::pow(std::cos(t), 2) * std::sin(t);
  double aDy = 3.0 * std::pow(std::sin(t), 2) * std::cos(t);
  double aDyDx = aDy / aDx;
  double aLen = 1.5 * std::pow(std::sin(t), 2);

  std::cout << std::fixed << std::setprecision(6);
  std::cout << "Cycloid (t=1.00): dx/dt=" << cDx << ", dy/dt=" << cDy
            << ", dy/dx=" << cDyDx << ", d2y/dx2=" << cD2yDx2
            << ", L=" << cLen << "\\n";
  std::cout << "Astroid (t=1.00): dx/dt=" << aDx << ", dy/dt=" << aDy
            << ", dy/dx=" << aDyDx << ", L=" << aLen << "\\n";
  return 0;
}`,

  rust: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 11.2: Calculus with Parametric Curves

fn main() {
    let t = 1.0_f64;

    let c_dx = 1.0 - t.cos();
    let c_dy = t.sin();
    let c_dydx = c_dy / c_dx;
    let c_d2ydx2 = -1.0 / (c_dx * c_dx);
    let c_len = 4.0 * (1.0 - (t / 2.0).cos());

    let a_dx = -3.0 * t.cos().powi(2) * t.sin();
    let a_dy = 3.0 * t.sin().powi(2) * t.cos();
    let a_dydx = a_dy / a_dx;
    let a_len = 1.5 * t.sin().powi(2);

    println!(
        "Cycloid (t=1.00): dx/dt={:.6}, dy/dt={:.6}, dy/dx={:.6}, d2y/dx2={:.6}, L={:.6}",
        c_dx, c_dy, c_dydx, c_d2ydx2, c_len
    );
    println!(
        "Astroid (t=1.00): dx/dt={:.6}, dy/dt={:.6}, dy/dx={:.6}, L={:.6}",
        a_dx, a_dy, a_dydx, a_len
    );
}`
};

export const PARAMETRIC_CALCULUS_EXPECTED_OUTPUT = [
  'Cycloid (t=1.00): dx/dt=0.459698, dy/dt=0.841471, dy/dx=1.830488, d2y/dx2=-4.732116, L=0.489670',
  'Astroid (t=1.00): dx/dt=-0.736943, dy/dt=1.147721, dy/dx=-1.557408, L=1.062110'
].join('\n');

