/**
 * Code snippets for Trigonometric Derivatives - Thomas 3.5
 * Python, TypeScript, C++, Rust examples.
 * All examples evaluate sin(x), cos(x), tan(x) and their derivatives at x = pi / 3.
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
    tr: 'Python: Trigonometrik Türevler ve Teğet Doğrusu',
    en: 'Python: Trigonometric Derivatives & Tangent Line',
  },
  code: `import math

def evaluate_trig_derivatives(x: float):
    # Fonksiyon değerleri
    sin_val = math.sin(x)
    cos_val = math.cos(x)
    tan_val = math.tan(x)
    
    # Analitik türevler (Thomas 3.5)
    # d/dx[sin(x)] = cos(x)
    d_sin = cos_val
    # d/dx[cos(x)] = -sin(x)
    d_cos = -sin_val
    # d/dx[tan(x)] = sec²(x) = 1 / cos²(x)
    d_tan = 1.0 / (cos_val ** 2)
    
    # x noktasında y = sin(x) teğet doğrusu: y = sin(x) + cos(x) * (t - x)
    # y - y0 = m * (x - x0) -> y = m*x + b, b = y0 - m*x0
    tan_line_b = sin_val - d_sin * x
    
    return {
        "x": x,
        "sin": sin_val, "d_sin": d_sin,
        "cos": cos_val, "d_cos": d_cos,
        "tan": tan_val, "d_tan": d_tan,
        "sin_tangent_slope": d_sin,
        "sin_tangent_intercept": tan_line_b
    }

# x = pi / 3 (60 derece) için hesaplama
x0 = math.pi / 3.0
res = evaluate_trig_derivatives(x0)

print(f"x = pi/3 (~{x0:.4f}):")
print(f"  sin(x)  = {res['sin']:.6f}, d/dx[sin] = {res['d_sin']:.6f} (cos)")
print(f"  cos(x)  = {res['cos']:.6f}, d/dx[cos] = {res['d_cos']:.6f} (-sin)")
print(f"  tan(x)  = {res['tan']:.6f}, d/dx[tan] = {res['d_tan']:.6f} (sec²)")
# Beklenen: sin(pi/3)=0.866025, cos(pi/3)=0.500000, tan(pi/3)=1.732051, d/dx[tan]=4.000000`,
  explanation: {
    tr: 'Python math modülüyle sin, cos ve tan fonksiyonları ile analitik türevleri x = π/3 için hesaplanır. d/dx[tan] = sec²(π/3) = 1/(0.5)² = 4.0 tam olarak elde edilir.',
    en: 'Computes sin, cos, and tan along with their analytical derivatives at x = pi/3 using Python. Confirms d/dx[tan] = sec²(pi/3) = 1/(0.5)² = 4.0 exactly.',
  },
};

const typescriptSnippet: CodeSnippet = {
  language: 'typescript',
  title: {
    tr: 'TypeScript: Tip Güvenli Trigonometrik Türev Motoru',
    en: 'TypeScript: Type-Safe Trigonometric Derivative Engine',
  },
  code: `interface TrigDerivatives {
  readonly x: number;
  readonly sin: number;
  readonly dSin: number; // cos(x)
  readonly cos: number;
  readonly dCos: number; // -sin(x)
  readonly tan: number;
  readonly dTan: number; // sec²(x)
  readonly tangentSlopeAtSin: number;
}

function computeTrigDerivatives(x: number): TrigDerivatives {
  const sinVal = Math.sin(x);
  const cosVal = Math.cos(x);
  const tanVal = Math.tan(x);

  // Thomas 3.5 türev kuralları
  const dSin = cosVal;
  const dCos = -sinVal;
  const dTan = 1 / (cosVal * cosVal);

  return {
    x,
    sin: sinVal,
    dSin,
    cos: cosVal,
    dCos,
    tan: tanVal,
    dTan,
    tangentSlopeAtSin: dSin,
  };
}

// x = pi / 3 için hesaplama
const x0 = Math.PI / 3;
const result = computeTrigDerivatives(x0);
console.log(\`sin(pi/3) = \${result.sin.toFixed(6)}, d/dx = \${result.dSin.toFixed(6)}\`);
console.log(\`cos(pi/3) = \${result.cos.toFixed(6)}, d/dx = \${result.dCos.toFixed(6)}\`);
console.log(\`tan(pi/3) = \${result.tan.toFixed(6)}, d/dx = \${result.dTan.toFixed(6)}\`);`,
  explanation: {
    tr: 'TypeScript ile değişmez arayüz (readonly interface) üzerinden türev kuralları tip güvenli şekilde kapsüllenir ve x = π/3 noktasında teğet eğimleri hesaplanır.',
    en: 'Encapsulates differentiation rules in an immutable TypeScript interface and evaluates slopes at x = pi/3 with zero dependencies.',
  },
};

const cppSnippet: CodeSnippet = {
  language: 'cpp',
  title: {
    tr: 'C++: Yüksek Performanslı Trigonometrik Türev Yapısı',
    en: 'C++: High-Performance Trigonometric Derivative Struct',
  },
  code: `#include <iostream>
#include <cmath>
#include <iomanip>

struct TrigDerivativeResult {
    double x;
    double sin_val;
    double d_sin; // cos(x)
    double cos_val;
    double d_cos; // -sin(x)
    double tan_val;
    double d_tan; // sec²(x)
};

TrigDerivativeResult compute_trig_derivatives(double x) {
    double sin_v = std::sin(x);
    double cos_v = std::cos(x);
    double tan_v = std::tan(x);
    
    // Thomas 3.5 kuralları
    double d_sin = cos_v;
    double d_cos = -sin_v;
    double d_tan = 1.0 / (cos_v * cos_v);
    
    return {x, sin_v, d_sin, cos_v, d_cos, tan_v, d_tan};
}

int main() {
    const double PI = std::acos(-1.0);
    double x0 = PI / 3.0; // 60 derece
    
    TrigDerivativeResult res = compute_trig_derivatives(x0);
    
    std::cout << std::fixed << std::setprecision(6);
    std::cout << "x = pi/3 (~" << x0 << "):\\n";
    std::cout << "  sin = " << res.sin_val << ", d/dx = " << res.d_sin << "\\n";
    std::cout << "  cos = " << res.cos_val << ", d/dx = " << res.d_cos << "\\n";
    std::cout << "  tan = " << res.tan_val << ", d/dx = " << res.d_tan << "\\n";
    return 0;
}`,
  explanation: {
    tr: 'C++ cmath kütüphanesiyle derlenen kod, x = π/3 anında analitik türevleri doğrudan kayan nokta işlem birimi (FPU) üzerinde sıfır ek yükle hesaplar.',
    en: 'High-performance C++ implementation calculating exact analytical derivatives on hardware FPU at x = pi/3 without abstraction overhead.',
  },
};

const rustSnippet: CodeSnippet = {
  language: 'rust',
  title: {
    tr: 'Rust: Sıfır Maliyetli ve Emniyetli Trigonometrik Türev',
    en: 'Rust: Zero-Cost Safe Trigonometric Derivative',
  },
  code: `use std::f64::consts::PI;

#[derive(Debug, Clone, Copy)]
pub struct TrigDerivatives {
    pub x: f64,
    pub sin: f64,
    pub d_sin: f64, // cos(x)
    pub cos: f64,
    pub d_cos: f64, // -sin(x)
    pub tan: f64,
    pub d_tan: f64, // sec²(x)
}

pub fn evaluate_trig_derivatives(x: f64) -> TrigDerivatives {
    let sin_val = x.sin();
    let cos_val = x.cos();
    let tan_val = x.tan();

    // Thomas 3.5 analitik türev kuralları
    let d_sin = cos_val;
    let d_cos = -sin_val;
    let d_tan = 1.0 / (cos_val * cos_val);

    TrigDerivatives {
        x,
        sin: sin_val,
        d_sin,
        cos: cos_val,
        d_cos,
        tan: tan_val,
        d_tan,
    }
}

fn main() {
    let x0 = PI / 3.0; // 60 derece
    let res = evaluate_trig_derivatives(x0);

    println!("x = pi/3 (~{:.6}):", res.x);
    println!("  sin(x)  = {:.6}, d/dx[sin] = {:.6}", res.sin, res.d_sin);
    println!("  cos(x)  = {:.6}, d/dx[cos] = {:.6}", res.cos, res.d_cos);
    println!("  tan(x)  = {:.6}, d/dx[tan] = {:.6}", res.tan, res.d_tan);
}`,
  explanation: {
    tr: 'Rust ile bellek güvenli ve derleme anında optimize edilen trigonometrik türev fonksiyonu; d/dx[tan] için sec²(π/3)=4.0 sonucunu üretir.',
    en: 'Rust implementation offering complete memory safety and zero runtime cost for trigonometric derivative evaluations.',
  },
};

export const TRIG_DERIVATIVES_SNIPPETS: Record<CodeLanguage, CodeSnippet> = {
  python: pythonSnippet,
  typescript: typescriptSnippet,
  cpp: cppSnippet,
  rust: rustSnippet,
};
