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

export const FINITE_SUMS_SNIPPETS: Readonly<Record<SupportedLanguage, CodeSnippet>> = {
  python: {
    language: 'python',
    title: {
      tr: 'Python: Thomas 5.1 Sonlu Toplamlar (LRAM, RRAM, MRAM, Yamuk)',
      en: 'Python: Thomas 5.1 Finite Sums (LRAM, RRAM, MRAM, Trapezoid)',
    },
    explanation: {
      tr: 'f(x) = 1 - x² fonksiyonunun [0, 1] aralığında n = 4 dikdörtgenle LRAM (0.78125), RRAM (0.53125), MRAM (0.671875) ve Yamuk (0.65625) yaklaşımlarını hesaplar; R₄ < 2/3 < L₄ sıkıştırmasını doğrular.',
      en: 'Evaluates LRAM (0.78125), RRAM (0.53125), MRAM (0.671875), and Trapezoid (0.65625) for f(x) = 1 - x² on [0, 1] with n = 4, verifying the sandwich bounds R₄ < 2/3 < L₄.',
    },
    code: `def f(x: float) -> float:
    """Thomas 5.1 kanonik ters parabol: f(x) = 1 - x^2"""
    return 1.0 - x * x

def finite_sums(a: float, b: float, n: int):
    dx = (b - a) / n
    lram = sum(f(a + k * dx) * dx for k in range(n))
    rram = sum(f(a + (k + 1) * dx) * dx for k in range(n))
    mram = sum(f(a + (k + 0.5) * dx) * dx for k in range(n))
    trapezoid = (lram + rram) / 2.0
    exact = (b - (b**3)/3.0) - (a - (a**3)/3.0)
    return {
        "dx": dx,
        "lram": lram,
        "rram": rram,
        "mram": mram,
        "trapezoid": trapezoid,
        "exact": exact
    }

# Thomas 5.1 Altın Doğrulama: [0, 1], n = 4
res = finite_sums(0.0, 1.0, 4)
print(f"LRAM (Üst Toplam): {res['lram']:.5f}")      # 0.78125
print(f"RRAM (Alt Toplam): {res['rram']:.5f}")      # 0.53125
print(f"MRAM (Orta Nokta): {res['mram']:.5f}")      # 0.67188
print(f"Yamuk Kuralı:      {res['trapezoid']:.5f}") # 0.65625
print(f"Analitik Kesin:    {res['exact']:.5f}")     # 0.66667
assert res['rram'] < res['exact'] < res['lram'], "Sandwich özelliği doğrulanamadı!"`,
  },

  typescript: {
    language: 'typescript',
    title: {
      tr: 'TypeScript: Tip Güvenli Riemann ve Yamuk Toplamları',
      en: 'TypeScript: Type-Safe Riemann and Trapezoidal Sums',
    },
    explanation: {
      tr: 'Fonksiyonel dizi metotlarıyla alt aralıkları dilimleyip LRAM, RRAM, MRAM ve Yamuk alanlarını kesin tip güvencesiyle hesaplar.',
      en: 'Slices subintervals via functional array operations to calculate LRAM, RRAM, MRAM, and Trapezoidal sums with full static type safety.',
    },
    code: `export interface FiniteSumResult {
  readonly lram: number;
  readonly rram: number;
  readonly mram: number;
  readonly trapezoid: number;
  readonly exact: number;
}

export function f(x: number): number {
  return 1.0 - x * x;
}

export function calculateFiniteSums(a: number, b: number, n: number): FiniteSumResult {
  const dx = (b - a) / n;
  let lram = 0;
  let rram = 0;
  let mram = 0;

  for (let k = 0; k < n; k++) {
    const xLeft = a + k * dx;
    const xRight = a + (k + 1) * dx;
    const xMid = (xLeft + xRight) / 2;

    lram += f(xLeft) * dx;
    rram += f(xRight) * dx;
    mram += f(xMid) * dx;
  }

  const trapezoid = (lram + rram) / 2.0;
  const exact = (b - (b ** 3) / 3) - (a - (a ** 3) / 3);

  return { lram, rram, mram, trapezoid, exact };
}

// Altın durum testi: [0, 1], n = 4
const golden = calculateFiniteSums(0.0, 1.0, 4);
console.log(\`LRAM: \${golden.lram.toFixed(5)}\`);      // 0.78125
console.log(\`RRAM: \${golden.rram.toFixed(5)}\`);      // 0.53125
console.log(\`MRAM: \${golden.mram.toFixed(5)}\`);      // 0.67188
console.log(\`Yamuk: \${golden.trapezoid.toFixed(5)}\`); // 0.65625
console.log(\`Kesin: \${golden.exact.toFixed(5)}\`);     // 0.66667`,
  },

  cpp: {
    language: 'cpp',
    title: {
      tr: 'C++17: Yüksek Başarımlı SIMD Uyumlu Riemann İntegratörü',
      en: 'C++17: High-Performance Vectorized Riemann Integrator',
    },
    explanation: {
      tr: 'C++17 constexpr ve lineer döngü mimarisiyle derleyici optimizasyonuna uygun LRAM, RRAM, MRAM ve Yamuk toplamı hesaplayıcısı.',
      en: 'C++17 implementation optimized for compiler vectorization to compute LRAM, RRAM, MRAM, and Trapezoidal sums.',
    },
    code: `#include <iostream>
#include <iomanip>
#include <cassert>

constexpr double f(double x) {
    return 1.0 - x * x;
}

struct FiniteSumResult {
    double lram;
    double rram;
    double mram;
    double trapezoid;
    double exact;
};

FiniteSumResult compute_finite_sums(double a, double b, int n) {
    double dx = (b - a) / n;
    double lram = 0.0, rram = 0.0, mram = 0.0;

    for (int k = 0; k < n; ++k) {
        double x_left = a + k * dx;
        double x_right = a + (k + 1) * dx;
        double x_mid = (x_left + x_right) * 0.5;

        lram += f(x_left) * dx;
        rram += f(x_right) * dx;
        mram += f(x_mid) * dx;
    }

    double trapezoid = (lram + rram) * 0.5;
    double exact = (b - (b*b*b) / 3.0) - (a - (a*a*a) / 3.0);
    return { lram, rram, mram, trapezoid, exact };
}

int main() {
    auto res = compute_finite_sums(0.0, 1.0, 4);
    std::cout << std::fixed << std::setprecision(5);
    std::cout << "LRAM (Upper): " << res.lram << "\\n";      // 0.78125
    std::cout << "RRAM (Lower): " << res.rram << "\\n";      // 0.53125
    std::cout << "MRAM (Mid):   " << res.mram << "\\n";      // 0.67188
    std::cout << "Trapezoid:    " << res.trapezoid << "\\n"; // 0.65625
    std::cout << "Exact Area:   " << res.exact << "\\n";     // 0.66667
    assert(res.rram < res.exact && res.exact < res.lram);
    return 0;
}`,
  },

  rust: {
    language: 'rust',
    title: {
      tr: 'Rust: Sıfır Maliyetli İteratörlerle Riemann Yaklaşımı',
      en: 'Rust: Zero-Cost Iterator Riemann Sums',
    },
    explanation: {
      tr: 'Rust idiomatic iteratörleri ve fold/map desenleriyle bellek güvenli LRAM, RRAM, MRAM ve Yamuk toplamı.',
      en: 'Memory-safe LRAM, RRAM, MRAM, and Trapezoidal quadrature leveraging Rust zero-cost iterators.',
    },
    code: `fn f(x: f64) -> f64 {
    1.0 - x * x
}

pub struct FiniteSumResult {
    pub lram: f64,
    pub rram: f64,
    pub mram: f64,
    pub trapezoid: f64,
    pub exact: f64,
}

pub fn compute_finite_sums(a: f64, b: f64, n: usize) -> FiniteSumResult {
    let dx = (b - a) / (n as f64);

    let (lram, rram, mram) = (0..n).fold((0.0, 0.0, 0.0), |(l, r, m), k| {
        let x_left = a + (k as f64) * dx;
        let x_right = a + ((k + 1) as f64) * dx;
        let x_mid = (x_left + x_right) * 0.5;

        (l + f(x_left) * dx, r + f(x_right) * dx, m + f(x_mid) * dx)
    });

    let trapezoid = (lram + rram) * 0.5;
    let exact = (b - b.powi(3) / 3.0) - (a - a.powi(3) / 3.0);

    FiniteSumResult { lram, rram, mram, trapezoid, exact }
}

fn main() {
    let res = compute_finite_sums(0.0, 1.0, 4);
    println!("LRAM (Upper): {:.5}", res.lram);      // 0.78125
    println!("RRAM (Lower): {:.5}", res.rram);      // 0.53125
    println!("MRAM (Mid):   {:.5}", res.mram);      // 0.67188
    println!("Trapezoid:    {:.5}", res.trapezoid); // 0.65625
    println!("Exact Area:   {:.5}", res.exact);     // 0.66667
    assert!(res.rram < res.exact && res.exact < res.lram);
}`,
  },
};
