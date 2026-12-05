/**
 * @file slope-fields-euler-snippets.ts
 * @description Polyglot code examples for Section 9.1: Solutions, Slope Fields, and Euler's Method.
 *
 * Implements Euler's numerical method for dy/dx = y with y(0) = 1 up to x = 1.0:
 * - Step size h = 0.2: y_5 = (1.2)^5 = 2.48832, exact e ~ 2.7182818, error ~ 0.2299618
 * - Step size h = 0.1: y_10 = (1.1)^10 ~ 2.5937425, exact e ~ 2.7182818, error ~ 0.1245393
 * Illustrates O(h) global truncation error halving.
 *
 * Developer: Kenan AY
 */

export interface CodeSnippet {
  readonly language: 'python' | 'typescript' | 'cpp' | 'rust';
  readonly label: string;
  readonly filename: string;
  readonly code: string;
}

export const EULER_SNIPPETS: Record<'python' | 'typescript' | 'cpp' | 'rust', CodeSnippet> = {
  python: {
    language: 'python',
    label: 'Python 3',
    filename: 'euler_simulation.py',
    code: `"""
Thomas' Calculus 13e - Section 9.1: Slope Fields and Euler's Method
Canonical Golden Case: dy/dx = y, y(0) = 1, x_end = 1.0
Developer: Kenan AY
"""
import math

def euler_solve(f, x0: float, y0: float, x_end: float, h: float):
    n_steps = round(abs(x_end - x0) / h)
    curr_x, curr_y = x0, y0
    history = [(curr_x, curr_y)]
    for _ in range(n_steps):
        slope = f(curr_x, curr_y)
        curr_y += h * slope
        curr_x += h
        history.append((curr_x, curr_y))
    return curr_y, history

def ode_f(x: float, y: float) -> float:
    return y  # dy/dx = y

if __name__ == "__main__":
    exact_val = math.e  # e^1 ~ 2.718281828459

    # 1. Step size h = 0.2
    y_h02, _ = euler_solve(ode_f, x0=0.0, y0=1.0, x_end=1.0, h=0.2)
    err_h02 = abs(exact_val - y_h02)
    print(f"h = 0.2 | Euler y(1) = {y_h02:.5f} | Exact = {exact_val:.5f} | Error = {err_h02:.5f}")

    # 2. Step size h = 0.1 (halved step size)
    y_h01, _ = euler_solve(ode_f, x0=0.0, y0=1.0, x_end=1.0, h=0.1)
    err_h01 = abs(exact_val - y_h01)
    print(f"h = 0.1 | Euler y(1) = {y_h01:.5f} | Exact = {exact_val:.5f} | Error = {err_h01:.5f}")
    print(f"Error Ratio (O(h) scaling): {err_h02 / err_h01:.2f}x (expected ~2.0x)")
`
  },
  typescript: {
    language: 'typescript',
    label: 'TypeScript',
    filename: 'euler-simulation.ts',
    code: `/**
 * Thomas' Calculus 13e - Section 9.1: Slope Fields and Euler's Method
 * Canonical Golden Case: dy/dx = y, y(0) = 1, x_end = 1.0
 * Developer: Kenan AY
 */

interface EulerResult {
  readonly finalY: number;
  readonly absError: number;
  readonly steps: ReadonlyArray<{readonly x: number; readonly y: number}>;
}

function eulerSolve(
  f: (x: number, y: number) => number,
  x0: number,
  y0: number,
  xEnd: number,
  h: number
): EulerResult {
  const nSteps = Math.round(Math.abs(xEnd - x0) / h);
  let currX = x0;
  let currY = y0;
  const steps = [{x: currX, y: currY}];

  for (let step = 0; step < nSteps; step++) {
    const slope = f(currX, currY);
    currY += h * slope;
    currX += h;
    steps.push({x: currX, y: currY});
  }

  const exactVal = Math.exp(xEnd - x0) * y0;
  return {
    finalY: currY,
    absError: Math.abs(exactVal - currY),
    steps
  };
}

// Golden Verification
const resH02 = eulerSolve((_x, y) => y, 0.0, 1.0, 1.0, 0.2);
const resH01 = eulerSolve((_x, y) => y, 0.0, 1.0, 1.0, 0.1);

console.log(\`h = 0.2 | Euler: \${resH02.finalY.toFixed(5)} | Error: \${resH02.absError.toFixed(5)}\`);
console.log(\`h = 0.1 | Euler: \${resH01.finalY.toFixed(5)} | Error: \${resH01.absError.toFixed(5)}\`);
console.log(\`O(h) Ratio: \${(resH02.absError / resH01.absError).toFixed(2)}x\`);
`
  },
  cpp: {
    language: 'cpp',
    label: 'C++17',
    filename: 'euler_simulation.cpp',
    code: `/**
 * Thomas' Calculus 13e - Section 9.1: Slope Fields and Euler's Method
 * Canonical Golden Case: dy/dx = y, y(0) = 1, x_end = 1.0
 * Developer: Kenan AY
 */
#include <iostream>
#include <cmath>
#include <iomanip>
#include <functional>

struct EulerResult {
    double final_y;
    double abs_error;
};

EulerResult euler_solve(
    const std::function<double(double, double)>& f,
    double x0, double y0, double x_end, double h
) {
    int n_steps = static_cast<int>(std::round(std::abs(x_end - x0) / h));
    double curr_x = x0;
    double curr_y = y0;

    for (int i = 0; i < n_steps; ++i) {
        double slope = f(curr_x, curr_y);
        curr_y += h * slope;
        curr_x += h;
    }

    double exact_val = std::exp(x_end - x0) * y0;
    return {curr_y, std::abs(exact_val - curr_y)};
}

int main() {
    auto ode_f = [](double /*x*/, double y) { return y; };
    double exact_val = std::exp(1.0);

    auto res_h02 = euler_solve(ode_f, 0.0, 1.0, 1.0, 0.2);
    auto res_h01 = euler_solve(ode_f, 0.0, 1.0, 1.0, 0.1);

    std::cout << std::fixed << std::setprecision(5);
    std::cout << "h = 0.2 | Euler: " << res_h02.final_y << " | Error: " << res_h02.abs_error << "\\n";
    std::cout << "h = 0.1 | Euler: " << res_h01.final_y << " | Error: " << res_h01.abs_error << "\\n";
    std::cout << "O(h) Ratio: " << (res_h02.abs_error / res_h01.abs_error) << "x\\n";

    return 0;
}
`
  },
  rust: {
    language: 'rust',
    label: 'Rust',
    filename: 'euler_simulation.rs',
    code: `/**
 * Thomas' Calculus 13e - Section 9.1: Slope Fields and Euler's Method
 * Canonical Golden Case: dy/dx = y, y(0) = 1, x_end = 1.0
 * Developer: Kenan AY
 */

pub struct EulerResult {
    pub final_y: f64,
    pub abs_error: f64,
}

pub fn euler_solve<F>(f: F, x0: f64, y0: f64, x_end: f64, h: f64) -> EulerResult
where
    F: Fn(f64, f64) -> f64,
{
    let n_steps = ((x_end - x0).abs() / h).round() as usize;
    let mut curr_x = x0;
    let mut curr_y = y0;

    for _ in 0..n_steps {
        let slope = f(curr_x, curr_y);
        curr_y += h * slope;
        curr_x += h;
    }

    let exact_val = (x_end - x0).exp() * y0;
    EulerResult {
        final_y: curr_y,
        abs_error: (exact_val - curr_y).abs(),
    }
}

fn main() {
    let ode_f = |_x: f64, y: f64| y;

    let res_h02 = euler_solve(ode_f, 0.0, 1.0, 1.0, 0.2);
    let res_h01 = euler_solve(ode_f, 0.0, 1.0, 1.0, 0.1);

    println!("h = 0.2 | Euler: {:.5} | Error: {:.5}", res_h02.final_y, res_h02.abs_error);
    println!("h = 0.1 | Euler: {:.5} | Error: {:.5}", res_h01.final_y, res_h01.abs_error);
    println!("O(h) Ratio: {:.2}x", res_h02.abs_error / res_h01.abs_error);
}
`
  }
};
