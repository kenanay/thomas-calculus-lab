/**
 * Polyglot code snippets for Linearization and Differentials - Thomas' Calculus 13e Section 3.11
 * Python, TypeScript, C++, Rust examples.
 * All examples evaluate the canonical golden cases:
 *   1. Linearization of f(x) = sqrt(1 + x) at a = 0 for x = 0.2:
 *      L(0.2) = 1 + 0.5 * 0.2 = 1.100000
 *      f(0.2) = sqrt(1.2) = 1.095445
 *      dy = 0.100000, Delta y = 0.095445
 *      Error = |1.100000 - 1.095445| = 0.004555
 *   2. Sphere Volume Differential Uncertainty: r = 10.0, dr = 0.1:
 *      V = 4/3 * pi * 10^3 = 4188.790205
 *      dV = 4 * pi * 10^2 * 0.1 = 40 * pi = 125.663706
 *      Relative Error = dV / V = 3 * (dr / r) = 0.030000 (3.00%)
 */

export type CodeLanguage = 'python' | 'typescript' | 'cpp' | 'rust';

export type CodeSnippet = Readonly<{
  language: CodeLanguage;
  title: { readonly tr: string; readonly en: string };
  code: string;
  explanation: { readonly tr: string; readonly en: string };
}>;

const pythonSnippet: CodeSnippet = {
  language: 'python',
  title: {
    tr: 'Python: Lineerleştirme ve Diferansiyel Hata Yayılımı',
    en: 'Python: Linearization & Differential Uncertainty Propagation',
  },
  code: `import math

def linearize_sqrt(x: float = 0.2, a: float = 0.0):
    if x <= -1.0 or a <= -1.0:
        raise ValueError("x ve a değerleri -1'den büyük olmalıdır.")
    f_a = math.sqrt(1.0 + a)
    f_prime_a = 0.5 / math.sqrt(1.0 + a)
    dx = x - a
    l_x = f_a + f_prime_a * dx
    f_x = math.sqrt(1.0 + x)
    dy = f_prime_a * dx
    delta_y = f_x - f_a
    error = abs(f_x - l_x)
    return {
        "x": x,
        "a": a,
        "L_x": l_x,
        "f_x": f_x,
        "dy": dy,
        "delta_y": delta_y,
        "error": error
    }

def sphere_differential_error(r: float = 10.0, dr: float = 0.1):
    if r <= 0.0:
        raise ValueError("Yarıçap r pozitif olmalıdır.")
    v = (4.0 / 3.0) * math.pi * (r ** 3)
    dv = 4.0 * math.pi * (r ** 2) * dr
    actual_next = (4.0 / 3.0) * math.pi * ((r + dr) ** 3)
    delta_v = actual_next - v
    rel_error = dv / v  # = 3 * (dr / r)
    return {"r": r, "dr": dr, "V": v, "dV": dv, "delta_V": delta_v, "relative_error": rel_error}

# Altın nokta çıktıları:
res_sqrt = linearize_sqrt(0.2, 0.0)
print(f"sqrt(1+x): L(0.2) = {res_sqrt['L_x']:.6f}, f(0.2) = {res_sqrt['f_x']:.6f}, Hata = {res_sqrt['error']:.6f}")

res_sphere = sphere_differential_error(10.0, 0.1)
print(f"Küre Hacmi: V = {res_sphere['V']:.4f}, dV = {res_sphere['dV']:.4f}, Bağıl Hata = %{res_sphere['relative_error']*100:.2f}")
`,
  explanation: {
    tr: 'Karekök için L(0.2)=1.100000, f(0.2)≈1.095445 ve küre için %3 bağıl diferansiyel hatasını çift duyarlıklı hesaplar.',
    en: 'Computes L(0.2)=1.100000, f(0.2)≈1.095445 for sqrt and 3% relative differential error for the sphere.',
  },
};

const typescriptSnippet: CodeSnippet = {
  language: 'typescript',
  title: {
    tr: 'TypeScript: Tip Güvenli Lineerleştirme ve Hata Modeli',
    en: 'TypeScript: Type-Safe Linearization & Error Model',
  },
  code: `export interface LinearizationResult {
  readonly x: number;
  readonly a: number;
  readonly linearVal: number;
  readonly actualVal: number;
  readonly dy: number;
  readonly deltaY: number;
  readonly approxError: number;
}

export function linearizeSqrt(x: number = 0.2, a: number = 0.0): LinearizationResult {
  if (x <= -1 || a <= -1) throw new Error('x and a must be > -1');
  const fA = Math.sqrt(1 + a);
  const fPrimeA = 0.5 / Math.sqrt(1 + a);
  const dx = x - a;
  const linearVal = fA + fPrimeA * dx;
  const actualVal = Math.sqrt(1 + x);
  const dy = fPrimeA * dx;
  const deltaY = actualVal - fA;
  const approxError = Math.abs(actualVal - linearVal);

  return { x, a, linearVal, actualVal, dy, deltaY, approxError };
}

export function sphereVolumeUncertainty(radius: number = 10, dr: number = 0.1) {
  if (radius <= 0) throw new Error('Radius must be positive');
  const volume = (4 / 3) * Math.PI * Math.pow(radius, 3);
  const dV = 4 * Math.PI * Math.pow(radius, 2) * dr;
  const relativeError = dV / volume; // 3 * (dr / radius)
  return { radius, dr, volume, dV, relativeError };
}

const sqrtGolden = linearizeSqrt(0.2, 0);
console.log(\`L(0.2) = \${sqrtGolden.linearVal.toFixed(6)}, f(0.2) = \${sqrtGolden.actualVal.toFixed(6)}\`);
`,
  explanation: {
    tr: 'Tam tür güvenliği ve değişmez arayüz ile lineerleştirme ve küre hacim hatasını hesaplar.',
    en: 'Computes linearization and sphere volume uncertainty with immutable type safety.',
  },
};

