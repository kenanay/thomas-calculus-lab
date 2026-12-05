/**
 * Polyglot code snippets for Extreme Values of Functions - Thomas' Calculus 13e Section 4.1
 * Python, TypeScript, C++, Rust examples.
 * All examples evaluate canonical golden cases using Thomas 3-step procedure:
 *   1. Cubic Polynomial f(x) = x^3 - 3x^2 + 1 on [-0.5, 4.0]:
 *      Critical points: f'(x) = 3x^2 - 6x = 0 => x = 0, x = 2
 *      Candidates:
 *        x = -0.5 -> f(x) = 0.125
 *        x = 0.0  -> f(x) = 1.0 (local max)
 *        x = 2.0  -> f(x) = -3.0 (absolute min)
 *        x = 4.0  -> f(x) = 17.0 (absolute max)
 *      Absolute Min: -3.0 at x = 2.0
 *      Absolute Max: 17.0 at x = 4.0
 *   2. Cusp Function f(x) = x^(2/3) on [-1.0, 8.0]:
 *      Critical point: f'(x) undefined at x = 0 (cusp)
 *      Absolute Min: 0.0 at x = 0.0
 *      Absolute Max: 4.0 at x = 8.0
 */

export type CodeLanguage = 'python' | 'typescript' | 'cpp' | 'rust';

export type CodeSnippet = Readonly<{
  language: CodeLanguage;
  title: { readonly tr: string; readonly en: string };
  code: string;
  explanation: { readonly tr: string; readonly en: string };
}>;

const pythonSnippet: CodeSnippet = {
  language: 'python',
  title: {
    tr: 'Python: Thomas 3-Adım Ekstremum Algoritması',
    en: 'Python: Thomas 3-Step Extreme Value Algorithm',
  },
  code: `def find_cubic_extrema(a: float = -0.5, b: float = 4.0):
    if a >= b:
        raise ValueError("a must be less than b")

    # Step 1: Interior critical points where f'(x) = 3x^2 - 6x = 0 => x=0, x=2
    criticals = [x for x in [0.0, 2.0] if a < x < b]

    # Step 2: Evaluate f(x) at endpoints and critical points
    def f(x: float) -> float:
        return x**3 - 3 * (x**2) + 1.0

    candidates = []
    candidates.append({"x": a, "y": f(a), "type": "left_endpoint"})
    for c in criticals:
        candidates.append({"x": c, "y": f(c), "type": "critical_point"})
    candidates.append({"x": b, "y": f(b), "type": "right_endpoint"})

    # Step 3: Global max and min
    abs_min = min(candidates, key=lambda c: c["y"])
    abs_max = max(candidates, key=lambda c: c["y"])

    return {"candidates": candidates, "abs_min": abs_min, "abs_max": abs_max}

def find_cusp_extrema(a: float = -1.0, b: float = 8.0):
    # f(x) = x^(2/3), f'(0) does not exist (cusp)
    def f(x: float) -> float:
        return (x**2) ** (1.0 / 3.0)

    criticals = [0.0] if a < 0.0 < b else []
    points = [a] + criticals + [b]
    evaluated = [{"x": x, "y": f(x)} for x in points]
    return {
        "abs_min": min(evaluated, key=lambda p: p["y"]),
        "abs_max": max(evaluated, key=lambda p: p["y"])
    }

# Altın durum testleri:
cubic = find_cubic_extrema(-0.5, 4.0)
print(f"Cubic f(x) on [-0.5, 4.0]:")
for c in cubic["candidates"]:
    print(f"  x = {c['x']:5.2f} -> f(x) = {c['y']:6.3f} ({c['type']})")
print(f"Abs Min: {cubic['abs_min']['y']} at x={cubic['abs_min']['x']}")
print(f"Abs Max: {cubic['abs_max']['y']} at x={cubic['abs_max']['x']}")

cusp = find_cusp_extrema(-1.0, 8.0)
print(f"\\nCusp f(x)=x^(2/3) on [-1.0, 8.0]:")
print(f"Abs Min: {cusp['abs_min']['y']:.1f} at x={cusp['abs_min']['x']:.1f}")
print(f"Abs Max: {cusp['abs_max']['y']:.1f} at x={cusp['abs_max']['x']:.1f}")
`,
  explanation: {
    tr: 'Thomas 3-adım prosedürünü kübik polinom ve sivri uçlu x^(2/3) fonksiyonu üzerinde uç noktalar ve f\'(x)=0 / tanımsız noktalarıyla hesaplar.',
    en: 'Executes the Thomas 3-step procedure on the cubic polynomial and x^(2/3) cusp function across endpoints and critical points.',
  },
};

