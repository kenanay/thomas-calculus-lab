/**
 * Polyglot code snippets for The Mean Value Theorem - Thomas' Calculus 13e Section 4.2
 * Python, TypeScript, C++, Rust examples.
 * All examples evaluate canonical golden cases:
 *   1. Parabola f(x) = x^2 on [0.0, 2.0]:
 *      f(a) = 0.0, f(b) = 4.0, m_sec = (4 - 0)/(2 - 0) = 2.0
 *      f'(c) = 2c = 2.0 => c = 1.0 in (0, 2)
 *      Tangent: y = 2(x - 1) + 1 = 2x - 1 (parallel to secant!)
 *   2. Square Root f(x) = sqrt(x) on [1.0, 4.0]:
 *      f(a) = 1.0, f(b) = 2.0, m_sec = 1/3
 *      f'(c) = 1/(2*sqrt(c)) = 1/3 => c = 2.25 in (1, 4)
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
    tr: 'Python: Ortalama Değer Teoremi (MVT) ve Paralel Teğet Çözücü',
    en: 'Python: Mean Value Theorem (MVT) & Parallel Tangent Solver',
  },
  code: `import math

def solve_mvt_parabola(a: float = 0.0, b: float = 2.0):
    if a >= b:
        raise ValueError("a must be less than b")
    f_a = a ** 2
    f_b = b ** 2
    m_sec = (f_b - f_a) / (b - a)
    # f'(c) = 2c = m_sec => c = m_sec / 2
    c = m_sec / 2.0
    f_c = c ** 2
    f_prime_c = 2.0 * c
    # Tangent line: y = m_sec * (x - c) + f_c
    tangent_intercept = f_c - m_sec * c
    return {
        "a": a, "b": b, "m_sec": m_sec,
        "c": c, "f_c": f_c, "f_prime_c": f_prime_c,
        "tangent_intercept": tangent_intercept
    }

def solve_mvt_sqrt(a: float = 1.0, b: float = 4.0):
    if a < 0 or b <= a:
        raise ValueError("0 <= a < b required")
    f_a = math.sqrt(a)
    f_b = math.sqrt(b)
    m_sec = (f_b - f_a) / (b - a)
    # f'(c) = 1 / (2*sqrt(c)) = m_sec => sqrt(c) = 1 / (2*m_sec) => c = (1 / (2*m_sec))^2
    c = (1.0 / (2.0 * m_sec)) ** 2
    return {"a": a, "b": b, "m_sec": m_sec, "c": c}

# Altın durum testleri:
p_res = solve_mvt_parabola(0.0, 2.0)
print(f"Parabol f(x)=x^2 on [0, 2]:")
print(f"  m_sekant = {p_res['m_sec']:.4f}")
print(f"  c = {p_res['c']:.4f}, f'(c) = {p_res['f_prime_c']:.4f}")
print(f"  Paralel teğet doğrusu: y = {p_res['m_sec']:.2f}x + {p_res['tangent_intercept']:.2f}")

s_res = solve_mvt_sqrt(1.0, 4.0)
print(f"\\nKarekök f(x)=sqrt(x) on [1, 4]:")
print(f"  m_sekant = {s_res['m_sec']:.4f} (1/3)")
print(f"  c = {s_res['c']:.4f} (9/4 = 2.25)")
`,
  explanation: {
    tr: 'Ortalama Değer Teoremi gereği parabolde c = 1.0 ve karekök fonksiyonunda c = 2.25 analitik köklerini tam sekant eğimiyle hesaplar.',
    en: 'Computes analytical roots c = 1.0 for parabola and c = 2.25 for square root matching the exact secant slope.',
  },
};

const typescriptSnippet: CodeSnippet = {
  language: 'typescript',
  title: {
    tr: 'TypeScript: Tip Güvenli MVT ve Rolle Analizcisi',
    en: 'TypeScript: Type-Safe MVT & Rolle Analyzer',
  },
  code: `export interface MVTResult {
  readonly a: number;
  readonly b: number;
  readonly secantSlope: number;
  readonly c: number;
  readonly fOfC: number;
  readonly derivativeAtC: number;
  readonly tangentIntercept: number;
}

export function solveMVTParabola(a = 0.0, b = 2.0): MVTResult {
  if (a >= b) throw new Error('a must be less than b');
  const fA = a * a;
  const fB = b * b;
  const secantSlope = (fB - fA) / (b - a);
  // f'(c) = 2c = secantSlope => c = secantSlope / 2
  const c = secantSlope / 2;
  const fOfC = c * c;
  const derivativeAtC = 2 * c;
  const tangentIntercept = fOfC - secantSlope * c;

  return { a, b, secantSlope, c, fOfC, derivativeAtC, tangentIntercept };
}

export function solveMVTSqrt(a = 1.0, b = 4.0): { c: number; secantSlope: number } {
  if (a < 0 || a >= b) throw new Error('Invalid bounds');
  const secantSlope = (Math.sqrt(b) - Math.sqrt(a)) / (b - a);
  const c = Math.pow(1 / (2 * secantSlope), 2);
  return { c, secantSlope };
}

// Altın test çıktısı
const res = solveMVTParabola(0.0, 2.0);
console.log(\`Parabola MVT c: \${res.c}, f'(c): \${res.derivativeAtC}, m_sec: \${res.secantSlope}\`);
`,
  explanation: {
    tr: 'Değişmez veri yapılarıyla sekant kirişine paralel teğetin değme noktasını c tip güvenli biçimde bulur.',
    en: 'Type-safely locates the parallel tangency point c using immutable result structures.',
  },
};

const cppSnippet: CodeSnippet = {
  language: 'cpp',
  title: {
    tr: 'C++17: Analitik Ortalama Değer Teoremi Doğrulayıcı',
    en: 'C++17: Analytical Mean Value Theorem Verifier',
  },
  code: `#include <iostream>
#include <cmath>
#include <stdexcept>

struct MVTResult {
    double a;
    double b;
    double secantSlope;
    double c;
    double fOfC;
    double derivativeAtC;
    double tangentIntercept;
};

MVTResult solveMVTParabola(double a = 0.0, double b = 2.0) {
    if (a >= b) throw std::invalid_argument("a must be less than b");
    double fA = a * a;
    double fB = b * b;
    double secantSlope = (fB - fA) / (b - a);
    double c = secantSlope / 2.0;
    double fOfC = c * c;
    double derivativeAtC = 2.0 * c;
    double tangentIntercept = fOfC - secantSlope * c;

    return {a, b, secantSlope, c, fOfC, derivativeAtC, tangentIntercept};
}

int main() {
    auto res = solveMVTParabola(0.0, 2.0);
    std::cout << "Parabola on [0, 2]:\\n";
    std::cout << "  Secant slope: " << res.secantSlope << "\\n";
    std::cout << "  c: " << res.c << ", f'(c): " << res.derivativeAtC << "\\n";
    std::cout << "  Tangent intercept: " << res.tangentIntercept << "\\n";
    return 0;
}
`,
  explanation: {
    tr: 'Modern C++ ile sıfır bellek tahsisli analitik kök hesabı ve paralel teğet doğruluk kontrolü.',
    en: 'Zero-overhead analytical root solving and parallel tangent verification in modern C++.',
  },
};

const rustSnippet: CodeSnippet = {
  language: 'rust',
  title: {
    tr: 'Rust: Bellek Güvenlikli MVT Kiriş-Teğet Eşleyici',
    en: 'Rust: Memory-Safe MVT Secant-Tangent Matcher',
  },
  code: `#[derive(Debug)]
pub struct MVTResult {
    pub a: f64,
    pub b: f64,
    pub secant_slope: f64,
    pub c: f64,
    pub f_of_c: f64,
    pub derivative_at_c: f64,
    pub tangent_intercept: f64,
}

pub fn solve_mvt_parabola(a: f64, b: f64) -> Result<MVTResult, &'static str> {
    if a >= b {
        return Err("a must be less than b");
    }
    let f_a = a * a;
    let f_b = b * b;
    let secant_slope = (f_b - f_a) / (b - a);
    let c = secant_slope / 2.0;
    let f_of_c = c * c;
    let derivative_at_c = 2.0 * c;
    let tangent_intercept = f_of_c - secant_slope * c;

    Ok(MVTResult {
        a, b, secant_slope, c, f_of_c, derivative_at_c, tangent_intercept
    })
}

fn main() {
    let res = solve_mvt_parabola(0.0, 2.0).expect("MVT hesabi basarili");
    println!("Parabola on [0, 2]:");
    println!("  Secant slope: {:.4}", res.secant_slope);
    println!("  c = {:.4}, f'(c) = {:.4}", res.c, res.derivative_at_c);
    println!("  Tangent: y = {:.2}x + {:.2}", res.secant_slope, res.tangent_intercept);
}
`,
  explanation: {
    tr: 'Rust Result kontrolü ile tanımsız aralıklara karşı tam güvenlikli MVT paralel teğet hesabı.',
    en: 'Memory-safe MVT calculation with strict Result error handling for interval validation.',
  },
};

export const MEAN_VALUE_SNIPPETS: readonly CodeSnippet[] = [
  pythonSnippet,
  typescriptSnippet,
  cppSnippet,
  rustSnippet,
];

export function getMeanValueSnippet(language: CodeLanguage): CodeSnippet {
  const snippet = MEAN_VALUE_SNIPPETS.find((s) => s.language === language);
  if (!snippet) throw new Error(`Unknown language snippet: ${language}`);
  return snippet;
}
