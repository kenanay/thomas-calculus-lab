/**
 * Polyglot Code Implementations for Section 9.5: Systems of Equations and Phase Planes
 * Evaluates the Canonical Lotka–Volterra Predator-Prey Golden Case (Thomas 9.5 Example 2):
 *   dx/dt = (a - b * y) * x,  dy/dt = (-c + d * x) * y
 *   Parameters: a = 1.0, b = 0.1, c = 1.5, d = 0.075
 *   Initial state: x(0) = 10.0 (rabbits), y(0) = 5.0 (foxes)
 *   RK4 integration over 10 steps (dt = 0.1) to t = 1.0:
 *     x(1.0) = 18.6349, y(1.0) = 3.1089
 *   Conserved Hamiltonian: H(x,y) = c*ln(x) - d*x + a*ln(y) - b*y = 3.8133
 *   Interior Coexistence Equilibrium: (x*, y*) = (c/d, a/b) = (20.0, 10.0)
 *
 * Developer: Kenan AY
 */

export const PHASE_PLANES_SNIPPETS = {
  python: `"""
Thomas' Calculus 13e - Section 9.5: Systems of Equations and Phase Planes
Canonical Case: Lotka-Volterra Predator-Prey System (Thomas 9.5 Example 2)
Developer: Kenan AY
"""
import math

def solve_lotka_volterra(steps: int = 10, dt: float = 0.1):
    """
    Solves dx/dt = (a - b*y)*x, dy/dt = (-c + d*x)*y via 4th-Order Runge-Kutta (RK4)
    """
    a, b, c, d = 1.0, 0.1, 1.5, 0.075
    x, y = 10.0, 5.0

    def f(xv: float, yv: float) -> float:
        return (a - b * yv) * xv

    def g(xv: float, yv: float) -> float:
        return (-c + d * xv) * yv

    for _ in range(steps):
        k1x, k1y = f(x, y), g(x, y)
        k2x, k2y = f(x + 0.5 * dt * k1x, y + 0.5 * dt * k1y), g(x + 0.5 * dt * k1x, y + 0.5 * dt * k1y)
        k3x, k3y = f(x + 0.5 * dt * k2x, y + 0.5 * dt * k2y), g(x + 0.5 * dt * k2x, y + 0.5 * dt * k2y)
        k4x, k4y = f(x + dt * k3x, y + dt * k3y), g(x + dt * k3x, y + dt * k3y)
        x += (dt / 6.0) * (k1x + 2.0 * k2x + 2.0 * k3x + k4x)
        y += (dt / 6.0) * (k1y + 2.0 * k2y + 2.0 * k3y + k4y)

    invariant = c * math.log(x) - d * x + a * math.log(y) - b * y
    return x, y, invariant, c / d, a / b

if __name__ == "__main__":
    x_val, y_val, h_inv, x_eq, y_eq = solve_lotka_volterra()
    print("Lotka-Volterra Phase Plane Evaluation at t = 1.0:")
    print(f"  Prey x(1.0)            = {x_val:.4f} (expected ~18.6349)")
    print(f"  Predator y(1.0)        = {y_val:.4f} (expected ~3.1089)")
    print(f"  Hamiltonian H(x,y)     = {h_inv:.4f} (expected ~3.8133)")
    print(f"  Coexistence Center     = ({x_eq:.1f}, {y_eq:.1f})")
`,

  typescript: `/**
 * Thomas' Calculus 13e - Section 9.5: Systems of Equations and Phase Planes
 * Canonical Case: Lotka-Volterra Predator-Prey System (Thomas 9.5 Example 2)
 * Developer: Kenan AY
 */

export interface LotkaVolterraState {
  t: number;
  x: number;
  y: number;
  invariant: number;
  equilibriumX: number;
  equilibriumY: number;
}

export function solveLotkaVolterra(steps: number = 10, dt: number = 0.1): LotkaVolterraState {
  const a = 1.0, b = 0.1, c = 1.5, d = 0.075;
  let x = 10.0, y = 5.0;

  const f = (xv: number, yv: number): number => (a - b * yv) * xv;
  const g = (xv: number, yv: number): number => (-c + d * xv) * yv;

  for (let i = 0; i < steps; i++) {
    const k1x = f(x, y), k1y = g(x, y);
    const k2x = f(x + 0.5 * dt * k1x, y + 0.5 * dt * k1y);
    const k2y = g(x + 0.5 * dt * k1x, y + 0.5 * dt * k1y);
    const k3x = f(x + 0.5 * dt * k2x, y + 0.5 * dt * k2y);
    const k3y = g(x + 0.5 * dt * k2x, y + 0.5 * dt * k2y);
    const k4x = f(x + dt * k3x, y + dt * k3y);
    const k4y = g(x + dt * k3x, y + dt * k3y);

    x += (dt / 6.0) * (k1x + 2.0 * k2x + 2.0 * k3x + k4x);
    y += (dt / 6.0) * (k1y + 2.0 * k2y + 2.0 * k3y + k4y);
  }

  const invariant = c * Math.log(x) - d * x + a * Math.log(y) - b * y;
  return {
    t: steps * dt,
    x: Math.round(x * 10000) / 10000,
    y: Math.round(y * 10000) / 10000,
    invariant: Math.round(invariant * 10000) / 10000,
    equilibriumX: c / d,
    equilibriumY: a / b,
  };
}

const res = solveLotkaVolterra();
console.log(\`Lotka-Volterra at t = \${res.t}: x=\${res.x} (~18.6349), y=\${res.y} (~3.1089), H=\${res.invariant}\`);
`,

  cpp: `/**
 * Thomas' Calculus 13e - Section 9.5: Systems of Equations and Phase Planes
 * Canonical Case: Lotka-Volterra Predator-Prey System (Thomas 9.5 Example 2)
 * Developer: Kenan AY
 */
#include <iostream>
#include <cmath>
#include <iomanip>

struct PhaseState {
    double x;
    double y;
    double invariant;
};

PhaseState solve_lotka_volterra(int steps = 10, double dt = 0.1) {
    const double a = 1.0, b = 0.1, c = 1.5, d = 0.075;
    double x = 10.0, y = 5.0;

    auto f = [&](double xv, double yv) { return (a - b * yv) * xv; };
    auto g = [&](double xv, double yv) { return (-c + d * xv) * yv; };

    for (int i = 0; i < steps; ++i) {
        double k1x = f(x, y), k1y = g(x, y);
        double k2x = f(x + 0.5 * dt * k1x, y + 0.5 * dt * k1y);
        double k2y = g(x + 0.5 * dt * k1x, y + 0.5 * dt * k1y);
        double k3x = f(x + 0.5 * dt * k2x, y + 0.5 * dt * k2y);
        double k3y = g(x + 0.5 * dt * k2x, y + 0.5 * dt * k2y);
        double k4x = f(x + dt * k3x, y + dt * k3y);
        double k4y = g(x + dt * k3x, y + dt * k3y);

        x += (dt / 6.0) * (k1x + 2.0 * k2x + 2.0 * k3x + k4x);
        y += (dt / 6.0) * (k1y + 2.0 * k2y + 2.0 * k3y + k4y);
    }

    double inv = c * std::log(x) - d * x + a * std::log(y) - b * y;
    return { x, y, inv };
}

int main() {
    PhaseState res = solve_lotka_volterra();
    std::cout << std::fixed << std::setprecision(4);
    std::cout << "Lotka-Volterra Phase Plane Evaluation at t = 1.0:\\n";
    std::cout << "  Prey x(1.0)        = " << res.x << " (expected ~18.6349)\\n";
    std::cout << "  Predator y(1.0)    = " << res.y << " (expected ~3.1089)\\n";
    std::cout << "  Hamiltonian H(x,y) = " << res.invariant << " (expected ~3.8133)\\n";
    std::cout << "  Coexistence Center = (20.0, 10.0)\\n";
    return 0;
}
`,

  rust: `/**
 * Thomas' Calculus 13e - Section 9.5: Systems of Equations and Phase Planes
 * Canonical Case: Lotka-Volterra Predator-Prey System (Thomas 9.5 Example 2)
 * Developer: Kenan AY
 */

pub struct PhaseState {
    pub x: f64,
    pub y: f64,
    pub invariant: f64,
}

pub fn solve_lotka_volterra(steps: usize, dt: f64) -> PhaseState {
    let (a, b, c, d) = (1.0_f64, 0.1_f64, 1.5_f64, 0.075_f64);
    let (mut x, mut y) = (10.0_f64, 5.0_f64);

    let f = |xv: f64, yv: f64| -> f64 { (a - b * yv) * xv };
    let g = |xv: f64, yv: f64| -> f64 { (-c + d * xv) * yv };

    for _ in 0..steps {
        let (k1x, k1y) = (f(x, y), g(x, y));
        let (k2x, k2y) = (
            f(x + 0.5 * dt * k1x, y + 0.5 * dt * k1y),
            g(x + 0.5 * dt * k1x, y + 0.5 * dt * k1y),
        );
        let (k3x, k3y) = (
            f(x + 0.5 * dt * k2x, y + 0.5 * dt * k2y),
            g(x + 0.5 * dt * k2x, y + 0.5 * dt * k2y),
        );
        let (k4x, k4y) = (f(x + dt * k3x, y + dt * k3y), g(x + dt * k3x, y + dt * k3y));

        x += (dt / 6.0) * (k1x + 2.0 * k2x + 2.0 * k3x + k4x);
        y += (dt / 6.0) * (k1y + 2.0 * k2y + 2.0 * k3y + k4y);
    }

    let invariant = c * x.ln() - d * x + a * y.ln() - b * y;
    PhaseState { x, y, invariant }
}

fn main() {
    let res = solve_lotka_volterra(10, 0.1);
    println!("Lotka-Volterra Phase Plane Evaluation at t = 1.0:");
    println!("  Prey x(1.0)        = {:.4} (expected ~18.6349)", res.x);
    println!("  Predator y(1.0)    = {:.4} (expected ~3.1089)", res.y);
    println!("  Hamiltonian H(x,y) = {:.4} (expected ~3.8133)", res.invariant);
    println!("  Coexistence Center = (20.0, 10.0)");
}
`,
};

