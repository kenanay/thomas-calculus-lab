/**
 * @file first-order-linear-snippets.ts
 * @description Polyglot code examples for Section 9.2: First-Order Linear Differential Equations.
 *
 * Implements the integrating factor solution for Thomas 9.2 Example 2:
 *   x * dy/dx - 3y = x^2 (x > 0), y(1) = 1
 * Standard form: dy/dx - (3/x)y = x -> P(x) = -3/x, Q(x) = x
 * Integrating factor: v(x) = x^(-3)
 * Exact solution: y(x) = 2x^3 - x^2
 * At x = 2.0: y(2) = 12.0, v(2) = 0.125, transient = 16.0, particular = -4.0.
 *
 * Developer: Kenan AY
 */

export interface CodeSnippet {
  readonly language: 'python' | 'typescript' | 'cpp' | 'rust';
  readonly label: string;
  readonly filename: string;
  readonly code: string;
}

export const FIRST_ORDER_LINEAR_SNIPPETS: Record<
  'python' | 'typescript' | 'cpp' | 'rust',
  CodeSnippet
> = {
  python: {
    language: 'python',
    label: 'Python 3',
    filename: 'first_order_linear.py',
    code: `"""
Thomas' Calculus 13e - Section 9.2: First-Order Linear Equations
Golden Case: x * dy/dx - 3y = x^2, y(1) = 1 (Thomas 9.2 Example 2)
Developer: Kenan AY
"""

def integrating_factor_v(x: float) -> float:
    # v(x) = exp(integral(-3/x dx)) = exp(-3 ln x) = x^(-3)
    return x ** (-3)

def solve_linear_ode(x: float, c: float = 2.0) -> tuple[float, float, float]:
    """
    Returns (y, transient, particular)
    General: y(x) = -x^2 + C * x^3
    """
    particular = -(x ** 2)
    transient = c * (x ** 3)
    y = particular + transient
    return y, transient, particular

if __name__ == "__main__":
    # Initial condition: y(1) = 1 -> C = 2.0
    x_eval = 2.0
    c_val = 2.0

    v_val = integrating_factor_v(x_eval)
    y_val, y_trans, y_part = solve_linear_ode(x_eval, c_val)

    print(f"Evaluation at x = {x_eval}:")
    print(f"  Integrating factor v(x)  = {v_val:.6f}")
    print(f"  Particular solution y_p   = {y_part:.2f}")
    print(f"  Transient / homogeneous   = {y_trans:.2f}")
    print(f"  Total exact solution y(x) = {y_val:.2f} (expected: 12.0)")

    # Verify ODE: x * y' - 3y == x^2
    dy_dx = -2 * x_eval + 3 * c_val * (x_eval ** 2) # -4 + 24 = 20
    residual = x_eval * dy_dx - 3 * y_val - (x_eval ** 2) # 2(20) - 3(12) - 4 = 0
    print(f"  ODE Residual [x y' - 3y - x^2] = {residual:.6f}")
`,
  },

  typescript: {
    language: 'typescript',
    label: 'TypeScript',
    filename: 'firstOrderLinear.ts',
    code: `/**
 * Thomas' Calculus 13e - Section 9.2: First-Order Linear Equations
 * Golden Case: x * dy/dx - 3y = x^2, y(1) = 1 (Thomas 9.2 Example 2)
 * Developer: Kenan AY
 */

export interface LinearOdeResult {
  x: number;
  v: number;
  particular: number;
  transient: number;
  y: number;
  odeResidual: number;
}

export function solveFirstOrderLinear(x: number, c: number = 2.0): LinearOdeResult {
  const v = Math.pow(x, -3);
  const particular = -Math.pow(x, 2);
  const transient = c * Math.pow(x, 3);
  const y = particular + transient;

  // y'(x) = -2x + 3C x^2
  const dy_dx = -2 * x + 3 * c * Math.pow(x, 2);
  const odeResidual = x * dy_dx - 3 * y - Math.pow(x, 2);

  return { x, v, particular, transient, y, odeResidual };
}

const result = solveFirstOrderLinear(2.0, 2.0);
console.log(\`x = \${result.x} -> y = \${result.y} (expected 12.0, v = \${result.v}, Residual = \${result.odeResidual})\`);
`,
  },

  cpp: {
    language: 'cpp',
    label: 'C++17',
    filename: 'first_order_linear.cpp',
    code: `/**
 * Thomas' Calculus 13e - Section 9.2: First-Order Linear Equations
 * Golden Case: x * dy/dx - 3y = x^2, y(1) = 1 (Thomas 9.2 Example 2)
 * Developer: Kenan AY
 */

#include <iostream>
#include <iomanip>
#include <cmath>

struct OdeResult {
    double x;
    double v;
    double particular;
    double transient;
    double y;
    double residual;
};

OdeResult solveLinearOde(double x, double c = 2.0) {
    double v = std::pow(x, -3.0);
    double particular = -std::pow(x, 2.0);
    double transient = c * std::pow(x, 3.0);
    double y = particular + transient;

    double dy_dx = -2.0 * x + 3.0 * c * std::pow(x, 2.0);
    double residual = x * dy_dx - 3.0 * y - std::pow(x, 2.0);

    return { x, v, particular, transient, y, residual };
}

int main() {
    auto res = solveLinearOde(2.0, 2.0);
    std::cout << std::fixed << std::setprecision(4);
    std::cout << "Thomas 9.2 Ex. 2 C++ Solver (Kenan AY)\\n";
    std::cout << "x = " << res.x << "\\n";
    std::cout << "v(x) = " << res.v << "\\n";
    std::cout << "Particular y_p = " << res.particular << "\\n";
    std::cout << "Transient y_h  = " << res.transient << "\\n";
    std::cout << "Total y(x)     = " << res.y << " (expected 12.0)\\n";
    std::cout << "Residual       = " << res.residual << "\\n";
    return 0;
}
`,
  },

  rust: {
    language: 'rust',
    label: 'Rust',
    filename: 'first_order_linear.rs',
    code: `/**
 * Thomas' Calculus 13e - Section 9.2: First-Order Linear Equations
 * Golden Case: x * dy/dx - 3y = x^2, y(1) = 1 (Thomas 9.2 Example 2)
 * Developer: Kenan AY
 */

#[derive(Debug, Clone, Copy)]
pub struct OdeResult {
    pub x: f64,
    pub v: f64,
    pub particular: f64,
    pub transient: f64,
    pub y: f64,
    pub residual: f64,
}

pub fn solve_linear_ode(x: f64, c: f64) -> OdeResult {
    let v = x.powf(-3.0);
    let particular = -x.powi(2);
    let transient = c * x.powi(3);
    let y = particular + transient;

    let dy_dx = -2.0 * x + 3.0 * c * x.powi(2);
    let residual = x * dy_dx - 3.0 * y - x.powi(2);

    OdeResult { x, v, particular, transient, y, residual }
}

fn main() {
    let res = solve_linear_ode(2.0, 2.0);
    println!("Thomas 9.2 Rust Solver - Developer: Kenan AY");
    println!("x = {:.2} | v(x) = {:.4}", res.x, res.v);
    println!("Particular = {:.2} | Transient = {:.2}", res.particular, res.transient);
    println!("Total y(x) = {:.2} (expected 12.0) | Residual = {:.6}", res.y, res.residual);
}
`,
  },
};
