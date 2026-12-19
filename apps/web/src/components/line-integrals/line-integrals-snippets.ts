export type LineIntSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const LINE_INT_GOLDEN_OUTPUT = [
  'QuarterCircle20: exact=11.616519, withDs=11.620636, warpedDs=11.625807, omitDs=5.810318',
  'ParabolicWire20: exact=0.848362, withDs=0.848046, omitDs=0.500000, err=0.000315',
  'AISpatialCost20: exact=13.424778, withDs=13.428893, omitDs=6.714447, err=0.004115'
].join('\n');

export const LINE_INT_SNIPPETS: Record<LineIntSnippetLang, string> = {
  python: `# Thomas' Calculus 13e §16.1 — Line Integrals (Scalar Fields)
# Author: Kenan AY | Verified 6-decimal golden parity (Python 3)
import math


def line_integral_midpoint(field_fn, speed_fn, t_min, t_max, n, bias_c=0.0):
    span = t_max - t_min
    du = 1.0 / n
    with_ds, omit_ds = 0.0, 0.0
    for i in range(n):
        u = (i + 0.5) * du
        tau = t_min + span * (u + bias_c * math.sin(math.pi * u) / math.pi)
        dtau_du = span * (1.0 + bias_c * math.cos(math.pi * u))
        fval = field_fn(tau)
        with_ds += fval * speed_fn(tau) * dtau_du * du
        omit_ds += fval * span * du
    return with_ds, omit_ds


if __name__ == "__main__":
    q_exact = 2.0 * math.pi + 16.0 / 3.0
    q_f = lambda t: 2.0 + 8.0 * (math.cos(t) ** 2) * math.sin(t)
    q_with, q_omit = line_integral_midpoint(q_f, lambda t: 2.0, 0.0, math.pi / 2.0, 20, 0.0)
    q_warped, _ = line_integral_midpoint(q_f, lambda t: 2.0, 0.0, math.pi / 2.0, 20, 0.5)
    print(f"QuarterCircle20: exact={q_exact:.6f}, withDs={q_with:.6f}, warpedDs={q_warped:.6f}, omitDs={q_omit:.6f}")

    p_exact = (5.0 * math.sqrt(5.0) - 1.0) / 12.0
    p_with, p_omit = line_integral_midpoint(lambda t: t, lambda t: math.sqrt(1.0 + 4.0 * t * t), 0.0, 1.0, 20, 0.0)
    print(f"ParabolicWire20: exact={p_exact:.6f}, withDs={p_with:.6f}, omitDs={p_omit:.6f}, err={abs(p_with - p_exact):.6f}")

    ai_exact = 3.0 * math.pi + 4.0
    ai_with, ai_omit = line_integral_midpoint(lambda t: 1.0 + math.sin(t) + math.cos(t) ** 2, lambda t: 2.0, 0.0, math.pi, 20, 0.0)
    print(f"AISpatialCost20: exact={ai_exact:.6f}, withDs={ai_with:.6f}, omitDs={ai_omit:.6f}, err={abs(ai_with - ai_exact):.6f}")`,

  typescript: `// Thomas' Calculus 13e §16.1 — Line Integrals (Scalar Fields)
// Author: Kenan AY | Verified 6-decimal golden parity
function lineIntegralMidpoint(
  fieldFn: (t: number) => number,
  speedFn: (t: number) => number,
  tMin: number, tMax: number, n: number, biasC = 0
): [number, number] {
  const span = tMax - tMin, du = 1 / n;
  let withDs = 0, omitDs = 0;
  for (let i = 0; i < n; i += 1) {
    const u = (i + 0.5) * du;
    const tau = tMin + span * (u + (biasC * Math.sin(Math.PI * u)) / Math.PI);
    const dtauDu = span * (1 + biasC * Math.cos(Math.PI * u));
    const fval = fieldFn(tau);
    withDs += fval * speedFn(tau) * dtauDu * du;
    omitDs += fval * span * du;
  }
  return [withDs, omitDs];
}

const qExact = 2 * Math.PI + 16 / 3;
const qF = (t: number) => 2 + 8 * Math.cos(t) * Math.cos(t) * Math.sin(t);
const [qWith, qOmit] = lineIntegralMidpoint(qF, () => 2, 0, Math.PI / 2, 20, 0);
const [qWarped] = lineIntegralMidpoint(qF, () => 2, 0, Math.PI / 2, 20, 0.5);
console.log(\`QuarterCircle20: exact=\${qExact.toFixed(6)}, withDs=\${qWith.toFixed(6)}, warpedDs=\${qWarped.toFixed(6)}, omitDs=\${qOmit.toFixed(6)}\`);

const pExact = (5 * Math.sqrt(5) - 1) / 12;
const [pWith, pOmit] = lineIntegralMidpoint((t) => t, (t) => Math.sqrt(1 + 4 * t * t), 0, 1, 20, 0);
console.log(\`ParabolicWire20: exact=\${pExact.toFixed(6)}, withDs=\${pWith.toFixed(6)}, omitDs=\${pOmit.toFixed(6)}, err=\${Math.abs(pWith - pExact).toFixed(6)}\`);

const aiExact = 3 * Math.PI + 4;
const [aiWith, aiOmit] = lineIntegralMidpoint((t) => 1 + Math.sin(t) + Math.cos(t) ** 2, () => 2, 0, Math.PI, 20, 0);
console.log(\`AISpatialCost20: exact=\${aiExact.toFixed(6)}, withDs=\${aiWith.toFixed(6)}, omitDs=\${aiOmit.toFixed(6)}, err=\${Math.abs(aiWith - aiExact).toFixed(6)}\`);`,

  cpp: `// Thomas' Calculus 13e §16.1 — Line Integrals (Scalar Fields)
// Author: Kenan AY | Verified 6-decimal golden parity (g++ -O2 -std=c++17)
#include <cmath>
#include <iomanip>
#include <iostream>
#include <utility>

constexpr double PI = 3.14159265358979323846;

template <typename F, typename S>
std::pair<double, double> line_integral_midpoint(F field_fn, S speed_fn, double t_min, double t_max, int n, double bias_c) {
  double span = t_max - t_min, du = 1.0 / n, with_ds = 0.0, omit_ds = 0.0;
  for (int i = 0; i < n; ++i) {
    double u = (i + 0.5) * du;
    double tau = t_min + span * (u + bias_c * std::sin(PI * u) / PI);
    double dtau_du = span * (1.0 + bias_c * std::cos(PI * u));
    double fval = field_fn(tau);
    with_ds += fval * speed_fn(tau) * dtau_du * du;
    omit_ds += fval * span * du;
  }
  return {with_ds, omit_ds};
}

int main() {
  std::cout << std::fixed << std::setprecision(6);
  double q_exact = 2.0 * PI + 16.0 / 3.0;
  auto q_f = [](double t) { return 2.0 + 8.0 * std::cos(t) * std::cos(t) * std::sin(t); };
  auto [q_with, q_omit] = line_integral_midpoint(q_f, [](double) { return 2.0; }, 0.0, PI / 2.0, 20, 0.0);
  auto [q_warped, _u] = line_integral_midpoint(q_f, [](double) { return 2.0; }, 0.0, PI / 2.0, 20, 0.5);
  (void)_u;
  std::cout << "QuarterCircle20: exact=" << q_exact << ", withDs=" << q_with
            << ", warpedDs=" << q_warped << ", omitDs=" << q_omit << "\\n";

  double p_exact = (5.0 * std::sqrt(5.0) - 1.0) / 12.0;
  auto [p_with, p_omit] = line_integral_midpoint([](double t) { return t; },
      [](double t) { return std::sqrt(1.0 + 4.0 * t * t); }, 0.0, 1.0, 20, 0.0);
  std::cout << "ParabolicWire20: exact=" << p_exact << ", withDs=" << p_with
            << ", omitDs=" << p_omit << ", err=" << std::fabs(p_with - p_exact) << "\\n";

  double ai_exact = 3.0 * PI + 4.0;
  auto [ai_with, ai_omit] = line_integral_midpoint([](double t) { return 1.0 + std::sin(t) + std::cos(t) * std::cos(t); },
      [](double) { return 2.0; }, 0.0, PI, 20, 0.0);
  std::cout << "AISpatialCost20: exact=" << ai_exact << ", withDs=" << ai_with
            << ", omitDs=" << ai_omit << ", err=" << std::fabs(ai_with - ai_exact) << "\\n";
  return 0;
}`,

  rust: `// Thomas' Calculus 13e §16.1 — Line Integrals (Scalar Fields)
// Author: Kenan AY | Verified 6-decimal golden parity (rustc -O)
use std::f64::consts::PI;

fn line_integral_midpoint<F, S>(field_fn: F, speed_fn: S, t_min: f64, t_max: f64, n: usize, bias_c: f64) -> (f64, f64)
where
    F: Fn(f64) -> f64,
    S: Fn(f64) -> f64,
{
    let span = t_max - t_min;
    let du = 1.0 / (n as f64);
    let (mut with_ds, mut omit_ds) = (0.0, 0.0);
    for i in 0..n {
        let u = ((i as f64) + 0.5) * du;
        let tau = t_min + span * (u + bias_c * (PI * u).sin() / PI);
        let dtau_du = span * (1.0 + bias_c * (PI * u).cos());
        let fval = field_fn(tau);
        with_ds += fval * speed_fn(tau) * dtau_du * du;
        omit_ds += fval * span * du;
    }
    (with_ds, omit_ds)
}

fn main() {
    let q_exact = 2.0 * PI + 16.0 / 3.0;
    let q_f = |t: f64| 2.0 + 8.0 * t.cos() * t.cos() * t.sin();
    let (q_with, q_omit) = line_integral_midpoint(q_f, |_| 2.0, 0.0, PI / 2.0, 20, 0.0);
    let (q_warped, _) = line_integral_midpoint(q_f, |_| 2.0, 0.0, PI / 2.0, 20, 0.5);
    println!("QuarterCircle20: exact={:.6}, withDs={:.6}, warpedDs={:.6}, omitDs={:.6}", q_exact, q_with, q_warped, q_omit);

    let p_exact = (5.0 * 5.0_f64.sqrt() - 1.0) / 12.0;
    let (p_with, p_omit) = line_integral_midpoint(|t| t, |t| (1.0 + 4.0 * t * t).sqrt(), 0.0, 1.0, 20, 0.0);
    println!("ParabolicWire20: exact={:.6}, withDs={:.6}, omitDs={:.6}, err={:.6}", p_exact, p_with, p_omit, (p_with - p_exact).abs());

    let ai_exact = 3.0 * PI + 4.0;
    let (ai_with, ai_omit) = line_integral_midpoint(|t| 1.0 + t.sin() + t.cos() * t.cos(), |_| 2.0, 0.0, PI, 20, 0.0);
    println!("AISpatialCost20: exact={:.6}, withDs={:.6}, omitDs={:.6}, err={:.6}", ai_exact, ai_with, ai_omit, (ai_with - ai_exact).abs());
}`
};
