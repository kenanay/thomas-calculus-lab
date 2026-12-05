export type SpaceVectorsSnippetLanguage =
  | 'python'
  | 'typescript'
  | 'cpp'
  | 'rust';

export const SPACE_VECTORS_EXPECTED_OUTPUT = [
  'VectorCombo (k=1.50): w=(4.00, 1.00, 7.00), |u|=3.000000, |w|=8.124038, u_hat=(0.492366, 0.123091, 0.861640)',
  'UnitVelocity (k=1.50): w=(4.00, 1.00, 0.50), |u|=3.000000, |w|=4.153312, u_hat=(0.963087, 0.240772, 0.120386)'
].join('\n');

export const SPACE_VECTORS_SNIPPETS: Record<
  SpaceVectorsSnippetLanguage,
  string
> = {
  python: `# Developer: Kenan AY | Thomas' Calculus 13e §12.2 Vectors
import math

def solve_vector_combination(u: tuple[float, float, float], v: tuple[float, float, float], k: float):
    w = (u[0] + k * v[0], u[1] + k * v[1], u[2] + k * v[2])
    norm_u = math.hypot(u[0], u[1], u[2])
    norm_w = math.hypot(w[0], w[1], w[2])
    unit_w = (w[0] / norm_w, w[1] / norm_w, w[2] / norm_w)
    return w, norm_u, norm_w, unit_w

w1, nu1, nw1, uw1 = solve_vector_combination((-2.0, -2.0, 1.0), (4.0, 2.0, 4.0), 1.5)
w2, nu2, nw2, uw2 = solve_vector_combination((1.0, -2.0, 2.0), (2.0, 2.0, -1.0), 1.5)

print(f"VectorCombo (k=1.50): w=({w1[0]:.2f}, {w1[1]:.2f}, {w1[2]:.2f}), |u|={nu1:.6f}, |w|={nw1:.6f}, u_hat=({uw1[0]:.6f}, {uw1[1]:.6f}, {uw1[2]:.6f})")
print(f"UnitVelocity (k=1.50): w=({w2[0]:.2f}, {w2[1]:.2f}, {w2[2]:.2f}), |u|={nu2:.6f}, |w|={nw2:.6f}, u_hat=({uw2[0]:.6f}, {uw2[1]:.6f}, {uw2[2]:.6f})")`,

  typescript: `// Developer: Kenan AY | Thomas' Calculus 13e §12.2 Vectors
import { evaluateSpaceVectorLab } from '@calculus/math-core';

const c1 = evaluateSpaceVectorLab({ modelId: 'displacement-combination', k: 1.5 });
const c2 = evaluateSpaceVectorLab({ modelId: 'unit-velocity-decomposition', k: 1.5 });

console.log(
  \`VectorCombo (k=1.50): w=(\${c1.resultantW.x.toFixed(2)}, \${c1.resultantW.y.toFixed(2)}, \${c1.resultantW.z.toFixed(2)}), |u|=\${c1.normU.toFixed(6)}, |w|=\${c1.normW.toFixed(6)}, u_hat=(\${c1.unitW.x.toFixed(6)}, \${c1.unitW.y.toFixed(6)}, \${c1.unitW.z.toFixed(6)})\`
);
console.log(
  \`UnitVelocity (k=1.50): w=(\${c2.resultantW.x.toFixed(2)}, \${c2.resultantW.y.toFixed(2)}, \${c2.resultantW.z.toFixed(2)}), |u|=\${c2.normU.toFixed(6)}, |w|=\${c2.normW.toFixed(6)}, u_hat=(\${c2.unitW.x.toFixed(6)}, \${c2.unitW.y.toFixed(6)}, \${c2.unitW.z.toFixed(6)})\`
);`,

  cpp: `// Developer: Kenan AY | Thomas' Calculus 13e §12.2 Vectors
#include <cmath>
#include <cstdio>

void print_case(const char* name, double ux, double uy, double uz,
                double vx, double vy, double vz, double k) {
  double wx = ux + k * vx;
  double wy = uy + k * vy;
  double wz = uz + k * vz;
  double nu = std::sqrt(ux * ux + uy * uy + uz * uz);
  double nw = std::sqrt(wx * wx + wy * wy + wz * wz);
  std::printf("%s (k=1.50): w=(%.2f, %.2f, %.2f), |u|=%.6f, |w|=%.6f, u_hat=(%.6f, %.6f, %.6f)\\n",
              name, wx, wy, wz, nu, nw, wx / nw, wy / nw, wz / nw);
}

int main() {
  print_case("VectorCombo", -2.0, -2.0, 1.0, 4.0, 2.0, 4.0, 1.5);
  print_case("UnitVelocity", 1.0, -2.0, 2.0, 2.0, 2.0, -1.0, 1.5);
  return 0;
}`,

  rust: `// Developer: Kenan AY | Thomas' Calculus 13e §12.2 Vectors
fn print_case(name: &str, u: (f64, f64, f64), v: (f64, f64, f64), k: f64) {
    let w = (u.0 + k * v.0, u.1 + k * v.1, u.2 + k * v.2);
    let nu = (u.0 * u.0 + u.1 * u.1 + u.2 * u.2).sqrt();
    let nw = (w.0 * w.0 + w.1 * w.1 + w.2 * w.2).sqrt();
    println!(
        "{} (k=1.50): w=({:.2}, {:.2}, {:.2}), |u|={:.6}, |w|={:.6}, u_hat=({:.6}, {:.6}, {:.6})",
        name, w.0, w.1, w.2, nu, nw, w.0 / nw, w.1 / nw, w.2 / nw
    );
}

fn main() {
    print_case("VectorCombo", (-2.0, -2.0, 1.0), (4.0, 2.0, 4.0), 1.5);
    print_case("UnitVelocity", (1.0, -2.0, 2.0), (2.0, 2.0, -1.0), 1.5);
}`
};
