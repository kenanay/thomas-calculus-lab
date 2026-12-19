export type Taylor2DSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const TAYLOR_2D_GOLDEN_OUTPUT = `ExpCos: T1=1.400000, T2=1.460000, true=1.462088, |E1|=0.062088, |E2|=0.002088
LogisticNewton: T1=0.676521, T2=0.894691, true=0.899355, |E2|=0.004665, newton=(-0.912726, -0.706363)`;

export const TAYLOR_2D_SNIPPETS: Record<Taylor2DSnippetLang, string> = {
  python: `# Kenan AY - Thomas' Calculus 13e §14.9 Taylor's Formula for Two Variables
import math

def sigmoid(u: float) -> float:
    return 1.0 / (1.0 + math.exp(-u))

def eval_exp_cos(x0: float, y0: float, h: float, k: float):
    ex, cy, sy = math.exp(x0), math.cos(y0), math.sin(y0)
    z0, fx, fy = ex * cy, ex * cy, -ex * sy
    fxx, fxy, fyy = ex * cy, -ex * sy, -ex * cy
    t1 = z0 + fx * h + fy * k
    t2 = t1 + 0.5 * (fxx * h * h + 2.0 * fxy * h * k + fyy * k * k)
    true_z = math.exp(x0 + h) * math.cos(y0 + k)
    print(f"ExpCos: T1={t1:.6f}, T2={t2:.6f}, true={true_z:.6f}, |E1|={abs(true_z-t1):.6f}, |E2|={abs(true_z-t2):.6f}")

def eval_logistic(x0: float, y0: float, h: float, k: float):
    u = x0 + y0
    s = sigmoid(u)
    p = s * (1.0 - s)
    z0 = math.log1p(math.exp(u)) + 0.5 * (x0 * x0 + 2.0 * y0 * y0)
    fx, fy = s + x0, s + 2.0 * y0
    fxx, fxy, fyy = p + 1.0, p, p + 2.0
    t1 = z0 + fx * h + fy * k
    t2 = t1 + 0.5 * (fxx * h * h + 2.0 * fxy * h * k + fyy * k * k)
    u1 = (x0 + h) + (y0 + k)
    true_z = math.log1p(math.exp(u1)) + 0.5 * ((x0 + h) ** 2 + 2.0 * (y0 + k) ** 2)
    det = fxx * fyy - fxy * fxy
    nx = -(fyy * fx - fxy * fy) / det
    ny = -(-fxy * fx + fxx * fy) / det
    print(f"LogisticNewton: T1={t1:.6f}, T2={t2:.6f}, true={true_z:.6f}, |E2|={abs(true_z-t2):.6f}, newton=({nx:.6f}, {ny:.6f})")

if __name__ == "__main__":
    eval_exp_cos(0.0, 0.0, 0.4, 0.2)
    eval_logistic(0.5, 0.5, -0.4, -0.3)`,

  typescript: `// Kenan AY - Thomas' Calculus 13e §14.9 Taylor's Formula for Two Variables
const sigmoid = (u: number): number => 1 / (1 + Math.exp(-u));

function evalExpCos(x0: number, y0: number, h: number, k: number): void {
  const ex = Math.exp(x0), cy = Math.cos(y0), sy = Math.sin(y0);
  const z0 = ex * cy, fx = ex * cy, fy = -ex * sy;
  const fxx = ex * cy, fxy = -ex * sy, fyy = -ex * cy;
  const t1 = z0 + fx * h + fy * k;
  const t2 = t1 + 0.5 * (fxx * h * h + 2 * fxy * h * k + fyy * k * k);
  const trueZ = Math.exp(x0 + h) * Math.cos(y0 + k);
  console.log(
    \`ExpCos: T1=\${t1.toFixed(6)}, T2=\${t2.toFixed(6)}, true=\${trueZ.toFixed(6)}, |E1|=\${Math.abs(trueZ - t1).toFixed(6)}, |E2|=\${Math.abs(trueZ - t2).toFixed(6)}\`
  );
}

function evalLogistic(x0: number, y0: number, h: number, k: number): void {
  const u = x0 + y0;
  const s = sigmoid(u), p = s * (1 - s);
  const z0 = Math.log1p(Math.exp(u)) + 0.5 * (x0 * x0 + 2 * y0 * y0);
  const fx = s + x0, fy = s + 2 * y0;
  const fxx = p + 1, fxy = p, fyy = p + 2;
  const t1 = z0 + fx * h + fy * k;
  const t2 = t1 + 0.5 * (fxx * h * h + 2 * fxy * h * k + fyy * k * k);
  const u1 = x0 + h + (y0 + k);
  const trueZ =
    Math.log1p(Math.exp(u1)) + 0.5 * (Math.pow(x0 + h, 2) + 2 * Math.pow(y0 + k, 2));
  const det = fxx * fyy - fxy * fxy;
  const nx = -(fyy * fx - fxy * fy) / det;
  const ny = -(-fxy * fx + fxx * fy) / det;
  console.log(
    \`LogisticNewton: T1=\${t1.toFixed(6)}, T2=\${t2.toFixed(6)}, true=\${trueZ.toFixed(6)}, |E2|=\${Math.abs(trueZ - t2).toFixed(6)}, newton=(\${nx.toFixed(6)}, \${ny.toFixed(6)})\`
  );
}

evalExpCos(0.0, 0.0, 0.4, 0.2);
evalLogistic(0.5, 0.5, -0.4, -0.3);`,

  cpp: `// Kenan AY - Thomas' Calculus 13e §14.9 Taylor's Formula for Two Variables
#include <cmath>
#include <iomanip>
#include <iostream>

double sigmoid(double u) { return 1.0 / (1.0 + std::exp(-u)); }

int main() {
  std::cout << std::fixed << std::setprecision(6);

  {
    double x0 = 0.0, y0 = 0.0, h = 0.4, k = 0.2;
    double ex = std::exp(x0), cy = std::cos(y0), sy = std::sin(y0);
    double z0 = ex * cy, fx = ex * cy, fy = -ex * sy;
    double fxx = ex * cy, fxy = -ex * sy, fyy = -ex * cy;
    double t1 = z0 + fx * h + fy * k;
    double t2 = t1 + 0.5 * (fxx * h * h + 2.0 * fxy * h * k + fyy * k * k);
    double true_z = std::exp(x0 + h) * std::cos(y0 + k);
    std::cout << "ExpCos: T1=" << t1 << ", T2=" << t2 << ", true=" << true_z
              << ", |E1|=" << std::abs(true_z - t1)
              << ", |E2|=" << std::abs(true_z - t2) << "\\n";
  }

  {
    double x0 = 0.5, y0 = 0.5, h = -0.4, k = -0.3;
    double u = x0 + y0;
    double s = sigmoid(u), p = s * (1.0 - s);
    double z0 = std::log1p(std::exp(u)) + 0.5 * (x0 * x0 + 2.0 * y0 * y0);
    double fx = s + x0, fy = s + 2.0 * y0;
    double fxx = p + 1.0, fxy = p, fyy = p + 2.0;
    double t1 = z0 + fx * h + fy * k;
    double t2 = t1 + 0.5 * (fxx * h * h + 2.0 * fxy * h * k + fyy * k * k);
    double u1 = (x0 + h) + (y0 + k);
    double true_z = std::log1p(std::exp(u1)) +
                    0.5 * (std::pow(x0 + h, 2) + 2.0 * std::pow(y0 + k, 2));
    double det = fxx * fyy - fxy * fxy;
    double nx = -(fyy * fx - fxy * fy) / det;
    double ny = -(-fxy * fx + fxx * fy) / det;
    std::cout << "LogisticNewton: T1=" << t1 << ", T2=" << t2
              << ", true=" << true_z << ", |E2|=" << std::abs(true_z - t2)
              << ", newton=(" << nx << ", " << ny << ")\\n";
  }
  return 0;
}`,

  rust: `// Kenan AY - Thomas' Calculus 13e §14.9 Taylor's Formula for Two Variables
fn sigmoid(u: f64) -> f64 {
    1.0 / (1.0 + (-u).exp())
}

fn main() {
    {
        let (x0, y0, h, k) = (0.0_f64, 0.0_f64, 0.4_f64, 0.2_f64);
        let (ex, cy, sy) = (x0.exp(), y0.cos(), y0.sin());
        let (z0, fx, fy) = (ex * cy, ex * cy, -ex * sy);
        let (fxx, fxy, fyy) = (ex * cy, -ex * sy, -ex * cy);
        let t1 = z0 + fx * h + fy * k;
        let t2 = t1 + 0.5 * (fxx * h * h + 2.0 * fxy * h * k + fyy * k * k);
        let true_z = (x0 + h).exp() * (y0 + k).cos();
        println!(
            "ExpCos: T1={t1:.6}, T2={t2:.6}, true={true_z:.6}, |E1|={:.6}, |E2|={:.6}",
            (true_z - t1).abs(),
            (true_z - t2).abs()
        );
    }

    {
        let (x0, y0, h, k) = (0.5_f64, 0.5_f64, -0.4_f64, -0.3_f64);
        let u = x0 + y0;
        let s = sigmoid(u);
        let p = s * (1.0 - s);
        let z0 = u.exp().ln_1p() + 0.5 * (x0 * x0 + 2.0 * y0 * y0);
        let (fx, fy) = (s + x0, s + 2.0 * y0);
        let (fxx, fxy, fyy) = (p + 1.0, p, p + 2.0);
        let t1 = z0 + fx * h + fy * k;
        let t2 = t1 + 0.5 * (fxx * h * h + 2.0 * fxy * h * k + fyy * k * k);
        let u1 = (x0 + h) + (y0 + k);
        let true_z = u1.exp().ln_1p() + 0.5 * ((x0 + h).powi(2) + 2.0 * (y0 + k).powi(2));
        let det = fxx * fyy - fxy * fxy;
        let nx = -(fyy * fx - fxy * fy) / det;
        let ny = -(-fxy * fx + fxx * fy) / det;
        println!(
            "LogisticNewton: T1={t1:.6}, T2={t2:.6}, true={true_z:.6}, |E2|={:.6}, newton=({nx:.6}, {ny:.6})",
            (true_z - t2).abs()
        );
    }
}`
};
