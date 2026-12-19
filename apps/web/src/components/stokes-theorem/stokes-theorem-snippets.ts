export type StokesSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const STOKES_GOLDEN_OUTPUT = `Hemisphere12 exact=6.283185 boundary=6.283185 surface=6.301165 gap=0.017979
Paraboloid12 exact=4.712389 boundary=4.712389 surface=4.674210 gap=0.038179
VortexCoil12 exact=9.424778 boundary=9.424778 surface=9.441140 gap=0.016362`;

export const STOKES_SNIPPETS: Record<StokesSnippetLang, string> = {
  python: `import math

def solve(label: str, model: str, a: float, u_max: float, n: int, exact: float):
    du, dv = u_max / n, (2.0 * math.pi) / n
    surf = 0.0
    for i in range(n):
        um = (i + 0.5) * du
        for j in range(n):
            vm = (j + 0.5) * dv
            cv, sv = math.cos(vm), math.sin(vm)
            if model == "hemisphere":
                su, cu = math.sin(um), math.cos(um)
                x, y, z = a * su * cv, a * su * sv, a * cu
                nx, ny, nz = a * a * su * su * cv, a * a * su * su * sv, a * a * su * cu
                cx, cy, cz = 2.0 * y, -2.0 * x, 2.0
            elif model == "paraboloid":
                x, y, z = um * cv, um * sv, a * a - um * um
                nx, ny, nz = 2.0 * um * um * cv, 2.0 * um * um * sv, um
                cx, cy, cz = x, y, 3.0 * (x * x + y * y) - 2.0 * z
            else:
                x, y, z = um * cv, um * sv, a - um
                nx, ny, nz = um * cv, um * sv, um
                cx, cy, cz = -1.5 * x / a, -1.5 * y / a, 3.0 * (1.0 + z / a)
            surf += (cx * nx + cy * ny + cz * nz) * du * dv

    m = 4 * n
    dt = (2.0 * math.pi) / m
    circ = 0.0
    for k in range(m):
        tm = (k + 0.5) * dt
        ct, st = math.cos(tm), math.sin(tm)
        x, y, z = a * ct, a * st, 0.0
        tx, ty, tz = -a * st, a * ct, 0.0
        if model == "hemisphere":
            fx, fy, fz = -y, x, x * x + y * y
        elif model == "paraboloid":
            fx, fy, fz = -(y**3) + y * z, (x**3) - x * z, z * z
        else:
            f = 1.0 + z / a
            fx, fy, fz = -1.5 * y * f, 1.5 * x * f, 0.0
        circ += (fx * tx + fy * ty + fz * tz) * dt

    print(f"{label} exact={exact:.6f} boundary={circ:.6f} surface={surf:.6f} gap={abs(circ - surf):.6f}")

a = 1.0
solve("Hemisphere12", "hemisphere", a, math.pi / 2.0, 12, 2.0 * math.pi * a * a)
solve("Paraboloid12", "paraboloid", a, a, 12, 1.5 * math.pi * (a**4))
solve("VortexCoil12", "vortex", a, a, 12, 3.0 * math.pi * a * a)`,

  typescript: `import { evaluateStokesTheorem } from '@calculus/math-core';

const cases = [
  { label: 'Hemisphere12', modelId: 'thomas-ex1-hemisphere-swirl' as const },
  { label: 'Paraboloid12', modelId: 'thomas-ex2-paraboloid-cap' as const },
  { label: 'VortexCoil12', modelId: 'ai-3d-vortex-coil' as const }
];

for (const c of cases) {
  const res = evaluateStokesTheorem({
    modelId: c.modelId,
    scaleA: 1.0,
    gridN: 12,
    orientation: 'ccw-up',
    probeUFrac: 0.55,
    probeVFrac: 0.2
  });
  console.log(
    \`\${c.label} exact=\${res.exactValue.toFixed(6)} boundary=\${res.boundaryCirculation.toFixed(6)} surface=\${res.surfaceCurlFlux.toFixed(6)} gap=\${res.stokesGap.toFixed(6)}\`
  );
}`,

  cpp: `#include <cmath>
#include <cstdio>
#include <string>

void solve(const char* label, const std::string& model, double a, double u_max, int n, double exact) {
    constexpr double PI = 3.14159265358979323846;
    double du = u_max / n, dv = (2.0 * PI) / n;
    double surf = 0.0;
    for (int i = 0; i < n; ++i) {
        double um = (i + 0.5) * du;
        for (int j = 0; j < n; ++j) {
            double vm = (j + 0.5) * dv;
            double cv = std::cos(vm), sv = std::sin(vm);
            double x = 0, y = 0, z = 0, nx = 0, ny = 0, nz = 0, cx = 0, cy = 0, cz = 0;
            if (model == "hemisphere") {
                double su = std::sin(um), cu = std::cos(um);
                x = a * su * cv; y = a * su * sv; z = a * cu;
                nx = a * a * su * su * cv; ny = a * a * su * su * sv; nz = a * a * su * cu;
                cx = 2.0 * y; cy = -2.0 * x; cz = 2.0;
            } else if (model == "paraboloid") {
                x = um * cv; y = um * sv; z = a * a - um * um;
                nx = 2.0 * um * um * cv; ny = 2.0 * um * um * sv; nz = um;
                cx = x; cy = y; cz = 3.0 * (x * x + y * y) - 2.0 * z;
            } else {
                x = um * cv; y = um * sv; z = a - um;
                nx = um * cv; ny = um * sv; nz = um;
                cx = -1.5 * x / a; cy = -1.5 * y / a; cz = 3.0 * (1.0 + z / a);
            }
            surf += (cx * nx + cy * ny + cz * nz) * du * dv;
        }
    }
    int m = 4 * n;
    double dt = (2.0 * PI) / m, circ = 0.0;
    for (int k = 0; k < m; ++k) {
        double tm = (k + 0.5) * dt;
        double ct = std::cos(tm), st = std::sin(tm);
        double x = a * ct, y = a * st, z = 0.0;
        double tx = -a * st, ty = a * ct, tz = 0.0;
        double fx = 0, fy = 0, fz = 0;
        if (model == "hemisphere") {
            fx = -y; fy = x; fz = x * x + y * y;
        } else if (model == "paraboloid") {
            fx = -(y * y * y) + y * z; fy = (x * x * x) - x * z; fz = z * z;
        } else {
            double f = 1.0 + z / a;
            fx = -1.5 * y * f; fy = 1.5 * x * f; fz = 0.0;
        }
        circ += (fx * tx + fy * ty + fz * tz) * dt;
    }
    std::printf("%s exact=%.6f boundary=%.6f surface=%.6f gap=%.6f\\n",
                label, exact, circ, surf, std::fabs(circ - surf));
}

int main() {
    constexpr double PI = 3.14159265358979323846;
    double a = 1.0;
    solve("Hemisphere12", "hemisphere", a, PI / 2.0, 12, 2.0 * PI * a * a);
    solve("Paraboloid12", "paraboloid", a, a, 12, 1.5 * PI * a * a * a * a);
    solve("VortexCoil12", "vortex", a, a, 12, 3.0 * PI * a * a);
}`,

  rust: `use std::f64::consts::PI;

fn solve(label: &str, model: &str, a: f64, u_max: f64, n: usize, exact: f64) {
    let (du, dv) = (u_max / (n as f64), (2.0 * PI) / (n as f64));
    let mut surf = 0.0;
    for i in 0..n {
        let um = ((i as f64) + 0.5) * du;
        for j in 0..n {
            let vm = ((j as f64) + 0.5) * dv;
            let (cv, sv) = (vm.cos(), vm.sin());
            let (nx, ny, nz, cx, cy, cz) = match model {
                "hemisphere" => {
                    let (su, cu) = (um.sin(), um.cos());
                    let (x, y) = (a * su * cv, a * su * sv);
                    (a * a * su * su * cv, a * a * su * su * sv, a * a * su * cu, 2.0 * y, -2.0 * x, 2.0)
                }
                "paraboloid" => {
                    let (x, y, z) = (um * cv, um * sv, a * a - um * um);
                    (2.0 * um * um * cv, 2.0 * um * um * sv, um, x, y, 3.0 * (x * x + y * y) - 2.0 * z)
                }
                _ => {
                    let (x, y, z) = (um * cv, um * sv, a - um);
                    (um * cv, um * sv, um, -1.5 * x / a, -1.5 * y / a, 3.0 * (1.0 + z / a))
                }
            };
            surf += (cx * nx + cy * ny + cz * nz) * du * dv;
        }
    }
    let m = 4 * n;
    let dt = (2.0 * PI) / (m as f64);
    let mut circ = 0.0;
    for k in 0..m {
        let tm = ((k as f64) + 0.5) * dt;
        let (ct, st) = (tm.cos(), tm.sin());
        let (x, y, z) = (a * ct, a * st, 0.0);
        let (tx, ty, tz) = (-a * st, a * ct, 0.0);
        let (fx, fy, fz) = match model {
            "hemisphere" => (-y, x, x * x + y * y),
            "paraboloid" => (-(y.powi(3)) + y * z, x.powi(3) - x * z, z * z),
            _ => {
                let f = 1.0 + z / a;
                (-1.5 * y * f, 1.5 * x * f, 0.0)
            }
        };
        circ += (fx * tx + fy * ty + fz * tz) * dt;
    }
    println!("{label} exact={exact:.6} boundary={circ:.6} surface={surf:.6} gap={:.6}", (circ - surf).abs());
}

fn main() {
    let a = 1.0_f64;
    solve("Hemisphere12", "hemisphere", a, PI / 2.0, 12, 2.0 * PI * a * a);
    solve("Paraboloid12", "paraboloid", a, a, 12, 1.5 * PI * a.powi(4));
    solve("VortexCoil12", "vortex", a, a, 12, 3.0 * PI * a * a);
}`
};
