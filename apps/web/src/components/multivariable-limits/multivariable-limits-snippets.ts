export type MultivariableLimitSnippetLang =
  | 'python'
  | 'typescript'
  | 'cpp'
  | 'rust';

export const MULTIVARIABLE_LIMITS_SNIPPETS: Record<
  MultivariableLimitSnippetLang,
  string
> = {
  python: `# Author: Kenan AY
# Project: Thomas' Calculus 13e — Interactive Lab (Section 14.2 Limits and Continuity in Higher Dimensions)

import math

def parabolic_trap(x: float, y: float) -> float:
    return (2.0 * x * x * y) / (x ** 4 + y * y)

def radial_sinc(x: float, y: float) -> float:
    r2 = x * x + y * y
    return 1.0 if r2 < 1e-18 else math.sin(r2) / r2

if __name__ == "__main__":
    t = 0.50
    p_lin = parabolic_trap(t, t)
    p_par = parabolic_trap(t, t * t)
    s_lin = radial_sinc(t, t)
    s_par = radial_sinc(t, t * t)
    print(f"ParabolicTrap (t={t:.2f}): f(t,t)={p_lin:.6f} (lim=0.000000), f(t,t^2)={p_par:.6f} (lim=1.000000), exists=false")
    print(f"RadialSinc (t={t:.2f}): f(t,t)={s_lin:.6f} (lim=1.000000), f(t,t^2)={s_par:.6f} (lim=1.000000), exists=true")
`,
  typescript: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 14.2 Limits and Continuity in Higher Dimensions)

function parabolicTrap(x: number, y: number): number {
  return (2.0 * x * x * y) / (x * x * x * x + y * y);
}

function radialSinc(x: number, y: number): number {
  const r2 = x * x + y * y;
  return r2 < 1e-18 ? 1.0 : Math.sin(r2) / r2;
}

const t = 0.5;
const pLin = parabolicTrap(t, t);
const pPar = parabolicTrap(t, t * t);
const sLin = radialSinc(t, t);
const sPar = radialSinc(t, t * t);

console.log(\`ParabolicTrap (t=\${t.toFixed(2)}): f(t,t)=\${pLin.toFixed(6)} (lim=0.000000), f(t,t^2)=\${pPar.toFixed(6)} (lim=1.000000), exists=false\`);
console.log(\`RadialSinc (t=\${t.toFixed(2)}): f(t,t)=\${sLin.toFixed(6)} (lim=1.000000), f(t,t^2)=\${sPar.toFixed(6)} (lim=1.000000), exists=true\`);
`,
  cpp: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 14.2 Limits and Continuity in Higher Dimensions)

#include <cmath>
#include <iomanip>
#include <iostream>

double parabolic_trap(double x, double y) {
  return (2.0 * x * x * y) / (x * x * x * x + y * y);
}

double radial_sinc(double x, double y) {
  double r2 = x * x + y * y;
  return (r2 < 1e-18) ? 1.0 : (std::sin(r2) / r2);
}

int main() {
  const double t = 0.50;
  double p_lin = parabolic_trap(t, t);
  double p_par = parabolic_trap(t, t * t);
  double s_lin = radial_sinc(t, t);
  double s_par = radial_sinc(t, t * t);
  std::cout << std::fixed
            << "ParabolicTrap (t=" << std::setprecision(2) << t << "): "
            << std::setprecision(6) << "f(t,t)=" << p_lin
            << " (lim=0.000000), f(t,t^2)=" << p_par
            << " (lim=1.000000), exists=false\\n"
            << "RadialSinc (t=" << std::setprecision(2) << t << "): "
            << std::setprecision(6) << "f(t,t)=" << s_lin
            << " (lim=1.000000), f(t,t^2)=" << s_par
            << " (lim=1.000000), exists=true\\n";
  return 0;
}
`,
  rust: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 14.2 Limits and Continuity in Higher Dimensions)

fn parabolic_trap(x: f64, y: f64) -> f64 {
    (2.0 * x * x * y) / (x.powi(4) + y * y)
}

fn radial_sinc(x: f64, y: f64) -> f64 {
    let r2 = x * x + y * y;
    if r2 < 1e-18 {
        1.0
    } else {
        r2.sin() / r2
    }
}

fn main() {
    let t = 0.50_f64;
    let p_lin = parabolic_trap(t, t);
    let p_par = parabolic_trap(t, t * t);
    let s_lin = radial_sinc(t, t);
    let s_par = radial_sinc(t, t * t);
    println!(
        "ParabolicTrap (t={:.2}): f(t,t)={:.6} (lim=0.000000), f(t,t^2)={:.6} (lim=1.000000), exists=false",
        t, p_lin, p_par
    );
    println!(
        "RadialSinc (t={:.2}): f(t,t)={:.6} (lim=1.000000), f(t,t^2)={:.6} (lim=1.000000), exists=true",
        t, s_lin, s_par
    );
}
`
};

export const MULTIVARIABLE_LIMITS_GOLDEN_OUTPUT = `ParabolicTrap (t=0.50): f(t,t)=0.800000 (lim=0.000000), f(t,t^2)=1.000000 (lim=1.000000), exists=false
RadialSinc (t=0.50): f(t,t)=0.958851 (lim=1.000000), f(t,t^2)=0.983803 (lim=1.000000), exists=true`;
