export type ParametricCurvesSnippetLanguage = 'python' | 'typescript' | 'cpp' | 'rust';

export const PARAMETRIC_CURVES_SNIPPETS: Record<ParametricCurvesSnippetLanguage, string> = {
  python: `# Developer: Kenan AY
# Thomas' Calculus 13e — Section 11.1: Parametrizations of Plane Curves

import math

t = 1.0

cx, cy = 2.0 * math.cos(t), 2.0 * math.sin(t)
cvx, cvy = -2.0 * math.sin(t), 2.0 * math.cos(t)
cspeed = math.hypot(cvx, cvy)

px, py = t * t - 2.0 * t, t + 1.0
pvx, pvy = 2.0 * t - 2.0, 1.0
pspeed = math.hypot(pvx, pvy)

wx, wy = t - math.sin(t), 1.0 - math.cos(t)
wvx, wvy = 1.0 - math.cos(t), math.sin(t)
wspeed = math.hypot(wvx, wvy)

print(f"Circle (t=1.00): pos=({cx:.6f}, {cy:.6f}), vel=({cvx:.6f}, {cvy:.6f}), speed={cspeed:.6f}")
print(f"Parabola (t=1.00): pos=({px:.6f}, {py:.6f}), vel=({pvx:.6f}, {pvy:.6f}), speed={pspeed:.6f}")
print(f"Cycloid (t=1.00): pos=({wx:.6f}, {wy:.6f}), vel=({wvx:.6f}, {wvy:.6f}), speed={wspeed:.6f}")`,

  typescript: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 11.1: Parametrizations of Plane Curves

const t = 1.0;

const cx = 2.0 * Math.cos(t), cy = 2.0 * Math.sin(t);
const cvx = -2.0 * Math.sin(t), cvy = 2.0 * Math.cos(t);
const cspeed = Math.hypot(cvx, cvy);

const px = t * t - 2.0 * t, py = t + 1.0;
const pvx = 2.0 * t - 2.0, pvy = 1.0;
const pspeed = Math.hypot(pvx, pvy);

const wx = t - Math.sin(t), wy = 1.0 - Math.cos(t);
const wvx = 1.0 - Math.cos(t), wvy = Math.sin(t);
const wspeed = Math.hypot(wvx, wvy);

console.log(\`Circle (t=1.00): pos=(\${cx.toFixed(6)}, \${cy.toFixed(6)}), vel=(\${cvx.toFixed(6)}, \${cvy.toFixed(6)}), speed=\${cspeed.toFixed(6)}\`);
console.log(\`Parabola (t=1.00): pos=(\${px.toFixed(6)}, \${py.toFixed(6)}), vel=(\${pvx.toFixed(6)}, \${pvy.toFixed(6)}), speed=\${pspeed.toFixed(6)}\`);
console.log(\`Cycloid (t=1.00): pos=(\${wx.toFixed(6)}, \${wy.toFixed(6)}), vel=(\${wvx.toFixed(6)}, \${wvy.toFixed(6)}), speed=\${wspeed.toFixed(6)}\`);`,

  cpp: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 11.1: Parametrizations of Plane Curves

#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
  double t = 1.0;

  double cx = 2.0 * std::cos(t), cy = 2.0 * std::sin(t);
  double cvx = -2.0 * std::sin(t), cvy = 2.0 * std::cos(t);
  double cspeed = std::hypot(cvx, cvy);

  double px = t * t - 2.0 * t, py = t + 1.0;
  double pvx = 2.0 * t - 2.0, pvy = 1.0;
  double pspeed = std::hypot(pvx, pvy);

  double wx = t - std::sin(t), wy = 1.0 - std::cos(t);
  double wvx = 1.0 - std::cos(t), wvy = std::sin(t);
  double wspeed = std::hypot(wvx, wvy);

  std::cout << std::fixed << std::setprecision(6);
  std::cout << "Circle (t=1.00): pos=(" << cx << ", " << cy << "), vel=("
            << cvx << ", " << cvy << "), speed=" << cspeed << "\\n";
  std::cout << "Parabola (t=1.00): pos=(" << px << ", " << py << "), vel=("
            << pvx << ", " << pvy << "), speed=" << pspeed << "\\n";
  std::cout << "Cycloid (t=1.00): pos=(" << wx << ", " << wy << "), vel=("
            << wvx << ", " << wvy << "), speed=" << wspeed << "\\n";
  return 0;
}`,

  rust: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 11.1: Parametrizations of Plane Curves

fn main() {
    let t = 1.0_f64;

    let (cx, cy) = (2.0 * t.cos(), 2.0 * t.sin());
    let (cvx, cvy) = (-2.0 * t.sin(), 2.0 * t.cos());
    let cspeed = cvx.hypot(cvy);

    let (px, py) = (t * t - 2.0 * t, t + 1.0);
    let (pvx, pvy) = (2.0 * t - 2.0, 1.0_f64);
    let pspeed = pvx.hypot(pvy);

    let (wx, wy) = (t - t.sin(), 1.0 - t.cos());
    let (wvx, wvy) = (1.0 - t.cos(), t.sin());
    let wspeed = wvx.hypot(wvy);

    println!(
        "Circle (t=1.00): pos=({:.6}, {:.6}), vel=({:.6}, {:.6}), speed={:.6}",
        cx, cy, cvx, cvy, cspeed
    );
    println!(
        "Parabola (t=1.00): pos=({:.6}, {:.6}), vel=({:.6}, {:.6}), speed={:.6}",
        px, py, pvx, pvy, pspeed
    );
    println!(
        "Cycloid (t=1.00): pos=({:.6}, {:.6}), vel=({:.6}, {:.6}), speed={:.6}",
        wx, wy, wvx, wvy, wspeed
    );
}`
};

export const PARAMETRIC_CURVES_EXPECTED_OUTPUT = [
  'Circle (t=1.00): pos=(1.080605, 1.682942), vel=(-1.682942, 1.080605), speed=2.000000',
  'Parabola (t=1.00): pos=(-1.000000, 2.000000), vel=(0.000000, 1.000000), speed=1.000000',
  'Cycloid (t=1.00): pos=(0.158529, 0.459698), vel=(0.459698, 0.841471), speed=0.958851'
].join('\n');

