/**
 * Code snippets for Inverse Functions and Logarithms Derivatives - Thomas' Calculus 13e Section 3.8
 * Python, TypeScript, C++, Rust examples.
 * All examples evaluate the cubic function f(x) = x^3 and its inverse f^-1(y) = y^(1/3)
 * at the golden point (Thomas Ex. 1, p. 178):
 *   a = 2.0, b = f(2) = 8.0
 *   f'(2) = 3 * 2^2 = 12.0
 *   (f^-1)'(8) = 1 / f'(2) = 1 / 12 = 0.08333333333333333
 *   Product of slopes: 12.0 * (1/12) = 1.0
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
    tr: 'Python: Ters Fonksiyon Türevi ve Karşılıklı Eğimler (x³ ve x¹/³)',
    en: 'Python: Derivative of Inverse Function & Reciprocal Slopes (x³ and x¹/³)',
  },
  code: `def evaluate_inverse_derivative(a: float):
    # f(x) = x^3
    b = a ** 3
    # f'(x) = 3x^2
    df_da = 3.0 * (a ** 2)
    
    if abs(df_da) < 1e-12:
        raise ValueError("f'(a) sıfır olamaz (yatay teğet, tersi düşey teğettir)")

    # Teorem 1 (Thomas s. 178): (f^-1)'(b) = 1 / f'(a)
    dfinv_db = 1.0 / df_da
    
    # Karşılıklı eğimler çarpımı: m * (1/m) = 1
    slope_product = df_da * dfinv_db
    
    # Teğet denklemleri: y - y0 = m(x - x0) -> y = m*x + c
    tangent_f_c = b - df_da * a
    tangent_finv_c = a - dfinv_db * b

    return {
        "a": a,
        "b": b,
        "df_da": df_da,
        "dfinv_db": dfinv_db,
        "slope_product": slope_product,
        "tangent_f": f"y = {df_da:.2f}x + {tangent_f_c:.2f}",
        "tangent_finv": f"y = {dfinv_db:.4f}x + {tangent_finv_c:.4f}",
    }

# Thomas Örnek 1 altın noktası: a = 2.0 -> b = 8.0
res = evaluate_inverse_derivative(2.0)
print(f"Orijinal Nokta: ({res['a']:.2f}, {res['b']:.2f}) -> f'(a) = {res['df_da']:.4f}")
print(f"Ters Nokta:     ({res['b']:.2f}, {res['a']:.2f}) -> (f^-1)'(b) = {res['dfinv_db']:.6f}")
print(f"Eğimler Çarpımı: {res['slope_product']:.1f}")
`,
  explanation: {
    tr: "Python örneği, Thomas s. 178'deki Teorem 1'i doğrudan uygular. f(2)=8 noktasındaki teğet eğimi 12.0 iken, y=x simetriğinde ters fonksiyonun eğimi 1/12 = 0.083333'tür.",
    en: "The Python example implements Theorem 1 from Thomas p. 178. While the tangent slope at f(2)=8 is 12.0, reflection across y=x gives the inverse slope 1/12 = 0.083333.",
  },
};

const typescriptSnippet: CodeSnippet = {
  language: 'typescript',
  title: {
    tr: 'TypeScript: Tip Güvenli Ters Fonksiyon ve Logaritma Türevi',
    en: 'TypeScript: Type-Safe Inverse Function & Logarithmic Derivative',
  },
  code: `export interface InverseDerivativeEval {
  readonly a: number;
  readonly b: number;
  readonly dfda: number;
  readonly dfinvDb: number;
  readonly slopeProduct: number;
  readonly tangentF: string;
  readonly tangentFinv: string;
}

export function evaluateInverseCubic(a: number): InverseDerivativeEval {
  const b = Math.pow(a, 3);
  const dfda = 3 * Math.pow(a, 2);

  if (Math.abs(dfda) < 1e-12) {
    throw new Error("f'(a) is zero; inverse has a vertical tangent.");
  }

  // Thomas 13e Theorem 1: (f^-1)'(b) = 1 / f'(a)
  const dfinvDb = 1 / dfda;
  const slopeProduct = dfda * dfinvDb;

  const fIntercept = b - dfda * a;
  const invIntercept = a - dfinvDb * b;

  return {
    a,
    b,
    dfda,
    dfinvDb,
    slopeProduct,
    tangentF: \`y = \${dfda.toFixed(2)}x + \${fIntercept.toFixed(2)}\`,
    tangentFinv: \`y = \${dfinvDb.toFixed(4)}x + \${invIntercept.toFixed(4)}\`,
  };
}

// Golden test point: a = 2.0
const res = evaluateInverseCubic(2.0);
console.log(\`f'(\${res.a}) = \${res.dfda}, (f^-1)'(\${res.b}) = \${res.dfinvDb.toFixed(6)}\`);
console.log(\`Product = \${res.slopeProduct}\`);
`,
  explanation: {
    tr: 'TypeScript motoru, saf fonksiyon ve salt okunur arayüz ile karşılıklı eğim çarpanını 1.0 olarak hesaplar ve teğet doğrularını çıkarır.',
    en: 'The TypeScript engine uses pure functions and readonly interfaces to verify the reciprocal slope product 1.0 and construct tangent lines.',
  },
};

const cppSnippet: CodeSnippet = {
  language: 'cpp',
  title: {
    tr: 'C++20: Modern Standartla Ters Fonksiyon Türetimi',
    en: 'C++20: Modern Standard Inverse Function Differentiation',
  },
  code: `#include <iostream>
#include <iomanip>
#include <cmath>
#include <stdexcept>

struct InverseResult {
    double a;
    double b;
    double df_da;
    double dfinv_db;
    double product;
};

InverseResult evaluate_inverse_cubic(double a) {
    double b = a * a * a;
    double df_da = 3.0 * a * a;

    if (std::abs(df_da) < 1e-12) {
        throw std::invalid_argument("Derivative is zero; vertical inverse tangent.");
    }

    double dfinv_db = 1.0 / df_da;
    double product = df_da * dfinv_db;

    return { a, b, df_da, dfinv_db, product };
}

int main() {
    InverseResult res = evaluate_inverse_cubic(2.0);

    std::cout << std::fixed << std::setprecision(6);
    std::cout << "Point on f: (" << res.a << ", " << res.b << ") -> f' = " << res.df_da << "\\n";
    std::cout << "Point on f^-1: (" << res.b << ", " << res.a << ") -> (f^-1)' = " << res.dfinv_db << "\\n";
    std::cout << "Slope Product: " << res.product << "\\n";

    return 0;
}
`,
  explanation: {
    tr: 'C++20 derlenebilir kodu, IEEE 754 çift duyarlıklı sayılarla a=2, b=8 için 12.0 ve 1/12 eğimlerini sıfır kayıpla eşler.',
    en: 'Compilable C++20 code mapping 12.0 and 1/12 slopes with zero loss for a=2, b=8 using IEEE 754 double precision.',
  },
};

const rustSnippet: CodeSnippet = {
  language: 'rust',
  title: {
    tr: 'Rust: Sıfır Maliyetli Soyutlama ile Ters Türev ve Logaritma',
    en: 'Rust: Zero-Cost Abstraction for Inverse Derivative & Logarithm',
  },
  code: `#[derive(Debug)]
pub struct InverseResult {
    pub a: f64,
    pub b: f64,
    pub df_da: f64,
    pub dfinv_db: f64,
    pub product: f64,
}

pub fn evaluate_inverse_cubic(a: f64) -> Result<InverseResult, &'static str> {
    let b = a.powi(3);
    let df_da = 3.0 * a.powi(2);

    if df_da.abs() < 1e-12 {
        return Err("Derivative at a is zero; inverse has vertical slope.");
    }

    let dfinv_db = 1.0 / df_da;
    let product = df_da * dfinv_db;

    Ok(InverseResult {
        a,
        b,
        df_da,
        dfinv_db,
        product,
    })
}

fn main() {
    match evaluate_inverse_cubic(2.0) {
        Ok(res) => {
            println!("f(2.0) = {}, f'(2.0) = {:.4}", res.b, res.df_da);
            println!("(f^-1)'(8.0) = {:.6}", res.dfinv_db);
            println!("Product = {:.1}", res.product);
        }
        Err(err) => eprintln!("Error: {}", err),
    }
}
`,
  explanation: {
    tr: "Rust implementasyonu `Result<T, E>` güvenliğiyle sıfıra bölmeyi denetler; Teorem 1 sonucunu deterministik olarak üretir.",
    en: 'Rust implementation enforces safe division via `Result<T, E>` and deterministically yields Theorem 1 output.',
  },
};

export const INVERSE_SNIPPETS: Record<CodeLanguage, CodeSnippet> = {
  python: pythonSnippet,
  typescript: typescriptSnippet,
  cpp: cppSnippet,
  rust: rustSnippet,
};
