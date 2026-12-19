export type DivSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const DIV_GOLDEN_OUTPUT = `Box10 exact=3.000000 surface=3.000000 volume=3.000000 gap=0.000000
Sphere10 exact=7.539822 surface=7.593570 volume=7.507938 gap=0.085633
Conservation10 exact=16.000000 surface=16.080000 volume=16.080000 gap=0.000000`;

export const DIV_SNIPPETS: Record<DivSnippetLang, string> = {
  python: `import math

def solve_box(label: str, model: str, a: float, n: int, exact: float):
    lo = 0.0 if model == "box" else -a
    hi = a
    h = (hi - lo) / n
    dA, dV = h * h, h * h * h
    vol = 0.0
    for i in range(n):
        x = lo + (i + 0.5) * h
        for j in range(n):
            y = lo + (j + 0.5) * h
            for k in range(n):
                z = lo + (k + 0.5) * h
                div = 2.0 * (x + y + z) if model == "box" else 3.0 * a * a - (x * x + y * y + z * z)
                vol += div * dV
    surf = 0.0
    for i in range(n):
        u = lo + (i + 0.5) * h
        for j in range(n):
            v = lo + (j + 0.5) * h
            if model == "box":
                surf += (hi * hi - lo * lo) * 3.0 * dA
            else:
                fx_p, fx_n = hi * (a * a - u * u) - u, lo * (a * a - u * u) - u
                fy_p, fy_n = hi * (a * a - v * v) + u, lo * (a * a - v * v) + u
                fz_p, fz_n = hi * (a * a - u * u), lo * (a * a - u * u)
                surf += (fx_p - fx_n + fy_p - fy_n + fz_p - fz_n) * dA
    print(f"{label} exact={exact:.6f} surface={surf:.6f} volume={vol:.6f} gap={abs(surf - vol):.6f}")

def solve_sphere(label: str, a: float, n: int, exact: float):
    dr, dp, dt = a / n, math.pi / n, (2.0 * math.pi) / n
    vol, surf = 0.0, 0.0
    for i in range(n):
        rho = (i + 0.5) * dr
        for j in range(n):
            phi = (j + 0.5) * dp
            sp = math.sin(phi)
            for _ in range(n):
                vol += 3.0 * rho * rho * (rho * rho * sp) * dr * dp * dt
    for j in range(n):
        phi = (j + 0.5) * dp
        sp, cp = math.sin(phi), math.cos(phi)
        dsig = a * a * sp * dp * dt
        for k in range(n):
            th = (k + 0.5) * dt
            nx, ny, nz = sp * math.cos(th), sp * math.sin(th), cp
            x, y, z = a * nx, a * ny, a * nz
            surf += (x**3 * nx + y**3 * ny + z**3 * nz) * dsig
    print(f"{label} exact={exact:.6f} surface={surf:.6f} volume={vol:.6f} gap={abs(surf - vol):.6f}")

a = 1.0
solve_box("Box10", "box", a, 10, 3.0 * a**4)
solve_sphere("Sphere10", a, 10, (12.0 * math.pi / 5.0) * a**5)
solve_box("Conservation10", "conservation", a, 10, 16.0 * a**5)`,

  typescript: `import { evaluateDivergenceTheorem } from '@calculus/math-core';

const cases = [
  { label: 'Box10', modelId: 'thomas-ex1-box-expansion' as const },
  { label: 'Sphere10', modelId: 'thomas-ex2-sphere-cubic' as const },
  { label: 'Conservation10', modelId: 'ai-conservation-gauss-law' as const }
];

for (const c of cases) {
  const res = evaluateDivergenceTheorem({
    modelId: c.modelId,
    scaleA: 1.0,
    gridN: 10,
    fieldSign: 'source',
    probeFrac: 0.55
  });
  console.log(
    \`\${c.label} exact=\${res.exactValue.toFixed(6)} surface=\${res.surfaceFlux.toFixed(6)} volume=\${res.volumeDiv.toFixed(6)} gap=\${res.gaussGap.toFixed(6)}\`
  );
}`,

  cpp: `#include <cmath>
#include <cstdio>
#include <string>

void solve_box(const char* label, const std::string& model, double a, int n, double exact) {
    double lo = (model == "box") ? 0.0 : -a;
    double hi = a, h = (hi - lo) / n;
    double dA = h * h, dV = h * h * h;
    double vol = 0.0;
    for (int i = 0; i < n; ++i) {
        double x = lo + (i + 0.5) * h;
        for (int j = 0; j < n; ++j) {
            double y = lo + (j + 0.5) * h;
            for (int k = 0; k < n; ++k) {
                double z = lo + (k + 0.5) * h;
                double div = (model == "box") ? 2.0 * (x + y + z) : 3.0 * a * a - (x * x + y * y + z * z);
                vol += div * dV;
            }
        }
    }
    double surf = 0.0;
    for (int i = 0; i < n; ++i) {
        double u = lo + (i + 0.5) * h;
        for (int j = 0; j < n; ++j) {
            double v = lo + (j + 0.5) * h;
            if (model == "box") {
                surf += (hi * hi - lo * lo) * 3.0 * dA;
            } else {
                double fx_p = hi * (a * a - u * u) - u, fx_n = lo * (a * a - u * u) - u;
                double fy_p = hi * (a * a - v * v) + u, fy_n = lo * (a * a - v * v) + u;
                double fz_p = hi * (a * a - u * u), fz_n = lo * (a * a - u * u);
                surf += (fx_p - fx_n + fy_p - fy_n + fz_p - fz_n) * dA;
            }
        }
    }
    std::printf("%s exact=%.6f surface=%.6f volume=%.6f gap=%.6f\\n",
                label, exact, surf, vol, std::fabs(surf - vol));
}

void solve_sphere(const char* label, double a, int n, double exact) {
    constexpr double PI = 3.14159265358979323846;
    double dr = a / n, dp = PI / n, dt = (2.0 * PI) / n;
    double vol = 0.0, surf = 0.0;
    for (int i = 0; i < n; ++i) {
        double rho = (i + 0.5) * dr;
        for (int j = 0; j < n; ++j) {
            double phi = (j + 0.5) * dp;
            double sp = std::sin(phi);
            for (int k = 0; k < n; ++k) {
                vol += 3.0 * rho * rho * (rho * rho * sp) * dr * dp * dt;
            }
        }
    }
    for (int j = 0; j < n; ++j) {
        double phi = (j + 0.5) * dp;
        double sp = std::sin(phi), cp = std::cos(phi);
        double dsig = a * a * sp * dp * dt;
        for (int k = 0; k < n; ++k) {
            double th = (k + 0.5) * dt;
            double nx = sp * std::cos(th), ny = sp * std::sin(th), nz = cp;
            double x = a * nx, y = a * ny, z = a * nz;
            surf += (x * x * x * nx + y * y * y * ny + z * z * z * nz) * dsig;
        }
    }
    std::printf("%s exact=%.6f surface=%.6f volume=%.6f gap=%.6f\\n",
                label, exact, surf, vol, std::fabs(surf - vol));
}

int main() {
    constexpr double PI = 3.14159265358979323846;
    double a = 1.0;
    solve_box("Box10", "box", a, 10, 3.0 * std::pow(a, 4));
    solve_sphere("Sphere10", a, 10, (12.0 * PI / 5.0) * std::pow(a, 5));
    solve_box("Conservation10", "conservation", a, 10, 16.0 * std::pow(a, 5));
}`,

  rust: `use std::f64::consts::PI;

fn solve_box(label: &str, model: &str, a: f64, n: usize, exact: f64) {
    let lo = if model == "box" { 0.0 } else { -a };
    let hi = a;
    let h = (hi - lo) / (n as f64);
    let (da, dv) = (h * h, h * h * h);
    let mut vol = 0.0;
    for i in 0..n {
        let x = lo + ((i as f64) + 0.5) * h;
        for j in 0..n {
            let y = lo + ((j as f64) + 0.5) * h;
            for k in 0..n {
                let z = lo + ((k as f64) + 0.5) * h;
                let div = if model == "box" { 2.0 * (x + y + z) } else { 3.0 * a * a - (x * x + y * y + z * z) };
                vol += div * dv;
            }
        }
    }
    let mut surf = 0.0;
    for i in 0..n {
        let u = lo + ((i as f64) + 0.5) * h;
        for j in 0..n {
            let v = lo + ((j as f64) + 0.5) * h;
            if model == "box" {
                surf += (hi * hi - lo * lo) * 3.0 * da;
            } else {
                let (fx_p, fx_n) = (hi * (a * a - u * u) - u, lo * (a * a - u * u) - u);
                let (fy_p, fy_n) = (hi * (a * a - v * v) + u, lo * (a * a - v * v) + u);
                let (fz_p, fz_n) = (hi * (a * a - u * u), lo * (a * a - u * u));
                surf += (fx_p - fx_n + fy_p - fy_n + fz_p - fz_n) * da;
            }
        }
    }
    println!("{label} exact={exact:.6} surface={surf:.6} volume={vol:.6} gap={:.6}", (surf - vol).abs());
}

fn solve_sphere(label: &str, a: f64, n: usize, exact: f64) {
    let (dr, dp, dt) = (a / (n as f64), PI / (n as f64), (2.0 * PI) / (n as f64));
    let (mut vol, mut surf) = (0.0, 0.0);
    for i in 0..n {
        let rho = ((i as f64) + 0.5) * dr;
        for j in 0..n {
            let phi = ((j as f64) + 0.5) * dp;
            let sp = phi.sin();
            for _ in 0..n {
                vol += 3.0 * rho * rho * (rho * rho * sp) * dr * dp * dt;
            }
        }
    }
    for j in 0..n {
        let phi = ((j as f64) + 0.5) * dp;
        let (sp, cp) = (phi.sin(), phi.cos());
        let dsig = a * a * sp * dp * dt;
        for k in 0..n {
            let th = ((k as f64) + 0.5) * dt;
            let (nx, ny, nz) = (sp * th.cos(), sp * th.sin(), cp);
            let (x, y, z) = (a * nx, a * ny, a * nz);
            surf += (x.powi(3) * nx + y.powi(3) * ny + z.powi(3) * nz) * dsig;
        }
    }
    println!("{label} exact={exact:.6} surface={surf:.6} volume={vol:.6} gap={:.6}", (surf - vol).abs());
}

fn main() {
    let a = 1.0_f64;
    solve_box("Box10", "box", a, 10, 3.0 * a.powi(4));
    solve_sphere("Sphere10", a, 10, (12.0 * PI / 5.0) * a.powi(5));
    solve_box("Conservation10", "conservation", a, 10, 16.0 * a.powi(5));
}`
};
