/**
 * Polyglot Code Implementations for Section 9.4: Graphical Solutions of Autonomous Equations
 * Evaluates the Canonical Verhulst Logistic Golden Case:
 *   dy/dt = r * y * (1 - y / K),  r = 1.0, K = 100.0, y0 = 20.0, t = 2.0
 *   Analytical: y(t) = K / (1 + ((K - y0)/y0) * exp(-r * t))
 *   Equilibria: y* = 0 (unstable, f'(0) = 1.0), y* = 100 (stable, f'(100) = -1.0)
 *   Inflection point: y = K / 2 = 50.0 (maximum growth rate r*K/4 = 25.0)
 *
 * Developer: Kenan AY
 */

export const AUTONOMOUS_SNIPPETS = {
  python: `"""
Thomas' Calculus 13e - Section 9.4: Graphical Solutions of Autonomous Equations
Canonical Case: Verhulst Logistic Population Growth (Thomas 9.4 Example 1 & 2)
Developer: Kenan AY
"""
import math

def solve_logistic(t: float, r: float = 1.0, k: float = 100.0, y0: float = 20.0):
    """
    Solves dy/dt = r * y * (1 - y / K)
    Analytical solution: y(t) = K / (1 + ((K - y0)/y0) * exp(-r * t))
    """
    c = (k - y0) / y0
    y_t = k / (1.0 + c * math.exp(-r * t))
    dy_dt = r * y_t * (1.0 - y_t / k)
    d2y_dt2 = (r ** 2) * y_t * (1.0 - y_t / k) * (1.0 - (2.0 * y_t) / k)
    return y_t, dy_dt, d2y_dt2

if __name__ == "__main__":
    t_eval = 2.0
    y_val, dy, d2y = solve_logistic(t_eval)

    print(f"Logistic Evaluation at t = {t_eval:.1f}:")
    print(f"  Population y(t)        = {y_val:.4f} (expected ~64.8816)")
    print(f"  Growth rate dy/dt      = {dy:.4f}")
    print(f"  Curvature d2y/dt2      = {d2y:.4f} (concave down since y > 50)")
    print(f"  Inflection Level       = 50.0 (K/2)")
    print(f"  Stable Attractor (Sink)= 100.0 (K)")
`,

  typescript: `/**
 * Thomas' Calculus 13e - Section 9.4: Graphical Solutions of Autonomous Equations
 * Canonical Case: Verhulst Logistic Population Growth (Thomas 9.4 Example 1 & 2)
 * Developer: Kenan AY
 */

export interface LogisticResult {
  t: number;
  y: number;
  dy_dt: number;
  d2y_dt2: number;
  inflectionY: number;
  carryingCapacity: number;
}

export function solveLogistic(
  t: number,
  r: number = 1.0,
  k: number = 100.0,
  y0: number = 20.0
): LogisticResult {
  const c = (k - y0) / y0;
  const y = k / (1.0 + c * Math.exp(-r * t));
  const dy_dt = r * y * (1.0 - y / k);
  const d2y_dt2 = r * r * y * (1.0 - y / k) * (1.0 - (2.0 * y) / k);

  return {
    t,
    y: Math.round(y * 10000) / 10000,
    dy_dt: Math.round(dy_dt * 10000) / 10000,
    d2y_dt2: Math.round(d2y_dt2 * 10000) / 10000,
    inflectionY: k / 2,
    carryingCapacity: k,
  };
}

const result = solveLogistic(2.0);
console.log(\`Logistic Evaluation at t = \${result.t}:\`);
console.log(\`  y(\${result.t}) = \${result.y} (expected ~64.8816)\`);
console.log(\`  dy/dt = \${result.dy_dt}\`);
console.log(\`  d2y/dt2 = \${result.d2y_dt2}\`);
`,

  cpp: `/**
 * Thomas' Calculus 13e - Section 9.4: Graphical Solutions of Autonomous Equations
 * Canonical Case: Verhulst Logistic Population Growth (Thomas 9.4 Example 1 & 2)
 * Developer: Kenan AY
 */
#include <iostream>
#include <cmath>
#include <iomanip>

struct LogisticResult {
    double t;
    double y;
    double dy_dt;
    double d2y_dt2;
};

LogisticResult solve_logistic(double t, double r = 1.0, double k = 100.0, double y0 = 20.0) {
    double c = (k - y0) / y0;
    double y = k / (1.0 + c * std::exp(-r * t));
    double dy_dt = r * y * (1.0 - y / k);
    double d2y_dt2 = (r * r) * y * (1.0 - y / k) * (1.0 - (2.0 * y) / k);
    return { t, y, dy_dt, d2y_dt2 };
}

int main() {
    double t_eval = 2.0;
    LogisticResult res = solve_logistic(t_eval);

    std::cout << std::fixed << std::setprecision(4);
    std::cout << "Logistic Evaluation at t = " << res.t << ":\\n";
    std::cout << "  Population y(t)   = " << res.y << " (expected ~64.8816)\\n";
    std::cout << "  Growth rate dy/dt = " << res.dy_dt << "\\n";
    std::cout << "  Curvature d2y/dt2 = " << res.d2y_dt2 << "\\n";
    std::cout << "  Carrying Capacity = 100.0000\\n";
    return 0;
}
`,

  rust: `/**
 * Thomas' Calculus 13e - Section 9.4: Graphical Solutions of Autonomous Equations
 * Canonical Case: Verhulst Logistic Population Growth (Thomas 9.4 Example 1 & 2)
 * Developer: Kenan AY
 */

pub struct LogisticResult {
    pub t: f64,
    pub y: f64,
    pub dy_dt: f64,
    pub d2y_dt2: f64,
}

pub fn solve_logistic(t: f64, r: f64, k: f64, y0: f64) -> LogisticResult {
    let c = (k - y0) / y0;
    let y = k / (1.0 + c * (-r * t).exp());
    let dy_dt = r * y * (1.0 - y / k);
    let d2y_dt2 = r * r * y * (1.0 - y / k) * (1.0 - (2.0 * y) / k);
    LogisticResult { t, y, dy_dt, d2y_dt2 }
}

fn main() {
    let t_eval = 2.0;
    let res = solve_logistic(t_eval, 1.0, 100.0, 20.0);

    println!("Logistic Evaluation at t = {:.1}:", res.t);
    println!("  Population y(t)   = {:.4} (expected ~64.8816)", res.y);
    println!("  Growth rate dy/dt = {:.4}", res.dy_dt);
    println!("  Curvature d2y/dt2 = {:.4}", res.d2y_dt2);
    println!("  Carrying Capacity = 100.0000");
}
`,
};
