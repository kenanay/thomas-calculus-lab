export type DotProductCodeLanguage = 'python' | 'typescript' | 'cpp' | 'rust';

export const DOT_PRODUCT_EXPECTED_OUTPUT = [
  'AngleProj3D (t=2.00): u.v=11.000000, cos=0.733333, deg=42.833428, comp=2.200000, proj=(1.32, 0.00, 1.76)',
  'WorkTransfer (t=2.00): u.v=26.000000, cos=0.775170, deg=39.179531, comp=5.200000, proj=(4.16, 0.00, 3.12)'
].join('\n');

export const DOT_PRODUCT_SNIPPETS: Record<DotProductCodeLanguage, string> = {
  python: `# Developer: Kenan AY - Thomas' Calculus 13e §12.3 The Dot Product Solver
import math

def solve_dot(label: str, u: tuple[float, float, float], v: tuple[float, float, float]) -> str:
    ux, uy, uz = u
    vx, vy, vz = v
    dot = ux * vx + uy * vy + uz * vz
    nu = math.sqrt(ux * ux + uy * uy + uz * uz)
    nv = math.sqrt(vx * vx + vy * vy + vz * vz)
    cos_t = dot / (nu * nv)
    deg = math.degrees(math.acos(cos_t))
    comp = dot / nv
    scale = dot / (nv * nv)
    px, py, pz = scale * vx, scale * vy, scale * vz
    return (
        f"{label}: u.v={dot:.6f}, cos={cos_t:.6f}, deg={deg:.6f}, "
        f"comp={comp:.6f}, proj=({px:.2f}, {py:.2f}, {pz:.2f})"
    )

print(solve_dot("AngleProj3D (t=2.00)", (1.0, -2.0, 2.0), (3.0, 0.0, 4.0)))
print(solve_dot("WorkTransfer (t=2.00)", (5.0, 4.0, 2.0), (4.0, 0.0, 3.0)))`,

  typescript: `// Developer: Kenan AY - Thomas' Calculus 13e §12.3 The Dot Product Solver
type Vec3 = readonly [number, number, number];

function solveDot(label: string, u: Vec3, v: Vec3): string {
  const dot = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
  const nu = Math.sqrt(u[0] ** 2 + u[1] ** 2 + u[2] ** 2);
  const nv = Math.sqrt(v[0] ** 2 + v[1] ** 2 + v[2] ** 2);
  const cosT = dot / (nu * nv);
  const deg = (Math.acos(cosT) * 180) / Math.PI;
  const comp = dot / nv;
  const scale = dot / (nv * nv);
  const [px, py, pz] = [scale * v[0], scale * v[1], scale * v[2]];
  return \`\${label}: u.v=\${dot.toFixed(6)}, cos=\${cosT.toFixed(6)}, deg=\${deg.toFixed(6)}, comp=\${comp.toFixed(6)}, proj=(\${px.toFixed(2)}, \${py.toFixed(2)}, \${pz.toFixed(2)})\`;
}

console.log(solveDot("AngleProj3D (t=2.00)", [1.0, -2.0, 2.0], [3.0, 0.0, 4.0]));
console.log(solveDot("WorkTransfer (t=2.00)", [5.0, 4.0, 2.0], [4.0, 0.0, 3.0]));`,

  cpp: `// Developer: Kenan AY - Thomas' Calculus 13e §12.3 The Dot Product Solver
#include <cmath>
#include <cstdio>

struct Vec3 {
    double x, y, z;
};

void solve_dot(const char* label, Vec3 u, Vec3 v) {
    double dot = u.x * v.x + u.y * v.y + u.z * v.z;
    double nu = std::sqrt(u.x * u.x + u.y * u.y + u.z * u.z);
    double nv = std::sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
    double cos_t = dot / (nu * nv);
    double deg = std::acos(cos_t) * 180.0 / M_PI;
    double comp = dot / nv;
    double scale = dot / (nv * nv);
    std::printf(
        "%s: u.v=%.6f, cos=%.6f, deg=%.6f, comp=%.6f, proj=(%.2f, %.2f, %.2f)\\n",
        label, dot, cos_t, deg, comp, scale * v.x, scale * v.y, scale * v.z
    );
}

int main() {
    solve_dot("AngleProj3D (t=2.00)", {1.0, -2.0, 2.0}, {3.0, 0.0, 4.0});
    solve_dot("WorkTransfer (t=2.00)", {5.0, 4.0, 2.0}, {4.0, 0.0, 3.0});
    return 0;
}`,

  rust: `// Developer: Kenan AY - Thomas' Calculus 13e §12.3 The Dot Product Solver
use std::f64::consts::PI;

fn solve_dot(label: &str, u: (f64, f64, f64), v: (f64, f64, f64)) {
    let dot = u.0 * v.0 + u.1 * v.1 + u.2 * v.2;
    let nu = (u.0 * u.0 + u.1 * u.1 + u.2 * u.2).sqrt();
    let nv = (v.0 * v.0 + v.1 * v.1 + v.2 * v.2).sqrt();
    let cos_t = dot / (nu * nv);
    let deg = cos_t.acos() * 180.0 / PI;
    let comp = dot / nv;
    let scale = dot / (nv * nv);
    println!(
        "{}: u.v={:.6}, cos={:.6}, deg={:.6}, comp={:.6}, proj=({:.2}, {:.2}, {:.2})",
        label,
        dot,
        cos_t,
        deg,
        comp,
        scale * v.0,
        scale * v.1,
        scale * v.2
    );
}

fn main() {
    solve_dot("AngleProj3D (t=2.00)", (1.0, -2.0, 2.0), (3.0, 0.0, 4.0));
    solve_dot("WorkTransfer (t=2.00)", (5.0, 4.0, 2.0), (4.0, 0.0, 3.0));
}`
};
