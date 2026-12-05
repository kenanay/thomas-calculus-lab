/**
 * Polyglot Code Snippets for Thomas 7.2 - Exponential Change and Separable Differential Equations (Üstel Değişim ve Ayrılabilir Diferansiyel Denklemler)
 *
 * Evaluates the Golden Case (Thomas 7.2 Example 2 & 3):
 * 1. Carbon-14 Radioactive Dating:
 *    t_{1/2} = 5730 years => k = -ln(2) / 5730 ~ -0.000120968
 *    y(t) = y_0 * exp(k * t)
 *    At t = 5730 years: y = 50.0%
 *    At t = 17190 years (3 half-lives): y = 12.5%
 *
 * 2. Newton's Law of Cooling:
 *    T(t) = T_s + (T_0 - T_s) * exp(-k * t)
 *    T_0 = 90°C, T_s = 20°C, k = 0.05 min⁻¹
 *    At t = 20 min: T(20) = 20 + 70 * exp(-1) ~ 45.751556°C
 *
 * 3. Euler's Numerical Integration Method:
 *    y_{n+1} = y_n + h * f(t_n, y_n)
 *
 * Developer: Kenan AY
 */

export interface DifferentialCodeSnippet {
  readonly language: 'python' | 'typescript' | 'cpp' | 'rust';
  readonly filename: string;
  readonly code: string;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
}

export const DIFFERENTIAL_SNIPPET_GOLDEN_CASE = {
  modelName: 'diff-carbon-dating',
  halfLife: 5730,
  exactK: -Math.LN2 / 5730,
  y0: 100.0,
  yAt1HalfLife: 50.0,
  yAt3HalfLives: 12.5,
  coolingTempAt20: 20 + 70 * Math.exp(-1),
};

export const DIFFERENTIAL_POLYGLOT_SNIPPETS: Record<
  'python' | 'typescript' | 'cpp' | 'rust',
  DifferentialCodeSnippet
