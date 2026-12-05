export type SupportedLanguage = 'python' | 'typescript' | 'cpp' | 'rust';

export interface CodeSnippet {
  readonly language: SupportedLanguage;
  readonly title: {
    readonly tr: string;
    readonly en: string;
  };
  readonly code: string;
  readonly explanation: {
    readonly tr: string;
    readonly en: string;
  };
}

const pythonSnippet: CodeSnippet = {
  language: 'python',
  title: {
    tr: 'Python: Açık Üstlü Kutu Hacim Optimizasyonu ve Türev Analizi',
    en: 'Python: Open-Top Box Volume Optimization & Derivative Analysis',
  },
  code: `from dataclasses import dataclass
from typing import Tuple

@dataclass
class BoxOptimizationResult:
    sheet_length: float
    optimal_cut_x: float
    base_length: float
    max_volume: float
    second_derivative: float
    is_maximum: bool

def box_volume(x: float, l: float = 24.0) -> float:
    return x * ((l - 2.0 * x) ** 2)

def box_volume_prime(x: float, l: float = 24.0) -> float:
    # V'(x) = 12x^2 - 8Lx + L^2
    return 12.0 * (x ** 2) - 8.0 * l * x + (l ** 2)

def box_volume_double_prime(x: float, l: float = 24.0) -> float:
    # V''(x) = 24x - 8L
    return 24.0 * x - 8.0 * l

def solve_box_optimization(l: float = 24.0) -> BoxOptimizationResult:
    # V'(x) = 0 => (6x - L)(2x - L) = 0 => x = L / 6 (kabul) veya L / 2 (sınır V=0)
    x_opt = l / 6.0
    v_opt = box_volume(x_opt, l)
    v_double_prime = box_volume_double_prime(x_opt, l)
    base = l - 2.0 * x_opt
    
    return BoxOptimizationResult(
        sheet_length=l,
        optimal_cut_x=x_opt,
        base_length=base,
        max_volume=v_opt,
        second_derivative=v_double_prime,
        is_maximum=v_double_prime < 0
    )

if __name__ == "__main__":
    res = solve_box_optimization(24.0)
    print(f"Thomas 4.6 Altın Durum (L = {res.sheet_length} cm):")
    print(f"Optimal Kesim (x*): {res.optimal_cut_x:.2f} cm")
    print(f"Taban Kenarı: {res.base_length:.2f} cm")
    print(f"Maksimum Hacim: {res.max_volume:.2f} cm³")
    print(f"2. Türev: {res.second_derivative:.2f} (Yerel Maksimum: {res.is_maximum})")
`,
  explanation: {
    tr: "L = 24 cm levha için V'(x) = 12x² - 192x + 576 = 0 kökünü x = 4 olarak hesaplar; 2. türevin -96 < 0 olduğunu doğrulayarak 1024 cm³ mutlak maksimum hacmi bulur.",
    en: "Finds critical root x = 4 for V'(x) = 12x² - 192x + 576 = 0 on L = 24 cm; verifies second derivative is -96 < 0 to guarantee the absolute maximum volume of 1024 cm³.",
  },
};

const typeScriptSnippet: CodeSnippet = {
  language: 'typescript',
  title: {
    tr: 'TypeScript: Tip Güvenli Kutu Optimizasyonu ve Kritik Nokta Çözücü',
    en: 'TypeScript: Type-Safe Box Optimization & Critical Point Solver',
  },
  code: `export interface BoxOptimizationResult {
  readonly sheetLength: number;
  readonly optimalCutX: number;
  readonly baseLength: number;
  readonly maxVolume: number;
  readonly secondDerivative: number;
  readonly isMaximum: boolean;
}

export function boxVolume(x: number, l = 24.0): number {
  const base = l - 2 * x;
  return x * base * base;
}

export function boxVolumePrime(x: number, l = 24.0): number {
  return 12 * x * x - 8 * l * x + l * l;
}

export function boxVolumeDoublePrime(x: number, l = 24.0): number {
  return 24 * x - 8 * l;
}

export function solveBoxOptimization(l = 24.0): BoxOptimizationResult {
  const optimalCutX = l / 6.0;
  const maxVolume = boxVolume(optimalCutX, l);
  const secondDerivative = boxVolumeDoublePrime(optimalCutX, l);
  const baseLength = l - 2 * optimalCutX;

  return {
    sheetLength: l,
    optimalCutX,
    baseLength,
    maxVolume,
    secondDerivative,
    isMaximum: secondDerivative < 0,
  };
}
`,
  explanation: {
    tr: "Saf TypeScript fonksiyonlarıyla L/6 optimal kesim noktasını, V'(4) = 0 tepe eğimini ve 16×16 cm taban alanıyla 1024 cm³ maksimum hacmi hesaplar.",
    en: "Computes optimal cut L/6, zero slope V'(4) = 0, and 1024 cm³ maximum volume with 16x16 cm base using pure TypeScript.",
  },
};

