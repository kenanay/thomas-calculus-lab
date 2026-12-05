export type CrossProductCodeLanguage = 'python' | 'typescript' | 'cpp' | 'rust';

export const CROSS_PRODUCT_EXPECTED_OUTPUT = [
  'SurfaceNormal (t=1.00): uXv=(-2.00, -6.00, 10.00), area=11.832160, tri=5.916080, boxVol=16.000000',
  'BoxProduct (t=1.00): uXv=(-6.00, 1.00, 4.00), area=7.280110, tri=3.640055, boxVol=23.000000'
].join('\n');

export const CROSS_PRODUCT_SNIPPETS: Record<CrossProductCodeLanguage, string> = {
  python: `# Developer: Kenan AY - Thomas' Calculus 13e §12.4 The Cross Product Solver
import math

def solve_cross(
    label: str,
    u: tuple[float, float, float],
    v: tuple[float, float, float],
    w: tuple[float, float, float],
) -> str:
    cx = u[1] * v[2] - u[2] * v[1]
    cy = -(u[0] * v[2] - u[2] * v[0])
    cz = u[0] * v[1] - u[1] * v[0]
    area = math.sqrt(cx * cx + cy * cy + cz * cz)
    tri = 0.5 * area
    vol = abs(cx * w[0] + cy * w[1] + cz * w[2])
    return (
        f"{label}: uXv=({cx:.2f}, {cy:.2f}, {cz:.2f}), "
        f"area={area:.6f}, tri={tri:.6f}, boxVol={vol:.6f}"
    )

print(solve_cross("SurfaceNormal (t=1.00)", (2.0, 1.0, 1.0), (-4.0, 3.0, 1.0), (1.0, 2.0, 3.0)))
print(solve_cross("BoxProduct (t=1.00)", (1.0, 2.0, 1.0), (-2.0, 0.0, -3.0), (0.0, 7.0, 4.0)))`,

  typescript: `// Developer: Kenan AY - Thomas' Calculus 13e §12.4 The Cross Product Solver
type Vec3 = readonly [number, number, number];

function solveCross(label: string, u: Vec3, v: Vec3, w: Vec3): string {
  const cx = u[1] * v[2] - u[2] * v[1];
  const cy = -(u[0] * v[2] - u[2] * v[0]);
  const cz = u[0] * v[1] - u[1] * v[0];
  const area = Math.sqrt(cx * cx + cy * cy + cz * cz);
  const tri = 0.5 * area;
  const vol = Math.abs(cx * w[0] + cy * w[1] + cz * w[2]);
  return \`\${label}: uXv=(\${cx.toFixed(2)}, \${cy.toFixed(2)}, \${cz.toFixed(2)}), area=\${area.toFixed(6)}, tri=\${tri.toFixed(6)}, boxVol=\${vol.toFixed(6)}\`;
}

console.log(solveCross("SurfaceNormal (t=1.00)", [2.0, 1.0, 1.0], [-4.0, 3.0, 1.0], [1.0, 2.0, 3.0]));
console.log(solveCross("BoxProduct (t=1.00)", [1.0, 2.0, 1.0], [-2.0, 0.0, -3.0], [0.0, 7.0, 4.0]));`,

  cpp: `// Developer: Kenan AY - Thomas' Calculus 13e §12.4 The Cross Product Solver
#include <cmath>
#include <cstdio>

struct Vec3 {
    double x, y, z;
};

void solve_cross(const char* label, Vec3 u, Vec3 v, Vec3 w) {
    double cx = u.y * v.z - u.z * v.y;
    double cy = -(u.x * v.z - u.z * v.x);
    double cz = u.x * v.y - u.y * v.x;
    double area = std::sqrt(cx * cx + cy * cy + cz * cz);
    double tri = 0.5 * area;
    double vol = std::fabs(cx * w.x + cy * w.y + cz * w.z);
    std::printf(
        "%s: uXv=(%.2f, %.2f, %.2f), area=%.6f, tri=%.6f, boxVol=%.6f\\n",
        label, cx, cy, cz, area, tri, vol
    );
}

int main() {
    solve_cross("SurfaceNormal (t=1.00)", {2.0, 1.0, 1.0}, {-4.0, 3.0, 1.0}, {1.0, 2.0, 3.0});
    solve_cross("BoxProduct (t=1.00)", {1.0, 2.0, 1.0}, {-2.0, 0.0, -3.0}, {0.0, 7.0, 4.0});
    return 0;
}`,

  rust: `// Developer: Kenan AY - Thomas' Calculus 13e §12.4 The Cross Product Solver
fn solve_cross(label: &str, u: (f64, f64, f64), v: (f64, f64, f64), w: (f64, f64, f64)) {
    let cx = u.1 * v.2 - u.2 * v.1;
    let cy = -(u.0 * v.2 - u.2 * v.0);
    let cz = u.0 * v.1 - u.1 * v.0;
    let area = (cx * cx + cy * cy + cz * cz).sqrt();
    let tri = 0.5 * area;
    let vol = (cx * w.0 + cy * w.1 + cz * w.2).abs();
    println!(
        "{}: uXv=({:.2}, {:.2}, {:.2}), area={:.6}, tri={:.6}, boxVol={:.6}",
        label, cx, cy, cz, area, tri, vol
    );
}

fn main() {
    solve_cross("SurfaceNormal (t=1.00)", (2.0, 1.0, 1.0), (-4.0, 3.0, 1.0), (1.0, 2.0, 3.0));
    solve_cross("BoxProduct (t=1.00)", (1.0, 2.0, 1.0), (-2.0, 0.0, -3.0), (0.0, 7.0, 4.0));
}`
};
