export type SpaceCoordinatesSnippetLanguage =
  | 'python'
  | 'typescript'
  | 'cpp'
  | 'rust';

export const SPACE_COORDINATES_EXPECTED_OUTPUT = [
  'SpaceDistance (z=2.00): |P1P2|=5.385165, d_xy=4.472136, d_zAxis=3.605551, mid=(0.000000, 2.000000, 3.500000)',
  'SphereSlice (z=2.00): |CQ|=1.802776, r_slice=2.291288, a=2.291288'
].join('\n');

export const SPACE_COORDINATES_SNIPPETS: Record<
  SpaceCoordinatesSnippetLanguage,
  string
> = {
  python: `# Developer: Kenan AY | Thomas' Calculus 13e §12.1 Three-Dimensional Coordinate Systems
import math

def solve_space_distance(p1: tuple[float, float, float], p2: tuple[float, float, float]):
    dx, dy, dz = p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]
    d3d = math.hypot(dx, dy, dz)
    dxy = math.hypot(dx, dy)
    dz_axis = math.hypot(p2[0], p2[1])
    mid = (0.5 * (p1[0] + p2[0]), 0.5 * (p1[1] + p2[1]), 0.5 * (p1[2] + p2[2]))
    return d3d, dxy, dz_axis, mid

def solve_sphere_slice(center: tuple[float, float, float], a: float, q: tuple[float, float, float]):
    dx, dy, dz = q[0] - center[0], q[1] - center[1], q[2] - center[2]
    dist_cq = math.hypot(dx, dy, dz)
    r_slice = math.sqrt(max(0.0, a * a - dz * dz))
    return dist_cq, r_slice, a

d3d, dxy, dz_ax, mid = solve_space_distance((2.0, 1.0, 5.0), (-2.0, 3.0, 2.0))
cq, r_sl, a_val = solve_sphere_slice((-1.5, 0.0, 2.0), math.sqrt(21.0) / 2.0, (0.0, 1.0, 2.0))

print(f"SpaceDistance (z=2.00): |P1P2|={d3d:.6f}, d_xy={dxy:.6f}, d_zAxis={dz_ax:.6f}, mid=({mid[0]:.6f}, {mid[1]:.6f}, {mid[2]:.6f})")
print(f"SphereSlice (z=2.00): |CQ|={cq:.6f}, r_slice={r_sl:.6f}, a={a_val:.6f}")`,

  typescript: `// Developer: Kenan AY | Thomas' Calculus 13e §12.1 Three-Dimensional Coordinate Systems
import { evaluateSpaceCoordinateLab } from '@calculus/math-core';

const box = evaluateSpaceCoordinateLab({ modelId: 'space-distance-box', z: 2.0 });
const sph = evaluateSpaceCoordinateLab({ modelId: 'completed-square-sphere', z: 2.0 });

console.log(
  \`SpaceDistance (z=2.00): |P1P2|=\${box.distance3D.toFixed(6)}, d_xy=\${box.planarDistanceXY.toFixed(6)}, d_zAxis=\${box.zAxisDistance.toFixed(6)}, mid=(\${box.midpoint.x.toFixed(6)}, \${box.midpoint.y.toFixed(6)}, \${box.midpoint.z.toFixed(6)})\`
);
console.log(
  \`SphereSlice (z=2.00): |CQ|=\${sph.distance3D.toFixed(6)}, r_slice=\${sph.sliceRadius.toFixed(6)}, a=\${sph.sphereRadiusA.toFixed(6)}\`
);`,

  cpp: `// Developer: Kenan AY | Thomas' Calculus 13e §12.1 Three-Dimensional Coordinate Systems
#include <cmath>
#include <cstdio>

int main() {
  double p1x = 2.0, p1y = 1.0, p1z = 5.0;
  double p2x = -2.0, p2y = 3.0, p2z = 2.0;
  double dx = p2x - p1x, dy = p2y - p1y, dz = p2z - p1z;
  double d3d = std::sqrt(dx * dx + dy * dy + dz * dz);
  double dxy = std::hypot(dx, dy);
  double dz_ax = std::hypot(p2x, p2y);
  double mx = 0.5 * (p1x + p2x), my = 0.5 * (p1y + p2y), mz = 0.5 * (p1z + p2z);

  double cx = -1.5, cy = 0.0, cz = 2.0;
  double a = std::sqrt(21.0) / 2.0;
  double qx = 0.0, qy = 1.0, qz = 2.0;
  double sdx = qx - cx, sdy = qy - cy, sdz = qz - cz;
  double cq = std::sqrt(sdx * sdx + sdy * sdy + sdz * sdz);
  double r_sl = std::sqrt(std::fmax(0.0, a * a - sdz * sdz));

  std::printf("SpaceDistance (z=2.00): |P1P2|=%.6f, d_xy=%.6f, d_zAxis=%.6f, mid=(%.6f, %.6f, %.6f)\\n",
              d3d, dxy, dz_ax, mx, my, mz);
  std::printf("SphereSlice (z=2.00): |CQ|=%.6f, r_slice=%.6f, a=%.6f\\n",
              cq, r_sl, a);
  return 0;
}`,

  rust: `// Developer: Kenan AY | Thomas' Calculus 13e §12.1 Three-Dimensional Coordinate Systems
fn main() {
    let (p1x, p1y, p1z) = (2.0_f64, 1.0_f64, 5.0_f64);
    let (p2x, p2y, p2z) = (-2.0_f64, 3.0_f64, 2.0_f64);
    let (dx, dy, dz) = (p2x - p1x, p2y - p1y, p2z - p1z);
    let d3d = (dx * dx + dy * dy + dz * dz).sqrt();
    let dxy = dx.hypot(dy);
    let dz_ax = p2x.hypot(p2y);
    let (mx, my, mz) = (0.5 * (p1x + p2x), 0.5 * (p1y + p2y), 0.5 * (p1z + p2z));

    let (cx, cy, cz) = (-1.5_f64, 0.0_f64, 2.0_f64);
    let a = 21.0_f64.sqrt() / 2.0;
    let (qx, qy, qz) = (0.0_f64, 1.0_f64, 2.0_f64);
    let (sdx, sdy, sdz) = (qx - cx, qy - cy, qz - cz);
    let cq = (sdx * sdx + sdy * sdy + sdz * sdz).sqrt();
    let r_sl = (a * a - sdz * sdz).max(0.0).sqrt();

    println!(
        "SpaceDistance (z=2.00): |P1P2|={:.6}, d_xy={:.6}, d_zAxis={:.6}, mid=({:.6}, {:.6}, {:.6})",
        d3d, dxy, dz_ax, mx, my, mz
    );
    println!(
        "SphereSlice (z=2.00): |CQ|={:.6}, r_slice={:.6}, a={:.6}",
        cq, r_sl, a
    );
}`
};
