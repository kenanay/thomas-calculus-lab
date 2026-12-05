/**
 * Polyglot code snippets for Monotonic Functions and the First Derivative Test
 * Thomas' Calculus 13e Section 4.3
 * Python, TypeScript, C++, Rust examples.
 * All examples evaluate canonical golden cases:
 *   Cubic Polynomial f(x) = x^3 - 3x^2 - 9x + 5:
 *   f'(x) = 3x^2 - 6x - 9 = 3(x + 1)(x - 3) = 0 => x = -1, x = 3
 *   Intervals:
 *     (-inf, -1): f'(-2) = 15 > 0 => Increasing
 *     (-1, 3):    f'(0) = -9 < 0  => Decreasing
 *     (3, inf):   f'(4) = 15 > 0  => Increasing
 *   First Derivative Test:
 *     At x = -1: + to - => Local Maximum at (-1, 10)
 *     At x = 3:  - to + => Local Minimum at (3, -22)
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
    tr: 'Python: Birinci Türev Testi ve İşaret Tablosu Analizcisi',
    en: 'Python: First Derivative Test & Sign Chart Analyzer',
  },
  code: `from dataclasses import dataclass
from typing import List, Literal

@dataclass
class CriticalPoint:
    x: float
    y: float
    ext_type: Literal['local-max', 'local-min', 'neither']
    left_sign: str
    right_sign: str

def f(x: float) -> float:
    return x**3 - 3 * x**2 - 9 * x + 5

def f_prime(x: float) -> float:
    return 3 * x**2 - 6 * x - 9

def analyze_cubic_monotonicity() -> List[CriticalPoint]:
    # 3x^2 - 6x - 9 = 0 => 3(x + 1)(x - 3) = 0 => x = -1, 3
    roots = [-1.0, 3.0]
    critical_pts: List[CriticalPoint] = []
    
    for r in roots:
        # Test values slightly to the left and right
        left_val = f_prime(r - 0.5)
        right_val = f_prime(r + 0.5)
        
        left_sign = '+' if left_val > 0 else '-'
        right_sign = '+' if right_val > 0 else '-'
        
        if left_sign == '+' and right_sign == '-':
            ext = 'local-max'
        elif left_sign == '-' and right_sign == '+':
            ext = 'local-min'
        else:
            ext = 'neither'
            
        critical_pts.append(CriticalPoint(
            x=r, y=f(r), ext_type=ext,
            left_sign=left_sign, right_sign=right_sign
        ))
    return critical_pts

# Altın durum testi:
results = analyze_cubic_monotonicity()
print("Thomas 4.3 Monotonluk ve Birinci Türev Testi Sonuçları:")
for cp in results:
    print(f"Kritik Nokta: x = {cp.x:.1f}, y = {cp.y:.1f}")
    print(f"  İşaret Değişimi: ({cp.left_sign} -> {cp.right_sign})")
    print(f"  Sınıflandırma: {cp.ext_type}\\n")
`,
  explanation: {
    tr: 'Kübik f(x) = x³ - 3x² - 9x + 5 fonksiyonunun kritik noktalarını (-1 ve 3) bulur; türevin işaret değişimine göre yerel maks (x=-1, y=10) ve yerel min (x=3, y=-22) olarak sınıflandırır.',
    en: 'Finds critical points (-1 and 3) of cubic f(x) = x³ - 3x² - 9x + 5 and classifies them via first derivative sign change into local max (-1, 10) and local min (3, -22).',
  },
};

const typescriptSnippet: CodeSnippet = {
  language: 'typescript',
  title: {
    tr: 'TypeScript: Tip Güvenli Monotonluk ve 1. Türev Testi',
    en: 'TypeScript: Type-Safe Monotonicity & First Derivative Test',
  },
  code: `export type ExtType = 'local-max' | 'local-min' | 'neither';

export interface CriticalPointAnalysis {
  readonly x: number;
  readonly y: number;
  readonly type: ExtType;
  readonly leftSign: '+' | '-';
  readonly rightSign: '+' | '-';
}

export function f(x: number): number {
  return x * x * x - 3 * x * x - 9 * x + 5;
}

export function fPrime(x: number): number {
  return 3 * x * x - 6 * x - 9;
}

export function analyzeCubicMonotonicity(): CriticalPointAnalysis[] {
  const roots = [-1, 3];
  return roots.map((r) => {
    const leftVal = fPrime(r - 0.5);
    const rightVal = fPrime(r + 0.5);
    const leftSign = leftVal > 0 ? '+' : '-';
    const rightSign = rightVal > 0 ? '+' : '-';

    let type: ExtType = 'neither';
    if (leftSign === '+' && rightSign === '-') type = 'local-max';
    else if (leftSign === '-' && rightSign === '+') type = 'local-min';

    return { x: r, y: f(r), type, leftSign, rightSign };
  });
}

// Altın değer doğrulama:
const criticals = analyzeCubicMonotonicity();
criticals.forEach((cp) => {
  console.log(\`x = \${cp.x}, y = \${cp.y}, type = \${cp.type} (\${cp.leftSign} -> \${cp.rightSign})\`);
});
`,
  explanation: {
    tr: 'TypeScript strict modunda türevin işaretini aralıklarda değerlendirir ve derleme anı tip güvenliğiyle kritik noktaları etiketler.',
    en: 'Evaluates derivative signs across intervals in TypeScript strict mode, labeling critical points with compile-time type safety.',
  },
};

const cppSnippet: CodeSnippet = {
  language: 'cpp',
  title: {
    tr: 'C++17: Monotonluk ve Kritik Nokta Sınıflandırıcısı',
    en: 'C++17: Monotonicity & Critical Point Classifier',
  },
  code: `#include <iostream>
#include <vector>
#include <string>

struct CriticalPoint {
    double x;
    double y;
    std::string type;
    char left_sign;
    char right_sign;
};

double f(double x) {
    return x * x * x - 3.0 * x * x - 9.0 * x + 5.0;
}

double f_prime(double x) {
    return 3.0 * x * x - 6.0 * x - 9.0;
}

int main() {
    std::vector<double> roots = {-1.0, 3.0};
    std::vector<CriticalPoint> results;

    for (double r : roots) {
        double left_val = f_prime(r - 0.5);
        double right_val = f_prime(r + 0.5);
        char left_sign = (left_val > 0) ? '+' : '-';
        char right_sign = (right_val > 0) ? '+' : '-';

        std::string ext = "neither";
        if (left_sign == '+' && right_sign == '-') ext = "local-max";
        else if (left_sign == '-' && right_sign == '+') ext = "local-min";

        results.push_back({r, f(r), ext, left_sign, right_sign});
    }

    std::cout << "Thomas 4.3 C++17 Monotonicity Golden Results:\\n";
    for (const auto& cp : results) {
        std::cout << "x = " << cp.x << ", y = " << cp.y 
                  << " -> " << cp.type << " (" << cp.left_sign << " -> " << cp.right_sign << ")\\n";
    }
    return 0;
}
`,
  explanation: {
    tr: 'C++17 standart vektör ve struct yapısıyla kökleri türev testinden geçirir, tepe ve çukur noktalarını deterministik olarak belirler.',
    en: 'Passes roots through derivative tests using C++17 standard vectors and structs, determining peaks and valleys deterministically.',
  },
};

const rustSnippet: CodeSnippet = {
  language: 'rust',
  title: {
    tr: 'Rust: Sıfır Maliyetli Soyutlama ile Birinci Türev Testi',
    en: 'Rust: Zero-Cost First Derivative Test & Monotonicity',
  },
  code: `#[derive(Debug, PartialEq, Eq)]
pub enum ExtremumType {
    LocalMax,
    LocalMin,
    Neither,
}

#[derive(Debug)]
pub struct CriticalPoint {
    pub x: f64,
    pub y: f64,
    pub ext_type: ExtremumType,
    pub left_sign: char,
    pub right_sign: char,
}

pub fn f(x: f64) -> f64 {
    x.powi(3) - 3.0 * x.powi(2) - 9.0 * x + 5.0
}

pub fn f_prime(x: f64) -> f64 {
    3.0 * x.powi(2) - 6.0 * x - 9.0
}

pub fn analyze_cubic_monotonicity() -> Vec<CriticalPoint> {
    let roots = [-1.0, 3.0];
    roots.iter().map(|&r| {
        let left_val = f_prime(r - 0.5);
        let right_val = f_prime(r + 0.5);
        let left_sign = if left_val > 0.0 { '+' } else { '-' };
        let right_sign = if right_val > 0.0 { '+' } else { '-' };

        let ext_type = match (left_sign, right_sign) {
            ('+', '-') => ExtremumType::LocalMax,
            ('-', '+') => ExtremumType::LocalMin,
            _ => ExtremumType::Neither,
        };

        CriticalPoint {
            x: r,
            y: f(r),
            ext_type,
            left_sign,
            right_sign,
        }
    }).collect()
}

fn main() {
    let results = analyze_cubic_monotonicity();
    for cp in results {
        println!("x = {:.1}, y = {:.1}, {:?} ({} -> {})", 
            cp.x, cp.y, cp.ext_type, cp.left_sign, cp.right_sign);
    }
}
`,
  explanation: {
    tr: 'Rust pattern matching (desen eşleme) mekanizmasıyla türev işaret ikilisini match ederek bellek güvenliğiyle ekstremumları belirler.',
    en: 'Leverages Rust pattern matching on sign tuples to classify extrema with strict memory and algebraic safety.',
  },
};

export const MONOTONICITY_SNIPPETS: readonly CodeSnippet[] = [
  pythonSnippet,
  typescriptSnippet,
  cppSnippet,
  rustSnippet,
];

export function getMonotonicitySnippet(language: CodeLanguage): CodeSnippet {
  const snippet = MONOTONICITY_SNIPPETS.find((s) => s.language === language);
  if (!snippet) throw new Error(`Unknown language: ${language}`);
  return snippet;
}

export function f(x: number): number {
  return x * x * x - 3 * x * x - 9 * x + 5;
}

export function fPrime(x: number): number {
  return 3 * x * x - 6 * x - 9;
}

export type ExtType = 'local-max' | 'local-min' | 'neither';

export interface CriticalPointAnalysis {
  readonly x: number;
  readonly y: number;
  readonly type: ExtType;
  readonly leftSign: '+' | '-';
  readonly rightSign: '+' | '-';
}

export function analyzeCubicMonotonicity(): CriticalPointAnalysis[] {
  const roots = [-1, 3];
  return roots.map((r) => {
    const leftVal = fPrime(r - 0.5);
    const rightVal = fPrime(r + 0.5);
    const leftSign = leftVal > 0 ? '+' : '-';
    const rightSign = rightVal > 0 ? '+' : '-';

    let type: ExtType = 'neither';
    if (leftSign === '+' && rightSign === '-') type = 'local-max';
    else if (leftSign === '-' && rightSign === '+') type = 'local-min';

    return { x: r, y: f(r), type, leftSign, rightSign };
  });
}
