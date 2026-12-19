export type SurfAreaSnippetLang = 'python' | 'typescript' | 'cpp' | 'rust';

export const SURF_AREA_GOLDEN_OUTPUT = `Cone12 exact=4.442883 param=4.442883 mesh=4.318121 tris=288
Paraboloid12 exact=5.330414 param=5.324910 mesh=5.199452 tris=288
TorusMesh12 exact=59.217626 param=59.217626 mesh=56.895242 tris=288`;

export const SURF_AREA_SNIPPETS: Record<SurfAreaSnippetLang, string> = {
  python: `import math

def eval_surface(model: str, u: float, v: float, a: float):
    if model == "cone":
        cv, sv = math.cos(v), math.sin(v)
        x, y, z = u * cv, u * sv, u
        ru, rv = (cv, sv, 1.0), (-u * sv, u * cv, 0.0)
    elif model == "paraboloid":
        cv, sv = math.cos(v), math.sin(v)
        x, y, z = u * cv, u * sv, u * u
        ru, rv = (cv, sv, 2.0 * u), (-u * sv, u * cv, 0.0)
    else:  # 3D Torus Mesh: R = 2a, r = 0.75a
        R, r = 2.0 * a, 0.75 * a
        cu, su, cv, sv = math.cos(u), math.sin(u), math.cos(v), math.sin(v)
        ring = R + r * cu
        x, y, z = ring * cv, ring * sv, r * su
        ru = (-r * su * cv, -r * su * sv, r * cu)
        rv = (-ring * sv, ring * cv, 0.0)
    nx = ru[1] * rv[2] - ru[2] * rv[1]
    ny = ru[2] * rv[0] - ru[0] * rv[2]
    nz = ru[0] * rv[1] - ru[1] * rv[0]
    return (x, y, z, math.sqrt(nx * nx + ny * ny + nz * nz))

def tri_area(p0, p1, p2) -> float:
    ux, uy, uz = p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]
    vx, vy, vz = p2[0] - p0[0], p2[1] - p0[1], p2[2] - p0[2]
    nx = uy * vz - uz * vy
    ny = uz * vx - ux * vz
    nz = ux * vy - uy * vx
    return 0.5 * math.sqrt(nx * nx + ny * ny + nz * nz)

def solve(label: str, model: str, a: float, u_max: float, n: int, exact: float):
    du, dv = u_max / n, (2.0 * math.pi) / n
    param_area, mesh_area = 0.0, 0.0
    for i in range(n):
        u0, u1, um = i * du, (i + 1) * du, (i + 0.5) * du
        for j in range(n):
            v0, v1, vm = j * dv, (j + 1) * dv, (j + 0.5) * dv
            param_area += eval_surface(model, um, vm, a)[3] * du * dv
            p00 = eval_surface(model, u0, v0, a)
            p10 = eval_surface(model, u1, v0, a)
            p01 = eval_surface(model, u0, v1, a)
            p11 = eval_surface(model, u1, v1, a)
            mesh_area += tri_area(p00, p10, p01) + tri_area(p11, p01, p10)
    print(f"{label} exact={exact:.6f} param={param_area:.6f} mesh={mesh_area:.6f} tris={2*n*n}")

a = 1.0
solve("Cone12", "cone", a, a, 12, math.pi * math.sqrt(2.0) * a * a)
solve("Paraboloid12", "paraboloid", a, a, 12, (math.pi / 6.0) * ((1.0 + 4.0 * a * a) ** 1.5 - 1.0))
solve("TorusMesh12", "torus", a, 2.0 * math.pi, 12, 6.0 * math.pi * math.pi * a * a)`,

  typescript: `import { evaluateSurfacesAndArea } from '@calculus/math-core';

const cases = [
  { label: 'Cone12', modelId: 'thomas-ex1-cone-frustum' as const },
  { label: 'Paraboloid12', modelId: 'thomas-ex3-paraboloid-cap' as const },
  { label: 'TorusMesh12', modelId: 'ai-torus-mesh-geometry' as const }
];

for (const c of cases) {
  const res = evaluateSurfacesAndArea({
    modelId: c.modelId,
    scaleA: 1.0,
    gridN: 12,
    probeUFrac: 0.55,
    probeVFrac: 0.2
  });
  console.log(
    \`\${c.label} exact=\${res.exactArea.toFixed(6)} param=\${res.parametricArea.toFixed(6)} mesh=\${res.meshTriangleArea.toFixed(6)} tris=\${res.triangleCount}\`
  );
}`,

  cpp: `#include <cmath>
#include <cstdio>
#include <string>

struct Pt { double x, y, z, nmag; };

Pt eval_surface(const std::string& model, double u, double v, double a) {
    double x = 0, y = 0, z = 0;
    double rux = 0, ruy = 0, ruz = 0, rvx = 0, rvy = 0, rvz = 0;
    if (model == "cone") {
        double cv = std::cos(v), sv = std::sin(v);
        x = u * cv; y = u * sv; z = u;
        rux = cv; ruy = sv; ruz = 1.0;
        rvx = -u * sv; rvy = u * cv; rvz = 0.0;
    } else if (model == "paraboloid") {
        double cv = std::cos(v), sv = std::sin(v);
        x = u * cv; y = u * sv; z = u * u;
        rux = cv; ruy = sv; ruz = 2.0 * u;
        rvx = -u * sv; rvy = u * cv; rvz = 0.0;
    } else {
        double R = 2.0 * a, r = 0.75 * a;
        double cu = std::cos(u), su = std::sin(u), cv = std::cos(v), sv = std::sin(v);
        double ring = R + r * cu;
        x = ring * cv; y = ring * sv; z = r * su;
        rux = -r * su * cv; ruy = -r * su * sv; ruz = r * cu;
        rvx = -ring * sv; rvy = ring * cv; rvz = 0.0;
    }
    double nx = ruy * rvz - ruz * rvy;
    double ny = ruz * rvx - rux * rvz;
    double nz = rux * rvy - ruy * rvx;
    return {x, y, z, std::sqrt(nx * nx + ny * ny + nz * nz)};
}

double tri_area(const Pt& p0, const Pt& p1, const Pt& p2) {
    double ux = p1.x - p0.x, uy = p1.y - p0.y, uz = p1.z - p0.z;
    double vx = p2.x - p0.x, vy = p2.y - p0.y, vz = p2.z - p0.z;
    double nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    return 0.5 * std::sqrt(nx * nx + ny * ny + nz * nz);
}

void solve(const char* label, const std::string& model, double a, double u_max, int n, double exact) {
    constexpr double PI = 3.14159265358979323846;
    double du = u_max / n, dv = (2.0 * PI) / n;
    double param_area = 0.0, mesh_area = 0.0;
    for (int i = 0; i < n; ++i) {
        double u0 = i * du, u1 = u0 + du, um = u0 + 0.5 * du;
        for (int j = 0; j < n; ++j) {
            double v0 = j * dv, v1 = v0 + dv, vm = v0 + 0.5 * dv;
            param_area += eval_surface(model, um, vm, a).nmag * du * dv;
            Pt p00 = eval_surface(model, u0, v0, a), p10 = eval_surface(model, u1, v0, a);
            Pt p01 = eval_surface(model, u0, v1, a), p11 = eval_surface(model, u1, v1, a);
            mesh_area += tri_area(p00, p10, p01) + tri_area(p11, p01, p10);
        }
    }
    std::printf("%s exact=%.6f param=%.6f mesh=%.6f tris=%d\\n",
                label, exact, param_area, mesh_area, 2 * n * n);
}

int main() {
    constexpr double PI = 3.14159265358979323846;
    double a = 1.0;
    solve("Cone12", "cone", a, a, 12, PI * std::sqrt(2.0) * a * a);
    solve("Paraboloid12", "paraboloid", a, a, 12, (PI / 6.0) * (std::pow(1.0 + 4.0 * a * a, 1.5) - 1.0));
    solve("TorusMesh12", "torus", a, 2.0 * PI, 12, 6.0 * PI * PI * a * a);
}`,

  rust: `use std::f64::consts::PI;

struct Pt { x: f64, y: f64, z: f64, nmag: f64 }

fn eval_surface(model: &str, u: f64, v: f64, a: f64) -> Pt {
    let (x, y, z, rux, ruy, ruz, rvx, rvy, rvz) = match model {
        "cone" => {
            let (cv, sv) = (v.cos(), v.sin());
            (u * cv, u * sv, u, cv, sv, 1.0, -u * sv, u * cv, 0.0)
        }
        "paraboloid" => {
            let (cv, sv) = (v.cos(), v.sin());
            (u * cv, u * sv, u * u, cv, sv, 2.0 * u, -u * sv, u * cv, 0.0)
        }
        _ => {
            let (big_r, r) = (2.0 * a, 0.75 * a);
            let (cu, su, cv, sv) = (u.cos(), u.sin(), v.cos(), v.sin());
            let ring = big_r + r * cu;
            (ring * cv, ring * sv, r * su,
             -r * su * cv, -r * su * sv, r * cu,
             -ring * sv, ring * cv, 0.0)
        }
    };
    let (nx, ny, nz) = (ruy * rvz - ruz * rvy, ruz * rvx - rux * rvz, rux * rvy - ruy * rvx);
    Pt { x, y, z, nmag: (nx * nx + ny * ny + nz * nz).sqrt() }
}

fn tri_area(p0: &Pt, p1: &Pt, p2: &Pt) -> f64 {
    let (ux, uy, uz) = (p1.x - p0.x, p1.y - p0.y, p1.z - p0.z);
    let (vx, vy, vz) = (p2.x - p0.x, p2.y - p0.y, p2.z - p0.z);
    let (nx, ny, nz) = (uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx);
    0.5 * (nx * nx + ny * ny + nz * nz).sqrt()
}

fn solve(label: &str, model: &str, a: f64, u_max: f64, n: usize, exact: f64) {
    let (du, dv) = (u_max / (n as f64), (2.0 * PI) / (n as f64));
    let (mut param_area, mut mesh_area) = (0.0, 0.0);
    for i in 0..n {
        let (u0, u1, um) = ((i as f64) * du, ((i + 1) as f64) * du, ((i as f64) + 0.5) * du);
        for j in 0..n {
            let (v0, v1, vm) = ((j as f64) * dv, ((j + 1) as f64) * dv, ((j as f64) + 0.5) * dv);
            param_area += eval_surface(model, um, vm, a).nmag * du * dv;
            let p00 = eval_surface(model, u0, v0, a);
            let p10 = eval_surface(model, u1, v0, a);
            let p01 = eval_surface(model, u0, v1, a);
            let p11 = eval_surface(model, u1, v1, a);
            mesh_area += tri_area(&p00, &p10, &p01) + tri_area(&p11, &p01, &p10);
        }
    }
    println!("{label} exact={exact:.6} param={param_area:.6} mesh={mesh_area:.6} tris={}", 2 * n * n);
}

fn main() {
    let a = 1.0_f64;
    solve("Cone12", "cone", a, a, 12, PI * 2.0_f64.sqrt() * a * a);
    solve("Paraboloid12", "paraboloid", a, a, 12, (PI / 6.0) * ((1.0 + 4.0 * a * a).powf(1.5) - 1.0));
    solve("TorusMesh12", "torus", a, 2.0 * PI, 12, 6.0 * PI * PI * a * a);
}`
};
