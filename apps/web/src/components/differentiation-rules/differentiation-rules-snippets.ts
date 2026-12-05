/**
 * Code snippets for Differentiation Rules - Thomas 3.3
 * Python, TypeScript, C++, Rust examples
 */

export type CodeLanguage = 'python' | 'typescript' | 'cpp' | 'rust';

export type CodeSnippet = Readonly<{
  language: CodeLanguage;
  title: { tr: string; en: string };
  code: string;
  explanation: { tr: string; en: string };
}>;

/**
 * Python example using power rule
 */
const pythonSnippet: CodeSnippet = {
  language: 'python',
  title: {
    tr: 'Python: Kuvvet Kuralı ile Polinom Türevi',
    en: 'Python: Polynomial Derivative with Power Rule',
  },
  code: `# Polinom türevi hesaplama
def differentiate_polynomial(coefficients, exponents):
    """
    Kuvvet kuralını kullanarak polinom türevi.
    Power rule: d/dx[x^n] = n*x^(n-1)
    
    Args:
        coefficients: Katsayılar listesi [3, 5, 2]
        exponents: Üsler listesi [2, 1, 0]
    
    Returns:
        Türev polinomunun (katsayı, üs) listesi
    """
    derivative = []
    
    for coef, exp in zip(coefficients, exponents):
        if exp == 0:
            # Sabit terimin türevi 0
            continue
        else:
            # Kuvvet kuralı: n * c * x^(n-1)
            new_coef = exp * coef
            new_exp = exp - 1
            derivative.append((new_coef, new_exp))
    
    return derivative

# Örnek: f(x) = 3x² + 5x + 2
coeffs = [3, 5, 2]
exps = [2, 1, 0]

result = differentiate_polynomial(coeffs, exps)
print("f'(x) katsayıları ve üsleri:", result)
# Çıktı: [(6, 1), (5, 0)]
# Yani: f'(x) = 6x + 5`,
  explanation: {
    tr: 'Python ile kuvvet kuralını uygulayarak polinom türevi hesaplıyoruz. Üs 0 ise terim sabit, türevi sıfır. Diğer terimler için üssü katsayıya çarpıp üssü 1 azaltıyoruz.',
    en: 'Using Python to compute polynomial derivatives with the power rule. If exponent is 0, the term is constant and derivative is zero. For other terms, multiply by exponent and reduce exponent by 1.',
  },
};

/**
 * TypeScript example with type safety
 */
const typescriptSnippet: CodeSnippet = {
  language: 'typescript',
  title: {
    tr: 'TypeScript: Tip Güvenli Türev Hesaplama',
    en: 'TypeScript: Type-Safe Derivative Computation',
  },
  code: `// Polinom terimi için tip tanımı
type PolynomialTerm = {
  coefficient: number;
  exponent: number;
};

// Kuvvet kuralını uygula
function applyPowerRule(term: PolynomialTerm): PolynomialTerm | null {
  if (term.exponent === 0) {
    // Sabit terim, türevi 0
    return null;
  }
  
  return {
    coefficient: term.exponent * term.coefficient,
    exponent: term.exponent - 1,
  };
}

// Polinom türevi
function differentiatePolynomial(terms: PolynomialTerm[]): PolynomialTerm[] {
  return terms
    .map(applyPowerRule)
    .filter((term): term is PolynomialTerm => term !== null);
}

// Örnek: f(x) = 3x² + 5x + 2
const polynomial: PolynomialTerm[] = [
  { coefficient: 3, exponent: 2 },
  { coefficient: 5, exponent: 1 },
  { coefficient: 2, exponent: 0 },
];

const derivative = differentiatePolynomial(polynomial);
console.log("f'(x) =", derivative);
// Çıktı: [{ coefficient: 6, exponent: 1 }, { coefficient: 5, exponent: 0 }]
// Yani: f'(x) = 6x + 5`,
  explanation: {
    tr: 'TypeScript ile tip güvenliği sağlayarak türev hesaplıyoruz. Fonksiyonel programlama stili ile map/filter kullanarak her terime kuvvet kuralını uyguluyoruz.',
    en: 'Computing derivatives in TypeScript with type safety. Using functional programming style with map/filter to apply power rule to each term.',
  },
};

