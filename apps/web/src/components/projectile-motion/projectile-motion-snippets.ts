export type ProjectileSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const PROJECTILE_SNIPPETS: Record<ProjectileSnippetLang, string> = {
  python: `# Author: Kenan AY
# Project: Thomas' Calculus 13e — Interactive Lab (Section 13.2 Integrals of Vector Functions; Projectile Motion)

import math

DEG_TO_RAD = math.pi / 180.0

def eval_projectile(v0: float, angle_deg: float, z0: float, ay: float, g: float, t: float):
    rad = angle_deg * DEG_TO_RAD
    vx0 = v0 * math.cos(rad)
    vz0 = v0 * math.sin(rad)
    r = (vx0 * t, 0.5 * ay * t * t, z0 + vz0 * t - 0.5 * g * t * t)
    v = (vx0, ay * t, vz0 - g * t)
    speed = math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2])
    t_flight = (vz0 + math.sqrt(vz0 * vz0 + 2.0 * g * z0)) / g
    z_max = z0 + (vz0 * vz0) / (2.0 * g)
    horiz_range = vx0 * t_flight
    return r, v, speed, z_max, t_flight, horiz_range

if __name__ == "__main__":
    t_val = 1.00
    r1, _, s1, z1, tf1, rng1 = eval_projectile(20.0, 45.0, 0.0, 0.0, 9.8, t_val)
    r2, _, s2, z2, tf2, rng2 = eval_projectile(25.0, 30.0, 15.0, 0.0, 9.8, t_val)
    print(f"Ideal45 (t={t_val:.2f}): r=({r1[0]:.6f}, {r1[1]:.6f}, {r1[2]:.6f}), speed={s1:.6f}, zMax={z1:.6f}, tFlight={tf1:.6f}, range={rng1:.6f}")
    print(f"Cliff30 (t={t_val:.2f}): r=({r2[0]:.6f}, {r2[1]:.6f}, {r2[2]:.6f}), speed={s2:.6f}, zMax={z2:.6f}, tFlight={tf2:.6f}, range={rng2:.6f}")
`,
  typescript: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 13.2 Integrals of Vector Functions; Projectile Motion)

function evalProjectile(
  v0: number,
  angleDeg: number,
  z0: number,
  ay: number,
  g: number,
  t: number
) {
  const rad = (angleDeg * Math.PI) / 180.0;
  const vx0 = v0 * Math.cos(rad);
  const vz0 = v0 * Math.sin(rad);
  const rx = vx0 * t;
  const ry = 0.5 * ay * t * t;
  const rz = z0 + vz0 * t - 0.5 * g * t * t;
  const vx = vx0;
  const vy = ay * t;
  const vz = vz0 - g * t;
  const speed = Math.sqrt(vx * vx + vy * vy + vz * vz);
  const tFlight = (vz0 + Math.sqrt(vz0 * vz0 + 2.0 * g * z0)) / g;
  const zMax = z0 + (vz0 * vz0) / (2.0 * g);
  const range = vx0 * tFlight;
  return { rx, ry, rz, speed, zMax, tFlight, range };
}

const tVal = 1.0;
const p1 = evalProjectile(20.0, 45.0, 0.0, 0.0, 9.8, tVal);
const p2 = evalProjectile(25.0, 30.0, 15.0, 0.0, 9.8, tVal);

console.log(\`Ideal45 (t=\${tVal.toFixed(2)}): r=(\${p1.rx.toFixed(6)}, \${p1.ry.toFixed(6)}, \${p1.rz.toFixed(6)}), speed=\${p1.speed.toFixed(6)}, zMax=\${p1.zMax.toFixed(6)}, tFlight=\${p1.tFlight.toFixed(6)}, range=\${p1.range.toFixed(6)}\`);
console.log(\`Cliff30 (t=\${tVal.toFixed(2)}): r=(\${p2.rx.toFixed(6)}, \${p2.ry.toFixed(6)}, \${p2.rz.toFixed(6)}), speed=\${p2.speed.toFixed(6)}, zMax=\${p2.zMax.toFixed(6)}, tFlight=\${p2.tFlight.toFixed(6)}, range=\${p2.range.toFixed(6)}\`);
`,
  cpp: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 13.2 Integrals of Vector Functions; Projectile Motion)

#include <cmath>
#include <iomanip>
#include <iostream>

