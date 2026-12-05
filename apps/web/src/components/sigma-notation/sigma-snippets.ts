export type SupportedLanguage = 'python' | 'typescript' | 'cpp' | 'rust';

export interface CodeSnippet {
  readonly language: SupportedLanguage;
  readonly title: {
    readonly tr: string;
    readonly en: string;
  };
  readonly explanation: {
    readonly tr: string;
    readonly en: string;
  };
  readonly code: string;
}

export const SIGMA_SNIPPETS: Readonly<Record<SupportedLanguage, CodeSnippet>> = {
  python: {
    language: 'python',
    title: {
      tr: 'Python: Thomas 5.2 Sigma Toplamları ve Riemann Limiti',
      en: 'Python: Thomas 5.2 Sigma Sums and Riemann Limit',
    },
    explanation: {
      tr: 'Kareler toplamı kapalı formülü n(n+1)(2n+1)/6 ile f(x)=x² eğrisinin [0, 1] aralığında R_n = 1/3 + 1/(2n) + 1/(6n²) rasyonel formunu ve n -> ∞ limitini hesaplar.',
      en: 'Evaluates the sum of squares closed form n(n+1)(2n+1)/6 for f(x)=x² on [0, 1], verifying R_n = 1/3 + 1/(2n) + 1/(6n²) and its limit 1/3 as n -> inf.',
    },
    code: `def sum_of_squares(n: int) -> int:
    """∑_{k=1}^n k^2 = n(n+1)(2n+1)/6"""
    return n * (n + 1) * (2 * n + 1) // 6

def riemann_parabola_closed(n: int) -> float:
    """R_n = (1/n^3) * ∑ k^2 = 1/3 + 1/(2n) + 1/(6n^2)"""
    return 1.0 / 3.0 + 1.0 / (2.0 * n) + 1.0 / (6.0 * n * n)

def riemann_parabola_iterative(n: int) -> float:
    """Doğrudan dikdörtgen toplamı: dx * ∑ (k*dx)^2"""
    dx = 1.0 / n
    return sum(((k * dx) ** 2) * dx for k in range(1, n + 1))

# Thomas 5.2 Kanonik Altın Durum: n = 10
n = 10
sq_sum = sum_of_squares(n)
r_closed = riemann_parabola_closed(n)
r_iter = riemann_parabola_iterative(n)

print(f"∑ k^2 (n={n}):      {sq_sum}")           # 385
print(f"R_n (Kapalı Form): {r_closed:.5f}")      # 0.38500
print(f"R_n (Döngü):       {r_iter:.5f}")        # 0.38500
print(f"Limit (n -> ∞):    {1.0/3.0:.5f}")       # 0.33333

# Doğrulama: Kapalı formül ile iteratif toplam özdeştir
assert abs(r_closed - r_iter) < 1e-9
# n = 10000 durumunda analitik integrale yakınsama
r_large = riemann_parabola_closed(10000)
assert abs(r_large - 1.0/3.0) < 1e-4`,
  },

  typescript: {
    language: 'typescript',
    title: {
      tr: 'TypeScript: Tip Güvenli Sigma Kapalı Formülü ve Limit',
      en: 'TypeScript: Type-Safe Sigma Closed Forms & Limit',
    },
    explanation: {
      tr: 'Tip güvenli fonksiyonlarla kareler toplamını ve rasyonel R_n = 1/3 + 1/(2n) + 1/(6n²) yakınsamasını hesaplar.',
      en: 'Type-safe functional evaluation of the sum of squares and rational R_n = 1/3 + 1/(2n) + 1/(6n²) convergence.',
    },
    code: `export interface RiemannLimitResult {
  readonly n: number;
  readonly sumOfSquares: number;
  readonly rnClosed: number;
  readonly rnIterative: number;
  readonly exactLimit: number;
}

export function sumOfSquares(n: number): number {
  return (n * (n + 1) * (2 * n + 1)) / 6;
}

export function riemannParabolaClosed(n: number): number {
  return 1.0 / 3.0 + 1.0 / (2.0 * n) + 1.0 / (6.0 * n * n);
}

export function riemannParabolaIterative(n: number): number {
  const dx = 1.0 / n;
  let total = 0;
  for (let k = 1; k <= n; k++) {
    const x = k * dx;
    total += x * x * dx;
  }
  return total;
}

export function evaluateThomasModel(n: number): RiemannLimitResult {
  const sq = sumOfSquares(n);
  const rnClosed = riemannParabolaClosed(n);
  const rnIterative = riemannParabolaIterative(n);
  return {
    n,
    sumOfSquares: sq,
    rnClosed,
    rnIterative,
    exactLimit: 1.0 / 3.0,
  };
}

// Altın durum: n = 10
const res = evaluateThomasModel(10);
console.log(\`∑ k^2: \${res.sumOfSquares}\`); // 385
console.log(\`R_10: \${res.rnClosed.toFixed(5)}\`); // 0.38500`,
  },

  cpp: {
    language: 'cpp',
    title: {
      tr: 'C++17: Derleme Zamanı Constexpr Sigma Hesaplayıcısı',
      en: 'C++17: Compile-Time Constexpr Sigma Evaluator',
    },
    explanation: {
      tr: 'C++17 constexpr kapalı form fonksiyonları ve SIMD döngü optimizasyonu ile R_n ve n -> ∞ limitini doğrular.',
      en: 'C++17 constexpr closed-form functions and SIMD loop optimizations verifying R_n and its n -> inf limit.',
    },
    code: `#include <iostream>
#include <iomanip>
#include <cmath>
#include <cassert>

constexpr long long sum_of_squares(long long n) {
    return (n * (n + 1) * (2 * n + 1)) / 6;
}

constexpr double riemann_parabola_closed(long long n) {
    double nd = static_cast<double>(n);
    return 1.0 / 3.0 + 1.0 / (2.0 * nd) + 1.0 / (6.0 * nd * nd);
}

double riemann_parabola_iterative(long long n) {
    double dx = 1.0 / static_cast<double>(n);
    double sum = 0.0;
    for (long long k = 1; k <= n; ++k) {
        double x = static_cast<double>(k) * dx;
        sum += x * x * dx;
    }
    return sum;
}

int main() {
    long long n = 10;
    long long sq = sum_of_squares(n);
    double r_closed = riemann_parabola_closed(n);
    double r_iter = riemann_parabola_iterative(n);

    std::cout << std::fixed << std::setprecision(5);
    std::cout << "Sum of Squares (n=10): " << sq << "\\n";          // 385
    std::cout << "R_10 (Closed Form):     " << r_closed << "\\n";    // 0.38500
    std::cout << "R_10 (Iterative):       " << r_iter << "\\n";      // 0.38500
    std::cout << "Exact Limit (n->inf):   " << (1.0 / 3.0) << "\\n"; // 0.33333

    assert(std::abs(r_closed - r_iter) < 1e-9);
    assert(std::abs(riemann_parabola_closed(10000) - (1.0 / 3.0)) < 1e-4);
    return 0;
}`,
  },

  rust: {
    language: 'rust',
    title: {
      tr: 'Rust: Sıfır Maliyetli İteratörlerle Sigma İndirgemesi',
      en: 'Rust: Zero-Cost Iterator Sigma Reduction',
    },
    explanation: {
      tr: 'Rust tamsayı aritmetiği, fold iteratörleri ve rasyonel limit açılımıyla R_n ve analitik 1/3 değerini doğrular.',
      en: 'Memory-safe Rust integer algebra, fold iterators, and rational limit expansion verifying R_n and exact 1/3.',
    },
    code: `pub fn sum_of_squares(n: u64) -> u64 {
    (n * (n + 1) * (2 * n + 1)) / 6
}

pub fn riemann_parabola_closed(n: u64) -> f64 {
    let nd = n as f64;
    1.0 / 3.0 + 1.0 / (2.0 * nd) + 1.0 / (6.0 * nd * nd)
}

pub fn riemann_parabola_iterative(n: u64) -> f64 {
    let dx = 1.0 / (n as f64);
    (1..=n).map(|k| {
        let x = (k as f64) * dx;
        x * x * dx
    }).sum()
}

fn main() {
    let n = 10u64;
    let sq = sum_of_squares(n);
    let r_closed = riemann_parabola_closed(n);
    let r_iter = riemann_parabola_iterative(n);

    println!("Sum of Squares: {:.5}", sq);          // 385
    println!("R_10 (Closed):  {:.5}", r_closed);    // 0.38500
    println!("R_10 (Iter):    {:.5}", r_iter);      // 0.38500
    println!("Limit:          {:.5}", 1.0 / 3.0);   // 0.33333

    assert!((r_closed - r_iter).abs() < 1e-9);
    assert!((riemann_parabola_closed(10000) - 1.0 / 3.0).abs() < 1e-4);
}`,
  },
};
