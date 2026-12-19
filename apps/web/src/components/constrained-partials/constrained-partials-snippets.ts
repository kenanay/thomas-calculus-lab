export type ConstrainedPartialSnippetLang =
  | 'python'
  | 'typescript'
  | 'cpp'
  | 'rust';

export const CONSTRAINED_PARTIAL_GOLDEN_OUTPUT = `Paraboloid(2,1,5): fx=4.000000, (dw/dx)_y=44.000000, (dw/dx)_z=0.000000, cyclic=-1.000000
ImplicitAI(1,3,1.5): fx=0.200000, (dw/dx)_y=-0.550000, (dw/dx)_z=2.000000, cyclic=-1.000000`;

export const CONSTRAINED_PARTIAL_SNIPPETS: Record<
  ConstrainedPartialSnippetLang,
  string
> = {
  python: `# Kenan AY - Thomas' Calculus 13e §14.10 Partial Derivatives with Constrained Variables
def report(name: str, fx: float, fy: float, fz: float, gx: float, gy: float, gz: float):
    dz_dx_y = -gx / gz
    dy_dx_z = -gx / gy
    dw_dx_y = fx + fz * dz_dx_y
    dw_dx_z = fx + fy * dy_dx_z
    cyclic = (-gy / gx) * (-gz / gy) * dz_dx_y
    if abs(dw_dx_z) < 1e-12:
        dw_dx_z = 0.0
    print(f"{name}: fx={fx:.6f}, (dw/dx)_y={dw_dx_y:.6f}, (dw/dx)_z={dw_dx_z:.6f}, cyclic={cyclic:.6f}")

if __name__ == "__main__":
    # Thomas §14.10 Example 1: w = x^2 + y^2 + z^2, g = x^2 + y^2 - z = 0 at (2, 1, 5)
    report("Paraboloid(2,1,5)", 4.0, 2.0, 10.0, 4.0, 2.0, -1.0)
    # AI Implicit Sensitivity: w = (z-1)^2 + 0.1x^2 + 0.2y^2, g = (1+x)z - y = 0 at (1, 3, 1.5)
    report("ImplicitAI(1,3,1.5)", 0.2, 1.2, 1.0, 1.5, -1.0, 2.0)`,

  typescript: `// Kenan AY - Thomas' Calculus 13e §14.10 Partial Derivatives with Constrained Variables
function report(
  name: string,
  fx: number,
  fy: number,
  fz: number,
  gx: number,
  gy: number,
  gz: number
): void {
  const dzDxY = -gx / gz;
  const dyDxZ = -gx / gy;
  const dwDxY = fx + fz * dzDxY;
  let dwDxZ = fx + fy * dyDxZ;
  const cyclic = (-gy / gx) * (-gz / gy) * dzDxY;
  if (Math.abs(dwDxZ) < 1e-12) dwDxZ = 0;
  console.log(
    \`\${name}: fx=\${fx.toFixed(6)}, (dw/dx)_y=\${dwDxY.toFixed(6)}, (dw/dx)_z=\${dwDxZ.toFixed(6)}, cyclic=\${cyclic.toFixed(6)}\`
  );
}

report('Paraboloid(2,1,5)', 4.0, 2.0, 10.0, 4.0, 2.0, -1.0);
report('ImplicitAI(1,3,1.5)', 0.2, 1.2, 1.0, 1.5, -1.0, 2.0);`,

  cpp: `// Kenan AY - Thomas' Calculus 13e §14.10 Partial Derivatives with Constrained Variables
#include <cmath>
#include <iomanip>
#include <iostream>

void report(const char* name, double fx, double fy, double fz,
            double gx, double gy, double gz) {
  double dz_dx_y = -gx / gz;
  double dy_dx_z = -gx / gy;
  double dw_dx_y = fx + fz * dz_dx_y;
  double dw_dx_z = fx + fy * dy_dx_z;
  double cyclic = (-gy / gx) * (-gz / gy) * dz_dx_y;
  if (std::abs(dw_dx_z) < 1e-12) dw_dx_z = 0.0;
  std::cout << std::fixed << std::setprecision(6) << name << ": fx=" << fx
            << ", (dw/dx)_y=" << dw_dx_y << ", (dw/dx)_z=" << dw_dx_z
            << ", cyclic=" << cyclic << "\\n";
}

int main() {
  report("Paraboloid(2,1,5)", 4.0, 2.0, 10.0, 4.0, 2.0, -1.0);
  report("ImplicitAI(1,3,1.5)", 0.2, 1.2, 1.0, 1.5, -1.0, 2.0);
  return 0;
}`,

  rust: `// Kenan AY - Thomas' Calculus 13e §14.10 Partial Derivatives with Constrained Variables
fn report(name: &str, fx: f64, fy: f64, fz: f64, gx: f64, gy: f64, gz: f64) {
    let dz_dx_y = -gx / gz;
    let dy_dx_z = -gx / gy;
    let dw_dx_y = fx + fz * dz_dx_y;
    let mut dw_dx_z = fx + fy * dy_dx_z;
    let cyclic = (-gy / gx) * (-gz / gy) * dz_dx_y;
    if dw_dx_z.abs() < 1e-12 {
        dw_dx_z = 0.0;
    }
    println!("{name}: fx={fx:.6}, (dw/dx)_y={dw_dx_y:.6}, (dw/dx)_z={dw_dx_z:.6}, cyclic={cyclic:.6}");
}

fn main() {
    report("Paraboloid(2,1,5)", 4.0, 2.0, 10.0, 4.0, 2.0, -1.0);
    report("ImplicitAI(1,3,1.5)", 0.2, 1.2, 1.0, 1.5, -1.0, 2.0);
}`
};
