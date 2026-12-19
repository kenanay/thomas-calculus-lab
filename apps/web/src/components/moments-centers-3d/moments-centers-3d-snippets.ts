export type Moments3DSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const MOMENTS_3D_GOLDEN_OUTPUT = `CubeZGrad: M=24.000000, zBarExact=1.222222, zBarVox=1.218750, IzExact=64.000000, IzVox=63.750000
TetraDensity: MExact=2.666667, xBarExact=0.450000, zBarExact=0.650000, zBarVox=0.640625
AISpatialAttn: M=4.500000, xBar=0.537037, yBar=0.518519, zBar=0.574074, zBarVox=0.572917`;

export const MOMENTS_3D_SNIPPETS: Record<Moments3DSnippetLang, string> = {
  python: `# Thomas' Calculus 13e §15.6 — 3D Moments and Centers of Mass
# Author: Kenan AY | Verified 6-decimal golden parity
EPS = 1e-12


def voxel_moments_3d(density, in_solid, bx, by, bz, n):
    dx = (bx[1] - bx[0]) / n
    dy = (by[1] - by[0]) / n
    dz = (bz[1] - bz[0]) / n
    dV = dx * dy * dz
    mass = myz = mxz = mxy = iz = 0.0
    for i in range(n):
        cx = bx[0] + (i + 0.5) * dx
        for j in range(n):
            cy = by[0] + (j + 0.5) * dy
            for k in range(n):
                cz = bz[0] + (k + 0.5) * dz
                if not in_solid(cx, cy, cz):
                    continue
                dm = density(cx, cy, cz) * dV
                mass += dm
                myz += cx * dm
                mxz += cy * dm
                mxy += cz * dm
                iz += (cx * cx + cy * cy) * dm
    return mass, myz / mass, mxz / mass, mxy / mass, iz


if __name__ == "__main__":
    m, _, _, zb, iz = voxel_moments_3d(
        lambda x, y, z: 1.0 + 2.0 * z,
        lambda x, y, z: True,
        (0.0, 2.0), (0.0, 2.0), (0.0, 2.0), 8,
    )
    print(f"CubeZGrad: M={m:.6f}, zBarExact={11.0/9.0:.6f}, zBarVox={zb:.6f}, IzExact={64.0:.6f}, IzVox={iz:.6f}")

    _, _, _, tzb, _ = voxel_moments_3d(
        lambda x, y, z: 1.0 + 2.0 * z,
        lambda x, y, z: x >= -EPS and y >= -EPS and z >= -EPS and x + y + z <= 2.0 + EPS,
        (0.0, 2.0), (0.0, 2.0), (0.0, 2.0), 8,
    )
    print(f"TetraDensity: MExact={8.0/3.0:.6f}, xBarExact={0.45:.6f}, zBarExact={0.65:.6f}, zBarVox={tzb:.6f}")

    am, _, _, azb, _ = voxel_moments_3d(
        lambda x, y, z: 1.0 + 2.0 * x + 1.0 * y + 4.0 * z,
        lambda x, y, z: True,
        (0.0, 1.0), (0.0, 1.0), (0.0, 1.0), 8,
    )
    print(f"AISpatialAttn: M={am:.6f}, xBar={29.0/54.0:.6f}, yBar={14.0/27.0:.6f}, zBar={31.0/54.0:.6f}, zBarVox={azb:.6f}")`,

  typescript: `// Thomas' Calculus 13e §15.6 — 3D Moments and Centers of Mass
// Author: Kenan AY | Verified 6-decimal golden parity
const EPS = 1e-12;

function voxelMoments3D(
  density: (x: number, y: number, z: number) => number,
  inSolid: (x: number, y: number, z: number) => boolean,
  bx: [number, number],
  by: [number, number],
  bz: [number, number],
  n: number
) {
  const dx = (bx[1] - bx[0]) / n;
  const dy = (by[1] - by[0]) / n;
  const dz = (bz[1] - bz[0]) / n;
  const dV = dx * dy * dz;
  let mass = 0, myz = 0, mxz = 0, mxy = 0, iz = 0;
  for (let i = 0; i < n; i += 1) {
    const cx = bx[0] + (i + 0.5) * dx;
    for (let j = 0; j < n; j += 1) {
      const cy = by[0] + (j + 0.5) * dy;
      for (let k = 0; k < n; k += 1) {
        const cz = bz[0] + (k + 0.5) * dz;
        if (!inSolid(cx, cy, cz)) continue;
        const dm = density(cx, cy, cz) * dV;
        mass += dm;
        myz += cx * dm;
        mxz += cy * dm;
        mxy += cz * dm;
        iz += (cx * cx + cy * cy) * dm;
      }
    }
  }
  return { mass, xBar: myz / mass, yBar: mxz / mass, zBar: mxy / mass, iz };
}

const c = voxelMoments3D((_x, _y, z) => 1 + 2 * z, () => true, [0, 2], [0, 2], [0, 2], 8);
console.log(
  \`CubeZGrad: M=\${c.mass.toFixed(6)}, zBarExact=\${(11 / 9).toFixed(6)}, zBarVox=\${c.zBar.toFixed(6)}, IzExact=\${(64).toFixed(6)}, IzVox=\${c.iz.toFixed(6)}\`
);

const t = voxelMoments3D(
  (_x, _y, z) => 1 + 2 * z,
  (x, y, z) => x >= -EPS && y >= -EPS && z >= -EPS && x + y + z <= 2 + EPS,
  [0, 2], [0, 2], [0, 2], 8
);
console.log(
  \`TetraDensity: MExact=\${(8 / 3).toFixed(6)}, xBarExact=\${(0.45).toFixed(6)}, zBarExact=\${(0.65).toFixed(6)}, zBarVox=\${t.zBar.toFixed(6)}\`
);

const a = voxelMoments3D((x, y, z) => 1 + 2 * x + y + 4 * z, () => true, [0, 1], [0, 1], [0, 1], 8);
console.log(
  \`AISpatialAttn: M=\${a.mass.toFixed(6)}, xBar=\${(29 / 54).toFixed(6)}, yBar=\${(14 / 27).toFixed(6)}, zBar=\${(31 / 54).toFixed(6)}, zBarVox=\${a.zBar.toFixed(6)}\`
);`,

  cpp: `// Thomas' Calculus 13e §15.6 — 3D Moments and Centers of Mass
// Author: Kenan AY | Verified 6-decimal golden parity (g++ -std=c++17 -O2)
#include <iomanip>
#include <iostream>

constexpr double EPS = 1e-12;

struct MomentsOut {
  double mass, x_bar, y_bar, z_bar, iz;
};

template <typename Dens, typename Pred>
MomentsOut voxel_moments_3d(Dens density, Pred in_solid,
                            double x0, double x1,
                            double y0, double y1,
                            double z0, double z1, int n) {
  double dx = (x1 - x0) / n;
  double dy = (y1 - y0) / n;
  double dz = (z1 - z0) / n;
  double dV = dx * dy * dz;
  double mass = 0.0, myz = 0.0, mxz = 0.0, mxy = 0.0, iz = 0.0;
  for (int i = 0; i < n; ++i) {
    double cx = x0 + (i + 0.5) * dx;
    for (int j = 0; j < n; ++j) {
      double cy = y0 + (j + 0.5) * dy;
      for (int k = 0; k < n; ++k) {
        double cz = z0 + (k + 0.5) * dz;
        if (!in_solid(cx, cy, cz)) continue;
        double dm = density(cx, cy, cz) * dV;
        mass += dm;
        myz += cx * dm;
        mxz += cy * dm;
        mxy += cz * dm;
        iz += (cx * cx + cy * cy) * dm;
      }
    }
  }
  return {mass, myz / mass, mxz / mass, mxy / mass, iz};
}

int main() {
  std::cout << std::fixed << std::setprecision(6);

  auto c = voxel_moments_3d(
      [](double, double, double z) { return 1.0 + 2.0 * z; },
      [](double, double, double) { return true; },
      0.0, 2.0, 0.0, 2.0, 0.0, 2.0, 8);
  std::cout << "CubeZGrad: M=" << c.mass << ", zBarExact=" << 11.0 / 9.0
            << ", zBarVox=" << c.z_bar << ", IzExact=" << 64.0
            << ", IzVox=" << c.iz << "\\n";

  auto t = voxel_moments_3d(
      [](double, double, double z) { return 1.0 + 2.0 * z; },
      [](double x, double y, double z) {
        return x >= -EPS && y >= -EPS && z >= -EPS && x + y + z <= 2.0 + EPS;
      },
      0.0, 2.0, 0.0, 2.0, 0.0, 2.0, 8);
  std::cout << "TetraDensity: MExact=" << 8.0 / 3.0 << ", xBarExact=" << 0.45
            << ", zBarExact=" << 0.65 << ", zBarVox=" << t.z_bar << "\\n";

  auto a = voxel_moments_3d(
      [](double x, double y, double z) { return 1.0 + 2.0 * x + 1.0 * y + 4.0 * z; },
      [](double, double, double) { return true; },
      0.0, 1.0, 0.0, 1.0, 0.0, 1.0, 8);
  std::cout << "AISpatialAttn: M=" << a.mass << ", xBar=" << 29.0 / 54.0
            << ", yBar=" << 14.0 / 27.0 << ", zBar=" << 31.0 / 54.0
            << ", zBarVox=" << a.z_bar << "\\n";
  return 0;
}`,

  rust: `// Thomas' Calculus 13e §15.6 — 3D Moments and Centers of Mass
// Author: Kenan AY | Verified 6-decimal golden parity (rustc -O)
const EPS: f64 = 1e-12;

fn voxel_moments_3d<D, P>(
    density: D,
    in_solid: P,
    x0: f64,
    x1: f64,
    y0: f64,
    y1: f64,
    z0: f64,
    z1: f64,
    n: usize,
) -> (f64, f64, f64, f64, f64)
where
    D: Fn(f64, f64, f64) -> f64,
    P: Fn(f64, f64, f64) -> bool,
{
    let dx = (x1 - x0) / (n as f64);
    let dy = (y1 - y0) / (n as f64);
    let dz = (z1 - z0) / (n as f64);
    let dv = dx * dy * dz;
    let (mut mass, mut myz, mut mxz, mut mxy, mut iz) = (0.0, 0.0, 0.0, 0.0, 0.0);
    for i in 0..n {
        let cx = x0 + ((i as f64) + 0.5) * dx;
        for j in 0..n {
            let cy = y0 + ((j as f64) + 0.5) * dy;
            for k in 0..n {
                let cz = z0 + ((k as f64) + 0.5) * dz;
                if !in_solid(cx, cy, cz) {
                    continue;
                }
                let dm = density(cx, cy, cz) * dv;
                mass += dm;
                myz += cx * dm;
                mxz += cy * dm;
                mxy += cz * dm;
                iz += (cx * cx + cy * cy) * dm;
            }
        }
    }
    (mass, myz / mass, mxz / mass, mxy / mass, iz)
}

fn main() {
    let (m, _, _, zb, iz) = voxel_moments_3d(
        |_, _, z| 1.0 + 2.0 * z,
        |_, _, _| true,
        0.0, 2.0, 0.0, 2.0, 0.0, 2.0, 8,
    );
    println!(
        "CubeZGrad: M={:.6}, zBarExact={:.6}, zBarVox={:.6}, IzExact={:.6}, IzVox={:.6}",
        m, 11.0 / 9.0, zb, 64.0, iz
    );

    let (_, _, _, tzb, _) = voxel_moments_3d(
        |_, _, z| 1.0 + 2.0 * z,
        |x, y, z| x >= -EPS && y >= -EPS && z >= -EPS && x + y + z <= 2.0 + EPS,
        0.0, 2.0, 0.0, 2.0, 0.0, 2.0, 8,
    );
    println!(
        "TetraDensity: MExact={:.6}, xBarExact={:.6}, zBarExact={:.6}, zBarVox={:.6}",
        8.0 / 3.0, 0.45, 0.65, tzb
    );

    let (am, _, _, azb, _) = voxel_moments_3d(
        |x, y, z| 1.0 + 2.0 * x + 1.0 * y + 4.0 * z,
        |_, _, _| true,
        0.0, 1.0, 0.0, 1.0, 0.0, 1.0, 8,
    );
    println!(
        "AISpatialAttn: M={:.6}, xBar={:.6}, yBar={:.6}, zBar={:.6}, zBarVox={:.6}",
        am, 29.0 / 54.0, 14.0 / 27.0, 31.0 / 54.0, azb
    );
}`
};
