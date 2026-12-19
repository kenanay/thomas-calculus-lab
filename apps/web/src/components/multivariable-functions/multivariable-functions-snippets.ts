export type MultivariableSnippetLang =
  | 'python'
  | 'typescript'
  | 'cpp'
  | 'rust';

export const MULTIVARIABLE_FUNCTIONS_SNIPPETS: Record<
  MultivariableSnippetLang,
  string
> = {
  python: `# Author: Kenan AY
# Project: Thomas' Calculus 13e — Interactive Lab (Section 14.1 Functions of Several Variables)

import math

def eval_paraboloid(x: float, y: float):
    r = math.hypot(x, y)
    z = 100.0 - x * x - y * y
    level_r = math.sqrt(max(0.0, 100.0 - z))
    return z, r, level_r, True

def eval_log_exterior(x: float, y: float):
    r_sq = x * x + y * y
    r = math.sqrt(r_sq)
    arg = r_sq - 4.0
    in_dom = arg > 1e-9
    z = math.log(arg) if in_dom else float("nan")
    margin = r - 2.0
    return z, r, margin, in_dom

if __name__ == "__main__":
    z1, r1, lr1, ok1 = eval_paraboloid(3.0, 4.0)
    z2, r2, m2, ok2 = eval_log_exterior(3.0, 0.0)
    print(f"Paraboloid (3.00, 4.00): z={z1:.6f}, r={r1:.6f}, level_r={lr1:.6f}, in_domain={str(ok1).lower()}")
    print(f"LogExterior (3.00, 0.00): z={z2:.6f}, r={r2:.6f}, margin={m2:.6f}, in_domain={str(ok2).lower()}")
`,
  typescript: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 14.1 Functions of Several Variables)

function evalParaboloid(x: number, y: number) {
  const r = Math.hypot(x, y);
  const z = 100.0 - x * x - y * y;
  const levelR = Math.sqrt(Math.max(0.0, 100.0 - z));
  return { z, r, levelR, inDomain: true };
}

function evalLogExterior(x: number, y: number) {
  const rSq = x * x + y * y;
  const r = Math.sqrt(rSq);
  const arg = rSq - 4.0;
  const inDomain = arg > 1e-9;
  const z = inDomain ? Math.log(arg) : Number.NaN;
  const margin = r - 2.0;
  return { z, r, margin, inDomain };
}

const m1 = evalParaboloid(3.0, 4.0);
const m2 = evalLogExterior(3.0, 0.0);

console.log(\`Paraboloid (3.00, 4.00): z=\${m1.z.toFixed(6)}, r=\${m1.r.toFixed(6)}, level_r=\${m1.levelR.toFixed(6)}, in_domain=\${m1.inDomain}\`);
console.log(\`LogExterior (3.00, 0.00): z=\${m2.z.toFixed(6)}, r=\${m2.r.toFixed(6)}, margin=\${m2.margin.toFixed(6)}, in_domain=\${m2.inDomain}\`);
`,
  cpp: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 14.1 Functions of Several Variables)

#include <cmath>
#include <iomanip>
#include <iostream>

struct SurfaceEval {
  double z, r, aux;
  bool in_domain;
};

SurfaceEval eval_paraboloid(double x, double y) {
  double r = std::hypot(x, y);
  double z = 100.0 - x * x - y * y;
  double level_r = std::sqrt(std::max(0.0, 100.0 - z));
  return {z, r, level_r, true};
}

SurfaceEval eval_log_exterior(double x, double y) {
  double r_sq = x * x + y * y;
  double r = std::sqrt(r_sq);
  double arg = r_sq - 4.0;
  bool in_dom = arg > 1e-9;
  double z = in_dom ? std::log(arg) : NAN;
  return {z, r, r - 2.0, in_dom};
}

int main() {
  auto m1 = eval_paraboloid(3.0, 4.0);
  auto m2 = eval_log_exterior(3.0, 0.0);
  std::cout << std::fixed << std::setprecision(6)
            << "Paraboloid (3.00, 4.00): z=" << m1.z << ", r=" << m1.r
            << ", level_r=" << m1.aux << ", in_domain=" << (m1.in_domain ? "true" : "false") << "\\n"
            << "LogExterior (3.00, 0.00): z=" << m2.z << ", r=" << m2.r
            << ", margin=" << m2.aux << ", in_domain=" << (m2.in_domain ? "true" : "false") << "\\n";
  return 0;
}
`,
  rust: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 14.1 Functions of Several Variables)

fn eval_paraboloid(x: f64, y: f64) -> (f64, f64, f64, bool) {
    let r = x.hypot(y);
    let z = 100.0 - x * x - y * y;
    let level_r = (100.0 - z).max(0.0).sqrt();
    (z, r, level_r, true)
}

fn eval_log_exterior(x: f64, y: f64) -> (f64, f64, f64, bool) {
    let r_sq = x * x + y * y;
    let r = r_sq.sqrt();
    let arg = r_sq - 4.0;
    let in_dom = arg > 1e-9;
    let z = if in_dom { arg.ln() } else { f64::NAN };
    (z, r, r - 2.0, in_dom)
}

fn main() {
    let (z1, r1, lr1, ok1) = eval_paraboloid(3.0, 4.0);
    let (z2, r2, m2, ok2) = eval_log_exterior(3.0, 0.0);
    println!(
        "Paraboloid (3.00, 4.00): z={:.6}, r={:.6}, level_r={:.6}, in_domain={}",
        z1, r1, lr1, ok1
    );
    println!(
        "LogExterior (3.00, 0.00): z={:.6}, r={:.6}, margin={:.6}, in_domain={}",
        z2, r2, m2, ok2
    );
}
`
};

export const MULTIVARIABLE_FUNCTIONS_GOLDEN_OUTPUT = `Paraboloid (3.00, 4.00): z=75.000000, r=5.000000, level_r=5.000000, in_domain=true
LogExterior (3.00, 0.00): z=1.609438, r=3.000000, margin=1.000000, in_domain=true`;
