export type TangentPlaneSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const TANGENT_PLANE_GOLDEN_OUTPUT = `Paraboloid: L=5.800000, true=5.850000, dz=0.800000, err=0.050000
SoftplusLoss: L=1.955685, true=1.990417, dz=0.392423, err=0.034732`;

export const TANGENT_PLANE_SNIPPETS: Record<TangentPlaneSnippetLang, string> = {
  python: `# Kenan AY - Thomas' Calculus 13e §14.6 Tangent Planes & Differentials
import math

def sigmoid(u: float) -> float:
    return 1.0 / (1.0 + math.exp(-u))

def paraboloid(x: float, y: float):
    return x * x + y * y, 2.0 * x, 2.0 * y

def softplus_loss(x: float, y: float):
    u = x - y
    f = math.log1p(math.exp(u)) + 0.25 * (x * x + y * y)
    s = sigmoid(u)
    return f, s + 0.5 * x, -s + 0.5 * y

def report(name: str, fn, x0: float, y0: float, dx: float, dy: float):
    z0, fx, fy = fn(x0, y0)
    z1, _, _ = fn(x0 + dx, y0 + dy)
    dz = fx * dx + fy * dy
    linear_z = z0 + dz
    err = (z1 - z0) - dz
    print(f"{name}: L={linear_z:.6f}, true={z1:.6f}, dz={dz:.6f}, err={err:.6f}")

if __name__ == "__main__":
    report("Paraboloid", paraboloid, 1.0, 2.0, 0.2, 0.1)
    report("SoftplusLoss", softplus_loss, 1.0, 0.0, 0.2, -0.2)`,

  typescript: `// Kenan AY - Thomas' Calculus 13e §14.6 Tangent Planes & Differentials
type SurfaceFn = (x: number, y: number) => [number, number, number];

const sigmoid = (u: number): number => 1 / (1 + Math.exp(-u));

const paraboloid: SurfaceFn = (x, y) => [x * x + y * y, 2 * x, 2 * y];

const softplusLoss: SurfaceFn = (x, y) => {
  const u = x - y;
  const f = Math.log1p(Math.exp(u)) + 0.25 * (x * x + y * y);
  const s = sigmoid(u);
  return [f, s + 0.5 * x, -s + 0.5 * y];
};

function report(
  name: string,
  fn: SurfaceFn,
  x0: number,
  y0: number,
  dx: number,
  dy: number
): void {
  const [z0, fx, fy] = fn(x0, y0);
  const [z1] = fn(x0 + dx, y0 + dy);
  const dz = fx * dx + fy * dy;
  const linearZ = z0 + dz;
  const err = (z1 - z0) - dz;
  console.log(
    \`\${name}: L=\${linearZ.toFixed(6)}, true=\${z1.toFixed(6)}, dz=\${dz.toFixed(6)}, err=\${err.toFixed(6)}\`
  );
}

report('Paraboloid', paraboloid, 1.0, 2.0, 0.2, 0.1);
report('SoftplusLoss', softplusLoss, 1.0, 0.0, 0.2, -0.2);`,

  cpp: `// Kenan AY - Thomas' Calculus 13e §14.6 Tangent Planes & Differentials
#include <cmath>
#include <iomanip>
#include <iostream>
#include <tuple>

double sigmoid(double u) { return 1.0 / (1.0 + std::exp(-u)); }

std::tuple<double, double, double> paraboloid(double x, double y) {
  return {x * x + y * y, 2.0 * x, 2.0 * y};
}

std::tuple<double, double, double> softplus_loss(double x, double y) {
  double u = x - y;
  double f = std::log1p(std::exp(u)) + 0.25 * (x * x + y * y);
  double s = sigmoid(u);
  return {f, s + 0.5 * x, -s + 0.5 * y};
}

template <typename Fn>
void report(const char* name, Fn fn, double x0, double y0, double dx, double dy) {
  auto [z0, fx, fy] = fn(x0, y0);
  auto [z1, fx1, fy1] = fn(x0 + dx, y0 + dy);
  (void)fx1;
  (void)fy1;
  double dz = fx * dx + fy * dy;
  double linear_z = z0 + dz;
  double err = (z1 - z0) - dz;
  std::cout << std::fixed << std::setprecision(6) << name << ": L=" << linear_z
            << ", true=" << z1 << ", dz=" << dz << ", err=" << err << "\\n";
}

int main() {
  report("Paraboloid", paraboloid, 1.0, 2.0, 0.2, 0.1);
  report("SoftplusLoss", softplus_loss, 1.0, 0.0, 0.2, -0.2);
  return 0;
}`,

  rust: `// Kenan AY - Thomas' Calculus 13e §14.6 Tangent Planes & Differentials
fn sigmoid(u: f64) -> f64 {
    1.0 / (1.0 + (-u).exp())
}

fn paraboloid(x: f64, y: f64) -> (f64, f64, f64) {
    (x * x + y * y, 2.0 * x, 2.0 * y)
}

fn softplus_loss(x: f64, y: f64) -> (f64, f64, f64) {
    let u = x - y;
    let f = u.exp().ln_1p() + 0.25 * (x * x + y * y);
    let s = sigmoid(u);
    (f, s + 0.5 * x, -s + 0.5 * y)
}

fn report(name: &str, f: fn(f64, f64) -> (f64, f64, f64), x0: f64, y0: f64, dx: f64, dy: f64) {
    let (z0, fx, fy) = f(x0, y0);
    let (z1, _, _) = f(x0 + dx, y0 + dy);
    let dz = fx * dx + fy * dy;
    let linear_z = z0 + dz;
    let err = (z1 - z0) - dz;
    println!("{name}: L={linear_z:.6}, true={z1:.6}, dz={dz:.6}, err={err:.6}");
}

fn main() {
    report("Paraboloid", paraboloid, 1.0, 2.0, 0.2, 0.1);
    report("SoftplusLoss", softplus_loss, 1.0, 0.0, 0.2, -0.2);
}`
};
