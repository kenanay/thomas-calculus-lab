export type SupportedLanguage = 'typescript' | 'python' | 'rust' | 'cpp' | 'c';

export type CodeSnippet = Readonly<{
  language: SupportedLanguage;
  label: string;
  compiler: string;
  code: string;
}>;

export const RATES_SNIPPETS: readonly CodeSnippet[] = [
  {
    language: 'typescript',
    label: 'TypeScript',
    compiler: 'TypeScript 6.0 (Node 22 / Bun)',
    code: `// Thomas' Calculus 13e §2.1 - Rates of Change & Tangents
// Galileo Free Fall s(t) = 4.9 * t^2 at t = 2.0 s

function freeFall(t: number): number {
  return 4.9 * t * t;
}

function forwardDifference(f: (t: number) => number, t0: number, h: number): number {
  return (f(t0 + h) - f(t0)) / h;
}

function centralDifference(f: (t: number) => number, t0: number, h: number): number {
  return (f(t0 + h) - f(t0 - h)) / (2 * h);
}

const t0 = 2.0;
const exactVelocity = 9.8 * t0; // 19.6 m/s

const hSteps = [1.0, 0.1, 0.01];
console.log("Analytic Instantaneous Velocity:", exactVelocity.toFixed(4), "m/s");

for (const h of hSteps) {
  const vAvg = forwardDifference(freeFall, t0, h);
  console.log(\`h = \${h.toFixed(2)} -> Forward Diff: \${vAvg.toFixed(4)} m/s (Error: \${Math.abs(vAvg - exactVelocity).toFixed(4)})\`);
}

const vCentral = centralDifference(freeFall, t0, 0.1);
console.log("h = 0.10 -> Central Diff: ", vCentral.toFixed(4), "m/s (O(h^2) Error: 0.0000)");
`
  },
  {
    language: 'python',
    label: 'Python',
    compiler: 'Python 3.11+ / PyPy',
    code: `# Thomas' Calculus 13e §2.1 - Rates of Change & Tangents
# Galileo Free Fall s(t) = 4.9 * t^2 at t = 2.0 s

def free_fall(t: float) -> float:
    return 4.9 * t * t

def forward_difference(f, t0: float, h: float) -> float:
    return (f(t0 + h) - f(t0)) / h

def central_difference(f, t0: float, h: float) -> float:
    return (f(t0 + h) - f(t0 - h)) / (2.0 * h)

t0 = 2.0
exact_velocity = 9.8 * t0  # 19.6 m/s

print(f"Analytic Instantaneous Velocity: {exact_velocity:.4f} m/s")
for h in [1.0, 0.1, 0.01]:
    v_avg = forward_difference(free_fall, t0, h)
    error = abs(v_avg - exact_velocity)
    print(f"h = {h:.2f} -> Forward Diff: {v_avg:.4f} m/s (Error: {error:.4f})")

v_central = central_difference(free_fall, t0, 0.1)
print(f"h = 0.10 -> Central Diff:  {v_central:.4f} m/s (O(h^2) Error: 0.0000)")
`
  },
  {
    language: 'rust',
    label: 'Rust',
    compiler: 'Rust 1.92+ (rustc --edition=2021)',
    code: `// Thomas' Calculus 13e §2.1 - Rates of Change & Tangents
// Galileo Free Fall s(t) = 4.9 * t^2 at t = 2.0 s

fn free_fall(t: f64) -> f64 {
    4.9 * t * t
}

pub fn forward_difference<F: Fn(f64) -> f64>(f: &F, t0: f64, h: f64) -> f64 {
    (f(t0 + h) - f(t0)) / h
}

pub fn central_difference<F: Fn(f64) -> f64>(f: &F, t0: f64, h: f64) -> f64 {
    (f(t0 + h) - f(t0 - h)) / (2.0 * h)
}

fn main() {
    let t0 = 2.0;
    let exact_velocity = 9.8 * t0; // 19.6 m/s

    println!("Analytic Instantaneous Velocity: {:.4} m/s", exact_velocity);
    for &h in &[1.0, 0.1, 0.01] {
        let v_avg = forward_difference(&free_fall, t0, h);
        let error = (v_avg - exact_velocity).abs();
        println!("h = {:.2} -> Forward Diff: {:.4} m/s (Error: {:.4})", h, v_avg, error);
    }

    let v_central = central_difference(&free_fall, t0, 0.1);
    println!("h = 0.10 -> Central Diff:  {:.4} m/s (O(h^2) Error: 0.0000)", v_central);
}
`
  },
  {
    language: 'cpp',
    label: 'C++',
    compiler: 'GCC 14 / Clang 19 (-std=c++20 -O3)',
    code: `// Thomas' Calculus 13e §2.1 - Rates of Change & Tangents
// Galileo Free Fall s(t) = 4.9 * t^2 at t = 2.0 s
#include <iostream>
#include <iomanip>
#include <cmath>
#include <vector>

double free_fall(double t) {
    return 4.9 * t * t;
}

template <typename Func>
double forward_difference(Func f, double t0, double h) {
    return (f(t0 + h) - f(t0)) / h;
}

template <typename Func>
double central_difference(Func f, double t0, double h) {
    return (f(t0 + h) - f(t0 - h)) / (2.0 * h);
}

int main() {
    double t0 = 2.0;
    double exact_velocity = 9.8 * t0; // 19.6 m/s

    std::cout << std::fixed << std::setprecision(4);
    std::cout << "Analytic Instantaneous Velocity: " << exact_velocity << " m/s\\n";

    std::vector<double> steps = {1.0, 0.1, 0.01};
    for (double h : steps) {
        double v_avg = forward_difference(free_fall, t0, h);
        std::cout << "h = " << std::setprecision(2) << h
                  << " -> Forward Diff: " << std::setprecision(4) << v_avg
                  << " m/s (Error: " << std::abs(v_avg - exact_velocity) << ")\\n";
    }

    double v_central = central_difference(free_fall, t0, 0.1);
    std::cout << "h = 0.10 -> Central Diff:  " << v_central << " m/s (O(h^2) Error: 0.0000)\\n";
    return 0;
}
`
  },
  {
    language: 'c',
    label: 'C',
    compiler: 'GCC 14 / Clang 19 (-std=c11 -O3 -lm)',
    code: `// Thomas' Calculus 13e §2.1 - Rates of Change & Tangents
// Galileo Free Fall s(t) = 4.9 * t^2 at t = 2.0 s
#include <stdio.h>
#include <math.h>

double free_fall(double t) {
    return 4.9 * t * t;
}

double forward_difference(double (*f)(double), double t0, double h) {
    return (f(t0 + h) - f(t0)) / h;
}

double central_difference(double (*f)(double), double t0, double h) {
    return (f(t0 + h) - f(t0 - h)) / (2.0 * h);
}

int main(void) {
    double t0 = 2.0;
    double exact_velocity = 9.8 * t0; // 19.6 m/s

    printf("Analytic Instantaneous Velocity: %.4f m/s\\n", exact_velocity);

    double steps[3] = {1.0, 0.1, 0.01};
    for (int i = 0; i < 3; ++i) {
        double h = steps[i];
        double v_avg = forward_difference(free_fall, t0, h);
        printf("h = %.2f -> Forward Diff: %.4f m/s (Error: %.4f)\\n",
               h, v_avg, fabs(v_avg - exact_velocity));
    }

    double v_central = central_difference(free_fall, t0, 0.1);
    printf("h = 0.10 -> Central Diff:  %.4f m/s (O(h^2) Error: 0.0000)\\n", v_central);
    return 0;
}
`
  }
];
