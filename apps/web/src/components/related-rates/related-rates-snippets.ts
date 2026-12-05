/**
 * Code snippets for Related Rates - Thomas' Calculus 13e Section 3.10
 * Python, TypeScript, C++, Rust examples.
 * All examples evaluate the canonical golden cases:
 *   1. Sliding Ladder: L = 10 m, x = 6 m, dx/dt = 1 m/s:
 *      y = sqrt(100 - 36) = 8 m
 *      dy/dt = -(x/y)(dx/dt) = -(6/8)(1.0) = -0.75 m/s
 *   2. Conical Tank: R = 2 m, H = 4 m, h = 2 m, dV/dt = 2 m^3/min:
 *      dh/dt = (4 / (pi * h^2)) * (dV/dt) = (4 / (4 * pi)) * 2 = 2 / pi ≈ 0.63661977 m/min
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
    tr: 'Python: İlişkili Hızlar (Kayan Merdiven ve Konik Depo)',
    en: 'Python: Related Rates (Sliding Ladder & Conical Tank)',
  },
  code: `import math

def evaluate_sliding_ladder(length: float = 10.0, x: float = 6.0, vx: float = 1.0):
    if x <= 0 or x >= length:
        raise ValueError("x mesafesi (0, length) aralığında olmalıdır.")
    y = math.sqrt(length ** 2 - x ** 2)
    vy = -(x / y) * vx
    return {"x": x, "y": y, "dx_dt": vx, "dy_dt": vy}

def evaluate_conical_tank(h: float = 2.0, dv_dt: float = 2.0):
    if h <= 0:
        raise ValueError("Yükseklik h pozitif olmalıdır.")
    # r = h/2, V = (pi/12) * h^3 => dV/dt = (pi/4) * h^2 * (dh/dt)
    dh_dt = (4.0 / (math.pi * h ** 2)) * dv_dt
    v = (math.pi / 12.0) * (h ** 3)
    return {"h": h, "volume": v, "dv_dt": dv_dt, "dh_dt": dh_dt}

# Altın nokta değerlendirmeleri:
ladder = evaluate_sliding_ladder(10.0, 6.0, 1.0)
print(f"Kayan Merdiven: x={ladder['x']} m, y={ladder['y']:.4f} m => dy/dt = {ladder['dy_dt']:.4f} m/s")

tank = evaluate_conical_tank(2.0, 2.0)
print(f"Konik Depo: h={tank['h']} m, dV/dt={tank['dv_dt']} m³/dk => dh/dt = {tank['dh_dt']:.6f} m/dk")
`,
  explanation: {
    tr: "Merdiven için dy/dt = -0.75 m/s ve konik depo için dh/dt = 2/π ≈ 0.636620 m/dk değerlerini çift duyarlıklı hesaplar.",
    en: 'Computes dy/dt = -0.75 m/s for the ladder and dh/dt = 2/π ≈ 0.636620 m/min for the conical tank.',
  },
};

const typescriptSnippet: CodeSnippet = {
  language: 'typescript',
  title: {
    tr: 'TypeScript: Tip Güvenli ve Değişmez İlişkili Değişim Oranları',
    en: 'TypeScript: Type-Safe Immutable Related Rates Evaluator',
  },
  code: `export interface LadderRates {
  readonly x: number;
  readonly y: number;
  readonly vx: number;
  readonly vy: number;
}

export interface TankRates {
  readonly h: number;
  readonly volume: number;
  readonly dV: number;
  readonly dh: number;
}

export function evaluateSlidingLadder(length: number, x: number, vx: number): LadderRates {
  if (x <= 0 || x >= length) {
    throw new Error('x must be in (0, length)');
  }
  const y = Math.sqrt(length * length - x * x);
  const vy = -(x / y) * vx;
  return { x, y, vx, vy };
}

export function evaluateConicalTank(h: number, dV: number): TankRates {
  if (h <= 0) {
    throw new Error('Depth h must be positive');
  }
  const volume = (Math.PI / 12.0) * Math.pow(h, 3);
  const dh = (4.0 / (Math.PI * h * h)) * dV;
  return { h, volume, dV, dh };
}

const ladder = evaluateSlidingLadder(10.0, 6.0, 1.0);
console.log(\`Ladder at x=6m => dy/dt = \${ladder.vy.toFixed(4)} m/s\`);

const tank = evaluateConicalTank(2.0, 2.0);
console.log(\`Tank at h=2m => dh/dt = \${tank.dh.toFixed(6)} m/min\`);
`,
  explanation: {
    tr: 'Değişmez veri yapılarıyla Zincir Kuralı türev oranlarını hesaplar.',
    en: 'Evaluates Chain Rule rate coupling using immutable typed records.',
  },
};

const cppSnippet: CodeSnippet = {
  language: 'cpp',
  title: {
    tr: 'C++20: Yüksek Başarımlı İlişkili Diferansiyel Hızlar',
    en: 'C++20: High-Performance Coupled Differential Rates',
  },
  code: `#include <iostream>
#include <iomanip>
#include <cmath>
#include <numbers>
#include <stdexcept>

struct LadderResult {
    double x;
    double y;
    double vx;
    double vy;
};

struct TankResult {
    double h;
    double volume;
    double dV;
    double dh;
};

LadderResult evaluate_sliding_ladder(double length, double x, double vx) {
    if (x <= 0.0 || x >= length) {
        throw std::domain_error("x out of range (0, length)");
    }
    double y = std::sqrt(length * length - x * x);
    double vy = -(x / y) * vx;
    return { x, y, vx, vy };
}

TankResult evaluate_conical_tank(double h, double dV) {
    if (h <= 0.0) {
        throw std::domain_error("Depth h must be positive");
    }
    double volume = (std::numbers::pi / 12.0) * std::pow(h, 3);
    double dh = (4.0 / (std::numbers::pi * h * h)) * dV;
    return { h, volume, dV, dh };
}

int main() {
    auto ladder = evaluate_sliding_ladder(10.0, 6.0, 1.0);
    auto tank = evaluate_conical_tank(2.0, 2.0);

    std::cout << std::fixed << std::setprecision(6);
    std::cout << "Ladder dy/dt: " << ladder.vy << " m/s\\n";
    std::cout << "Tank dh/dt: " << tank.dh << " m/min\\n";
    return 0;
}
`,
  explanation: {
    tr: 'C++20 std::numbers::pi ve sıfır ek maliyetli yapılarla donanım hızında diferansiyel oranları çözer.',
    en: 'Uses C++20 std::numbers::pi and zero-overhead structs to compute coupled rates at machine speed.',
  },
};

const rustSnippet: CodeSnippet = {
  language: 'rust',
  title: {
    tr: 'Rust: Sıfır Maliyetli Güvenli İlişkili Oran Hesaplayıcı',
    en: 'Rust: Zero-Cost Safe Related Rates Calculator',
  },
  code: `use std::f64::consts::PI;

pub struct LadderResult {
    pub x: f64,
    pub y: f64,
    pub vx: f64,
    pub vy: f64,
}

pub struct TankResult {
    pub h: f64,
    pub volume: f64,
    pub dv: f64,
    pub dh: f64,
}

pub fn evaluate_sliding_ladder(length: f64, x: f64, vx: f64) -> Result<LadderResult, &'static str> {
    if x <= 0.0 || x >= length {
        return Err("x must be strictly within (0, length)");
    }
    let y = (length * length - x * x).sqrt();
    let vy = -(x / y) * vx;
    Ok(LadderResult { x, y, vx, vy })
}

pub fn evaluate_conical_tank(h: f64, dv: f64) -> Result<TankResult, &'static str> {
    if h <= 0.0 {
        return Err("depth h must be positive");
    }
    let volume = (PI / 12.0) * h.powi(3);
    let dh = (4.0 / (PI * h * h)) * dv;
    Ok(TankResult { h, volume, dv, dh })
}

fn main() {
    if let Ok(ladder) = evaluate_sliding_ladder(10.0, 6.0, 1.0) {
        println!("Ladder dy/dt = {:.6} m/s", ladder.vy);
    }
    if let Ok(tank) = evaluate_conical_tank(2.0, 2.0) {
        println!("Tank dh/dt = {:.6} m/min", tank.dh);
    }
}
`,
  explanation: {
    tr: 'Rust Result tipiyle sınır kontrolleri ve taşma güvenliği sağlayarak analitik hızları üretir.',
    en: 'Leverages Rust Result types and memory safety to guarantee valid rate evaluation without runtime panic.',
  },
};

export const RELATED_RATES_SNIPPETS: readonly CodeSnippet[] = [
  pythonSnippet,
  typescriptSnippet,
  cppSnippet,
  rustSnippet,
];

export function getRelatedRatesSnippet(language: CodeLanguage): CodeSnippet {
  return RELATED_RATES_SNIPPETS.find((s) => s.language === language) ?? pythonSnippet;
}
