export type SurfIntSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const SURF_INT_GOLDEN_OUTPUT = `Cone12 exactScalar=2.961922 numScalar=2.956780 exactFlux=2.094395 numFlux=2.090759 cells=144
Paraboloid12 exactScalar=5.330414 numScalar=5.324910 exactFlux=4.712389 numFlux=4.706935 cells=144
CfdCylinder12 exactScalar=25.132741 numScalar=25.132741 exactFlux=25.132741 numFlux=25.132741 cells=144`;

export const SURF_INT_SNIPPETS: Record<SurfIntSnippetLang, string> = {
  python: `import math

def eval_point(model: str, u: float, v: float, a: float):
    cv, sv = math.cos(v), math.sin(v)
    if model == "cone":
        x, y, z = u * cv, u * sv, u
        nx, ny, nz = -u * cv, -u * sv, u
        fx, fy, fz, g = 0.0, 0.0, z, z
    elif model == "paraboloid":
        x, y, z = u * cv, u * sv, a * a - u * u
        nx, ny, nz = 2.0 * u * u * cv, 2.0 * u * u * sv, u
        fx, fy, fz, g = x, y, z, 1.0
    else:  # CFD Cylinder: x^2 + y^2 = a^2, z in [0, 2a]
        x, y, z = a * cv, a * sv, u
        nx, ny, nz = a * cv, a * sv, 0.0
        rf = 1.0 + z / a
        fx, fy, fz, g = x * rf - y, y * rf + x, 0.0, rf
    nmag = math.sqrt(nx * nx + ny * ny + nz * nz)
    flux_density = fx * nx + fy * ny + fz * nz
    return g * nmag, flux_density

def solve(label: str, model: str, a: float, u_max: float, n: int, exact_s: float, exact_f: float):
    du, dv = u_max / n, (2.0 * math.pi) / n
    num_s, num_f = 0.0, 0.0
    for i in range(n):
        um = (i + 0.5) * du
        for j in range(n):
            vm = (j + 0.5) * dv
            sd, fd = eval_point(model, um, vm, a)
            num_s += sd * du * dv
            num_f += fd * du * dv
    print(f"{label} exactScalar={exact_s:.6f} numScalar={num_s:.6f} exactFlux={exact_f:.6f} numFlux={num_f:.6f} cells={n*n}")

a = 1.0
solve("Cone12", "cone", a, a, 12, (2.0 * math.pi * math.sqrt(2.0) / 3.0) * a**3, (2.0 * math.pi / 3.0) * a**3)
solve("Paraboloid12", "paraboloid", a, a, 12, (math.pi / 6.0) * ((1.0 + 4.0 * a * a) ** 1.5 - 1.0), 1.5 * math.pi * a**4)
solve("CfdCylinder12", "cylinder", a, 2.0 * a, 12, 8.0 * math.pi * a**2, 8.0 * math.pi * a**3)`,

  typescript: `import { evaluateSurfaceIntegrals } from '@calculus/math-core';

const cases = [
  { label: 'Cone12', modelId: 'thomas-ex1-cone-scalar' as const },
  { label: 'Paraboloid12', modelId: 'thomas-ex2-paraboloid-flux' as const },
  { label: 'CfdCylinder12', modelId: 'ai-cfd-cylinder-flux' as const }
];

for (const c of cases) {
  const res = evaluateSurfaceIntegrals({
    modelId: c.modelId,
    scaleA: 1.0,
    gridN: 12,
    orientation: 'outward',
    probeUFrac: 0.55,
    probeVFrac: 0.2
  });
  console.log(
    \`\${c.label} exactScalar=\${res.exactScalar.toFixed(6)} numScalar=\${res.numericalScalar.toFixed(6)} exactFlux=\${res.exactFlux.toFixed(6)} numFlux=\${res.numericalFlux.toFixed(6)} cells=\${res.cellCount}\`
  );
}`,

  cpp: `#include <cmath>
#include <cstdio>
#include <string>

struct Dens { double scalar_d, flux_d; };

Dens eval_point(const std::string& model, double u, double v, double a) {
    double cv = std::cos(v), sv = std::sin(v);
    double x = 0, y = 0, z = 0, nx = 0, ny = 0, nz = 0;
    double fx = 0, fy = 0, fz = 0, g = 0;
    if (model == "cone") {
        x = u * cv; y = u * sv; z = u;
        nx = -u * cv; ny = -u * sv; nz = u;
        fx = 0.0; fy = 0.0; fz = z; g = z;
    } else if (model == "paraboloid") {
        x = u * cv; y = u * sv; z = a * a - u * u;
        nx = 2.0 * u * u * cv; ny = 2.0 * u * u * sv; nz = u;
        fx = x; fy = y; fz = z; g = 1.0;
    } else {
        x = a * cv; y = a * sv; z = u;
        nx = a * cv; ny = a * sv; nz = 0.0;
        double rf = 1.0 + z / a;
        fx = x * rf - y; fy = y * rf + x; fz = 0.0; g = rf;
    }
    double nmag = std::sqrt(nx * nx + ny * ny + nz * nz);
    return {g * nmag, fx * nx + fy * ny + fz * nz};
}

void solve(const char* label, const std::string& model, double a, double u_max, int n, double exact_s, double exact_f) {
    constexpr double PI = 3.14159265358979323846;
    double du = u_max / n, dv = (2.0 * PI) / n;
    double num_s = 0.0, num_f = 0.0;
    for (int i = 0; i < n; ++i) {
        double um = (i + 0.5) * du;
        for (int j = 0; j < n; ++j) {
            double vm = (j + 0.5) * dv;
            Dens d = eval_point(model, um, vm, a);
            num_s += d.scalar_d * du * dv;
            num_f += d.flux_d * du * dv;
        }
    }
    std::printf("%s exactScalar=%.6f numScalar=%.6f exactFlux=%.6f numFlux=%.6f cells=%d\\n",
                label, exact_s, num_s, exact_f, num_f, n * n);
}

int main() {
    constexpr double PI = 3.14159265358979323846;
    double a = 1.0;
    solve("Cone12", "cone", a, a, 12, (2.0 * PI * std::sqrt(2.0) / 3.0) * a * a * a, (2.0 * PI / 3.0) * a * a * a);
    solve("Paraboloid12", "paraboloid", a, a, 12, (PI / 6.0) * (std::pow(1.0 + 4.0 * a * a, 1.5) - 1.0), 1.5 * PI * a * a * a * a);
    solve("CfdCylinder12", "cylinder", a, 2.0 * a, 12, 8.0 * PI * a * a, 8.0 * PI * a * a * a);
}`,

  rust: `use std::f64::consts::PI;

fn eval_point(model: &str, u: f64, v: f64, a: f64) -> (f64, f64) {
    let (cv, sv) = (v.cos(), v.sin());
    let (nx, ny, nz, fx, fy, fz, g) = match model {
        "cone" => {
            let z = u;
            (-u * cv, -u * sv, u, 0.0, 0.0, z, z)
        }
        "paraboloid" => {
            let (x, y, z) = (u * cv, u * sv, a * a - u * u);
            (2.0 * u * u * cv, 2.0 * u * u * sv, u, x, y, z, 1.0)
        }
        _ => {
            let (x, y, z) = (a * cv, a * sv, u);
            let rf = 1.0 + z / a;
            (a * cv, a * sv, 0.0, x * rf - y, y * rf + x, 0.0, rf)
        }
    };
    let nmag = (nx * nx + ny * ny + nz * nz).sqrt();
    (g * nmag, fx * nx + fy * ny + fz * nz)
}

fn solve(label: &str, model: &str, a: f64, u_max: f64, n: usize, exact_s: f64, exact_f: f64) {
    let (du, dv) = (u_max / (n as f64), (2.0 * PI) / (n as f64));
    let (mut num_s, mut num_f) = (0.0, 0.0);
    for i in 0..n {
        let um = ((i as f64) + 0.5) * du;
        for j in 0..n {
            let vm = ((j as f64) + 0.5) * dv;
            let (sd, fd) = eval_point(model, um, vm, a);
            num_s += sd * du * dv;
            num_f += fd * du * dv;
        }
    }
    println!("{label} exactScalar={exact_s:.6} numScalar={num_s:.6} exactFlux={exact_f:.6} numFlux={num_f:.6} cells={}", n * n);
}

fn main() {
    let a = 1.0_f64;
    solve("Cone12", "cone", a, a, 12, (2.0 * PI * 2.0_f64.sqrt() / 3.0) * a.powi(3), (2.0 * PI / 3.0) * a.powi(3));
    solve("Paraboloid12", "paraboloid", a, a, 12, (PI / 6.0) * ((1.0 + 4.0 * a * a).powf(1.5) - 1.0), 1.5 * PI * a.powi(4));
    solve("CfdCylinder12", "cylinder", a, 2.0 * a, 12, 8.0 * PI * a * a, 8.0 * PI * a.powi(3));
}`
};