/**
 * C++ example with templates
 */
const cppSnippet: CodeSnippet = {
  language: 'cpp',
  title: {
    tr: 'C++: Template ile Polinom Türevi',
    en: 'C++: Polynomial Derivative with Templates',
  },
  code: `#include <iostream>
#include <vector>
#include <utility>

// Polinom terimi: (katsayı, üs)
using Term = std::pair<double, int>;

// Kuvvet kuralı ile türev
std::vector<Term> differentiate_polynomial(const std::vector<Term>& poly) {
    std::vector<Term> derivative;
    
    for (const auto& [coef, exp] : poly) {
        if (exp == 0) {
            // Sabit terim, atla
            continue;
        }
        
        // Kuvvet kuralı: d/dx[c*x^n] = n*c*x^(n-1)
        double new_coef = exp * coef;
        int new_exp = exp - 1;
        derivative.push_back({new_coef, new_exp});
    }
    
    return derivative;
}

int main() {
    // f(x) = 3x² + 5x + 2
    std::vector<Term> polynomial = {
        {3.0, 2},  // 3x²
        {5.0, 1},  // 5x
        {2.0, 0}   // 2
    };
    
    auto derivative = differentiate_polynomial(polynomial);
    
    std::cout << "f'(x) = ";
    for (size_t i = 0; i < derivative.size(); ++i) {
        if (i > 0) std::cout << " + ";
        std::cout << derivative[i].first << "x^" << derivative[i].second;
    }
    std::cout << std::endl;
    // Çıktı: f'(x) = 6x^1 + 5x^0
    // Yani: f'(x) = 6x + 5
    
    return 0;
}`,
  explanation: {
    tr: 'C++ ile STL kullanarak polinom türevi hesaplıyoruz. std::pair ile terimleri temsil edip, structured binding ile modern C++ özellikleri kullanıyoruz.',
    en: 'Computing polynomial derivatives in C++ using STL. Using std::pair to represent terms and structured binding for modern C++ features.',
  },
};

/**
 * Rust example with ownership
 */
const rustSnippet: CodeSnippet = {
  language: 'rust',
  title: {
    tr: 'Rust: Güvenli Bellek ile Türev',
    en: 'Rust: Derivative with Memory Safety',
  },
  code: `// Polinom terimi
#[derive(Debug, Clone)]
struct Term {
    coefficient: f64,
    exponent: i32,
}

// Kuvvet kuralı
fn apply_power_rule(term: &Term) -> Option<Term> {
    if term.exponent == 0 {
        // Sabit terim, türevi yok
        None
    } else {
        // d/dx[c*x^n] = n*c*x^(n-1)
        Some(Term {
            coefficient: term.exponent as f64 * term.coefficient,
            exponent: term.exponent - 1,
        })
    }
}

// Polinom türevi
fn differentiate_polynomial(terms: &[Term]) -> Vec<Term> {
    terms
        .iter()
        .filter_map(apply_power_rule)
        .collect()
}

fn main() {
    // f(x) = 3x² + 5x + 2
    let polynomial = vec![
        Term { coefficient: 3.0, exponent: 2 },
        Term { coefficient: 5.0, exponent: 1 },
        Term { coefficient: 2.0, exponent: 0 },
    ];
    
    let derivative = differentiate_polynomial(&polynomial);
    
    println!("f'(x) = {:?}", derivative);
    // Çıktı: [Term { coefficient: 6.0, exponent: 1 }, 
    //         Term { coefficient: 5.0, exponent: 0 }]
    // Yani: f'(x) = 6x + 5
}`,
  explanation: {
    tr: 'Rust ile bellek güvenliği ve ownership kuralları ile türev hesaplıyoruz. Option tipi ile sabit terimleri ele alıyor, filter_map ile temiz bir API sağlıyoruz.',
    en: 'Computing derivatives in Rust with memory safety and ownership. Using Option type to handle constant terms, filter_map for a clean API.',
  },
};

export const differentiationRulesSnippets: readonly CodeSnippet[] = [
  pythonSnippet,
  typescriptSnippet,
  cppSnippet,
  rustSnippet,
];