const typescriptSnippet: CodeSnippet = {
  language: 'typescript',
  title: {
    tr: 'TypeScript: Tip Güvenli Ekstremum Değer Analizcisi',
    en: 'TypeScript: Type-Safe Extreme Value Analyzer',
  },
  code: `export interface Candidate {
  readonly x: number;
  readonly y: number;
  readonly type: 'endpoint' | 'critical';
}

export interface ExtremaResult {
  readonly candidates: readonly Candidate[];
  readonly absoluteMin: Candidate;
  readonly absoluteMax: Candidate;
}

export function findCubicExtrema(a = -0.5, b = 4.0): ExtremaResult {
  if (a >= b) throw new Error('a must be less than b');

  const f = (x: number): number => x * x * x - 3 * x * x + 1;
  const criticals = [0, 2].filter((c) => a < c && c < b);

  const candidates: Candidate[] = [
    { x: a, y: f(a), type: 'endpoint' },
    ...criticals.map((c) => ({ x: c, y: f(c), type: 'critical' as const })),
    { x: b, y: f(b), type: 'endpoint' }
  ];

  let absoluteMin = candidates[0]!;
  let absoluteMax = candidates[0]!;

  for (const item of candidates) {
    if (item.y < absoluteMin.y) absoluteMin = item;
    if (item.y > absoluteMax.y) absoluteMax = item;
  }

  return { candidates, absoluteMin, absoluteMax };
}

export function findCuspExtrema(a = -1.0, b = 8.0): { min: number; max: number } {
  const f = (x: number): number => Math.cbrt(x * x);
  const xs = [a, ...(a < 0 && 0 < b ? [0] : []), b];
  const ys = xs.map(f);
  return { min: Math.min(...ys), max: Math.max(...ys) };
}

// Altın test çıktısı
const res = findCubicExtrema(-0.5, 4.0);
console.log(\`Abs Min: \${res.absoluteMin.y} at x=\${res.absoluteMin.x}\`);
console.log(\`Abs Max: \${res.absoluteMax.y} at x=\${res.absoluteMax.x}\`);
`,
  explanation: {
    tr: 'Değişmez (readonly) aday listesiyle mutlak minimum ve maksimumu tip güvenli biçimde filtreleyip karşılaştırır.',
    en: 'Type-safely filters and compares candidates to identify global extrema using immutable structures.',
  },
};

const cppSnippet: CodeSnippet = {
  language: 'cpp',
  title: {
    tr: 'C++17: Sıfır Maliyetli Ekstremum Arama Döngüsü',
    en: 'C++17: Zero-Cost Extrema Search Loop',
  },
  code: `#include <iostream>
#include <vector>
#include <cmath>
#include <algorithm>
#include <stdexcept>

struct Candidate {
    double x;
    double y;
    const char* type;
};

struct ExtremaResult {
    std::vector<Candidate> candidates;
    Candidate absMin;
    Candidate absMax;
};

ExtremaResult findCubicExtrema(double a = -0.5, double b = 4.0) {
    if (a >= b) throw std::invalid_argument("a must be less than b");

    auto f = [](double x) { return x * x * x - 3.0 * x * x + 1.0; };

    std::vector<Candidate> candidates;
    candidates.push_back({a, f(a), "endpoint"});

    if (a < 0.0 && 0.0 < b) candidates.push_back({0.0, f(0.0), "critical"});
    if (a < 2.0 && 2.0 < b) candidates.push_back({2.0, f(2.0), "critical"});

    candidates.push_back({b, f(b), "endpoint"});

    Candidate absMin = candidates[0];
    Candidate absMax = candidates[0];

    for (const auto& c : candidates) {
        if (c.y < absMin.y) absMin = c;
        if (c.y > absMax.y) absMax = c;
    }

    return {candidates, absMin, absMax};
}

int main() {
    auto res = findCubicExtrema(-0.5, 4.0);
    std::cout << "Cubic on [-0.5, 4.0]:\\n";
    for (const auto& c : res.candidates) {
        std::cout << "  x = " << c.x << " -> y = " << c.y << " (" << c.type << ")\\n";
    }
    std::cout << "Abs Min: " << res.absMin.y << " at x=" << res.absMin.x << "\\n";
    std::cout << "Abs Max: " << res.absMax.y << " at x=" << res.absMax.x << "\\n";
    return 0;
}
`,
  explanation: {
    tr: 'Modern C++ lambda ve std::vector kullanarak Thomas 3-adım prosedürünü minimum bellek tahsisiyle çalıştırır.',
    en: 'Runs the Thomas 3-step procedure using modern C++ lambdas and std::vector with minimal overhead.',
  },
};

