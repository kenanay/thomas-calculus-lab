export type SupportedLanguage = 'typescript' | 'python' | 'rust' | 'cpp' | 'c';

export type CodeSnippet = Readonly<{
  language: SupportedLanguage;
  label: string;
  compiler: string;
  code: string;
}>;

export const DERIVATIVE_FUNCTION_EXPECTED = {
  model: 'f(x) = x^2 - 2x',
  derivativeModel: "f'(x) = 2x - 2",
  evaluations: [
    {x: 0.0, fx: 0.0, fPrime: -2.0},
    {x: 1.0, fx: -1.0, fPrime: 0.0},
    {x: 2.0, fx: 0.0, fPrime: 2.0},
    {x: 3.0, fx: 3.0, fPrime: 4.0}
  ],
  dualCaseX: 3.0,
  dualReal: 3.0,
  dualValue: 4.0,
  cornerX: 0.0,
  cornerLeft: -1.0,
  cornerRight: 1.0
} as const;

export const DERIVATIVE_FUNCTION_SNIPPETS: readonly CodeSnippet[] = [
  {
    language: 'typescript',
    label: 'TypeScript',
    compiler: 'TypeScript 6.0 (Node 22 / Bun)',
    code: `// Thomas' Calculus 13e §3.2 - The Derivative as a Function
// Forward-mode Autodiff via Dual Numbers: f(x + ε) = f(x) + f'(x)ε where ε² = 0

interface Dual {
  real: number;
  dual: number;
}

const DualOps = {
  var: (x: number): Dual => ({ real: x, dual: 1.0 }),
  const: (c: number): Dual => ({ real: c, dual: 0.0 }),
  add: (a: Dual, b: Dual): Dual => ({ real: a.real + b.real, dual: a.dual + b.dual }),
  sub: (a: Dual, b: Dual): Dual => ({ real: a.real - b.real, dual: a.dual - b.dual }),
  mul: (a: Dual, b: Dual): Dual => ({
    real: a.real * b.real,
    dual: a.real * b.dual + a.dual * b.real // ε² = 0
  }),
  scale: (a: Dual, s: number): Dual => ({ real: a.real * s, dual: a.dual * s }),
  square: (a: Dual): Dual => ({ real: a.real * a.real, dual: 2 * a.real * a.dual })
};

// Golden Output: f(3)=3.0, f'(3)=4.0
// Target function: f(x) = x² - 2x, analytic f'(x) = 2x - 2
function fDual(x: Dual): Dual {
  return DualOps.sub(DualOps.square(x), DualOps.scale(x, 2.0));
}

console.log("=== Thomas §3.2 Derivative as a Function & Autodiff ===");
const samplePoints = [0.0, 1.0, 2.0, 3.0];
for (const xVal of samplePoints) {
  const result = fDual(DualOps.var(xVal));
  console.log(\`x = \${xVal.toFixed(1)} -> f(x) = \${result.real.toFixed(4)}, f'(x) = \${result.dual.toFixed(4)}\`);
}

// Single dual evaluation at x = 3.0
const at3 = fDual(DualOps.var(3.0));
console.log(\`Autodiff at x=3.0: f(3)=\${at3.real.toFixed(1)}, f'(3)=\${at3.dual.toFixed(1)}\`);
`
  },
  {
    language: 'python',
    label: 'Python',
    compiler: 'Python 3.10+ (Standard Library)',
    code: `# Thomas' Calculus 13e §3.2 - The Derivative as a Function
# Forward-mode Autodiff via Dual Numbers: f(x + ε) = f(x) + f'(x)ε where ε² = 0
from dataclasses import dataclass

@dataclass(frozen=True)
class Dual:
    real: float
    dual: float = 0.0

    def __add__(self, other):
        if isinstance(other, (int, float)):
            return Dual(self.real + other, self.dual)
        return Dual(self.real + other.real, self.dual + other.dual)

    def __sub__(self, other):
        if isinstance(other, (int, float)):
            return Dual(self.real - other, self.dual)
        return Dual(self.real - other.real, self.dual - other.dual)

    def __mul__(self, other):
        if isinstance(other, (int, float)):
            return Dual(self.real * other, self.dual * other)
        # (a + bε)(c + dε) = ac + (ad + bc)ε  [ε² = 0]
        return Dual(self.real * other.real, self.real * other.dual + self.dual * other.real)

    def __rmul__(self, other):
        return self.__mul__(other)

# Golden Output: f(3)=3.0, f'(3)=4.0
# Target function: f(x) = x² - 2x
def f_dual(x: Dual) -> Dual:
    return (x * x) - (2.0 * x)

print("=== Thomas §3.2 Derivative as a Function & Autodiff ===")
sample_points = [0.0, 1.0, 2.0, 3.0]
for x_val in sample_points:
    res = f_dual(Dual(x_val, 1.0))
    print(f"x = {x_val:.1f} -> f(x) = {res.real:.4f}, f'(x) = {res.dual:.4f}")

at_3 = f_dual(Dual(3.0, 1.0))
print(f"Autodiff at x=3.0: f(3)={at_3.real:.1f}, f'(3)={at_3.dual:.1f}")
`
  },
  {
    language: 'rust',
    label: 'Rust',
    compiler: 'rustc 1.80+ (2021 Edition)',
    code: `// Thomas' Calculus 13e §3.2 - The Derivative as a Function
// Forward-mode Autodiff via Dual Numbers: f(x + ε) = f(x) + f'(x)ε where ε² = 0
use std::ops::{Add, Sub, Mul};

#[derive(Clone, Copy, Debug, PartialEq)]
struct Dual {
    real: f64,
    dual: f64,
}

impl Dual {
    fn var(x: f64) -> Self { Dual { real: x, dual: 1.0 } }
    fn c(val: f64) -> Self { Dual { real: val, dual: 0.0 } }
}

impl Add for Dual {
    type Output = Self;
    fn add(self, rhs: Self) -> Self {
        Dual { real: self.real + rhs.real, dual: self.dual + rhs.dual }
    }
}

impl Sub for Dual {
    type Output = Self;
    fn sub(self, rhs: Self) -> Self {
        Dual { real: self.real - rhs.real, dual: self.dual - rhs.dual }
    }
}

impl Mul for Dual {
    type Output = Self;
    fn mul(self, rhs: Self) -> Self {
        Dual {
            real: self.real * rhs.real,
            dual: self.real * rhs.dual + self.dual * rhs.real, // ε² = 0
        }
    }
}

// Golden Output: f(3)=3.0, f'(3)=4.0
fn f_dual(x: Dual) -> Dual {
    (x * x) - (Dual::c(2.0) * x)
}

fn main() {
    println!("=== Thomas §3.2 Derivative as a Function & Autodiff ===");
    let sample_points = [0.0, 1.0, 2.0, 3.0];
    for &x_val in &sample_points {
        let res = f_dual(Dual::var(x_val));
        println!("x = {:.1} -> f(x) = {:.4}, f'(x) = {:.4}", x_val, res.real, res.dual);
    }

    let at_3 = f_dual(Dual::var(3.0));
    println!("Autodiff at x=3.0: f(3)={:.1}, f'(3)={:.1}", at_3.real, at_3.dual);
}
`
  },
  {
    language: 'cpp',
    label: 'C++',
    compiler: 'g++ -std=c++17 / clang++',
    code: `// Thomas' Calculus 13e §3.2 - The Derivative as a Function
// Forward-mode Autodiff via Dual Numbers: f(x + ε) = f(x) + f'(x)ε where ε² = 0
#include <iostream>
#include <iomanip>
#include <vector>

struct Dual {
    double real;
    double dual;

    static Dual var(double x) { return {x, 1.0}; }
    static Dual c(double val) { return {val, 0.0}; }

    Dual operator+(const Dual& rhs) const {
        return {real + rhs.real, dual + rhs.dual};
    }
    Dual operator-(const Dual& rhs) const {
        return {real - rhs.real, dual - rhs.dual};
    }
    Dual operator*(const Dual& rhs) const {
        return {real * rhs.real, real * rhs.dual + dual * rhs.real}; // ε² = 0
    }
};

// Golden Output: f(3)=3.0, f'(3)=4.0
Dual f_dual(Dual x) {
    return (x * x) - (Dual::c(2.0) * x);
}

int main() {
    std::cout << std::fixed << std::setprecision(4);
    std::cout << "=== Thomas §3.2 Derivative as a Function & Autodiff ===" << std::endl;

    std::vector<double> sample_points = {0.0, 1.0, 2.0, 3.0};
    for (double x_val : sample_points) {
        Dual res = f_dual(Dual::var(x_val));
        std::cout << "x = " << std::setprecision(1) << x_val
                  << std::setprecision(4)
                  << " -> f(x) = " << res.real << ", f'(x) = " << res.dual << std::endl;
    }

    Dual at_3 = f_dual(Dual::var(3.0));
    std::cout << "Autodiff at x=3.0: f(3)=" << std::setprecision(1) << at_3.real
              << ", f'(3)=" << at_3.dual << std::endl;
    return 0;
}
`
  },
  {
    language: 'c',
    label: 'C',
    compiler: 'gcc -std=c11 / clang',
    code: `/* Thomas' Calculus 13e §3.2 - The Derivative as a Function */
/* Forward-mode Autodiff via Dual Numbers: f(x + ε) = f(x) + f'(x)ε where ε² = 0 */
#include <stdio.h>

typedef struct {
    double real;
    double dual;
} Dual;

static inline Dual dual_var(double x) {
    Dual d = {x, 1.0};
    return d;
}

static inline Dual dual_add(Dual a, Dual b) {
    Dual d = {a.real + b.real, a.dual + b.dual};
    return d;
}

static inline Dual dual_sub(Dual a, Dual b) {
    Dual d = {a.real - b.real, a.dual - b.dual};
    return d;
}

static inline Dual dual_mul(Dual a, Dual b) {
    Dual d = {a.real * b.real, a.real * b.dual + a.dual * b.real}; /* ε² = 0 */
    return d;
}

static inline Dual dual_scale(Dual a, double s) {
    Dual d = {a.real * s, a.dual * s};
    return d;
}

/* Golden Output: f(3)=3.0, f'(3)=4.0 */
/* Target function: f(x) = x² - 2x */
Dual f_dual(Dual x) {
    Dual x2 = dual_mul(x, x);
    Dual two_x = dual_scale(x, 2.0);
    return dual_sub(x2, two_x);
}

int main(void) {
    printf("=== Thomas §3.2 Derivative as a Function & Autodiff ===\\n");
    double sample_points[] = {0.0, 1.0, 2.0, 3.0};
    for (int i = 0; i < 4; i++) {
        double x_val = sample_points[i];
        Dual res = f_dual(dual_var(x_val));
        printf("x = %.1f -> f(x) = %.4f, f'(x) = %.4f\\n", x_val, res.real, res.dual);
    }

    Dual at_3 = f_dual(dual_var(3.0));
    printf("Autodiff at x=3.0: f(3)=%.1f, f'(3)=%.1f\\n", at_3.real, at_3.dual);
    return 0;
}
`
  }
];
