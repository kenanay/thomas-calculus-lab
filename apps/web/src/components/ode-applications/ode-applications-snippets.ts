/**
 * @file ode-applications-snippets.ts
 * @description Polyglot code examples for Section 9.3: Applications of Differential Equations.
 *
 * Implements the continuous mixing tank solver (Thomas 9.3 Example 1):
 *   dy/dt + (r/V)y = r * c_in
 * Parameters: V = 100 L, r = 5 L/min, c_in = 0.2 kg/L, y(0) = 10 kg
 * Exact solution: y(t) = 20 - 10 * exp(-0.05 * t)
 * Golden evaluation at t = 20.0 min (1 time constant):
 *   y(20) = 16.3212 kg, concentration = 0.1632 kg/L, steady-state = 20.0 kg.
 *
 * Developer: Kenan AY
 */

export interface CodeSnippet {
  readonly language: 'python' | 'typescript' | 'cpp' | 'rust';
  readonly label: string;
  readonly filename: string;
  readonly code: string;
}

export const ODE_APPLICATIONS_SNIPPETS: Record<
  'python' | 'typescript' | 'cpp' | 'rust',
  CodeSnippet
> = {
  python: {
    language: 'python',
    label: 'Python 3',
    filename: 'brine_mixing_simulation.py',
    code: `"""
Thomas' Calculus 13e - Section 9.3: Applications of Differential Equations
Canonical Case: Constant-Volume Brine Tank (Thomas 9.3 Example 1)
Developer: Kenan AY
"""
import math

def solve_brine_tank(t: float, v: float = 100.0, r: float = 5.0, cin: float = 0.2, y0: float = 10.0):
    """
    Solves dy/dt + (r/V)y = r * c_in
    y(t) = c_in * V + (y0 - c_in * V) * exp(-(r/V) * t)
    """
    y_steady = cin * v  # 20.0 kg
    tau = v / r        # 20.0 min
    y_t = y_steady + (y0 - y_steady) * math.exp(-t / tau)
    conc_t = y_t / v
    dy_dt = r * cin - (r / v) * y_t
    return y_t, conc_t, dy_dt, tau

if __name__ == "__main__":
    t_eval = 20.0  # 1 time constant
    salt, conc, rate, tau = solve_brine_tank(t_eval)

    print(f"Brine Tank Evaluation at t = {t_eval:.1f} min (tau = {tau:.1f} min):")
    print(f"  Salt mass y(t)           = {salt:.4f} kg (expected ~16.3212)")
    print(f"  Concentration c(t)       = {conc:.4f} kg/L (expected ~0.1632)")
    print(f"  Rate of change dy/dt     = {rate:.4f} kg/min")
    print(f"  Asymptotic steady state  = 20.0000 kg")
`,
  },

  typescript: {
    language: 'typescript',
    label: 'TypeScript',
    filename: 'brineMixing.ts',
    code: `/**
 * Thomas' Calculus 13e - Section 9.3: Applications of Differential Equations
 * Canonical Case: Constant-Volume Brine Tank (Thomas 9.3 Example 1)
 * Developer: Kenan AY
 */

export interface MixingResult {
  t: number;
  saltMass: number;
  concentration: number;
  rateOfChange: number;
  timeConstant: number;
  steadyState: number;
}

export function solveBrineMixing(
  t: number,
  v: number = 100.0,
  r: number = 5.0,
  cIn: number = 0.2,
  y0: number = 10.0
): MixingResult {
  const steadyState = cIn * v; // 20.0 kg
  const timeConstant = v / r;   // 20.0 min
  const saltMass = steadyState + (y0 - steadyState) * Math.exp(-t / timeConstant);
  const concentration = saltMass / v;
  const rateOfChange = r * cIn - (r / v) * saltMass;

  return { t, saltMass, concentration, rateOfChange, timeConstant, steadyState };
}

const res = solveBrineMixing(20.0);
console.log(\`t = \${res.t} min -> y = \${res.saltMass.toFixed(4)} kg (expected 16.3212, steady = \${res.steadyState})\`);
`,
  },

  cpp: {
    language: 'cpp',
    label: 'C++17',
    filename: 'brine_mixing.cpp',
    code: `/**
 * Thomas' Calculus 13e - Section 9.3: Applications of Differential Equations
 * Canonical Case: Constant-Volume Brine Tank (Thomas 9.3 Example 1)
 * Developer: Kenan AY
 */

#include <iostream>
#include <iomanip>
#include <cmath>

struct BrineResult {
    double t;
    double saltMass;
    double concentration;
    double rateOfChange;
    double timeConstant;
    double steadyState;
};

BrineResult solveBrineTank(double t, double v = 100.0, double r = 5.0, double cin = 0.2, double y0 = 10.0) {
    double steady = cin * v; // 20.0
    double tau = v / r;      // 20.0
    double y = steady + (y0 - steady) * std::exp(-t / tau);
    double c = y / v;
    double dydt = r * cin - (r / v) * y;
    return { t, y, c, dydt, tau, steady };
}

int main() {
    auto res = solveBrineTank(20.0);
    std::cout << std::fixed << std::setprecision(4);
    std::cout << "Thomas 9.3 Brine Tank Solver (Kenan AY)\\n";
    std::cout << "t = " << res.t << " min (tau = " << res.timeConstant << ")\\n";
    std::cout << "Salt Mass y(t)   = " << res.saltMass << " kg (expected 16.3212)\\n";
    std::cout << "Concentration    = " << res.concentration << " kg/L\\n";
    std::cout << "Rate of change   = " << res.rateOfChange << " kg/min\\n";
    std::cout << "Steady State     = " << res.steadyState << " kg\\n";
    return 0;
}
`,
  },

  rust: {
    language: 'rust',
    label: 'Rust',
    filename: 'brine_mixing.rs',
    code: `/**
 * Thomas' Calculus 13e - Section 9.3: Applications of Differential Equations
 * Canonical Case: Constant-Volume Brine Tank (Thomas 9.3 Example 1)
 * Developer: Kenan AY
 */

#[derive(Debug, Clone, Copy)]
pub struct BrineResult {
    pub t: f64,
    pub salt_mass: f64,
    pub concentration: f64,
    pub rate_of_change: f64,
    pub time_constant: f64,
    pub steady_state: f64,
}

pub fn solve_brine_tank(t: f64, v: f64, r: f64, cin: f64, y0: f64) -> BrineResult {
    let steady = cin * v;
    let tau = v / r;
    let y = steady + (y0 - steady) * (-t / tau).exp();
    let c = y / v;
    let dydt = r * cin - (r / v) * y;
    BrineResult {
        t,
        salt_mass: y,
        concentration: c,
        rate_of_change: dydt,
        time_constant: tau,
        steady_state: steady,
    }
}

fn main() {
    let res = solve_brine_tank(20.0, 100.0, 5.0, 0.2, 10.0);
    println!("Thomas 9.3 Rust Brine Solver - Developer: Kenan AY");
    println!("t = {:.1} min | tau = {:.1} min", res.t, res.time_constant);
    println!("Salt Mass y(t) = {:.4} kg (expected 16.3212)", res.salt_mass);
    println!("Concentration  = {:.4} kg/L | Steady = {:.1} kg", res.concentration, res.steady_state);
}
`,
  },
};