struct ProjectileOut {
  double rx, ry, rz, speed, z_max, t_flight, range;
};

ProjectileOut eval_projectile(double v0, double angle_deg, double z0, double ay, double g, double t) {
  const double pi = std::acos(-1.0);
  double rad = angle_deg * (pi / 180.0);
  double vx0 = v0 * std::cos(rad);
  double vz0 = v0 * std::sin(rad);
  double rx = vx0 * t;
  double ry = 0.5 * ay * t * t;
  double rz = z0 + vz0 * t - 0.5 * g * t * t;
  double vx = vx0;
  double vy = ay * t;
  double vz = vz0 - g * t;
  double speed = std::sqrt(vx * vx + vy * vy + vz * vz);
  double t_flight = (vz0 + std::sqrt(vz0 * vz0 + 2.0 * g * z0)) / g;
  double z_max = z0 + (vz0 * vz0) / (2.0 * g);
  double range = vx0 * t_flight;
  return {rx, ry, rz, speed, z_max, t_flight, range};
}

int main() {
  const double t = 1.00;
  auto p1 = eval_projectile(20.0, 45.0, 0.0, 0.0, 9.8, t);
  auto p2 = eval_projectile(25.0, 30.0, 15.0, 0.0, 9.8, t);

  std::cout << std::fixed << std::setprecision(2)
            << "Ideal45 (t=" << t << "): " << std::setprecision(6)
            << "r=(" << p1.rx << ", " << p1.ry << ", " << p1.rz << "), "
            << "speed=" << p1.speed << ", zMax=" << p1.z_max
            << ", tFlight=" << p1.t_flight << ", range=" << p1.range << "\\n"
            << std::setprecision(2)
            << "Cliff30 (t=" << t << "): " << std::setprecision(6)
            << "r=(" << p2.rx << ", " << p2.ry << ", " << p2.rz << "), "
            << "speed=" << p2.speed << ", zMax=" << p2.z_max
            << ", tFlight=" << p2.t_flight << ", range=" << p2.range << "\\n";
  return 0;
}
`,
  rust: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 13.2 Integrals of Vector Functions; Projectile Motion)

fn eval_projectile(v0: f64, angle_deg: f64, z0: f64, ay: f64, g: f64, t: f64) -> (f64, f64, f64, f64, f64, f64, f64) {
    let rad = angle_deg.to_radians();
    let vx0 = v0 * rad.cos();
    let vz0 = v0 * rad.sin();
    let rx = vx0 * t;
    let ry = 0.5 * ay * t * t;
    let rz = z0 + vz0 * t - 0.5 * g * t * t;
    let vx = vx0;
    let vy = ay * t;
    let vz = vz0 - g * t;
    let speed = (vx * vx + vy * vy + vz * vz).sqrt();
    let t_flight = (vz0 + (vz0 * vz0 + 2.0 * g * z0).sqrt()) / g;
    let z_max = z0 + (vz0 * vz0) / (2.0 * g);
    let range = vx0 * t_flight;
    (rx, ry, rz, speed, z_max, t_flight, range)
}

fn main() {
    let t = 1.00_f64;
    let (rx1, ry1, rz1, s1, z1, tf1, rng1) = eval_projectile(20.0, 45.0, 0.0, 0.0, 9.8, t);
    let (rx2, ry2, rz2, s2, z2, tf2, rng2) = eval_projectile(25.0, 30.0, 15.0, 0.0, 9.8, t);
    println!(
        "Ideal45 (t={:.2}): r=({:.6}, {:.6}, {:.6}), speed={:.6}, zMax={:.6}, tFlight={:.6}, range={:.6}",
        t, rx1, ry1, rz1, s1, z1, tf1, rng1
    );
    println!(
        "Cliff30 (t={:.2}): r=({:.6}, {:.6}, {:.6}), speed={:.6}, zMax={:.6}, tFlight={:.6}, range={:.6}",
        t, rx2, ry2, rz2, s2, z2, tf2, rng2
    );
}
`
};

export const PROJECTILE_GOLDEN_OUTPUT = `Ideal45 (t=1.00): r=(14.142136, 0.000000, 9.242136), speed=14.793720, zMax=10.204082, tFlight=2.886150, range=40.816327
Cliff30 (t=1.00): r=(21.650635, 0.000000, 22.600000), speed=21.818341, zMax=22.971939, tFlight=3.440724, range=74.493860`;