const rustSnippet: CodeSnippet = {
  language: 'rust',
  title: {
    tr: 'Rust: Hata Güvenlikli Ekstremum Değer Bulucu',
    en: 'Rust: Memory-Safe Extreme Value Solver',
  },
  code: `#[derive(Debug, Clone)]
pub struct Candidate {
    pub x: f64,
    pub y: f64,
    pub point_type: &'static str,
}

#[derive(Debug)]
pub struct ExtremaResult {
    pub candidates: Vec<Candidate>,
    pub abs_min: Candidate,
    pub abs_max: Candidate,
}

pub fn find_cubic_extrema(a: f64, b: f64) -> Result<ExtremaResult, &'static str> {
    if a >= b {
        return Err("a must be less than b");
    }

    let f = |x: f64| x.powi(3) - 3.0 * x.powi(2) + 1.0;

    let mut candidates = Vec::new();
    candidates.push(Candidate { x: a, y: f(a), point_type: "endpoint" });

    if a < 0.0 && 0.0 < b {
        candidates.push(Candidate { x: 0.0, y: f(0.0), point_type: "critical" });
    }
    if a < 2.0 && 2.0 < b {
        candidates.push(Candidate { x: 2.0, y: f(2.0), point_type: "critical" });
    }

    candidates.push(Candidate { x: b, y: f(b), point_type: "endpoint" });

    let abs_min = candidates.iter().min_by(|p1, p2| p1.y.partial_cmp(&p2.y).unwrap()).unwrap().clone();
    let abs_max = candidates.iter().max_by(|p1, p2| p1.y.partial_cmp(&p2.y).unwrap()).unwrap().clone();

    Ok(ExtremaResult { candidates, abs_min, abs_max })
}

fn main() {
    let res = find_cubic_extrema(-0.5, 4.0).expect("Hesaplama basarili");
    println!("Cubic on [-0.5, 4.0]:");
    for c in &res.candidates {
        println!("  x = {:5.2} -> y = {:6.3} ({})", c.x, c.y, c.point_type);
    }
    println!("Abs Min: {} at x={}", res.abs_min.y, res.abs_min.x);
    println!("Abs Max: {} at x={}", res.abs_max.y, res.abs_max.x);
}
`,
  explanation: {
    tr: 'Rust Result sarmalayıcısı ve iterator min_by/max_by ile kesin ve bellek güvenli ekstremum çözümlemesi yapar.',
    en: 'Memory-safe extremum solving using Rust Result handling and iterator min_by / max_by.',
  },
};

export const EXTREME_VALUES_SNIPPETS: readonly CodeSnippet[] = [
  pythonSnippet,
  typescriptSnippet,
  cppSnippet,
  rustSnippet,
];

export function getExtremeValuesSnippet(language: CodeLanguage): CodeSnippet {
  const snippet = EXTREME_VALUES_SNIPPETS.find((s) => s.language === language);
  if (!snippet) throw new Error(`Unknown language snippet: ${language}`);
  return snippet;
}
