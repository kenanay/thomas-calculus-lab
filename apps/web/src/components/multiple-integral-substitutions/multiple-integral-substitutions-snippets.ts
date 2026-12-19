export type MultiSubSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const MULTI_SUB_GOLDEN_OUTPUT = [
  'LinearParallelogram10: exact=2.000000, withJ=2.000000, omitJ=1.000000',
  'ParabolicWarp10: exact=2.666667, withJ=2.660000, omitJ=1.000000, err=0.006667',
  'AIRealNVPFlow10: exact=1.025808, withJ=1.025033, omitJ=0.580225, err=0.000775'
].join('\n');

export const MULTI_SUB_SNIPPETS: Record<MultiSubSnippetLang, string> = {
  python: `# Thomas' Calculus 13e §15.8 — Substitutions in Multiple Integrals
# Author: Kenan AY | Verified 6-decimal golden parity (Python 3)
import math


def integrate_sub(integrand_uv, abs_j_uv, u_min, u_max, v_min, v_max, n, use_j=True):
    du = (u_max - u_min) / n
    dv = (v_max - v_min) / n
    dudv = du * dv
    total = 0.0
    for i in range(n):
        u = u_min + (i + 0.5) * du
        for j in range(n):
            v = v_min + (j + 0.5) * dv
            weight = abs_j_uv(u, v) if use_j else 1.0
            total += integrand_uv(u, v) * weight * dudv
    return total


if __name__ == "__main__":
    p_exact = 2.0
    p_with = integrate_sub(lambda u, v: u, lambda u, v: 2.0, 0.0, 1.0, 0.0, 2.0, 10, True)
    p_omit = integrate_sub(lambda u, v: u, lambda u, v: 2.0, 0.0, 1.0, 0.0, 2.0, 10, False)
    print(f"LinearParallelogram10: exact={p_exact:.6f}, withJ={p_with:.6f}, omitJ={p_omit:.6f}")

    w_exact = 8.0 / 3.0
    w_with = integrate_sub(lambda u, v: 1.0, lambda u, v: 4.0 * (u * u + v * v), 0.0, 1.0, 0.0, 1.0, 10, True)
    w_omit = integrate_sub(lambda u, v: 1.0, lambda u, v: 4.0 * (u * u + v * v), 0.0, 1.0, 0.0, 1.0, 10, False)
    print(f"ParabolicWarp10: exact={w_exact:.6f}, withJ={w_with:.6f}, omitJ={w_omit:.6f}, err={abs(w_with - w_exact):.6f}")

    ai_exact = (math.e - 1.0) / 2.0 + 1.0 / 6.0
    ai_f = lambda u, v: (v * math.exp(u) + 0.5 * u * u) * math.exp(-u)
    ai_j = lambda u, v: math.exp(u)
    ai_with = integrate_sub(ai_f, ai_j, 0.0, 1.0, 0.0, 1.0, 10, True)
    ai_omit = integrate_sub(ai_f, ai_j, 0.0, 1.0, 0.0, 1.0, 10, False)
    print(f"AIRealNVPFlow10: exact={ai_exact:.6f}, withJ={ai_with:.6f}, omitJ={ai_omit:.6f}, err={abs(ai_with - ai_exact):.6f}")`,

  typescript: `// Thomas' Calculus 13e §15.8 — Substitutions in Multiple Integrals
// Author: Kenan AY | Verified 6-decimal golden parity
function integrateSub(
  f: (u: number, v: number) => number,
  absJ: (u: number, v: number) => number,
  uMin: number, uMax: number, vMin: number, vMax: number,
  n: number, useJ: boolean
): number {
  const du = (uMax - uMin) / n, dv = (vMax - vMin) / n, dudv = du * dv;
  let total = 0;
  for (let i = 0; i < n; i += 1) {
    const u = uMin + (i + 0.5) * du;
    for (let j = 0; j < n; j += 1) {
      const v = vMin + (j + 0.5) * dv;
      const weight = useJ ? absJ(u, v) : 1;
      total += f(u, v) * weight * dudv;
    }
  }
  return total;
}

const pWith = integrateSub((u) => u, () => 2, 0, 1, 0, 2, 10, true);
const pOmit = integrateSub((u) => u, () => 2, 0, 1, 0, 2, 10, false);
console.log(\`LinearParallelogram10: exact=\${(2).toFixed(6)}, withJ=\${pWith.toFixed(6)}, omitJ=\${pOmit.toFixed(6)}\`);

const wExact = 8 / 3;
const wWith = integrateSub(() => 1, (u, v) => 4 * (u * u + v * v), 0, 1, 0, 1, 10, true);
const wOmit = integrateSub(() => 1, (u, v) => 4 * (u * u + v * v), 0, 1, 0, 1, 10, false);
console.log(\`ParabolicWarp10: exact=\${wExact.toFixed(6)}, withJ=\${wWith.toFixed(6)}, omitJ=\${wOmit.toFixed(6)}, err=\${Math.abs(wWith - wExact).toFixed(6)}\`);

const aiExact = (Math.E - 1) / 2 + 1 / 6;
const aiF = (u: number, v: number) => (v * Math.exp(u) + 0.5 * u * u) * Math.exp(-u);
const aiJ = (u: number) => Math.exp(u);
const aiWith = integrateSub(aiF, aiJ, 0, 1, 0, 1, 10, true);
const aiOmit = integrateSub(aiF, aiJ, 0, 1, 0, 1, 10, false);
console.log(\`AIRealNVPFlow10: exact=\${aiExact.toFixed(6)}, withJ=\${aiWith.toFixed(6)}, omitJ=\${aiOmit.toFixed(6)}, err=\${Math.abs(aiWith - aiExact).toFixed(6)}\`);`,

  cpp: `// Thomas' Calculus 13e §15.8 — Substitutions in Multiple Integrals
// Author: Kenan AY | Verified 6-decimal golden parity (g++ -O2 -std=c++17)
#include <cmath>
#include <iomanip>
#include <iostream>

template <typename F, typename J>
double integrate_sub(F f, J abs_j, double u_min, double u_max, double v_min, double v_max, int n, bool use_j) {
  double du = (u_max - u_min) / n;
  double dv = (v_max - v_min) / n;
  double dudv = du * dv;
  double total = 0.0;
  for (int i = 0; i < n; ++i) {
    double u = u_min + (i + 0.5) * du;
    for (int j = 0; j < n; ++j) {
      double v = v_min + (j + 0.5) * dv;
      double weight = use_j ? abs_j(u, v) : 1.0;
      total += f(u, v) * weight * dudv;
    }
  }
  return total;
}

int main() {
  std::cout << std::fixed << std::setprecision(6);

  double p_exact = 2.0;
  double p_with = integrate_sub([](double u, double) { return u; }, [](double, double) { return 2.0; }, 0.0, 1.0, 0.0, 2.0, 10, true);
  double p_omit = integrate_sub([](double u, double) { return u; }, [](double, double) { return 2.0; }, 0.0, 1.0, 0.0, 2.0, 10, false);
  std::cout << "LinearParallelogram10: exact=" << p_exact << ", withJ=" << p_with << ", omitJ=" << p_omit << "\\n";

  double w_exact = 8.0 / 3.0;
  double w_with = integrate_sub([](double, double) { return 1.0; }, [](double u, double v) { return 4.0 * (u * u + v * v); }, 0.0, 1.0, 0.0, 1.0, 10, true);
  double w_omit = integrate_sub([](double, double) { return 1.0; }, [](double u, double v) { return 4.0 * (u * u + v * v); }, 0.0, 1.0, 0.0, 1.0, 10, false);
  std::cout << "ParabolicWarp10: exact=" << w_exact << ", withJ=" << w_with << ", omitJ=" << w_omit << ", err=" << std::fabs(w_with - w_exact) << "\\n";

  double ai_exact = (std::exp(1.0) - 1.0) / 2.0 + 1.0 / 6.0;
  auto ai_f = [](double u, double v) { return (v * std::exp(u) + 0.5 * u * u) * std::exp(-u); };
  auto ai_j = [](double u, double) { return std::exp(u); };
  double ai_with = integrate_sub(ai_f, ai_j, 0.0, 1.0, 0.0, 1.0, 10, true);
  double ai_omit = integrate_sub(ai_f, ai_j, 0.0, 1.0, 0.0, 1.0, 10, false);
  std::cout << "AIRealNVPFlow10: exact=" << ai_exact << ", withJ=" << ai_with << ", omitJ=" << ai_omit << ", err=" << std::fabs(ai_with - ai_exact) << "\\n";
  return 0;
}`,

  rust: `// Thomas' Calculus 13e §15.8 — Substitutions in Multiple Integrals
// Author: Kenan AY | Verified 6-decimal golden parity (rustc -O)
fn integrate_sub<F, J>(
    f: F, abs_j: J, u_min: f64, u_max: f64, v_min: f64, v_max: f64, n: usize, use_j: bool,
) -> f64
where
    F: Fn(f64, f64) -> f64,
    J: Fn(f64, f64) -> f64,
{
    let du = (u_max - u_min) / (n as f64);
    let dv = (v_max - v_min) / (n as f64);
    let dudv = du * dv;
    let mut total = 0.0;
    for i in 0..n {
        let u = u_min + ((i as f64) + 0.5) * du;
        for j in 0..n {
            let v = v_min + ((j as f64) + 0.5) * dv;
            let weight = if use_j { abs_j(u, v) } else { 1.0 };
            total += f(u, v) * weight * dudv;
        }
    }
    total
}

fn main() {
    let p_exact = 2.0;
    let p_with = integrate_sub(|u, _| u, |_, _| 2.0, 0.0, 1.0, 0.0, 2.0, 10, true);
    let p_omit = integrate_sub(|u, _| u, |_, _| 2.0, 0.0, 1.0, 0.0, 2.0, 10, false);
    println!("LinearParallelogram10: exact={:.6}, withJ={:.6}, omitJ={:.6}", p_exact, p_with, p_omit);

    let w_exact = 8.0 / 3.0;
    let w_with = integrate_sub(|_, _| 1.0, |u, v| 4.0 * (u * u + v * v), 0.0, 1.0, 0.0, 1.0, 10, true);
    let w_omit = integrate_sub(|_, _| 1.0, |u, v| 4.0 * (u * u + v * v), 0.0, 1.0, 0.0, 1.0, 10, false);
    println!("ParabolicWarp10: exact={:.6}, withJ={:.6}, omitJ={:.6}, err={:.6}", w_exact, w_with, w_omit, (w_with - w_exact).abs());

    let ai_exact = (1.0_f64.exp() - 1.0) / 2.0 + 1.0 / 6.0;
    let ai_f = |u: f64, v: f64| (v * u.exp() + 0.5 * u * u) * (-u).exp();
    let ai_j = |u: f64, _: f64| u.exp();
    let ai_with = integrate_sub(ai_f, ai_j, 0.0, 1.0, 0.0, 1.0, 10, true);
    let ai_omit = integrate_sub(ai_f, ai_j, 0.0, 1.0, 0.0, 1.0, 10, false);
    println!("AIRealNVPFlow10: exact={:.6}, withJ={:.6}, omitJ={:.6}, err={:.6}", ai_exact, ai_with, ai_omit, (ai_with - ai_exact).abs());
}`
};