const cppSnippet: CodeSnippet = {
  language: 'cpp',
  title: {
    tr: 'C++17: Yüksek Başarımlı Kutu Hacmi ve Kısıt Çözücü',
    en: 'C++17: High-Performance Box Volume & Constraint Solver',
  },
  code: `#include <iostream>
#include <cmath>

struct BoxOptResult {
    double sheet_length;
    double optimal_cut_x;
    double base_length;
    double max_volume;
    double second_derivative;
    bool is_maximum;
};

inline double box_volume(double x, double l = 24.0) {
    double base = l - 2.0 * x;
    return x * base * base;
}

inline double box_volume_prime(double x, double l = 24.0) {
    return 12.0 * x * x - 8.0 * l * x + l * l;
}

inline double box_volume_double_prime(double x, double l = 24.0) {
    return 24.0 * x - 8.0 * l;
}

BoxOptResult solve_box_optimization(double l = 24.0) {
    double x_opt = l / 6.0;
    double v_opt = box_volume(x_opt, l);
    double v_dprime = box_volume_double_prime(x_opt, l);
    double base = l - 2.0 * x_opt;

    return {l, x_opt, base, v_opt, v_dprime, v_dprime < 0.0};
}

int main() {
    BoxOptResult res = solve_box_optimization(24.0);
    std::cout << "Thomas 4.6 Uygulamali Optimizasyon (C++17):\\n";
    std::cout << "Levha Kenari: " << res.sheet_length << " cm\\n";
    std::cout << "Optimal Kesim: " << res.optimal_cut_x << " cm\\n";
    std::cout << "Taban Kenari: " << res.base_length << " cm\\n";
    std::cout << "Maksimum Hacim: " << res.max_volume << " cm^3\\n";
    std::cout << "2. Turev: " << res.second_derivative << " (Maksimum: " << (res.is_maximum ? "Evet" : "Hayir") << ")\\n";
    return 0;
}
`,
  explanation: {
    tr: "Inline matematik fonksiyonları ile sıfır ek yüklü V'(x) = 0 kökünü çözer ve x = 4 için 1024 cm³ hacmi doğrular.",
    en: "Resolves V'(x) = 0 root with zero overhead inline functions and verifies 1024 cm³ volume for x = 4.",
  },
};

const rustSnippet: CodeSnippet = {
  language: 'rust',
  title: {
    tr: 'Rust: Bellek Güvenli Kutu Optimizasyonu ve Türev Testi',
    en: 'Rust: Memory-Safe Box Optimization & Derivative Test',
  },
  code: `pub struct BoxOptResult {
    pub sheet_length: f64,
    pub optimal_cut_x: f64,
    pub base_length: f64,
    pub max_volume: f64,
    pub second_derivative: f64,
    pub is_maximum: bool,
}

pub fn box_volume(x: f64, l: f64) -> f64 {
    let base = l - 2.0 * x;
    x * base * base
}

pub fn box_volume_prime(x: f64, l: f64) -> f64 {
    12.0 * x * x - 8.0 * l * x + l * l
}

pub fn box_volume_double_prime(x: f64, l: f64) -> f64 {
    24.0 * x - 8.0 * l
}

pub fn solve_box_optimization(l: f64) -> BoxOptResult {
    let optimal_cut_x = l / 6.0;
    let max_volume = box_volume(optimal_cut_x, l);
    let second_derivative = box_volume_double_prime(optimal_cut_x, l);
    let base_length = l - 2.0 * optimal_cut_x;

    BoxOptResult {
        sheet_length: l,
        optimal_cut_x,
        base_length,
        max_volume,
        second_derivative,
        is_maximum: second_derivative < 0.0,
    }
}

fn main() {
    let res = solve_box_optimization(24.0);
    println!("Thomas 4.6 Uygulamali Optimizasyon (Rust):");
    println!("Levha Kenari: {} cm", res.sheet_length);
    println!("Optimal Kesim (x*): {:.2} cm", res.optimal_cut_x);
    println!("Taban Kenari: {:.2} cm", res.base_length);
    println!("Maksimum Hacim: {:.2} cm^3", res.max_volume);
    println!("2. Turev: {:.2} (Maksimum: {})", res.second_derivative, res.is_maximum);
}
`,
  explanation: {
    tr: "Rust'ın sahiplik ve tip güvenliğiyle x* = L/6 analitik kökünü ve V''(4) = -96 yerel tepe noktasını hatasız üretir.",
    en: "Leverages Rust’s ownership and type safety to produce analytical root x* = L/6 and local peak V''(4) = -96 without runtime overhead.",
  },
};

export const OPTIMIZATION_CODE_SNIPPETS: Record<SupportedLanguage, CodeSnippet> = {
  python: pythonSnippet,
  typescript: typeScriptSnippet,
  cpp: cppSnippet,
  rust: rustSnippet,
};

// Direct TS exports for local testing
export function boxVolume(x: number, l = 24.0): number {
  const base = l - 2 * x;
  return x * base * base;
}

export function boxVolumePrime(x: number, l = 24.0): number {
  return 12 * x * x - 8 * l * x + l * l;
}

export function boxVolumeDoublePrime(x: number, l = 24.0): number {
  return 24 * x - 8 * l;
}

export function solveBoxOptimization(l = 24.0) {
  const optimalCutX = l / 6.0;
  const maxVolume = boxVolume(optimalCutX, l);
  const secondDerivative = boxVolumeDoublePrime(optimalCutX, l);
  const baseLength = l - 2 * optimalCutX;

  return {
    sheetLength: l,
    optimalCutX,
    baseLength,
    maxVolume,
    secondDerivative,
    isMaximum: secondDerivative < 0,
  };
}
