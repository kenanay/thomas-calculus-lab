/**
 * Code snippets for Implicit Differentiation - Thomas' Calculus 13e Section 3.7
 * Python, TypeScript, C++, Rust examples.
 * All examples evaluate the Folium of Descartes: x^3 + y^3 - 9xy = 0
 * at golden point (4, 2):
 *   dy/dx = (3y - x^2) / (y^2 - 3x) = (6 - 16) / (4 - 12) = -10 / -8 = 1.25
 *   Normal slope = -1 / 1.25 = -0.80
 *   m_tangent * m_normal = -1.0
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
    tr: 'Python: Descartes Yaprağında Kapalı Türev, Teğet ve Normal Doğrusu',
    en: 'Python: Implicit Differentiation, Tangent & Normal on Folium of Descartes',
  },
  code: `def evaluate_implicit_folium(x: float, y: float):
    # Kapalı formül: F(x, y) = x^3 + y^3 - 9xy = 0
    residual = (x ** 3) + (y ** 3) - 9.0 * x * y
    
    # x'e göre kapalı türev: 3x^2 + 3y^2 (dy/dx) - 9(y + x dy/dx) = 0
    # dy/dx (3y^2 - 9x) = 9y - 3x^2
    # dy/dx = (3y - x^2) / (y^2 - 3x)
    numerator = 3.0 * y - (x ** 2)
    denominator = (y ** 2) - 3.0 * x

    if abs(denominator) < 1e-12:
        return {"x": x, "y": y, "is_vertical": True, "slope": None, "normal_slope": 0.0}

    slope = numerator / denominator
    normal_slope = -1.0 / slope if abs(slope) > 1e-12 else None

    # Doğru denklemleri: y - y0 = m * (x - x0) -> y = m*x + b
    tangent_b = y - slope * x
    normal_b = y - normal_slope * x if normal_slope is not None else None

    return {
        "x": x,
        "y": y,
        "residual": residual,
        "is_on_curve": abs(residual) < 1e-6,
        "slope": slope,
        "normal_slope": normal_slope,
        "tangent_b": tangent_b,
        "normal_b": normal_b,
    }

# Thomas Örnek 2 altın noktası (4, 2)
res = evaluate_implicit_folium(4.0, 2.0)
print(f"Nokta: ({res['x']}, {res['y']})")
print(f"  F(x, y) kalıntı = {res['residual']:.6f}")
print(f"  Teğet eğimi m = {res['slope']:.4f} (Beklenen: 1.2500)")
print(f"  Normal eğimi m_norm = {res['normal_slope']:.4f} (Beklenen: -0.8000)")
print(f"  Diklik kontrolü m * m_norm = {res['slope'] * res['normal_slope']:.4f}")
# Çıktı: m = 1.2500, m_norm = -0.8000, çarpım = -1.0000`,
  explanation: {
    tr: 'Python kodu Thomas 3.7 Örnek 2 kapalı diferansiyel formülünü uygular. (4, 2) noktasında teğet eğimini 1.2500, normal eğimini -0.8000 ve bunların çarpımını -1.0000 (dik açı) olarak doğrular.',
    en: 'The Python code evaluates Thomas 3.7 Ex. 2 implicit derivative. At (4, 2), it yields tangent slope 1.2500, normal slope -0.8000, and their product -1.0000 (orthogonality).',
  },
};

const typescriptSnippet: CodeSnippet = {
  language: 'typescript',
  title: {
    tr: 'TypeScript: Tip Güvenli Kapalı Diferansiyel ve Dik Doğrular',
    en: 'TypeScript: Type-Safe Implicit Differential and Orthogonal Lines',
  },
  code: `export interface ImplicitPointEval {
  x: number;
  y: number;
  residual: number;
  isOnCurve: boolean;
  slope: number | null;
  normalSlope: number | null;
  tangentFormula: string;
  normalFormula: string;
}

export function evaluateFoliumImplicit(x: number, y: number): ImplicitPointEval {
  // F(x, y) = x^3 + y^3 - 9xy = 0
  const residual = Math.pow(x, 3) + Math.pow(y, 3) - 9 * x * y;
  const num = 3 * y - x * x;
  const den = y * y - 3 * x;

  if (Math.abs(den) < 1e-12) {
    return {
      x, y, residual, isOnCurve: Math.abs(residual) < 1e-5,
      slope: null, normalSlope: 0,
      tangentFormula: \`x = \${x.toFixed(3)}\`,
      normalFormula: \`y = \${y.toFixed(3)}\`,
    };
  }

  const slope = num / den;
  const normalSlope = -1 / slope;
  const tIntercept = y - slope * x;
  const nIntercept = y - normalSlope * x;

  return {
    x, y, residual,
    isOnCurve: Math.abs(residual) < 1e-5,
    slope,
    normalSlope,
    tangentFormula: \`y = \${slope.toFixed(3)}x \${tIntercept >= 0 ? '+' : '-'} \${Math.abs(tIntercept).toFixed(3)}\`,
    normalFormula: \`y = \${normalSlope.toFixed(3)}x \${nIntercept >= 0 ? '+' : '-'} \${Math.abs(nIntercept).toFixed(3)}\`,
  };
}

// Altın test (4, 2)
const evalResult = evaluateFoliumImplicit(4.0, 2.0);
console.log(\`Eğim: \${evalResult.slope}, Normal: \${evalResult.normalSlope}\`);
// Doğrulama: slope === 1.25 && normalSlope === -0.8`,
  explanation: {
    tr: 'TypeScript saf fonksiyonu, sıfıra bölünme ve düşey teğet durumlarını ele alarak eğim, dik normal eğimi ve doğru denklemlerini matematik motoruyla eşdeğer döndürür.',
    en: 'The pure TypeScript function computes slope, orthogonal normal slope, and linear equations handling vertical tangents identically to the math engine.',
  },
};

const cppSnippet: CodeSnippet = {
  language: 'cpp',
  title: {
    tr: 'C++: Descartes Eğrisinde Kapalı Gradyan Oranı',
    en: 'C++: Implicit Gradient Ratio on Descartes Folium',
  },
  code: `#include <iostream>
#include <iomanip>
#include <cmath>

struct ImplicitResult {
    double x;
    double y;
    double residual;
    double slope;
    double normal_slope;
};

ImplicitResult evaluate_implicit_folium(double x, double y) {
    double residual = std::pow(x, 3) + std::pow(y, 3) - 9.0 * x * y;
    double num = 3.0 * y - (x * x);
    double den = (y * y) - 3.0 * x;

    double slope = num / den;
    double normal_slope = -1.0 / slope;

    return { x, y, residual, slope, normal_slope };
}

int main() {
    double x = 4.0;
    double y = 2.0;
    ImplicitResult res = evaluate_implicit_folium(x, y);

    std::cout << std::fixed << std::setprecision(4);
    std::cout << "Nokta (" << res.x << ", " << res.y << ")\\n";
    std::cout << "Kalıntı F(x, y): " << res.residual << "\\n";
    std::cout << "Teget egimi m: " << res.slope << " (5/4 = 1.2500)\\n";
    std::cout << "Normal egimi m_norm: " << res.normal_slope << " (-4/5 = -0.8000)\\n";
    return 0;
}`,
  explanation: {
    tr: 'Modern C++ uygulaması kapalı türevin pay ve paydasını std::pow ile hesaplar; (4, 2) noktasında 1.2500 ve -0.8000 kesin değerlerini üretir.',
    en: 'Modern C++ implementation evaluates numerator and denominator of the implicit derivative, yielding exact 1.2500 and -0.8000 values at (4, 2).',
  },
};

const rustSnippet: CodeSnippet = {
  language: 'rust',
  title: {
    tr: 'Rust: Sıfır Maliyetli Kapalı Türev ve Diklik Denetimi',
    en: 'Rust: Zero-Cost Implicit Differentiation and Orthogonality',
  },
  code: `#[derive(Debug, Clone, Copy, PartialEq)]
pub struct ImplicitResult {
    pub x: f64,
    pub y: f64,
    pub residual: f64,
    pub slope: f64,
    pub normal_slope: f64,
}

pub fn evaluate_implicit_folium(x: f64, y: f64) -> ImplicitResult {
    let residual = x.powi(3) + y.powi(3) - 9.0 * x * y;
    let num = 3.0 * y - x.powi(2);
    let den = y.powi(2) - 3.0 * x;

    let slope = num / den;
    let normal_slope = -1.0 / slope;

    ImplicitResult {
        x,
        y,
        residual,
        slope,
        normal_slope,
    }
}

fn main() {
    let res = evaluate_implicit_folium(4.0, 2.0);
    println!("Nokta ({:.2}, {:.2}), Kalıntı: {:.6}", res.x, res.y, res.residual);
    println!("Teget: {:.4}, Normal: {:.4}", res.slope, res.normal_slope);
    assert!((res.slope - 1.25).abs() < 1e-9);
    assert!((res.normal_slope - (-0.80)).abs() < 1e-9);
}`,
  explanation: {
    tr: 'Rust uygulaması f64 tamsayı üsleri (.powi()) ve katı assertion testleriyle (4, 2) noktasındaki teğet eğimi 1.25 ve normal eğimi -0.80 değerlerini doğrular.',
    en: 'Rust implementation utilizes .powi() and strict assertions to verify tangent slope 1.25 and normal slope -0.80 at point (4, 2).',
  },
};

export const IMPLICIT_SNIPPETS: Record<CodeLanguage, CodeSnippet> = {
  python: pythonSnippet,
  typescript: typescriptSnippet,
  cpp: cppSnippet,
  rust: rustSnippet,
};
