/**
 * Polyglot code snippets for Thomas' Calculus 13e Section 7.3
 * Hyperbolic Functions (Hiperbolik Fonksiyonlar)
 *
 * Golden Case:
 * 1. Hyperbolic values at t = ln(2): cosh = 1.25, sinh = 0.75, tanh = 0.60, cosh^2 - sinh^2 = 1.0000
 * 2. Catenary cable (a = 10, L = 15): lowest = 10, highest ~ 23.5241, sag ~ 13.5241, arc length ~ 42.5862
 * 3. AI Tanh activation: tanh(1.0) ~ 0.7616, tanh'(1.0) ~ 0.4200; saturation at z=3.0 -> tanh'(3.0) ~ 0.0099
 *
 * Developer: Kenan AY
 */

export interface CodeSnippet {
  readonly language: 'python' | 'typescript' | 'cpp' | 'rust';
  readonly label: string;
  readonly filename: string;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
  readonly code: string;
}

export const HYPERBOLIC_SNIPPETS: Record<'python' | 'typescript' | 'cpp' | 'rust', CodeSnippet> = {
  python: {
    language: 'python',
    label: 'Python',
    filename: 'hyperbolic_functions.py',
    descriptionTr: 'Python 3 ile ln(2) altın durumu, katenar asılı kablo eğrisi ve Tanh aktivasyon türevi hesabı.',
    descriptionEn: 'Python 3 evaluation of ln(2) golden case, catenary hanging cable, and Tanh activation derivative.',
    code: `"""
Thomas' Calculus 13e Section 7.3 - Hyperbolic Functions
Golden Case:
1. t = ln(2) -> cosh = 1.25, sinh = 0.75, tanh = 0.60, cosh^2 - sinh^2 = 1.0
2. Catenary (a = 10, L = 15) -> Sag ~ 13.5241, Arc Length ~ 42.5862
3. AI Tanh Activation -> tanh'(z) = 1 - tanh^2(z)

Developer: Kenan AY
"""

import math

def hyperbolic_eval(t: float) -> tuple[float, float, float, float]:
    """Evaluates (cosh, sinh, tanh, sech) at parameter t."""
    c = math.cosh(t)
    s = math.sinh(t)
    th = math.tanh(t)
    sch = 1.0 / c
    return c, s, th, sch

def catenary_cable(a: float = 10.0, l_span: float = 15.0) -> tuple[float, float, float]:
    """Calculates catenary cable (y_lowest, sag, arc_length)."""
    y_low = a
    y_high = a * math.cosh(l_span / a)
    sag = y_high - y_low
    arc_len = 2.0 * a * math.sinh(l_span / a)
    return y_low, sag, arc_len

def tanh_activation(z: float) -> tuple[float, float]:
    """AI Bridge: Tanh output and analytical derivative tanh'(z) = 1 - tanh^2(z)."""
    th = math.tanh(z)
    deriv = 1.0 - th * th
    return th, deriv

if __name__ == "__main__":
    t_ln2 = math.log(2.0)
    c, s, th, sch = hyperbolic_eval(t_ln2)
    identity = c * c - s * s

    y_low, sag, arc_len = catenary_cable(10.0, 15.0)
    th_1, deriv_1 = tanh_activation(1.0)
    th_3, deriv_3 = tanh_activation(3.0)

    print("--- Thomas 7.3 Hyperbolic Functions ---")
    print(f"t = ln(2): cosh={c:.4f}, sinh={s:.4f}, tanh={th:.4f}")
    print(f"Identity: cosh^2 - sinh^2 = {identity:.6f} (Exact: 1.0)")
    print(f"Catenary Cable: Sag={sag:.4f}, Arc Length={arc_len:.4f}")
    print(f"AI Tanh(1.0): {th_1:.4f}, Deriv={deriv_1:.4f}")
    print(f"AI Tanh(3.0): {th_3:.4f}, Deriv={deriv_3:.6f} (Vanishing)")
`
  },
  typescript: {
    language: 'typescript',
    label: 'TypeScript',
    filename: 'hyperbolic-functions.ts',
    descriptionTr: 'TypeScript ile tam tip korumalı hiperbolik özdeşlikler, katenar profil ve Tanh doyum metriği.',
    descriptionEn: 'Type-safe TypeScript evaluation of hyperbolic identities, catenary profile, and Tanh saturation.',
    code: `/**
 * Thomas' Calculus 13e Section 7.3 - Hyperbolic Functions
 * Golden Case: t = ln(2) -> cosh = 1.25, sinh = 0.75, tanh = 0.60
 * Developer: Kenan AY
 */

export interface HyperbolicMetrics {
  readonly coshVal: number;
  readonly sinhVal: number;
  readonly tanhVal: number;
  readonly identityError: number;
}

export function evaluateHyperbolicGolden(t: number = Math.LN2): HyperbolicMetrics {
  const c = Math.cosh(t);
  const s = Math.sinh(t);
  const th = Math.tanh(t);
  const identityError = Math.abs(c * c - s * s - 1.0);
  return { coshVal: c, sinhVal: s, tanhVal: th, identityError };
}

export function evaluateCatenary(a: number = 10, halfSpanL: number = 15) {
  const yLow = a;
  const yHigh = a * Math.cosh(halfSpanL / a);
  const sag = yHigh - yLow;
  const totalArc = 2 * a * Math.sinh(halfSpanL / a);
  return { yLow, yHigh, sag, totalArc };
}

export function evaluateTanhActivation(z: number) {
  const tanhVal = Math.tanh(z);
  const derivative = 1 - tanhVal * tanhVal;
  return { tanhVal, derivative };
}

const golden = evaluateHyperbolicGolden();
const catenary = evaluateCatenary();
const aiActive = evaluateTanhActivation(1.0);

console.log(\`cosh(ln 2)=\${golden.coshVal.toFixed(4)}, sinh(ln 2)=\${golden.sinhVal.toFixed(4)}\`);
console.log(\`Catenary Sag=\${catenary.sag.toFixed(4)}, Arc=\${catenary.totalArc.toFixed(4)}\`);
console.log(\`Tanh(1)=\${aiActive.tanhVal.toFixed(4)}, Tanh'(1)=\${aiActive.derivative.toFixed(4)}\`);
`
  },
  cpp: {
    language: 'cpp',
    label: 'C++17',
    filename: 'hyperbolic_functions.cpp',
    descriptionTr: 'Modern C++17 <cmath> standart kütüphanesi ile hiperbolik altın durum ve katenar hesaplaması.',
    descriptionEn: 'Modern C++17 std::cosh and std::sinh golden case and catenary geometry.',
    code: `// Thomas' Calculus 13e Section 7.3 - Hyperbolic Functions
// Developer: Kenan AY

#include <iostream>
#include <iomanip>
#include <cmath>

struct CatenaryResult {
    double yLow;
    double sag;
    double arcLength;
};

CatenaryResult calculateCatenary(double a = 10.0, double halfSpan = 15.0) {
    double yLow = a;
    double yHigh = a * std::cosh(halfSpan / a);
    double sag = yHigh - yLow;
    double arc = 2.0 * a * std::sinh(halfSpan / a);
    return {yLow, sag, arc};
}

int main() {
    const double t_ln2 = std::log(2.0);
    const double c = std::cosh(t_ln2);
    const double s = std::sinh(t_ln2);
    const double th = std::tanh(t_ln2);
    const double identity = (c * c) - (s * s);

    auto cat = calculateCatenary(10.0, 15.0);
    double th_1 = std::tanh(1.0);
    double deriv_1 = 1.0 - (th_1 * th_1);

    std::cout << std::fixed << std::setprecision(4);
    std::cout << "--- Thomas 7.3 Hyperbolic Functions (C++17) ---" << std::endl;
    std::cout << "cosh(ln 2) = " << c << " (Exact: 1.25)" << std::endl;
    std::cout << "sinh(ln 2) = " << s << " (Exact: 0.75)" << std::endl;
    std::cout << "tanh(ln 2) = " << th << " (Exact: 0.60)" << std::endl;
    std::cout << "cosh^2 - sinh^2 = " << std::setprecision(6) << identity << std::endl;
    std::cout << "Catenary Sag = " << std::setprecision(4) << cat.sag << std::endl;
    std::cout << "Catenary Arc = " << cat.arcLength << std::endl;
    std::cout << "Tanh'(1.0) = " << deriv_1 << std::endl;

    return 0;
}
`
  },
  rust: {
    language: 'rust',
    label: 'Rust',
    filename: 'hyperbolic_functions.rs',
    descriptionTr: 'Rust sıfır maliyetli soyutlama ile f64::cosh, f64::sinh ve Tanh aktivasyon türevi.',
    descriptionEn: 'Zero-cost Rust f64::cosh and f64::sinh implementation of catenary and Tanh dynamics.',
    code: `// Thomas' Calculus 13e Section 7.3 - Hyperbolic Functions
// Developer: Kenan AY

pub struct CatenaryMetrics {
    pub y_low: f64,
    pub sag: f64,
    pub arc_length: f64,
}

pub fn catenary(a: f64, half_span: f64) -> CatenaryMetrics {
    let y_low = a;
    let y_high = a * (half_span / a).cosh();
    let sag = y_high - y_low;
    let arc_length = 2.0 * a * (half_span / a).sinh();
    CatenaryMetrics { y_low, sag, arc_length }
}

pub fn tanh_activation(z: f64) -> (f64, f64) {
    let val = z.tanh();
    let deriv = 1.0 - val * val;
    (val, deriv)
}

fn main() {
    let t_ln2 = 2.0_f64.ln();
    let c = t_ln2.cosh();
    let s = t_ln2.sinh();
    let th = t_ln2.tanh();
    let identity = (c * c) - (s * s);

    let cat = catenary(10.0, 15.0);
    let (th_1, deriv_1) = tanh_activation(1.0);

    println!("--- Thomas 7.3 Hyperbolic Functions (Rust) ---");
    println!("cosh(ln 2) = {:.4} (Exact: 1.25)", c);
    println!("sinh(ln 2) = {:.4} (Exact: 0.75)", s);
    println!("tanh(ln 2) = {:.4} (Exact: 0.60)", th);
    println!("cosh^2 - sinh^2 = {:.6}", identity);
    println!("Catenary Sag = {:.4}", cat.sag);
    println!("Catenary Arc Length = {:.4}", cat.arc_length);
    println!("AI Tanh'(1.0) = {:.4}", deriv_1);
}
`
  }
};