> = {
  python: {
    language: 'python',
    filename: 'exponential_differential.py',
    descriptionTr:
      'Python 3 ile Karbon-14 radyoaktif yarılanma analitik çözümü, Newton soğuma yasası, Euler sayısal diferansiyel basamağı ve sinir ağlarında Weight Decay sönümlemesi.',
    descriptionEn:
      'Python 3 script computing Carbon-14 radioactive half-life, Newton’s law of cooling, Euler numerical steps, and continuous weight decay in neural networks.',
    code: `"""
Thomas' Calculus 13e Section 7.2 - Exponential Change & Separable ODEs
Golden Case: Carbon-14 Decay (t_1/2 = 5730 years, k ~ -0.000120968)
Newton's Cooling: T(t) = 20 + 70 * exp(-0.05 * t)
Euler Numerical Method: y_{n+1} = y_n + h * f(t_n, y_n)

Developer: Kenan AY
"""

import math

def carbon_decay(t: float, y0: float = 100.0, half_life: float = 5730.0) -> float:
    """Calculates remaining Carbon-14 percentage: y(t) = y0 * exp(k * t)."""
    k = -math.log(2.0) / half_life
    return y0 * math.exp(k * t)

def newtons_cooling(t: float, t0: float = 90.0, ts: float = 20.0, k: float = 0.05) -> float:
    """Calculates object temperature T(t) = Ts + (T0 - Ts) * exp(-k * t)."""
    return ts + (t0 - ts) * math.exp(-k * t)

def euler_step(y: float, dt: float, dydt: float) -> float:
    """Single forward Euler numerical step."""
    return y + dt * dydt

def simulate_weight_decay(w0: float = 10.0, lambd: float = 0.1, steps: int = 20, dt: float = 1.0) -> float:
    """AI Bridge: Weight decay ODE dw/dt = -lambda * w => w(t) = w0 * exp(-lambda * t)."""
    w = w0
    for _ in range(steps):
        w = w - dt * (lambd * w)
    return w

if __name__ == "__main__":
    c14_5730 = carbon_decay(5730.0)
    c14_17190 = carbon_decay(17190.0)
    temp_20 = newtons_cooling(20.0)
    w_final = simulate_weight_decay(10.0, 0.1, 20)

    print("--- Thomas 7.2 Exponential Change & Separable ODEs ---")
    print(f"Carbon-14 at 1 half-life (5730 yrs):   {c14_5730:.4f}% (Exact: 50.0%)")
    print(f"Carbon-14 at 3 half-lives (17190 yrs): {c14_17190:.4f}% (Exact: 12.5%)")
    print(f"Newton Cooling at t=20 min:            {temp_20:.4f} °C (Exact: 45.7516 °C)")
    print(f"AI Weight Decay (20 epochs):           {w_final:.4f} (from 10.0)")
`
  },
  typescript: {
    language: 'typescript',
    filename: 'exponential-differential.ts',
    descriptionTr:
      'TypeScript ile tür güvenli Karbon-14 üstel sönümleme, Newton soğuma modeli, Euler sayısal basamakları ve gradyan akışı simülasyonu.',
    descriptionEn:
      'Type-safe TypeScript implementation of Carbon-14 decay, Newton’s cooling law, Euler numerical integration, and weight decay gradient flow.',
    code: `/**
 * Thomas' Calculus 13e Section 7.2 - Exponential Change & Separable ODEs
 * Golden Case: Carbon-14 Decay (t_1/2 = 5730 years, k ~ -0.000120968)
 *
 * Developer: Kenan AY
 */

export function carbonDecay(t: number, y0: number = 100.0, halfLife: number = 5730.0): number {
  const k = -Math.LN2 / halfLife;
  return y0 * Math.exp(k * t);
}

export function newtonsCooling(t: number, t0: number = 90.0, ts: number = 20.0, k: number = 0.05): number {
  return ts + (t0 - ts) * Math.exp(-k * t);
}

export function eulerSolve(
  derivFn: (t: number, y: number) => number,
  y0: number,
  tMax: number,
  steps: number = 20
): { t: number; y: number }[] {
  const dt = tMax / steps;
  const result = [{ t: 0, y: y0 }];
  let currentY = y0;

  for (let i = 1; i <= steps; i++) {
    const prevT = (i - 1) * dt;
    currentY += dt * derivFn(prevT, currentY);
    result.push({ t: i * dt, y: currentY });
  }

  return result;
}

// Verification
const c14AtHalfLife = carbonDecay(5730);
const c14At3HalfLives = carbonDecay(17190);
const tempAt20 = newtonsCooling(20);

console.log('Carbon-14 at 5730 yrs: ', c14AtHalfLife.toFixed(4) + '%');
console.log('Carbon-14 at 17190 yrs:', c14At3HalfLives.toFixed(4) + '%');
console.log('Newton Cooling at 20 min:', tempAt20.toFixed(4) + ' °C');
`
  },
  cpp: {
    language: 'cpp',
    filename: 'exponential_differential.cpp',
    descriptionTr:
      'C++17 standardı ile analitik üstel değişim fonksiyonları, Newton soğuma denklemi, Euler adım simülasyonu ve L2 ağırlık sönümleme hesabı.',
    descriptionEn:
      'C++17 implementation computing analytical exponential change, Newton’s cooling law, Euler integration, and L2 weight decay flow.',
    code: `/**
 * Thomas' Calculus 13e Section 7.2 - Exponential Change & Separable ODEs
 * Golden Case: Carbon-14 Decay (t_1/2 = 5730 years, k ~ -0.000120968)
 *
 * Developer: Kenan AY
 */

#include <iostream>
#include <iomanip>
#include <cmath>

double carbon_decay(double t, double y0 = 100.0, double half_life = 5730.0) {
    double k = -std::log(2.0) / half_life;
    return y0 * std::exp(k * t);
}

double newtons_cooling(double t, double t0 = 90.0, double ts = 20.0, double k = 0.05) {
    return ts + (t0 - ts) * std::exp(-k * t);
}

double euler_decay_simulation(double y0, double k, double t_max, int steps = 20) {
    double dt = t_max / steps;
    double y = y0;
    for (int i = 0; i < steps; ++i) {
        y += dt * (k * y);
    }
    return y;
}

int main() {
    double c14_5730 = carbon_decay(5730.0);
    double c14_17190 = carbon_decay(17190.0);
    double temp_20 = newtons_cooling(20.0);

    std::cout << std::fixed << std::setprecision(4);
    std::cout << "Carbon-14 at 5730 yrs:   " << c14_5730 << "%\\n";
    std::cout << "Carbon-14 at 17190 yrs:  " << c14_17190 << "%\\n";
    std::cout << "Newton Cooling at 20 min: " << temp_20 << " °C\\n";
    return 0;
}
`
  },
  rust: {
    language: 'rust',
    filename: 'exponential_differential.rs',
    descriptionTr:
      'Rust 2021 edition ile sıfır maliyetli soyutlama, Karbon-14 analitik yarılanması, Newton soğuma modeli ve Euler sayısal ODE integrasyonu.',
    descriptionEn:
      'Rust 2021 edition implementation with zero-cost abstractions evaluating Carbon-14 half-life, Newton’s thermal decay, and Euler numerical ODE solver.',
    code: `/**
 * Thomas' Calculus 13e Section 7.2 - Exponential Change & Separable ODEs
 * Golden Case: Carbon-14 Decay (t_1/2 = 5730 years, k ~ -0.000120968)
 *
 * Developer: Kenan AY
 */

pub fn carbon_decay(t: f64, y0: f64, half_life: f64) -> f64 {
    let k = -2.0_f64.ln() / half_life;
    y0 * (k * t).exp()
}

pub fn newtons_cooling(t: f64, t0: f64, ts: f64, k: f64) -> f64 {
    ts + (t0 - ts) * (-k * t).exp()
}

pub fn euler_step(y: f64, dt: f64, dydt: f64) -> f64 {
    y + dt * dydt
}

fn main() {
    let c14_5730 = carbon_decay(5730.0, 100.0, 5730.0);
    let c14_17190 = carbon_decay(17190.0, 100.0, 5730.0);
    let temp_20 = newtons_cooling(20.0, 90.0, 20.0, 0.05);

    println!("Carbon-14 at 5730 yrs:   {:.4}%", c14_5730);
    println!("Carbon-14 at 17190 yrs:  {:.4}%", c14_17190);
    println!("Newton Cooling at 20 min: {:.4} °C", temp_20);
}
`
  }
};