const cppSnippet: CodeSnippet = {
  language: 'cpp',
  title: {
    tr: 'C++20: Yüksek Başarımlı Lineerleştirme ve Taylor 1. Mertebe',
    en: 'C++20: High-Performance Linearization & First-Order Taylor',
  },
  code: `#include <iostream>
#include <cmath>
#include <numbers>
#include <iomanip>

struct LinearizationResult {
    double x;
    double a;
    double L_x;
    double f_x;
    double dy;
    double delta_y;
    double error;
};

LinearizationResult linearizeSqrt(double x = 0.2, double a = 0.0) {
    if (x <= -1.0 || a <= -1.0) throw std::invalid_argument("Domain error: x, a > -1");
    double f_a = std::sqrt(1.0 + a);
    double f_prime_a = 0.5 / std::sqrt(1.0 + a);
    double dx = x - a;
    double L_x = f_a + f_prime_a * dx;
    double f_x = std::sqrt(1.0 + x);
    double dy = f_prime_a * dx;
    double delta_y = f_x - f_a;
    double error = std::abs(f_x - L_x);
    return {x, a, L_x, f_x, dy, delta_y, error};
}

int main() {
    auto res = linearizeSqrt(0.2, 0.0);
    std::cout << std::fixed << std::setprecision(6);
    std::cout << "L(0.2) = " << res.L_x << "\\n";
    std::cout << "f(0.2) = " << res.f_x << "\\n";
    std::cout << "Hata   = " << res.error << "\\n";

    double r = 10.0, dr = 0.1;
    double V = (4.0 / 3.0) * std::numbers::pi * std::pow(r, 3);
    double dV = 4.0 * std::numbers::pi * std::pow(r, 2) * dr;
    double rel_error = dV / V; // 3.0 * (dr / r) = 0.03
    std::cout << "Kure Hacim Belirsizligi: dV = " << dV << ", Bagil Hata = %" << rel_error * 100.0 << "\\n";
    return 0;
}
`,
  explanation: {
    tr: 'Modern C++20 std::numbers::pi ve IEEE 754 çift duyarlılık ile analitik yaklaşımları derler.',
    en: 'Compiles analytic approximations with modern C++20 std::numbers::pi and IEEE 754 precision.',
  },
};

const rustSnippet: CodeSnippet = {
  language: 'rust',
  title: {
    tr: 'Rust: Sıfır Maliyetli Soyutlama ile Diferansiyel Hata Modeli',
    en: 'Rust: Zero-Cost Abstraction Differential Error Model',
  },
  code: `use std::f64::consts::PI;

#[derive(Debug, Clone, Copy)]
pub struct LinearizationResult {
    pub x: f64,
    pub a: f64,
    pub l_x: f64,
    pub f_x: f64,
    pub dy: f64,
    pub delta_y: f64,
    pub error: f64,
}

pub fn linearize_sqrt(x: f64, a: f64) -> Result<LinearizationResult, &'static str> {
    if x <= -1.0 || a <= -1.0 {
        return Err("x ve a > -1 olmalidir.");
    }
    let f_a = (1.0 + a).sqrt();
    let f_prime_a = 0.5 / (1.0 + a).sqrt();
    let dx = x - a;
    let l_x = f_a + f_prime_a * dx;
    let f_x = (1.0 + x).sqrt();
    let dy = f_prime_a * dx;
    let delta_y = f_x - f_a;
    let error = (f_x - l_x).abs();

    Ok(LinearizationResult { x, a, l_x, f_x, dy, delta_y, error })
}

pub fn sphere_differential(r: f64, dr: f64) -> (f64, f64, f64) {
    let volume = (4.0 / 3.0) * PI * r.powi(3);
    let dv = 4.0 * PI * r.powi(2) * dr;
    let rel_error = dv / volume;
    (volume, dv, rel_error)
}

fn main() {
    let res = linearize_sqrt(0.2, 0.0).expect("Gecerli deger");
    println!("L(0.2) = {:.6}, f(0.2) = {:.6}, Hata = {:.6}", res.l_x, res.f_x, res.error);

    let (v, dv, rel_err) = sphere_differential(10.0, 0.1);
    println!("Kure: V = {:.4}, dV = {:.4}, Bagil Hata = %{:.2}", v, dv, rel_err * 100.0);
}
`,
  explanation: {
    tr: 'Rust Result türüyle güvenli tanım aralığı denetimi ve sıfır maliyetli matematiksel hesaplama sağlar.',
    en: 'Provides safe domain checking with Rust Result types and zero-cost arithmetic evaluation.',
  },
};

export const LINEARIZATION_SNIPPETS: readonly CodeSnippet[] = [
  pythonSnippet,
  typescriptSnippet,
  cppSnippet,
  rustSnippet,
];

export function getLinearizationSnippet(language: CodeLanguage): CodeSnippet {
  const found = LINEARIZATION_SNIPPETS.find((s) => s.language === language);
  if (!found) throw new Error(`Unknown language: ${language}`);
  return found;
}
