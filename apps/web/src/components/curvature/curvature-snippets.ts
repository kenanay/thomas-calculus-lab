/**
 * curvature-snippets.ts
 * Polyglot code examples: Python, TypeScript, C++, Rust
 * Thomas §13.4 Curvature and Normal Vectors
 * Developer: Kenan AY
 */

export const curvatureSnippetsPython = `# Thomas' Calculus §13.4: Curvature and Normal Vectors
# Developer: Kenan AY
import math

def vec3_norm(v):
    """Compute |v|."""
    return math.sqrt(v[0]**2 + v[1]**2 + v[2]**2)

def vec3_normalize(v):
    """Return unit vector v/|v|."""
    n = vec3_norm(v)
    return (v[0]/n, v[1]/n, v[2]/n) if n > 1e-12 else (0, 0, 0)

def vec3_cross(a, b):
    """Return a × b."""
    return (
        a[1]*b[2] - a[2]*b[1],
        a[2]*b[0] - a[0]*b[2],
        a[0]*b[1] - a[1]*b[0]
    )

def compute_curvature_helix345(t):
    """3-4-5 helix: r(t) = ⟨3cos t, 3sin t, 4t⟩, κ = 3/25."""
    ct, st = math.cos(t), math.sin(t)
    r = (3*ct, 3*st, 4*t)
    v = (-3*st, 3*ct, 4)
    a = (-3*ct, -3*st, 0)
    
    speed = vec3_norm(v)
    v_cross_a = vec3_cross(v, a)
    kappa = vec3_norm(v_cross_a) / (speed**3)
    
    return {"t": t, "curvature": kappa, "exact": 3/25}

# Golden test case
result = compute_curvature_helix345(1.0)
print(f"Helix345 t={result['t']:.2f}: κ={result['curvature']:.6f}, exact={result['exact']:.6f}")
`;

export const curvatureSnippetsTypeScript = `// Thomas' Calculus §13.4: Curvature and Normal Vectors
// Developer: Kenan AY

type Vec3 = [number, number, number];

function vec3Norm(v: Vec3): number {
  return Math.sqrt(v[0]**2 + v[1]**2 + v[2]**2);
}

function vec3Normalize(v: Vec3): Vec3 {
  const n = vec3Norm(v);
  return n > 1e-12 ? [v[0]/n, v[1]/n, v[2]/n] : [0, 0, 0];
}

function vec3Cross(a: Vec3, b: Vec3): Vec3 {
  return [
    a[1]*b[2] - a[2]*b[1],
    a[2]*b[0] - a[0]*b[2],
    a[0]*b[1] - a[1]*b[0]
  ];
}

function computeCurvatureHelix345(t: number) {
  // 3-4-5 helix: r(t) = ⟨3cos t, 3sin t, 4t⟩, κ = 3/25
  const ct = Math.cos(t), st = Math.sin(t);
  const r: Vec3 = [3*ct, 3*st, 4*t];
  const v: Vec3 = [-3*st, 3*ct, 4];
  const a: Vec3 = [-3*ct, -3*st, 0];
  
  const speed = vec3Norm(v);
  const vCrossA = vec3Cross(v, a);
  const kappa = vec3Norm(vCrossA) / (speed**3);
  
  return { t, curvature: kappa, exact: 3/25 };
}

// Golden test case
const result = computeCurvatureHelix345(1.0);
console.log(\`Helix345 t=\${result.t.toFixed(2)}: κ=\${result.curvature.toFixed(6)}, exact=\${result.exact.toFixed(6)}\`);
`;

export const curvatureSnippetsCpp = `// Thomas' Calculus §13.4: Curvature and Normal Vectors
// Developer: Kenan AY
#include <cmath>
#include <array>
#include <iostream>
#include <iomanip>

using Vec3 = std::array<double, 3>;

double vec3_norm(const Vec3& v) {
    return std::sqrt(v[0]*v[0] + v[1]*v[1] + v[2]*v[2]);
}

Vec3 vec3_cross(const Vec3& a, const Vec3& b) {
    return {
        a[1]*b[2] - a[2]*b[1],
        a[2]*b[0] - a[0]*b[2],
        a[0]*b[1] - a[1]*b[0]
    };
}

struct CurvatureResult {
    double t;
    double curvature;
    double exact;
};

CurvatureResult compute_curvature_helix345(double t) {
    // 3-4-5 helix: r(t) = ⟨3cos t, 3sin t, 4t⟩, κ = 3/25
    double ct = std::cos(t), st = std::sin(t);
    Vec3 r = {3*ct, 3*st, 4*t};
    Vec3 v = {-3*st, 3*ct, 4};
    Vec3 a = {-3*ct, -3*st, 0};
    
    double speed = vec3_norm(v);
    Vec3 v_cross_a = vec3_cross(v, a);
    double kappa = vec3_norm(v_cross_a) / (speed*speed*speed);
    
    return {t, kappa, 3.0/25.0};
}

int main() {
    auto result = compute_curvature_helix345(1.0);
    std::cout << std::fixed << std::setprecision(2)
              << "Helix345 t=" << result.t
              << std::setprecision(6)
              << ": κ=" << result.curvature
              << ", exact=" << result.exact << std::endl;
    return 0;
}
`;

export const curvatureSnippetsRust = `// Thomas' Calculus §13.4: Curvature and Normal Vectors
// Developer: Kenan AY

type Vec3 = [f64; 3];

fn vec3_norm(v: Vec3) -> f64 {
    (v[0]*v[0] + v[1]*v[1] + v[2]*v[2]).sqrt()
}

fn vec3_cross(a: Vec3, b: Vec3) -> Vec3 {
    [
        a[1]*b[2] - a[2]*b[1],
        a[2]*b[0] - a[0]*b[2],
        a[0]*b[1] - a[1]*b[0],
    ]
}

struct CurvatureResult {
    t: f64,
    curvature: f64,
    exact: f64,
}

fn compute_curvature_helix345(t: f64) -> CurvatureResult {
    // 3-4-5 helix: r(t) = ⟨3cos t, 3sin t, 4t⟩, κ = 3/25
    let (ct, st) = (t.cos(), t.sin());
    let _r: Vec3 = [3.0*ct, 3.0*st, 4.0*t];
    let v: Vec3 = [-3.0*st, 3.0*ct, 4.0];
    let a: Vec3 = [-3.0*ct, -3.0*st, 0.0];
    
    let speed = vec3_norm(v);
    let v_cross_a = vec3_cross(v, a);
    let kappa = vec3_norm(v_cross_a) / (speed*speed*speed);
    
    CurvatureResult { t, curvature: kappa, exact: 3.0/25.0 }
}

fn main() {
    let result = compute_curvature_helix345(1.0);
    println!("Helix345 t={:.2}: κ={:.6}, exact={:.6}", 
             result.t, result.curvature, result.exact);
}
`;
