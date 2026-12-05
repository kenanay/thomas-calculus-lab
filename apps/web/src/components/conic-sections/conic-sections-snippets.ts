export type ConicSectionsSnippetLanguage =
  | 'python'
  | 'typescript'
  | 'cpp'
  | 'rust';

export const CONIC_SECTIONS_SNIPPETS: Record<
  ConicSectionsSnippetLanguage,
  string
> = {
  python: `# Developer: Kenan AY
# Thomas' Calculus 13e — Section 11.6: Conic Sections

import math

u = 0.60

# 1. Standard Ellipse: x^2/25 + y^2/16 = 1 (a=5, b=4, c=3, e=0.6)
a_el, b_el = 5.0, 4.0
c_el = math.sqrt(a_el * a_el - b_el * b_el)
e_el = c_el / a_el
x_el = a_el * math.cos(u)
y_el = b_el * math.sin(u)
pf1_el = math.hypot(x_el + c_el, y_el)
pf2_el = math.hypot(x_el - c_el, y_el)
pd2_el = abs((a_el / e_el) - x_el)

# 2. Standard Hyperbola: x^2/4 - y^2/5 = 1 (a=2, b=sqrt(5), c=3, e=1.5)
a_hy, b_hy = 2.0, math.sqrt(5.0)
c_hy = math.hypot(a_hy, b_hy)
e_hy = c_hy / a_hy
x_hy = a_hy * math.cosh(u)
y_hy = b_hy * math.sinh(u)
pf1_hy = math.hypot(x_hy + c_hy, y_hy)
pf2_hy = math.hypot(x_hy - c_hy, y_hy)
pd2_hy = abs(x_hy - (a_hy / e_hy))

print(
    f"Ellipse (u=0.60): e={e_el:.6f}, xy=({x_el:.6f}, {y_el:.6f}), PF1+PF2={pf1_el+pf2_el:.6f}, PF2/PD2={pf2_el/pd2_el:.6f}"
)
print(
    f"Hyperbola (u=0.60): e={e_hy:.6f}, xy=({x_hy:.6f}, {y_hy:.6f}), |PF1-PF2|={abs(pf1_hy-pf2_hy):.6f}, PF2/PD2={pf2_hy/pd2_hy:.6f}"
)`,

  typescript: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 11.6: Conic Sections

const u = 0.60;

const aEl = 5.0;
const bEl = 4.0;
const cEl = Math.sqrt(aEl * aEl - bEl * bEl);
const eEl = cEl / aEl;
const xEl = aEl * Math.cos(u);
const yEl = bEl * Math.sin(u);
const pf1El = Math.hypot(xEl + cEl, yEl);
const pf2El = Math.hypot(xEl - cEl, yEl);
const pd2El = Math.abs(aEl / eEl - xEl);

const aHy = 2.0;
const bHy = Math.sqrt(5.0);
const cHy = Math.hypot(aHy, bHy);
const eHy = cHy / aHy;
const xHy = aHy * Math.cosh(u);
const yHy = bHy * Math.sinh(u);
const pf1Hy = Math.hypot(xHy + cHy, yHy);
const pf2Hy = Math.hypot(xHy - cHy, yHy);
const pd2Hy = Math.abs(xHy - aHy / eHy);

console.log(
  \`Ellipse (u=0.60): e=\${eEl.toFixed(6)}, xy=(\${xEl.toFixed(6)}, \${yEl.toFixed(6)}), PF1+PF2=\${(pf1El + pf2El).toFixed(6)}, PF2/PD2=\${(pf2El / pd2El).toFixed(6)}\`
);
console.log(
  \`Hyperbola (u=0.60): e=\${eHy.toFixed(6)}, xy=(\${xHy.toFixed(6)}, \${yHy.toFixed(6)}), |PF1-PF2|=\${Math.abs(pf1Hy - pf2Hy).toFixed(6)}, PF2/PD2=\${(pf2Hy / pd2Hy).toFixed(6)}\`
);`,

  cpp: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 11.6: Conic Sections

#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
  double u = 0.60;

  double aEl = 5.0, bEl = 4.0;
  double cEl = std::sqrt(aEl * aEl - bEl * bEl);
  double eEl = cEl / aEl;
  double xEl = aEl * std::cos(u);
  double yEl = bEl * std::sin(u);
  double pf1El = std::hypot(xEl + cEl, yEl);
  double pf2El = std::hypot(xEl - cEl, yEl);
  double pd2El = std::fabs((aEl / eEl) - xEl);

  double aHy = 2.0, bHy = std::sqrt(5.0);
  double cHy = std::hypot(aHy, bHy);
  double eHy = cHy / aHy;
  double xHy = aHy * std::cosh(u);
  double yHy = bHy * std::sinh(u);
  double pf1Hy = std::hypot(xHy + cHy, yHy);
  double pf2Hy = std::hypot(xHy - cHy, yHy);
  double pd2Hy = std::fabs(xHy - (aHy / eHy));

  std::cout << std::fixed << std::setprecision(6);
  std::cout << "Ellipse (u=0.60): e=" << eEl << ", xy=(" << xEl << ", " << yEl
            << "), PF1+PF2=" << (pf1El + pf2El)
            << ", PF2/PD2=" << (pf2El / pd2El) << "\\n";
  std::cout << "Hyperbola (u=0.60): e=" << eHy << ", xy=(" << xHy << ", " << yHy
            << "), |PF1-PF2|=" << std::fabs(pf1Hy - pf2Hy)
            << ", PF2/PD2=" << (pf2Hy / pd2Hy) << "\\n";
  return 0;
}`,

  rust: `// Developer: Kenan AY
// Thomas' Calculus 13e — Section 11.6: Conic Sections

fn main() {
    let u = 0.60_f64;

    let (a_el, b_el) = (5.0_f64, 4.0_f64);
    let c_el = (a_el * a_el - b_el * b_el).sqrt();
    let e_el = c_el / a_el;
    let x_el = a_el * u.cos();
    let y_el = b_el * u.sin();
    let pf1_el = (x_el + c_el).hypot(y_el);
    let pf2_el = (x_el - c_el).hypot(y_el);
    let pd2_el = ((a_el / e_el) - x_el).abs();

    let (a_hy, b_hy) = (2.0_f64, 5.0_f64.sqrt());
    let c_hy = a_hy.hypot(b_hy);
    let e_hy = c_hy / a_hy;
    let x_hy = a_hy * u.cosh();
    let y_hy = b_hy * u.sinh();
    let pf1_hy = (x_hy + c_hy).hypot(y_hy);
    let pf2_hy = (x_hy - c_hy).hypot(y_hy);
    let pd2_hy = (x_hy - (a_hy / e_hy)).abs();

    println!(
        "Ellipse (u=0.60): e={:.6}, xy=({:.6}, {:.6}), PF1+PF2={:.6}, PF2/PD2={:.6}",
        e_el, x_el, y_el, pf1_el + pf2_el, pf2_el / pd2_el
    );
    println!(
        "Hyperbola (u=0.60): e={:.6}, xy=({:.6}, {:.6}), |PF1-PF2|={:.6}, PF2/PD2={:.6}",
        e_hy, x_hy, y_hy, (pf1_hy - pf2_hy).abs(), pf2_hy / pd2_hy
    );
}`
};

export const CONIC_SECTIONS_EXPECTED_OUTPUT = [
  'Ellipse (u=0.60): e=0.600000, xy=(4.126678, 2.258570), PF1+PF2=10.000000, PF2/PD2=0.600000',
  'Hyperbola (u=0.60): e=1.500000, xy=(2.370930, 1.423601), |PF1-PF2|=4.000000, PF2/PD2=1.500000'
].join('\n');

