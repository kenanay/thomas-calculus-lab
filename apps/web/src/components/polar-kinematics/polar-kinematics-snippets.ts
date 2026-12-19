export type PolarKinematicsSnippetLang =
  | 'python'
  | 'typescript'
  | 'cpp'
  | 'rust';

export const POLAR_KINEMATICS_SNIPPETS: Record<
  PolarKinematicsSnippetLang,
  string
> = {
  python: `# Author: Kenan AY
# Project: Thomas' Calculus 13e — Interactive Lab (Section 13.6 Velocity and Acceleration in Polar Coordinates)

import math
from typing import Tuple

def analyze_polar(
    r: float, r_dot: float, r_ddot: float, th_dot: float, th_ddot: float
) -> Tuple[float, float, float, float, float]:
    v_r = r_dot
    v_th = r * th_dot
    speed = math.hypot(v_r, v_th)
    a_r = r_ddot - r * (th_dot ** 2)
    a_th = r * th_ddot + 2.0 * r_dot * th_dot
    a_norm = math.hypot(a_r, a_th)
    da_dt = 0.5 * (r ** 2) * th_dot
    return speed, a_r, a_th, a_norm, da_dt

if __name__ == "__main__":
    t = 1.00
    s1, ar1, ath1, an1, da1 = analyze_polar(1.0 + 2.0 * t, 2.0, 0.0, 1.0, 0.0)
    eh = math.exp(0.5 * t)
    s2, ar2, ath2, an2, da2 = analyze_polar(2.0 * eh, eh, 0.5 * eh, 1.0, 0.0)
    print(f"Archimedean (t={t:.2f}): speed={s1:.6f}, a_r={ar1:.6f}, a_theta={ath1:.6f}, |a|={an1:.6f}, dA/dt={da1:.6f}")
    print(f"LogSpiral (t={t:.2f}): speed={s2:.6f}, a_r={ar2:.6f}, a_theta={ath2:.6f}, |a|={an2:.6f}, dA/dt={da2:.6f}")
`,
  typescript: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 13.6 Velocity and Acceleration in Polar Coordinates)

function analyzePolar(
  r: number,
  rDot: number,
  rDoubleDot: number,
  thetaDot: number,
  thetaDoubleDot: number
) {
  const vR = rDot;
  const vTheta = r * thetaDot;
  const speed = Math.hypot(vR, vTheta);
  const aR = rDoubleDot - r * thetaDot * thetaDot;
  const aTheta = r * thetaDoubleDot + 2.0 * rDot * thetaDot;
  const aNorm = Math.hypot(aR, aTheta);
  const daDt = 0.5 * r * r * thetaDot;
  return { speed, aR, aTheta, aNorm, daDt };
}

const t = 1.0;
const m1 = analyzePolar(1.0 + 2.0 * t, 2.0, 0.0, 1.0, 0.0);
const eh = Math.exp(0.5 * t);
const m2 = analyzePolar(2.0 * eh, eh, 0.5 * eh, 1.0, 0.0);

console.log(\`Archimedean (t=\${t.toFixed(2)}): speed=\${m1.speed.toFixed(6)}, a_r=\${m1.aR.toFixed(6)}, a_theta=\${m1.aTheta.toFixed(6)}, |a|=\${m1.aNorm.toFixed(6)}, dA/dt=\${m1.daDt.toFixed(6)}\`);
console.log(\`LogSpiral (t=\${t.toFixed(2)}): speed=\${m2.speed.toFixed(6)}, a_r=\${m2.aR.toFixed(6)}, a_theta=\${m2.aTheta.toFixed(6)}, |a|=\${m2.aNorm.toFixed(6)}, dA/dt=\${m2.daDt.toFixed(6)}\`);
`,
  cpp: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 13.6 Velocity and Acceleration in Polar Coordinates)

#include <cmath>
#include <iomanip>
#include <iostream>

struct PolarMetrics {
  double speed, a_r, a_th, a_norm, da_dt;
};

PolarMetrics analyze_polar(double r, double r_dot, double r_ddot, double th_dot, double th_ddot) {
  double v_r = r_dot;
  double v_th = r * th_dot;
  double speed = std::hypot(v_r, v_th);
  double a_r = r_ddot - r * th_dot * th_dot;
  double a_th = r * th_ddot + 2.0 * r_dot * th_dot;
  double a_norm = std::hypot(a_r, a_th);
  double da_dt = 0.5 * r * r * th_dot;
  return {speed, a_r, a_th, a_norm, da_dt};
}

int main() {
  const double t = 1.00;
  auto m1 = analyze_polar(1.0 + 2.0 * t, 2.0, 0.0, 1.0, 0.0);
  double eh = std::exp(0.5 * t);
  auto m2 = analyze_polar(2.0 * eh, eh, 0.5 * eh, 1.0, 0.0);

  std::cout << std::fixed << std::setprecision(2)
            << "Archimedean (t=" << t << "): " << std::setprecision(6)
            << "speed=" << m1.speed << ", a_r=" << m1.a_r << ", a_theta=" << m1.a_th
            << ", |a|=" << m1.a_norm << ", dA/dt=" << m1.da_dt << "\\n"
            << std::setprecision(2)
            << "LogSpiral (t=" << t << "): " << std::setprecision(6)
            << "speed=" << m2.speed << ", a_r=" << m2.a_r << ", a_theta=" << m2.a_th
            << ", |a|=" << m2.a_norm << ", dA/dt=" << m2.da_dt << "\\n";
  return 0;
}
`,
  rust: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 13.6 Velocity and Acceleration in Polar Coordinates)

fn analyze_polar(
    r: f64,
    r_dot: f64,
    r_ddot: f64,
    th_dot: f64,
    th_ddot: f64,
) -> (f64, f64, f64, f64, f64) {
    let v_r = r_dot;
    let v_th = r * th_dot;
    let speed = v_r.hypot(v_th);
    let a_r = r_ddot - r * th_dot * th_dot;
    let a_th = r * th_ddot + 2.0 * r_dot * th_dot;
    let a_norm = a_r.hypot(a_th);
    let da_dt = 0.5 * r * r * th_dot;
    (speed, a_r, a_th, a_norm, da_dt)
}

fn main() {
    let t = 1.00_f64;
    let (s1, ar1, ath1, an1, da1) = analyze_polar(1.0 + 2.0 * t, 2.0, 0.0, 1.0, 0.0);
    let eh = (0.5 * t).exp();
    let (s2, ar2, ath2, an2, da2) = analyze_polar(2.0 * eh, eh, 0.5 * eh, 1.0, 0.0);
    println!(
        "Archimedean (t={:.2}): speed={:.6}, a_r={:.6}, a_theta={:.6}, |a|={:.6}, dA/dt={:.6}",
        t, s1, ar1, ath1, an1, da1
    );
    println!(
        "LogSpiral (t={:.2}): speed={:.6}, a_r={:.6}, a_theta={:.6}, |a|={:.6}, dA/dt={:.6}",
        t, s2, ar2, ath2, an2, da2
    );
}
`
};

export const POLAR_KINEMATICS_GOLDEN_OUTPUT = `Archimedean (t=1.00): speed=3.605551, a_r=-3.000000, a_theta=4.000000, |a|=5.000000, dA/dt=4.500000
LogSpiral (t=1.00): speed=3.686653, a_r=-2.473082, a_theta=3.297443, |a|=4.121803, dA/dt=5.436564`;
