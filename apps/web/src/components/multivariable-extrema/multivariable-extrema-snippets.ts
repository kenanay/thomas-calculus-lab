export type MultivariableExtremaSnippetLang =
  | 'python'
  | 'typescript'
  | 'cpp'
  | 'rust';

export const MULTIVARIABLE_EXTREMA_GOLDEN_OUTPUT = `Cubic(1,1): z=-1.000000, D=27.000000, lmax=9.000000, lmin=3.000000, class=LOCAL_MIN
Cubic(0,0): z=0.000000, D=-9.000000, lmax=3.000000, lmin=-3.000000, class=SADDLE
DoubleWell(0,0): z=0.000000, D=-1.000000, lmax=1.000000, lmin=-1.000000, class=SADDLE`;

export const MULTIVARIABLE_EXTREMA_SNIPPETS: Record<
  MultivariableExtremaSnippetLang,
  string
> = {
  python: `# Kenan AY - Thomas' Calculus 13e §14.7 Extreme Values & Saddle Points
import math

def classify(fxx: float, fxy: float, fyy: float):
    d = fxx * fyy - fxy * fxy
    tr = fxx + fyy
    rad = math.hypot(fxx - fyy, 2.0 * fxy)
    lmax, lmin = 0.5 * (tr + rad), 0.5 * (tr - rad)
    if d > 1e-7:
        kind = "LOCAL_MIN" if fxx > 0 else "LOCAL_MAX"
    elif d < -1e-7:
        kind = "SADDLE"
    else:
        kind = "INCONCLUSIVE"
    return d, lmax, lmin, kind

def report(label: str, z: float, fxx: float, fxy: float, fyy: float):
    d, lmax, lmin, kind = classify(fxx, fxy, fyy)
    print(f"{label}: z={z:.6f}, D={d:.6f}, lmax={lmax:.6f}, lmin={lmin:.6f}, class={kind}")

if __name__ == "__main__":
    report("Cubic(1,1)", -1.0, 6.0, -3.0, 6.0)
    report("Cubic(0,0)", 0.0, 0.0, -3.0, 0.0)
    report("DoubleWell(0,0)", 0.0, -1.0, 0.0, 1.0)`,

  typescript: `// Kenan AY - Thomas' Calculus 13e §14.7 Extreme Values & Saddle Points
function classify(fxx: number, fxy: number, fyy: number) {
  const d = fxx * fyy - fxy * fxy;
  const tr = fxx + fyy;
  const rad = Math.hypot(fxx - fyy, 2 * fxy);
  const lmax = 0.5 * (tr + rad);
  const lmin = 0.5 * (tr - rad);
  const kind =
    d > 1e-7
      ? fxx > 0
        ? 'LOCAL_MIN'
        : 'LOCAL_MAX'
      : d < -1e-7
        ? 'SADDLE'
        : 'INCONCLUSIVE';
  return { d, lmax, lmin, kind };
}

function report(label: string, z: number, fxx: number, fxy: number, fyy: number) {
  const { d, lmax, lmin, kind } = classify(fxx, fxy, fyy);
  console.log(
    \`\${label}: z=\${z.toFixed(6)}, D=\${d.toFixed(6)}, lmax=\${lmax.toFixed(6)}, lmin=\${lmin.toFixed(6)}, class=\${kind}\`
  );
}

report('Cubic(1,1)', -1.0, 6.0, -3.0, 6.0);
report('Cubic(0,0)', 0.0, 0.0, -3.0, 0.0);
report('DoubleWell(0,0)', 0.0, -1.0, 0.0, 1.0);`,

  cpp: `// Kenan AY - Thomas' Calculus 13e §14.7 Extreme Values & Saddle Points
#include <cmath>
#include <iomanip>
#include <iostream>

void report(const char* label, double z, double fxx, double fxy, double fyy) {
  double d = fxx * fyy - fxy * fxy;
  double tr = fxx + fyy;
  double rad = std::hypot(fxx - fyy, 2.0 * fxy);
  double lmax = 0.5 * (tr + rad);
  double lmin = 0.5 * (tr - rad);
  const char* kind = (d > 1e-7)
                         ? (fxx > 0.0 ? "LOCAL_MIN" : "LOCAL_MAX")
                         : (d < -1e-7 ? "SADDLE" : "INCONCLUSIVE");
  std::cout << std::fixed << std::setprecision(6) << label << ": z=" << z
            << ", D=" << d << ", lmax=" << lmax << ", lmin=" << lmin
            << ", class=" << kind << "\\n";
}

int main() {
  report("Cubic(1,1)", -1.0, 6.0, -3.0, 6.0);
  report("Cubic(0,0)", 0.0, 0.0, -3.0, 0.0);
  report("DoubleWell(0,0)", 0.0, -1.0, 0.0, 1.0);
  return 0;
}`,

  rust: `// Kenan AY - Thomas' Calculus 13e §14.7 Extreme Values & Saddle Points
fn report(label: &str, z: f64, fxx: f64, fxy: f64, fyy: f64) {
    let d = fxx * fyy - fxy * fxy;
    let tr = fxx + fyy;
    let rad = (fxx - fyy).hypot(2.0 * fxy);
    let lmax = 0.5 * (tr + rad);
    let lmin = 0.5 * (tr - rad);
    let kind = if d > 1e-7 {
        if fxx > 0.0 { "LOCAL_MIN" } else { "LOCAL_MAX" }
    } else if d < -1e-7 {
        "SADDLE"
    } else {
        "INCONCLUSIVE"
    };
    println!("{label}: z={z:.6}, D={d:.6}, lmax={lmax:.6}, lmin={lmin:.6}, class={kind}");
}

fn main() {
    report("Cubic(1,1)", -1.0, 6.0, -3.0, 6.0);
    report("Cubic(0,0)", 0.0, 0.0, -3.0, 0.0);
    report("DoubleWell(0,0)", 0.0, -1.0, 0.0, 1.0);
}`
};
