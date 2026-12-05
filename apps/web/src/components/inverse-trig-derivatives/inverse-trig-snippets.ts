/**
 * Code snippets for Inverse Trigonometric Functions - Thomas' Calculus 13e Section 3.9
 * Python, TypeScript, C++, Rust examples.
 * All examples evaluate the golden points:
 *   1. y = arcsin(x) at x = 0.5:
 *      y = pi / 6 rad (30.0 deg)
 *      dy/dx = 1 / sqrt(1 - 0.5^2) = 2 / sqrt(3) = 1.1547005383792515
 *   2. y = arctan(x) at x = 1.0:
 *      y = pi / 4 rad (45.0 deg)
 *      dy/dx = 1 / (1 + 1.0^2) = 0.5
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
    tr: 'Python: Ters Trigonometrik Türevler (arcsin ve arctan)',
    en: 'Python: Derivatives of Inverse Trigonometric Functions (arcsin & arctan)',
  },
  code: `import math

def evaluate_inverse_trig(x_sin: float = 0.5, x_tan: float = 1.0):
    # 1. y = arcsin(x), dy/dx = 1 / sqrt(1 - x^2)
    if abs(x_sin) >= 1.0:
        raise ValueError("arcsin türevi yalnızca (-1, 1) aralığında tanımlıdır.")
    
    y_sin = math.asin(x_sin)
    dy_sin = 1.0 / math.sqrt(1.0 - x_sin ** 2)
    
    # 2. y = arctan(x), dy/dx = 1 / (1 + x^2)
    y_tan = math.atan(x_tan)
    dy_tan = 1.0 / (1.0 + x_tan ** 2)
    
    return {
        "arcsin": {
            "x": x_sin,
            "y_rad": y_sin,
            "y_deg": math.degrees(y_sin),
            "derivative": dy_sin,
            "tangent": f"y = {dy_sin:.4f}x + {y_sin - dy_sin * x_sin:.4f}",
        },
        "arctan": {
            "x": x_tan,
            "y_rad": y_tan,
            "y_deg": math.degrees(y_tan),
            "derivative": dy_tan,
            "tangent": f"y = {dy_tan:.4f}x + {y_tan - dy_tan * x_tan:.4f}",
        }
    }

res = evaluate_inverse_trig(0.5, 1.0)
print(f"arcsin(0.5): y = {res['arcsin']['y_rad']:.6f} rad ({res['arcsin']['y_deg']:.1f}°), dy/dx = {res['arcsin']['derivative']:.6f}")
print(f"arctan(1.0): y = {res['arctan']['y_rad']:.6f} rad ({res['arctan']['y_deg']:.1f}°), dy/dx = {res['arctan']['derivative']:.6f}")
`,
  explanation: {
    tr: "Python math modülüyle arcsin(0.5) için 2/√3 ≈ 1.154701 ve arctan(1.0) için tam 0.5 türev değerlerini hesaplar.",
    en: 'Computes exact derivatives 2/√3 ≈ 1.154701 for arcsin(0.5) and 0.5 for arctan(1.0) using Python math module.',
  },
};

const typescriptSnippet: CodeSnippet = {
  language: 'typescript',
  title: {
    tr: 'TypeScript: Tip Güvenli Ters Trigonometrik Türev Değerlendirmesi',
    en: 'TypeScript: Type-Safe Inverse Trigonometric Derivative Evaluation',
  },
  code: `export interface InverseTrigEval {
  readonly x: number;
  readonly yRad: number;
  readonly yDeg: number;
  readonly derivative: number;
  readonly tangentLatex: string;
}

export function evaluateArcsin(x: number): InverseTrigEval {
  if (Math.abs(x) >= 1.0) {
    throw new Error('arcsin derivative undefined at boundary |x| >= 1');
  }
  const yRad = Math.asin(x);
  const derivative = 1 / Math.sqrt(1 - x * x);
  const intercept = yRad - derivative * x;
  return {
    x,
    yRad,
    yDeg: (yRad * 180) / Math.PI,
    derivative,
    tangentLatex: \`y = \${derivative.toFixed(4)}x + \${intercept.toFixed(4)}\`,
  };
}

export function evaluateArctan(x: number): InverseTrigEval {
  const yRad = Math.atan(x);
  const derivative = 1 / (1 + x * x);
  const intercept = yRad - derivative * x;
  return {
    x,
    yRad,
    yDeg: (yRad * 180) / Math.PI,
    derivative,
    tangentLatex: \`y = \${derivative.toFixed(4)}x + \${intercept.toFixed(4)}\`,
  };
}

const sinRes = evaluateArcsin(0.5);
const tanRes = evaluateArctan(1.0);
console.log(\`arcsin(0.5) => dy/dx = \${sinRes.derivative.toFixed(6)}\`);
console.log(\`arctan(1.0) => dy/dx = \${tanRes.derivative.toFixed(6)}\`);
`,
  explanation: {
    tr: 'Salt okunur tipler ve saf fonksiyonlarla arcsin ve arctan analitik türevlerini ve teğet doğrularını çıkarır.',
    en: 'Derives analytical derivatives and tangent line formulas for arcsin and arctan using pure typed functions.',
  },
};

const cppSnippet: CodeSnippet = {
  language: 'cpp',
  title: {
    tr: 'C++20: Yüksek Başarımlı Ters Trigonometrik Diferansiyel',
    en: 'C++20: High-Performance Inverse Trigonometric Differentiation',
  },
  code: `#include <iostream>
#include <iomanip>
#include <cmath>
#include <numbers>
#include <stdexcept>

struct TrigResult {
    double x;
    double y_rad;
    double y_deg;
    double derivative;
};

TrigResult evaluate_arcsin(double x) {
    if (std::abs(x) >= 1.0) {
        throw std::domain_error("arcsin derivative undefined for |x| >= 1.0");
    }
    double y = std::asin(x);
    double dy = 1.0 / std::sqrt(1.0 - x * x);
    return { x, y, y * 180.0 / std::numbers::pi, dy };
}

TrigResult evaluate_arctan(double x) {
    double y = std::atan(x);
    double dy = 1.0 / (1.0 + x * x);
    return { x, y, y * 180.0 / std::numbers::pi, dy };
}

int main() {
    auto sin_res = evaluate_arcsin(0.5);
    auto tan_res = evaluate_arctan(1.0);

    std::cout << std::fixed << std::setprecision(6);
    std::cout << "arcsin(0.5) dy/dx = " << sin_res.derivative << "\\n";
    std::cout << "arctan(1.0) dy/dx = " << tan_res.derivative << "\\n";
    return 0;
}
`,
  explanation: {
    tr: 'C++20 std::numbers::pi ve cmath kullanarak çift duyarlıklı donanım hızında türevleri hesaplar.',
    en: 'Uses C++20 std::numbers::pi and cmath to calculate double-precision derivatives at machine speed.',
  },
};

const rustSnippet: CodeSnippet = {
  language: 'rust',
  title: {
    tr: 'Rust: Sıfır Maliyetli Güvenli Ters Trigonometrik Hesaplayıcı',
    en: 'Rust: Zero-Cost Safe Inverse Trigonometric Calculator',
  },
  code: `use std::f64::consts::PI;

pub struct TrigResult {
    pub x: f64,
    pub y_rad: f64,
    pub y_deg: f64,
    pub derivative: f64,
}

pub fn evaluate_arcsin(x: f64) -> Result<TrigResult, &'static str> {
    if x.abs() >= 1.0 {
        return Err("arcsin derivative is undefined for |x| >= 1.0");
    }
    let y_rad = x.asin();
    let derivative = 1.0 / (1.0 - x * x).sqrt();
    Ok(TrigResult {
        x,
        y_rad,
        y_deg: y_rad * 180.0 / PI,
        derivative,
    })
}

pub fn evaluate_arctan(x: f64) -> TrigResult {
    let y_rad = x.atan();
    let derivative = 1.0 / (1.0 + x * x);
    TrigResult {
        x,
        y_rad,
        y_deg: y_rad * 180.0 / PI,
        derivative,
    }
}

fn main() {
    if let Ok(sin_res) = evaluate_arcsin(0.5) {
        println!("arcsin(0.5) dy/dx = {:.6}", sin_res.derivative);
    }
    let tan_res = evaluate_arctan(1.0);
    println!("arctan(1.0) dy/dx = {:.6}", tan_res.derivative);
}
`,
  explanation: {
    tr: 'Rust modülü, tanım kümesi dışındaki girdileri `Result<T, E>` ile denetleyerek 1.154701 ve 0.500000 sonuçlarını üretir.',
    en: 'Rust module handles domain bounds via `Result<T, E>` and deterministically outputs 1.154701 and 0.500000.',
  },
};

export const INVERSE_TRIG_SNIPPETS: Record<CodeLanguage, CodeSnippet> = {
  python: pythonSnippet,
  typescript: typescriptSnippet,
  cpp: cppSnippet,
  rust: rustSnippet,
};
