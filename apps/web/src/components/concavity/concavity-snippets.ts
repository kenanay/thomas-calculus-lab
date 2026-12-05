/**
 * Polyglot code snippets for Concavity and Curve Sketching
 * Thomas' Calculus 13e Section 4.4 (pp. 248–258)
 * Python, TypeScript, C++, Rust implementations.
 * Canonical Golden Case:
 *   Quartic Polynomial f(x) = x^4 - 4x^3 + 10
 *   f'(x) = 4x^3 - 12x^2 = 4x^2(x - 3) = 0 => Critical points at x = 0, x = 3
 *   f''(x) = 12x^2 - 24x = 12x(x - 2) = 0 => Inflection points at x = 0, x = 2
 *   Second Derivative Test (Theorem 5):
 *     At x = 3: f''(3) = 36 > 0 => Local Minimum at (3, -17)
 *     At x = 0: f''(0) = 0 => Test Inconclusive (terrace / point of inflection (0, 10))
 *   Inflection Points:
 *     (0, 10): Concavity switches from Up (f''>0) to Down (f''<0)
 *     (2, -6): Concavity switches from Down (f''<0) to Up (f''>0)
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
    tr: 'Python: 2. Türev Testi ve Büküm Noktası Analizcisi',
    en: 'Python: Second Derivative Test & Inflection Point Analyzer',
  },
  code: `from dataclasses import dataclass
from typing import List, Literal

@dataclass
class CriticalPoint:
    x: float
    y: float
    f_double_prime: float
    test_result: Literal['local-min', 'local-max', 'inconclusive']

@dataclass
class InflectionPoint:
    x: float
    y: float
    transition: str

def f(x: float) -> float:
    return x**4 - 4 * x**3 + 10

def f_prime(x: float) -> float:
    return 4 * x**3 - 12 * x**2

def f_double_prime(x: float) -> float:
    return 12 * x**2 - 24 * x

def analyze_quartic_concavity():
    # 1. Kritik Noktalar: 4x^2(x - 3) = 0 => x = 0, 3
    critical_candidates = [0.0, 3.0]
    critical_pts: List[CriticalPoint] = []
    for c in critical_candidates:
        f2 = f_double_prime(c)
        if f2 > 1e-5:
            res = 'local-min'
        elif f2 < -1e-5:
            res = 'local-max'
        else:
            res = 'inconclusive'
        critical_pts.append(CriticalPoint(x=c, y=f(c), f_double_prime=f2, test_result=res))

    # 2. Büküm Noktaları: 12x(x - 2) = 0 => x = 0, 2
    inflection_candidates = [0.0, 2.0]
    inflection_pts: List[InflectionPoint] = []
    for inf in inflection_candidates:
        left_f2 = f_double_prime(inf - 0.2)
        right_f2 = f_double_prime(inf + 0.2)
        # İşaret değişimi kontrolü
        if (left_f2 > 0 and right_f2 < 0) or (left_f2 < 0 and right_f2 > 0):
            t_str = "Yukarı -> Aşağı" if left_f2 > 0 else "Aşağı -> Yukarı"
            inflection_pts.append(InflectionPoint(x=inf, y=f(inf), transition=t_str))

    return critical_pts, inflection_pts

# Altın durum testi:
crit, infl = analyze_quartic_concavity()
print("Thomas 4.4 Dışbükeylik ve Eğri Çizimi (Quartic Model):")
print("Kritik Noktalar (2. Türev Testi - Teorem 5):")
for cp in crit:
    print(f"  x = {cp.x:.1f}, y = {cp.y:.1f}, f''(x) = {cp.f_double_prime:.1f} -> {cp.test_result}")
print("\\nBüküm Noktaları (f''(x) = 0 ve İşaret Değişimi):")
for ip in infl:
    print(f"  x = {ip.x:.1f}, y = {ip.y:.1f} ({ip.transition})")
`,
  explanation: {
    tr: 'Quartic f(x) = x⁴ - 4x³ + 10 için 2. türev testini (Teorem 5) uygular; x = 3 noktasını yerel min (f\'\'(3)=36 > 0), x = 0 noktasını ise kararsız (f\'\'(0)=0) olarak bulur. Ayrıca f\'\'(x)\'in işaret değiştirdiği x = 0 ve x = 2 büküm noktalarını raporlar.',
    en: 'Applies the Second Derivative Test (Theorem 5) on quartic f(x) = x⁴ - 4x³ + 10; classifies x = 3 as local min (f\'\'(3)=36 > 0) and x = 0 as inconclusive (f\'\'(0)=0). Accurately reports inflection points at x = 0 and x = 2 where concavity flips.',
  },
};

const typescriptSnippet: CodeSnippet = {
  language: 'typescript',
  title: {
    tr: 'TypeScript: Tip Güvenli Konkavlık ve Eğri Çizimi Analizcisi',
    en: 'TypeScript: Type-Safe Concavity & Curve Sketching Analyzer',
  },
  code: `export type SecondDerivativeTestResult = 'local-min' | 'local-max' | 'inconclusive';

export interface CriticalPointAnalysis {
  readonly x: number;
  readonly y: number;
  readonly fPrime: number;
  readonly fDoublePrime: number;
  readonly testResult: SecondDerivativeTestResult;
}

export interface InflectionPointAnalysis {
  readonly x: number;
  readonly y: number;
  readonly transition: 'up-to-down' | 'down-to-up';
}

export function f(x: number): number {
  return Math.pow(x, 4) - 4 * Math.pow(x, 3) + 10;
}

export function fPrime(x: number): number {
  return 4 * Math.pow(x, 3) - 12 * Math.pow(x, 2);
}

export function fDoublePrime(x: number): number {
  return 12 * Math.pow(x, 2) - 24 * x;
}

export function analyzeQuarticConcavity(): {
  readonly criticalPoints: readonly CriticalPointAnalysis[];
  readonly inflectionPoints: readonly InflectionPointAnalysis[];
} {
  const criticalRoots = [0, 3];
  const criticalPoints: CriticalPointAnalysis[] = criticalRoots.map((c) => {
    const f2 = fDoublePrime(c);
    let testResult: SecondDerivativeTestResult = 'inconclusive';
    if (f2 > 1e-5) testResult = 'local-min';
    else if (f2 < -1e-5) testResult = 'local-max';
    return { x: c, y: f(c), fPrime: fPrime(c), fDoublePrime: f2, testResult };
  });

  const inflectionRoots = [0, 2];
  const inflectionPoints: InflectionPointAnalysis[] = inflectionRoots.map((c) => {
    const leftF2 = fDoublePrime(c - 0.2);
    const transition = leftF2 > 0 ? 'up-to-down' : 'down-to-up';
    return { x: c, y: f(c), transition };
  });

  return { criticalPoints, inflectionPoints };
}
`,
  explanation: {
    tr: 'Salt TypeScript matematik fonksiyonlarıyla f(x), f\'(x), f\'\'(x) hesaplamalarını yapar; Teorem 5 uyarınca f\'\'(3) = 36 > 0 için yerel minimum, f\'\'(0) = 0 için kararsızlık sonucunu tip güvencesiyle döndürür.',
    en: 'Executes pure TypeScript evaluation of f(x), f\'(x), f\'\'(x); classifies local min at f\'\'(3) = 36 > 0 and inconclusive at f\'\'(0) = 0 under Theorem 5 with type safety.',
  },
};

const cppSnippet: CodeSnippet = {
  language: 'cpp',
  title: {
    tr: 'C++17: Yüksek Performanslı Konkavlık ve Teorem 5 Sınıflandırıcı',
    en: 'C++17: High-Performance Concavity & Theorem 5 Classifier',
  },
  code: `#include <iostream>
#include <vector>
#include <string>
#include <cmath>

enum class TestResult { LocalMin, LocalMax, Inconclusive };

struct CriticalPoint {
    double x;
    double y;
    double f_double_prime;
    TestResult result;
};

struct InflectionPoint {
    double x;
    double y;
    std::string transition;
};

inline double f(double x) {
    return std::pow(x, 4) - 4.0 * std::pow(x, 3) + 10.0;
}

inline double f_prime(double x) {
    return 4.0 * std::pow(x, 3) - 12.0 * std::pow(x, 2);
}

inline double f_double_prime(double x) {
    return 12.0 * std::pow(x, 2) - 24.0 * x;
}

int main() {
    // Kritik Noktalar
    std::vector<double> crit_roots = {0.0, 3.0};
    std::vector<CriticalPoint> critical_pts;

    for (double c : crit_roots) {
        double f2 = f_double_prime(c);
        TestResult res = TestResult::Inconclusive;
        if (f2 > 1e-5) res = TestResult::LocalMin;
        else if (f2 < -1e-5) res = TestResult::LocalMax;
        critical_pts.push_back({c, f(c), f2, res});
    }

    // Büküm Noktaları
    std::vector<double> infl_roots = {0.0, 2.0};
    std::vector<InflectionPoint> inflection_pts;
    for (double inf : infl_roots) {
        double left_f2 = f_double_prime(inf - 0.2);
        std::string trans = (left_f2 > 0) ? "Yukarı -> Aşağı" : "Aşağı -> Yukarı";
        inflection_pts.push_back({inf, f(inf), trans});
    }

    std::cout << "Thomas 4.4 Dışbükeylik Analizi (C++17):\\n";
    for (const auto& cp : critical_pts) {
        std::string res_str = (cp.result == TestResult::LocalMin) ? "Yerel Minimum" :
                              (cp.result == TestResult::LocalMax) ? "Yerel Maksimum" : "Kararsız (f''=0)";
        std::cout << "Kritik: x=" << cp.x << ", y=" << cp.y 
                  << ", f''=" << cp.f_double_prime << " -> " << res_str << "\\n";
    }
    for (const auto& ip : inflection_pts) {
        std::cout << "Büküm: x=" << ip.x << ", y=" << ip.y << " (" << ip.transition << ")\\n";
    }
    return 0;
}
`,
  explanation: {
    tr: 'Sıfır ek yük (zero-overhead) C++ inline matematik fonksiyonlarıyla Teorem 5 sınıflandırmasını ve büküm noktası geçişlerini kesin kayan nokta hassasiyetinde hesaplar.',
    en: 'Computes Theorem 5 classification and inflection transitions with zero-overhead inline math functions and exact IEEE-754 precision.',
  },
};

const rustSnippet: CodeSnippet = {
  language: 'rust',
  title: {
    tr: 'Rust: Bellek Güvenli Konkavlık ve Büküm Noktası Analizi',
    en: 'Rust: Memory-Safe Concavity & Inflection Point Analysis',
  },
  code: `#[derive(Debug, PartialEq, Eq)]
pub enum SecondDerivativeResult {
    LocalMin,
    LocalMax,
    Inconclusive,
}

#[derive(Debug)]
pub struct CriticalPoint {
    pub x: f64,
    pub y: f64,
    pub f_double_prime: f64,
    pub result: SecondDerivativeResult,
}

#[derive(Debug)]
pub struct InflectionPoint {
    pub x: f64,
    pub y: f64,
    pub transition: &'static str,
}

pub fn f(x: f64) -> f64 {
    x.powi(4) - 4.0 * x.powi(3) + 10.0
}

pub fn f_prime(x: f64) -> f64 {
    4.0 * x.powi(3) - 12.0 * x.powi(2)
}

pub fn f_double_prime(x: f64) -> f64 {
    12.0 * x.powi(2) - 24.0 * x
}

pub fn analyze_quartic_concavity() -> (Vec<CriticalPoint>, Vec<InflectionPoint>) {
    let crit_roots = [0.0, 3.0];
    let critical_points: Vec<CriticalPoint> = crit_roots
        .iter()
        .map(|&c| {
            let f2 = f_double_prime(c);
            let result = if f2 > 1e-5 {
                SecondDerivativeResult::LocalMin
            } else if f2 < -1e-5 {
                SecondDerivativeResult::LocalMax
            } else {
                SecondDerivativeResult::Inconclusive
            };
            CriticalPoint { x: c, y: f(c), f_double_prime: f2, result }
        })
        .collect();

    let infl_roots = [0.0, 2.0];
    let inflection_points: Vec<InflectionPoint> = infl_roots
        .iter()
        .map(|&c| {
            let left_f2 = f_double_prime(c - 0.2);
            let transition = if left_f2 > 0.0 {
                "UpToDown"
            } else {
                "DownToUp"
            };
            InflectionPoint { x: c, y: f(c), transition }
        })
        .collect();

    (critical_points, inflection_points)
}

fn main() {
    let (crits, infls) = analyze_quartic_concavity();
    for cp in crits {
        println!("x = {:.1}, y = {:.1}, f'' = {:.1}, {:?}", cp.x, cp.y, cp.f_double_prime, cp.result);
    }
    for ip in infls {
        println!("Büküm: x = {:.1}, y = {:.1}, {}", ip.x, ip.y, ip.transition);
    }
}
`,
  explanation: {
    tr: 'Rust güçlü enum ve iterator soyutlamalarıyla bellek sızıntısı veya tanımsız davranış riski olmadan 2. türev testini ve büküm noktalarını hesaplar.',
    en: 'Utilizes Rust rich enums and iterator pipelines to classify second derivative test results and inflection transitions with complete memory and algebraic safety.',
  },
};

export const CONCAVITY_SNIPPETS: readonly CodeSnippet[] = [
  pythonSnippet,
  typescriptSnippet,
  cppSnippet,
  rustSnippet,
];

export function getConcavitySnippet(language: CodeLanguage): CodeSnippet {
  const snippet = CONCAVITY_SNIPPETS.find((s) => s.language === language);
  if (!snippet) throw new Error(`Unknown language: ${language}`);
  return snippet;
}

// Exported runnable functions for unit testing and interactive tools:
export function f(x: number): number {
  return Math.pow(x, 4) - 4 * Math.pow(x, 3) + 10;
}

export function fPrime(x: number): number {
  return 4 * Math.pow(x, 3) - 12 * Math.pow(x, 2);
}

export function fDoublePrime(x: number): number {
  return 12 * Math.pow(x, 2) - 24 * x;
}

export type SecondDerivativeTestResult = 'local-min' | 'local-max' | 'inconclusive';

export interface CriticalPointAnalysis {
  readonly x: number;
  readonly y: number;
  readonly fPrime: number;
  readonly fDoublePrime: number;
  readonly testResult: SecondDerivativeTestResult;
}

export interface InflectionPointAnalysis {
  readonly x: number;
  readonly y: number;
  readonly transition: 'up-to-down' | 'down-to-up';
}

export function analyzeQuarticConcavity(): {
  readonly criticalPoints: readonly CriticalPointAnalysis[];
  readonly inflectionPoints: readonly InflectionPointAnalysis[];
} {
  const criticalRoots = [0, 3];
  const criticalPoints: CriticalPointAnalysis[] = criticalRoots.map((c) => {
    const f2 = fDoublePrime(c);
    let testResult: SecondDerivativeTestResult = 'inconclusive';
    if (f2 > 1e-5) testResult = 'local-min';
    else if (f2 < -1e-5) testResult = 'local-max';
    return { x: c, y: f(c), fPrime: fPrime(c), fDoublePrime: f2, testResult };
  });

  const inflectionRoots = [0, 2];
  const inflectionPoints: InflectionPointAnalysis[] = inflectionRoots.map((c) => {
    const leftF2 = fDoublePrime(c - 0.2);
    const transition = leftF2 > 0 ? 'up-to-down' : 'down-to-up';
    return { x: c, y: f(c), transition };
  });

  return { criticalPoints, inflectionPoints };
}
