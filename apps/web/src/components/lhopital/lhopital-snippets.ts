/**
 * Polyglot code snippets for Indeterminate Forms and L'Hôpital's Rule
 * Thomas' Calculus 13e Section 4.5 (pp. 258–266)
 * Python, TypeScript, C++, Rust implementations.
 * Canonical Golden Case:
 *   lim_{x -> 0} (1 - cos x) / x^2
 *   Step 0: f(0)/g(0) = (1 - 1)/0 = 0/0 (Indeterminate Form)
 *   Step 1: f'(x)/g'(x) = sin(x) / (2x) -> sin(0)/(2*0) = 0/0 (Still Indeterminate)
 *   Step 2: f''(x)/g''(x) = cos(x) / 2 -> cos(0)/2 = 1/2 = 0.5 (Determinate!)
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
    tr: "Python: İki Adımlı L'Hôpital ve Sayısal Doğrulayıcı",
    en: "Python: Two-Step L'Hôpital & Numerical Verifier",
  },
  code: `import math
from dataclasses import dataclass
from typing import List, Optional

@dataclass
class LHopitalStep:
    order: int
    num_expr: str
    den_expr: str
    num_val: float
    den_val: float
    ratio: Optional[float]
    is_indeterminate: bool

def f(x: float) -> float:
    return 1.0 - math.cos(x)

def g(x: float) -> float:
    return x * x

def f_prime(x: float) -> float:
    return math.sin(x)

def g_prime(x: float) -> float:
    return 2.0 * x

def f_double_prime(x: float) -> float:
    return math.cos(x)

def g_double_prime(x: float) -> float:
    return 2.0

def evaluate_lhopital_two_step() -> List[LHopitalStep]:
    steps: List[LHopitalStep] = []
    
    # Adım 0: f(0) / g(0)
    f0, g0 = f(0.0), g(0.0)
    steps.append(LHopitalStep(0, "1 - cos(x)", "x^2", f0, g0, None, True))
    
    # Adım 1: f'(0) / g'(0)
    f1, g1 = f_prime(0.0), g_prime(0.0)
    steps.append(LHopitalStep(1, "sin(x)", "2x", f1, g1, None, True))
    
    # Adım 2: f''(0) / g''(0)
    f2, g2 = f_double_prime(0.0), g_double_prime(0.0)
    limit_val = f2 / g2
    steps.append(LHopitalStep(2, "cos(x)", "2", f2, g2, limit_val, False))
    
    return steps

# Altın durum testi:
steps = evaluate_lhopital_two_step()
print("Thomas 4.5 Belirsiz Şekiller ve L'Hôpital Kuralı:")
for s in steps:
    status = "0/0 Belirsizliği" if s.is_indeterminate else f"Limit = {s.ratio:.4f}"
    print(f"Adım {s.order}: ({s.num_expr}) / ({s.den_expr}) -> {s.num_val:.1f} / {s.den_val:.1f} => {status}")

# Sayısal yaklaşım kontrolü (x = 0.0001):
x_num = 0.0001
approx = (1.0 - math.cos(x_num)) / (x_num**2)
print(f"\\nSayısal Yaklaşım (x = {x_num}): {approx:.6f} (Teorik 0.500000 ile tam uyumlu)")
`,
  explanation: {
    tr: "lim_{x->0} (1 - cos x)/x² limitini iki ardışık L'Hôpital türev adımıyla analiz eder; 0. adımda 0/0, 1. adımda sin(x)/(2x) -> 0/0 ve 2. adımda cos(0)/2 = 1/2 = 0.5 sonucunu elde eder.",
    en: "Evaluates lim_{x->0} (1 - cos x)/x² via two successive L'Hôpital differentiations: step 0 yields 0/0, step 1 yields 0/0, and step 2 determines the limit as cos(0)/2 = 1/2 = 0.5.",
  },
};

const typescriptSnippet: CodeSnippet = {
  language: 'typescript',
  title: {
    tr: "TypeScript: Tip Güvenli L'Hôpital Zinciri ve Sayısal Yakınsama",
    en: "TypeScript: Type-Safe L'Hôpital Chain & Numerical Convergence",
  },
  code: `export interface LHopitalStepResult {
  readonly order: number;
  readonly numeratorExpr: string;
  readonly denominatorExpr: string;
  readonly numeratorValue: number;
  readonly denominatorValue: number;
  readonly limitValue: number | null;
  readonly isIndeterminate: boolean;
}

export function f(x: number): number {
  return 1 - Math.cos(x);
}

export function g(x: number): number {
  return x * x;
}

export function fPrime(x: number): number {
  return Math.sin(x);
}

export function gPrime(x: number): number {
  return 2 * x;
}

export function fDoublePrime(x: number): number {
  return Math.cos(x);
}

export function gDoublePrime(x: number): number {
  return 2;
}

export function evaluateTwoStepLHopital(): readonly LHopitalStepResult[] {
  return [
    {
      order: 0,
      numeratorExpr: '1 - cos(x)',
      denominatorExpr: 'x^2',
      numeratorValue: f(0),
      denominatorValue: g(0),
      limitValue: null,
      isIndeterminate: true,
    },
    {
      order: 1,
      numeratorExpr: 'sin(x)',
      denominatorExpr: '2x',
      numeratorValue: fPrime(0),
      denominatorValue: gPrime(0),
      limitValue: null,
      isIndeterminate: true,
    },
    {
      order: 2,
      numeratorExpr: 'cos(x)',
      denominatorExpr: '2',
      numeratorValue: fDoublePrime(0),
      denominatorValue: gDoublePrime(0),
      limitValue: fDoublePrime(0) / gDoublePrime(0),
      isIndeterminate: false,
    },
  ];
}
`,
  explanation: {
    tr: "Salt TypeScript matematik fonksiyonlarıyla pay ve payda türevlerini adım adım değerlendirir; 0/0 durumunu algılayıp ikinci mertebede 0.5 kesin limit değerine ulaşır.",
    en: "Evaluates numerator and denominator derivatives step-by-step with pure TypeScript math functions; detects 0/0 and arrives at the exact 0.5 limit at second order.",
  },
};

const cppSnippet: CodeSnippet = {
  language: 'cpp',
  title: {
    tr: "C++17: Yüksek Başarımlı L'Hôpital Zinciri ve Limit Doğrulayıcı",
    en: "C++17: High-Performance L'Hôpital Chain & Limit Verifier",
  },
  code: `#include <iostream>
#include <vector>
#include <string>
#include <cmath>
#include <optional>

struct StepInfo {
    int order;
    std::string num_expr;
    std::string den_expr;
    double num_val;
    double den_val;
    std::optional<double> limit;
    bool indeterminate;
};

inline double f(double x) { return 1.0 - std::cos(x); }
inline double g(double x) { return x * x; }
inline double f_prime(double x) { return std::sin(x); }
inline double g_prime(double x) { return 2.0 * x; }
inline double f_double_prime(double x) { return std::cos(x); }
inline double g_double_prime(double x) { return 2.0; }

int main() {
    std::vector<StepInfo> steps;
    // Adım 0: f(0) / g(0)
    steps.push_back({0, "1 - cos(x)", "x^2", f(0.0), g(0.0), std::nullopt, true});
    // Adım 1: f'(0) / g'(0)
    steps.push_back({1, "sin(x)", "2x", f_prime(0.0), g_prime(0.0), std::nullopt, true});
    // Adım 2: f''(0) / g''(0)
    double lim = f_double_prime(0.0) / g_double_prime(0.0);
    steps.push_back({2, "cos(x)", "2", f_double_prime(0.0), g_double_prime(0.0), lim, false});

    std::cout << "Thomas 4.5 L'Hopital Kurali (C++17):\\n";
    for (const auto& s : steps) {
        if (s.indeterminate) {
            std::cout << "Adim " << s.order << ": " << s.num_expr << " / " << s.den_expr 
                      << " -> 0/0 Belirsizligi\\n";
        } else {
            std::cout << "Adim " << s.order << ": " << s.num_expr << " / " << s.den_expr 
                      << " -> Limit = " << s.limit.value() << "\\n";
        }
    }
    return 0;
}
`,
  explanation: {
    tr: "std::optional ve inline matematik fonksiyonlarıyla sıfır ek yüklü ardışık türev zinciri oluşturur; 2. adımda 0.5 kesin limitini hesaplar.",
    en: "Implements zero-overhead sequential differentiation with std::optional and inline math; resolves to exact limit 0.5 at step 2.",
  },
};

const rustSnippet: CodeSnippet = {
  language: 'rust',
  title: {
    tr: "Rust: Bellek Güvenli L'Hôpital Zinciri ve Sayısal Doğrulama",
    en: "Rust: Memory-Safe L'Hôpital Chain & Numerical Verification",
  },
  code: `pub struct LHopitalStep {
    pub order: usize,
    pub num_expr: &'static str,
    pub den_expr: &'static str,
    pub num_val: f64,
    pub den_val: f64,
    pub limit: Option<f64>,
    pub indeterminate: bool,
}

pub fn f(x: f64) -> f64 { 1.0 - x.cos() }
pub fn g(x: f64) -> f64 { x * x }
pub fn f_prime(x: f64) -> f64 { x.sin() }
pub fn g_prime(x: f64) -> f64 { 2.0 * x }
pub fn f_double_prime(x: f64) -> f64 { x.cos() }
pub fn g_double_prime(x: f64) -> f64 { 2.0 }

pub fn evaluate_two_step_lhopital() -> Vec<LHopitalStep> {
    vec![
        LHopitalStep {
            order: 0,
            num_expr: "1 - cos(x)",
            den_expr: "x^2",
            num_val: f(0.0),
            den_val: g(0.0),
            limit: None,
            indeterminate: true,
        },
        LHopitalStep {
            order: 1,
            num_expr: "sin(x)",
            den_expr: "2x",
            num_val: f_prime(0.0),
            den_val: g_prime(0.0),
            limit: None,
            indeterminate: true,
        },
        LHopitalStep {
            order: 2,
            num_expr: "cos(x)",
            den_expr: "2",
            num_val: f_double_prime(0.0),
            den_val: g_double_prime(0.0),
            limit: Some(f_double_prime(0.0) / g_double_prime(0.0)),
            indeterminate: false,
        },
    ]
}

fn main() {
    let steps = evaluate_two_step_lhopital();
    for s in steps {
        match s.limit {
            None => println!("Adim {}: {} / {} -> 0/0 Belirsizligi", s.order, s.num_expr, s.den_expr),
            Some(val) => println!("Adim {}: {} / {} -> Limit = {:.4}", s.order, s.num_expr, s.den_expr, val),
        }
    }
}
`,
  explanation: {
    tr: "Rust güçlü Option enum'ı ve desen eşleme (pattern matching) ile L'Hôpital adımlarını bellek güvenliğiyle işler; ikinci adımda 0.5 limitine ulaşır.",
    en: "Leverages Rust Option enums and pattern matching to process L'Hôpital steps with memory safety; confirms limit 0.5 at step 2.",
  },
};

export const LHOPITAL_SNIPPETS: readonly CodeSnippet[] = [
  pythonSnippet,
  typescriptSnippet,
  cppSnippet,
  rustSnippet,
];

export function getLHopitalSnippet(language: CodeLanguage): CodeSnippet {
  const snippet = LHOPITAL_SNIPPETS.find((s) => s.language === language);
  if (!snippet) throw new Error(`Unknown language: ${language}`);
  return snippet;
}

// Exported runnable functions for unit testing and runtime tools:
export function f(x: number): number {
  return 1 - Math.cos(x);
}

export function g(x: number): number {
  return x * x;
}

export function fPrime(x: number): number {
  return Math.sin(x);
}

export function gPrime(x: number): number {
  return 2 * x;
}

export function fDoublePrime(x: number): number {
  return Math.cos(x);
}

export function gDoublePrime(_x: number): number {
  void _x;
  return 2;
}

export interface LHopitalStepResult {
  readonly order: number;
  readonly numeratorExpr: string;
  readonly denominatorExpr: string;
  readonly numeratorValue: number;
  readonly denominatorValue: number;
  readonly limitValue: number | null;
  readonly isIndeterminate: boolean;
}

export function evaluateTwoStepLHopital(): readonly LHopitalStepResult[] {
  return [
    {
      order: 0,
      numeratorExpr: '1 - cos(x)',
      denominatorExpr: 'x^2',
      numeratorValue: f(0),
      denominatorValue: g(0),
      limitValue: null,
      isIndeterminate: true,
    },
    {
      order: 1,
      numeratorExpr: 'sin(x)',
      denominatorExpr: '2x',
      numeratorValue: fPrime(0),
      denominatorValue: gPrime(0),
      limitValue: null,
      isIndeterminate: true,
    },
    {
      order: 2,
      numeratorExpr: 'cos(x)',
      denominatorExpr: '2',
      numeratorValue: fDoublePrime(0),
      denominatorValue: gDoublePrime(0),
      limitValue: fDoublePrime(0) / gDoublePrime(0),
      isIndeterminate: false,
    },
  ];
}
