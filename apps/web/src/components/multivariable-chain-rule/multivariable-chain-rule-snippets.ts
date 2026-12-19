export type MultivariableChainSnippetLang =
  | 'python'
  | 'typescript'
  | 'cpp'
  | 'rust';

export const MULTIVARIABLE_CHAIN_RULE_SNIPPETS: Record<
  MultivariableChainSnippetLang,
  string
> = {
  python: `# Author: Kenan AY
# Project: Thomas' Calculus 13e — Interactive Lab (Section 14.4 The Chain Rule)

import math

def eval_thomas_ex1(t: float):
    x, y = math.cos(t), math.sin(t)
    w = x * y
    b_x = y * (-math.sin(t))
    b_y = x * math.cos(t)
    return w, b_x, b_y, b_x + b_y

def eval_residual_backprop(t: float, s: float):
    prod = t * s
    a = math.tanh(prod)
    b = prod
    err = a + b - 2.0
    loss = 0.5 * err * err
    b_a = err * (s * (1.0 - a * a))
    b_b = err * s
    return loss, b_a, b_b, b_a + b_b

if __name__ == "__main__":
    w1, bx1, by1, dw1 = eval_thomas_ex1(0.50)
    l2, ba2, bb2, dl2 = eval_residual_backprop(1.00, 1.00)
    print(f"ThomasEx1 (t=0.50): w={w1:.6f}, branch_x={bx1:.6f}, branch_y={by1:.6f}, dw/dt={dw1:.6f}")
    print(f"ResidualBackprop (t=1.00, s=1.00): L={l2:.6f}, branch_a={ba2:.6f}, branch_b={bb2:.6f}, dL/dt={dl2:.6f}")
`,
  typescript: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 14.4 The Chain Rule)

function evalThomasEx1(t: number) {
  const x = Math.cos(t);
  const y = Math.sin(t);
  const bX = y * -Math.sin(t);
  const bY = x * Math.cos(t);
  return { w: x * y, bX, bY, total: bX + bY };
}

function evalResidualBackprop(t: number, s: number) {
  const prod = t * s;
  const a = Math.tanh(prod);
  const b = prod;
  const err = a + b - 2.0;
  const bA = err * (s * (1.0 - a * a));
  const bB = err * s;
  return { loss: 0.5 * err * err, bA, bB, total: bA + bB };
}

const m1 = evalThomasEx1(0.5);
const m2 = evalResidualBackprop(1.0, 1.0);

console.log(\`ThomasEx1 (t=0.50): w=\${m1.w.toFixed(6)}, branch_x=\${m1.bX.toFixed(6)}, branch_y=\${m1.bY.toFixed(6)}, dw/dt=\${m1.total.toFixed(6)}\`);
console.log(\`ResidualBackprop (t=1.00, s=1.00): L=\${m2.loss.toFixed(6)}, branch_a=\${m2.bA.toFixed(6)}, branch_b=\${m2.bB.toFixed(6)}, dL/dt=\${m2.total.toFixed(6)}\`);
`,
  cpp: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 14.4 The Chain Rule)

#include <cmath>
#include <iomanip>
#include <iostream>

struct ChainMetrics {
  double out, b1, b2, total;
};

ChainMetrics eval_thomas_ex1(double t) {
  double x = std::cos(t), y = std::sin(t);
  double b_x = y * (-std::sin(t));
  double b_y = x * std::cos(t);
  return {x * y, b_x, b_y, b_x + b_y};
}

ChainMetrics eval_residual_backprop(double t, double s) {
  double prod = t * s;
  double a = std::tanh(prod);
  double b = prod;
  double err = a + b - 2.0;
  double b_a = err * (s * (1.0 - a * a));
  double b_b = err * s;
  return {0.5 * err * err, b_a, b_b, b_a + b_b};
}

int main() {
  auto m1 = eval_thomas_ex1(0.50);
  auto m2 = eval_residual_backprop(1.00, 1.00);
  std::cout << std::fixed << std::setprecision(6)
            << "ThomasEx1 (t=0.50): w=" << m1.out << ", branch_x=" << m1.b1
            << ", branch_y=" << m1.b2 << ", dw/dt=" << m1.total << "\\n"
            << "ResidualBackprop (t=1.00, s=1.00): L=" << m2.out << ", branch_a=" << m2.b1
            << ", branch_b=" << m2.b2 << ", dL/dt=" << m2.total << "\\n";
  return 0;
}
`,
  rust: `// Author: Kenan AY
// Project: Thomas' Calculus 13e — Interactive Lab (Section 14.4 The Chain Rule)

fn eval_thomas_ex1(t: f64) -> (f64, f64, f64, f64) {
    let (x, y) = (t.cos(), t.sin());
    let b_x = y * (-t.sin());
    let b_y = x * t.cos();
    (x * y, b_x, b_y, b_x + b_y)
}

fn eval_residual_backprop(t: f64, s: f64) -> (f64, f64, f64, f64) {
    let prod = t * s;
    let a = prod.tanh();
    let b = prod;
    let err = a + b - 2.0;
    let b_a = err * (s * (1.0 - a * a));
    let b_b = err * s;
    (0.5 * err * err, b_a, b_b, b_a + b_b)
}

fn main() {
    let (w1, bx1, by1, dw1) = eval_thomas_ex1(0.50);
    let (l2, ba2, bb2, dl2) = eval_residual_backprop(1.00, 1.00);
    println!(
        "ThomasEx1 (t=0.50): w={:.6}, branch_x={:.6}, branch_y={:.6}, dw/dt={:.6}",
        w1, bx1, by1, dw1
    );
    println!(
        "ResidualBackprop (t=1.00, s=1.00): L={:.6}, branch_a={:.6}, branch_b={:.6}, dL/dt={:.6}",
        l2, ba2, bb2, dl2
    );
}
`
};

export const MULTIVARIABLE_CHAIN_RULE_GOLDEN_OUTPUT = `ThomasEx1 (t=0.50): w=0.420735, branch_x=-0.229849, branch_y=0.770151, dw/dt=0.540302
ResidualBackprop (t=1.00, s=1.00): L=0.028419, branch_a=-0.100124, branch_b=-0.238406, dL/dt=-0.338530`;
