export type PathIndSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const PATH_IND_GOLDEN_OUTPUT = [
  'PolyPotential20: exact=12.000000, W1=11.995000, W2=11.994165, diff=0.000835',
  'NonConservative20: W1=2.000000, W2=0.001250, loopDiff=1.998750',
  'AIEnergyLandscape20: exact=-4.000000, W1=-3.995000, W2=-3.995415, diff=0.000415'
].join('\n');

export const PATH_IND_SNIPPETS: Record<PathIndSnippetLang, string> = {
  python: `# Thomas' Calculus 13e §16.3 — Path Independence, Conservative Fields & Potentials
# Author: Kenan AY | Verified 6-decimal golden parity (Python 3)
def integrate_bowed_work(field_fn, bend_b, n):
    dt = 1.0 / n
    total = 0.0
    for i in range(n):
        t = (i + 0.5) * dt
        q = t * (1.0 - t)
        dq = 1.0 - 2.0 * t
        x, y = 2.0 * t - bend_b * q, 2.0 * t + bend_b * q
        dx, dy = 2.0 - bend_b * dq, 2.0 + bend_b * dq
        fx, fy = field_fn(x, y)
        total += (fx * dx + fy * dy) * dt
    return total


if __name__ == "__main__":
    poly_f = lambda x, y: (2.0 * x * y + 1.0, x * x + y)
    p1 = integrate_bowed_work(poly_f, 0.0, 20)
    p2 = integrate_bowed_work(poly_f, 1.0, 20)
    print(f"PolyPotential20: exact=12.000000, W1={p1:.6f}, W2={p2:.6f}, diff={p1 - p2:.6f}")

    nonc_f = lambda x, y: (-y, 2.0 * x)
    n1 = integrate_bowed_work(nonc_f, 0.0, 20)
    n2 = integrate_bowed_work(nonc_f, 1.0, 20)
    print(f"NonConservative20: W1={n1:.6f}, W2={n2:.6f}, loopDiff={n1 - n2:.6f}")

    ebm_f = lambda x, y: (-(x - 1.0) - 0.5 * x * y * y, -(y - 1.0) - 0.5 * x * x * y)
    e1 = integrate_bowed_work(ebm_f, 0.0, 20)
    e2 = integrate_bowed_work(ebm_f, 1.0, 20)
    print(f"AIEnergyLandscape20: exact=-4.000000, W1={e1:.6f}, W2={e2:.6f}, diff={e1 - e2:.6f}")`,

  typescript: `// Thomas' Calculus 13e §16.3 — Path Independence, Conservative Fields & Potentials
// Author: Kenan AY | Verified 6-decimal golden parity
function integrateBowedWork(
  fieldFn: (x: number, y: number) => [number, number],
  bendB: number, n: number
): number {
  const dt = 1 / n;
  let total = 0;
  for (let i = 0; i < n; i += 1) {
    const t = (i + 0.5) * dt, q = t * (1 - t), dq = 1 - 2 * t;
    const x = 2 * t - bendB * q, y = 2 * t + bendB * q;
    const dx = 2 - bendB * dq, dy = 2 + bendB * dq;
    const [fx, fy] = fieldFn(x, y);
    total += (fx * dx + fy * dy) * dt;
  }
  return total;
}

const polyF = (x: number, y: number): [number, number] => [2 * x * y + 1, x * x + y];
const p1 = integrateBowedWork(polyF, 0, 20), p2 = integrateBowedWork(polyF, 1, 20);
console.log(\`PolyPotential20: exact=12.000000, W1=\${p1.toFixed(6)}, W2=\${p2.toFixed(6)}, diff=\${(p1 - p2).toFixed(6)}\`);

const noncF = (x: number, y: number): [number, number] => [-y, 2 * x];
const n1 = integrateBowedWork(noncF, 0, 20), n2 = integrateBowedWork(noncF, 1, 20);
console.log(\`NonConservative20: W1=\${n1.toFixed(6)}, W2=\${n2.toFixed(6)}, loopDiff=\${(n1 - n2).toFixed(6)}\`);

const ebmF = (x: number, y: number): [number, number] => [-(x - 1) - 0.5 * x * y * y, -(y - 1) - 0.5 * x * x * y];
const e1 = integrateBowedWork(ebmF, 0, 20), e2 = integrateBowedWork(ebmF, 1, 20);
console.log(\`AIEnergyLandscape20: exact=-4.000000, W1=\${e1.toFixed(6)}, W2=\${e2.toFixed(6)}, diff=\${(e1 - e2).toFixed(6)}\`);`,

  cpp: `// Thomas' Calculus 13e §16.3 — Path Independence, Conservative Fields & Potentials
// Author: Kenan AY | Verified 6-decimal golden parity (g++ -O2 -std=c++17)
#include <iomanip>
#include <iostream>
#include <utility>

template <typename F>
double integrate_bowed_work(F field_fn, double bend_b, int n) {
  double dt = 1.0 / n, total = 0.0;
  for (int i = 0; i < n; ++i) {
    double t = (i + 0.5) * dt, q = t * (1.0 - t), dq = 1.0 - 2.0 * t;
    double x = 2.0 * t - bend_b * q, y = 2.0 * t + bend_b * q;
    double dx = 2.0 - bend_b * dq, dy = 2.0 + bend_b * dq;
    auto [fx, fy] = field_fn(x, y);
    total += (fx * dx + fy * dy) * dt;
  }
  return total;
}

int main() {
  std::cout << std::fixed << std::setprecision(6);
  auto poly_f = [](double x, double y) { return std::make_pair(2.0 * x * y + 1.0, x * x + y); };
  double p1 = integrate_bowed_work(poly_f, 0.0, 20), p2 = integrate_bowed_work(poly_f, 1.0, 20);
  std::cout << "PolyPotential20: exact=12.000000, W1=" << p1 << ", W2=" << p2 << ", diff=" << (p1 - p2) << "\\n";

  auto nonc_f = [](double x, double y) { return std::make_pair(-y, 2.0 * x); };
  double n1 = integrate_bowed_work(nonc_f, 0.0, 20), n2 = integrate_bowed_work(nonc_f, 1.0, 20);
  std::cout << "NonConservative20: W1=" << n1 << ", W2=" << n2 << ", loopDiff=" << (n1 - n2) << "\\n";

  auto ebm_f = [](double x, double y) { return std::make_pair(-(x - 1.0) - 0.5 * x * y * y, -(y - 1.0) - 0.5 * x * x * y); };
  double e1 = integrate_bowed_work(ebm_f, 0.0, 20), e2 = integrate_bowed_work(ebm_f, 1.0, 20);
  std::cout << "AIEnergyLandscape20: exact=-4.000000, W1=" << e1 << ", W2=" << e2 << ", diff=" << (e1 - e2) << "\\n";
  return 0;
}`,

  rust: `// Thomas' Calculus 13e §16.3 — Path Independence, Conservative Fields & Potentials
// Author: Kenan AY | Verified 6-decimal golden parity (rustc -O)
fn integrate_bowed_work<F>(field_fn: F, bend_b: f64, n: usize) -> f64
where
    F: Fn(f64, f64) -> (f64, f64),
{
    let dt = 1.0 / (n as f64);
    let mut total = 0.0;
    for i in 0..n {
        let t = ((i as f64) + 0.5) * dt;
        let (q, dq) = (t * (1.0 - t), 1.0 - 2.0 * t);
        let (x, y) = (2.0 * t - bend_b * q, 2.0 * t + bend_b * q);
        let (dx, dy) = (2.0 - bend_b * dq, 2.0 + bend_b * dq);
        let (fx, fy) = field_fn(x, y);
        total += (fx * dx + fy * dy) * dt;
    }
    total
}

fn main() {
    let poly_f = |x: f64, y: f64| (2.0 * x * y + 1.0, x * x + y);
    let (p1, p2) = (integrate_bowed_work(poly_f, 0.0, 20), integrate_bowed_work(poly_f, 1.0, 20));
    println!("PolyPotential20: exact=12.000000, W1={:.6}, W2={:.6}, diff={:.6}", p1, p2, p1 - p2);

    let nonc_f = |x: f64, y: f64| (-y, 2.0 * x);
    let (n1, n2) = (integrate_bowed_work(nonc_f, 0.0, 20), integrate_bowed_work(nonc_f, 1.0, 20));
    println!("NonConservative20: W1={:.6}, W2={:.6}, loopDiff={:.6}", n1, n2, n1 - n2);

    let ebm_f = |x: f64, y: f64| (-(x - 1.0) - 0.5 * x * y * y, -(y - 1.0) - 0.5 * x * x * y);
    let (e1, e2) = (integrate_bowed_work(ebm_f, 0.0, 20), integrate_bowed_work(ebm_f, 1.0, 20));
    println!("AIEnergyLandscape20: exact=-4.000000, W1={:.6}, W2={:.6}, diff={:.6}", e1, e2, e1 - e2);
}`
};
