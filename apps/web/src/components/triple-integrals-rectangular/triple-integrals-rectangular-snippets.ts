export type TripleRectSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const TRIPLE_RECT_GOLDEN_OUTPUT = `Tetrahedron6: exact=1.333333, vox6=1.296296, occ=35, err=0.037037
BoxQuadratic8: exact=32.000000, vox8=31.875000, occ=512, err=0.125000
OccupancyDome16: exact=0.523599, vox16=0.526611, occ=2157, err=0.003013`;

export const TRIPLE_RECT_SNIPPETS: Record<TripleRectSnippetLang, string> = {
  python: `# Thomas' Calculus 13e §15.5 — Triple Integrals in Rectangular Coordinates
# Author: Kenan AY | Verified 6-decimal golden parity
import math

EPS = 1e-12


def triple_voxel_sum(f, in_solid, bx, by, bz, n):
    dx = (bx[1] - bx[0]) / n
    dy = (by[1] - by[0]) / n
    dz = (bz[1] - bz[0]) / n
    dV = dx * dy * dz
    occ = 0
    total = 0.0
    for i in range(n):
        cx = bx[0] + (i + 0.5) * dx
        for j in range(n):
            cy = by[0] + (j + 0.5) * dy
            for k in range(n):
                cz = bz[0] + (k + 0.5) * dz
                if not in_solid(cx, cy, cz):
                    continue
                occ += 1
                total += f(cx, cy, cz) * dV
    return total, occ


if __name__ == "__main__":
    t_sum, t_occ = triple_voxel_sum(
        lambda x, y, z: 1.0,
        lambda x, y, z: x >= -EPS and y >= -EPS and z >= -EPS and x + y + z <= 2.0 + EPS,
        (0.0, 2.0), (0.0, 2.0), (0.0, 2.0), 6,
    )
    t_exact = 4.0 / 3.0
    print(f"Tetrahedron6: exact={t_exact:.6f}, vox6={t_sum:.6f}, occ={t_occ}, err={abs(t_sum - t_exact):.6f}")

    b_sum, b_occ = triple_voxel_sum(
        lambda x, y, z: x * x + y * y + z * z,
        lambda x, y, z: True,
        (0.0, 2.0), (0.0, 2.0), (0.0, 2.0), 8,
    )
    b_exact = 32.0
    print(f"BoxQuadratic8: exact={b_exact:.6f}, vox8={b_sum:.6f}, occ={b_occ}, err={abs(b_sum - b_exact):.6f}")

    d_sum, d_occ = triple_voxel_sum(
        lambda x, y, z: 1.0,
        lambda x, y, z: x * x + y * y + z * z <= 1.0 + EPS,
        (0.0, 1.0), (0.0, 1.0), (0.0, 1.0), 16,
    )
    d_exact = math.pi / 6.0
    print(f"OccupancyDome16: exact={d_exact:.6f}, vox16={d_sum:.6f}, occ={d_occ}, err={abs(d_sum - d_exact):.6f}")`,

  typescript: `// Thomas' Calculus 13e §15.5 — Triple Integrals in Rectangular Coordinates
// Author: Kenan AY | Verified 6-decimal golden parity
const EPS = 1e-12;

function tripleVoxelSum(
  f: (x: number, y: number, z: number) => number,
  inSolid: (x: number, y: number, z: number) => boolean,
  bx: [number, number],
  by: [number, number],
  bz: [number, number],
  n: number
): { total: number; occ: number } {
  const dx = (bx[1] - bx[0]) / n;
  const dy = (by[1] - by[0]) / n;
  const dz = (bz[1] - bz[0]) / n;
  const dV = dx * dy * dz;
  let occ = 0;
  let total = 0;
  for (let i = 0; i < n; i += 1) {
    const cx = bx[0] + (i + 0.5) * dx;
    for (let j = 0; j < n; j += 1) {
      const cy = by[0] + (j + 0.5) * dy;
      for (let k = 0; k < n; k += 1) {
        const cz = bz[0] + (k + 0.5) * dz;
        if (!inSolid(cx, cy, cz)) continue;
        occ += 1;
        total += f(cx, cy, cz) * dV;
      }
    }
  }
  return { total, occ };
}

const t = tripleVoxelSum(
  () => 1,
  (x, y, z) => x >= -EPS && y >= -EPS && z >= -EPS && x + y + z <= 2 + EPS,
  [0, 2], [0, 2], [0, 2], 6
);
const tExact = 4 / 3;
console.log(
  \`Tetrahedron6: exact=\${tExact.toFixed(6)}, vox6=\${t.total.toFixed(6)}, occ=\${t.occ}, err=\${Math.abs(t.total - tExact).toFixed(6)}\`
);

const b = tripleVoxelSum(
  (x, y, z) => x * x + y * y + z * z,
  () => true,
  [0, 2], [0, 2], [0, 2], 8
);
const bExact = 32;
console.log(
  \`BoxQuadratic8: exact=\${bExact.toFixed(6)}, vox8=\${b.total.toFixed(6)}, occ=\${b.occ}, err=\${Math.abs(b.total - bExact).toFixed(6)}\`
);

const d = tripleVoxelSum(
  () => 1,
  (x, y, z) => x * x + y * y + z * z <= 1 + EPS,
  [0, 1], [0, 1], [0, 1], 16
);
const dExact = Math.PI / 6;
console.log(
  \`OccupancyDome16: exact=\${dExact.toFixed(6)}, vox16=\${d.total.toFixed(6)}, occ=\${d.occ}, err=\${Math.abs(d.total - dExact).toFixed(6)}\`
);`,

  cpp: `// Thomas' Calculus 13e §15.5 — Triple Integrals in Rectangular Coordinates
// Author: Kenan AY | Verified 6-decimal golden parity (g++ -std=c++17 -O2)
#include <cmath>
#include <iomanip>
#include <iostream>

constexpr double EPS = 1e-12;
constexpr double PI = 3.14159265358979323846;

struct VoxelResult {
  double total;
  int occ;
};

template <typename Fn, typename Pred>
VoxelResult triple_voxel_sum(Fn f, Pred in_solid,
                             double x0, double x1,
                             double y0, double y1,
                             double z0, double z1, int n) {
  double dx = (x1 - x0) / n;
  double dy = (y1 - y0) / n;
  double dz = (z1 - z0) / n;
  double dV = dx * dy * dz;
  int occ = 0;
  double total = 0.0;
  for (int i = 0; i < n; ++i) {
    double cx = x0 + (i + 0.5) * dx;
    for (int j = 0; j < n; ++j) {
      double cy = y0 + (j + 0.5) * dy;
      for (int k = 0; k < n; ++k) {
        double cz = z0 + (k + 0.5) * dz;
        if (!in_solid(cx, cy, cz)) continue;
        ++occ;
        total += f(cx, cy, cz) * dV;
      }
    }
  }
  return {total, occ};
}

int main() {
  std::cout << std::fixed << std::setprecision(6);

  auto t = triple_voxel_sum(
      [](double, double, double) { return 1.0; },
      [](double x, double y, double z) {
        return x >= -EPS && y >= -EPS && z >= -EPS && x + y + z <= 2.0 + EPS;
      },
      0.0, 2.0, 0.0, 2.0, 0.0, 2.0, 6);
  double t_exact = 4.0 / 3.0;
  std::cout << "Tetrahedron6: exact=" << t_exact << ", vox6=" << t.total
            << ", occ=" << t.occ << ", err=" << std::fabs(t.total - t_exact) << "\\n";

  auto b = triple_voxel_sum(
      [](double x, double y, double z) { return x * x + y * y + z * z; },
      [](double, double, double) { return true; },
      0.0, 2.0, 0.0, 2.0, 0.0, 2.0, 8);
  double b_exact = 32.0;
  std::cout << "BoxQuadratic8: exact=" << b_exact << ", vox8=" << b.total
            << ", occ=" << b.occ << ", err=" << std::fabs(b.total - b_exact) << "\\n";

  auto d = triple_voxel_sum(
      [](double, double, double) { return 1.0; },
      [](double x, double y, double z) { return x * x + y * y + z * z <= 1.0 + EPS; },
      0.0, 1.0, 0.0, 1.0, 0.0, 1.0, 16);
  double d_exact = PI / 6.0;
  std::cout << "OccupancyDome16: exact=" << d_exact << ", vox16=" << d.total
            << ", occ=" << d.occ << ", err=" << std::fabs(d.total - d_exact) << "\\n";
  return 0;
}`,

  rust: `// Thomas' Calculus 13e §15.5 — Triple Integrals in Rectangular Coordinates
// Author: Kenan AY | Verified 6-decimal golden parity (rustc -O)
use std::f64::consts::PI;

const EPS: f64 = 1e-12;

fn triple_voxel_sum<F, P>(
    f: F,
    in_solid: P,
    x0: f64,
    x1: f64,
    y0: f64,
    y1: f64,
    z0: f64,
    z1: f64,
    n: usize,
) -> (f64, usize)
where
    F: Fn(f64, f64, f64) -> f64,
    P: Fn(f64, f64, f64) -> bool,
{
    let dx = (x1 - x0) / (n as f64);
    let dy = (y1 - y0) / (n as f64);
    let dz = (z1 - z0) / (n as f64);
    let dv = dx * dy * dz;
    let mut occ = 0usize;
    let mut total = 0.0;
    for i in 0..n {
        let cx = x0 + ((i as f64) + 0.5) * dx;
        for j in 0..n {
            let cy = y0 + ((j as f64) + 0.5) * dy;
            for k in 0..n {
                let cz = z0 + ((k as f64) + 0.5) * dz;
                if !in_solid(cx, cy, cz) {
                    continue;
                }
                occ += 1;
                total += f(cx, cy, cz) * dv;
            }
        }
    }
    (total, occ)
}

fn main() {
    let (t_sum, t_occ) = triple_voxel_sum(
        |_, _, _| 1.0,
        |x, y, z| x >= -EPS && y >= -EPS && z >= -EPS && x + y + z <= 2.0 + EPS,
        0.0, 2.0, 0.0, 2.0, 0.0, 2.0, 6,
    );
    let t_exact = 4.0 / 3.0;
    println!(
        "Tetrahedron6: exact={:.6}, vox6={:.6}, occ={}, err={:.6}",
        t_exact, t_sum, t_occ, (t_sum - t_exact).abs()
    );

    let (b_sum, b_occ) = triple_voxel_sum(
        |x, y, z| x * x + y * y + z * z,
        |_, _, _| true,
        0.0, 2.0, 0.0, 2.0, 0.0, 2.0, 8,
    );
    let b_exact = 32.0;
    println!(
        "BoxQuadratic8: exact={:.6}, vox8={:.6}, occ={}, err={:.6}",
        b_exact, b_sum, b_occ, (b_sum - b_exact).abs()
    );

    let (d_sum, d_occ) = triple_voxel_sum(
        |_, _, _| 1.0,
        |x, y, z| x * x + y * y + z * z <= 1.0 + EPS,
        0.0, 1.0, 0.0, 1.0, 0.0, 1.0, 16,
    );
    let d_exact = PI / 6.0;
    println!(
        "OccupancyDome16: exact={:.6}, vox16={:.6}, occ={}, err={:.6}",
        d_exact, d_sum, d_occ, (d_sum - d_exact).abs()
    );
}`
};
