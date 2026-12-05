/**
 * Code snippets for The Chain Rule - Thomas' Calculus 13e Section 3.6
 * Python, TypeScript, C++, Rust examples.
 * All examples evaluate F(x) = (3x^2 + 1)^3 at x = 1.0 using the Chain Rule:
 *   u = g(x) = 3x^2 + 1, g'(x) = 6x
 *   y = f(u) = u^3, f'(u) = 3u^2
 *   dy/dx = (dy/du) * (du/dx) = 48 * 6 = 288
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
    tr: 'Python: Zincir Kuralı ile Ara Değişken ve Toplam Türev Hesabı',
    en: 'Python: Intermediate Variables and Total Derivative via Chain Rule',
  },
  code: `def evaluate_chain_rule(x: float):
    # 1. İç fonksiyon (Inner function): u = g(x) = 3x^2 + 1
    u = 3.0 * (x ** 2) + 1.0
    du_dx = 6.0 * x  # g'(x) = 6x

    # 2. Dış fonksiyon (Outer function): y = f(u) = u^3
    y = u ** 3
    dy_du = 3.0 * (u ** 2)  # f'(u) = 3u^2

    # 3. Zincir Kuralı (Chain Rule): dy/dx = (dy/du) * (du/dx)
    dy_dx = dy_du * du_dx

    # Teğet doğrusu (Tangent Line): y - y0 = m * (x - x0) -> y = m*x + b
    intercept = y - dy_dx * x

    return {
        "x": x,
        "u": u,
        "du_dx": du_dx,
        "y": y,
        "dy_du": dy_du,
        "dy_dx": dy_dx,
        "tangent_slope": dy_dx,
        "tangent_intercept": intercept,
    }

# Thomas Örnek 2 için x = 1.0 altın testi
res = evaluate_chain_rule(1.0)
print(f"Girdi: x = {res['x']:.2f}")
print(f"  İç durum u = g(x) = {res['u']:.2f}, du/dx = {res['du_dx']:.2f}")
print(f"  Çıktı y = f(u) = {res['y']:.2f}, dy/du = {res['dy_du']:.2f}")
print(f"  Toplam türev dy/dx = {res['dy_dx']:.2f}")
# Çıktı: u = 4.00, du/dx = 6.00, y = 64.00, dy/du = 48.00, dy/dx = 288.00`,
  explanation: {
    tr: 'Python fonksiyonu iç fonksiyon u = 3x² + 1 ve dış fonksiyon y = u³ türevlerini ayrı ayrı hesaplayıp çarpar. x=1 için u=4, du/dx=6, dy/du=48 ve dy/dx=288 sonucunu üretir.',
    en: 'The Python function computes derivatives of inner u = 3x² + 1 and outer y = u³ separately and multiplies them. For x=1, it produces u=4, du/dx=6, dy/du=48, and dy/dx=288.',
  },
};

const typescriptSnippet: CodeSnippet = {
  language: 'typescript',
  title: {
    tr: 'TypeScript: Tip Güvenli Zincir Kuralı ve Değişim Çarpanı',
    en: 'TypeScript: Type-Safe Chain Rule and Rate Multiplier',
  },
  code: `export interface ChainEvaluation {
  x: number;
  u: number;
  du_dx: number;
  y: number;
  dy_du: number;
  dy_dx: number;
  tangentSlope: number;
  tangentIntercept: number;
}

export function evaluateChainRule(x: number): ChainEvaluation {
  // Aşama 1: İç Fonksiyon u = g(x) = 3x^2 + 1
  const u = 3 * x * x + 1;
  const du_dx = 6 * x;

  // Aşama 2: Dış Fonksiyon y = f(u) = u^3
  const y = Math.pow(u, 3);
  const dy_du = 3 * Math.pow(u, 2);

  // Aşama 3: Zincir Kuralı Çarpımı dy/dx = (dy/du) * (du/dx)
  const dy_dx = dy_du * du_dx;

  return {
    x,
    u,
    du_dx,
    y,
    dy_du,
    dy_dx,
    tangentSlope: dy_dx,
    tangentIntercept: y - dy_dx * x,
  };
}

// Altın test: x = 1.0
const res = evaluateChainRule(1.0);
console.log(\`x = \${res.x}: u = \${res.u}, du/dx = \${res.du_dx}\`);
console.log(\`y = \${res.y}, dy/du = \${res.dy_du}, dy/dx = \${res.dy_dx}\`);
// Doğrulama: res.dy_dx === 288`,
  explanation: {
    tr: 'TypeScript saf fonksiyonu, saf matematik çekirdeğinde olduğu gibi hiçbir yan etki barındırmadan zincirleme ara türevleri ve teğet parametrelerini döndürür.',
    en: 'The TypeScript pure function computes chain rule intermediate derivatives and tangent parameters with zero side effects, mirroring the math core.',
  },
};

const cppSnippet: CodeSnippet = {
  language: 'cpp',
  title: {
    tr: 'C++: Performans Odaklı Zincir Türev Hesaplayıcı',
    en: 'C++: High-Performance Chain Rule Calculator',
  },
  code: `#include <iostream>
#include <iomanip>
#include <cmath>

struct ChainResult {
    double x;
    double u;
    double du_dx;
    double y;
    double dy_du;
    double dy_dx;
};

ChainResult evaluate_chain_rule(double x) {
    // 1. İç Aşama: u = 3x^2 + 1, g'(x) = 6x
    double u = 3.0 * x * x + 1.0;
    double du_dx = 6.0 * x;

    // 2. Dış Aşama: y = u^3, f'(u) = 3u^2
    double y = std::pow(u, 3);
    double dy_du = 3.0 * std::pow(u, 2);

    // 3. Zincir Çarpımı
    double dy_dx = dy_du * du_dx;

    return { x, u, du_dx, y, dy_du, dy_dx };
}

int main() {
    double x = 1.0;
    ChainResult res = evaluate_chain_rule(x);

    std::cout << std::fixed << std::setprecision(4);
    std::cout << "x: " << res.x << "\\n";
    std::cout << "u = g(x): " << res.u << ", du/dx: " << res.du_dx << "\\n";
    std::cout << "y = f(u): " << res.y << ", dy/du: " << res.dy_du << "\\n";
    std::cout << "dy/dx = (dy/du) * (du/dx) = " << res.dy_dx << "\\n";
    return 0;
}`,
  explanation: {
    tr: 'Modern C++ (std::pow, struct dönüşü) ile sıfır ek yükle iç ve dış basamak türevleri hesaplanır; x=1 için 288.0000 kesin değerine ulaşılır.',
    en: 'Modern C++ computes inner and outer stage derivatives with zero runtime overhead, reaching the exact 288.0000 value for x=1.',
  },
};

const rustSnippet: CodeSnippet = {
  language: 'rust',
  title: {
    tr: 'Rust: Bellek Güvenli Bileşke Fonksiyon Diferansiyeli',
    en: 'Rust: Memory-Safe Composite Function Differential',
  },
  code: `#[derive(Debug, Clone, Copy, PartialEq)]
pub struct ChainResult {
    pub x: f64,
    pub u: f64,
    pub du_dx: f64,
    pub y: f64,
    pub dy_du: f64,
    pub dy_dx: f64,
}

pub fn evaluate_chain_rule(x: f64) -> ChainResult {
    // Aşama 1: u = 3x^2 + 1, du/dx = 6x
    let u = 3.0 * x * x + 1.0;
    let du_dx = 6.0 * x;

    // Aşama 2: y = u^3, dy/du = 3u^2
    let y = u.powi(3);
    let dy_du = 3.0 * u.powi(2);

    // Aşama 3: Zincir Kuralı
    let dy_dx = dy_du * du_dx;

    ChainResult {
        x,
        u,
        du_dx,
        y,
        dy_du,
        dy_dx,
    }
}

fn main() {
    let res = evaluate_chain_rule(1.0);
    println!("x = {:.2}: u = {:.2}, du/dx = {:.2}", res.x, res.u, res.du_dx);
    println!("y = {:.2}, dy/du = {:.2}", res.y, res.dy_du);
    println!("dy/dx = {:.2}", res.dy_dx);
    assert_eq!(res.dy_dx, 288.0);
}`,
  explanation: {
    tr: 'Rust uygulaması f64 tamsayı üssü (.powi(3)) ve yapı parçalama ile derleme zamanında tip denetimi sağlayarak hatasız 288.0 sonucunu doğrular.',
    en: 'The Rust implementation uses .powi(3) and struct returns with compile-time type verification to assert the exact 288.0 result.',
  },
};

export const CHAIN_RULE_SNIPPETS: Record<CodeLanguage, CodeSnippet> = {
  python: pythonSnippet,
  typescript: typescriptSnippet,
  cpp: cppSnippet,
  rust: rustSnippet,
};
