export type SupportedLanguage = 'python' | 'c' | 'cpp' | 'rust' | 'typescript';

export type CodeSnippet = {
  language: SupportedLanguage;
  label: string;
  compiler: string;
  descriptionTr: string;
  descriptionEn: string;
  code: string;
  expectedOutput: string;
};

export const CODE_SNIPPETS: Record<SupportedLanguage, CodeSnippet> = {
  python: {
    language: 'python',
    label: 'Python',
    compiler: 'Python 3.11',
    descriptionTr: 'Tip ipuçları ve saf döngülerle standart matris çarpımı. Dış kütüphane gerektirmez.',
    descriptionEn: 'Standard matrix multiplication using type hints and pure loops. No external dependencies required.',
    expectedOutput: '[[4.0, 4.0], [10.0, 8.0]]',
    code: `def multiply_matrices(a: list[list[float]], b: list[list[float]]) -> list[list[float]]:
    m, n, p = len(a), len(a[0]), len(b[0])
    if any(len(row) != n for row in a) or len(b) != n or any(len(row) != p for row in b):
        raise ValueError("Matrix dimension mismatch")
    
    result = [[0.0] * p for _ in range(m)]
    for i in range(m):
        for j in range(p):
            result[i][j] = sum(a[i][k] * b[k][j] for k in range(n))
    return result

if __name__ == "__main__":
    a = [[1.0, 2.0], [3.0, 4.0]]
    b = [[2.0, 0.0], [1.0, 2.0]]
    c = multiply_matrices(a, b)
    print(c)  # [[4.0, 4.0], [10.0, 8.0]]`
  },
  c: {
    language: 'c',
    label: 'C',
    compiler: 'Clang C11',
    descriptionTr: 'Statik boyutlu diziler ve doğrudan bellek erişimi. Heap tahsisine gerek duyulmaz.',
    descriptionEn: 'Static multidimensional arrays with direct memory access. Requires no heap allocation.',
    expectedOutput: '[[4, 4], [10, 8]]',
    code: `#include <stdio.h>

#define M 2
#define N 2
#define P 2

void multiply_matrices(const double a[M][N], const double b[N][P], double c[M][P]) {
    for (int i = 0; i < M; i++) {
        for (int j = 0; j < P; j++) {
            c[i][j] = 0.0;
            for (int k = 0; k < N; k++) {
                c[i][j] += a[i][k] * b[k][j];
            }
        }
    }
}

int main(void) {
    const double a[M][N] = {{1.0, 2.0}, {3.0, 4.0}};
    const double b[N][P] = {{2.0, 0.0}, {1.0, 2.0}};
    double c[M][P];

    multiply_matrices(a, b, c);
    printf("[[%.0f, %.0f], [%.0f, %.0f]]\\n", c[0][0], c[0][1], c[1][0], c[1][1]);
    return 0;
}`
  },
  cpp: {
    language: 'cpp',
    label: 'C++',
    compiler: 'Clang++ C++20',
    descriptionTr: 'std::vector ile dinamik boyut kontrolü ve istisna fırlatma.',
    descriptionEn: 'Dynamic size checking with std::vector and exception handling.',
    expectedOutput: '[[4, 4], [10, 8]]',
    code: `#include <iostream>
#include <vector>
#include <stdexcept>

using Matrix = std::vector<std::vector<double>>;

Matrix multiply_matrices(const Matrix& a, const Matrix& b) {
    size_t m = a.size();
    size_t n = a[0].size();
    size_t p = b[0].size();

    if (b.size() != n) {
        throw std::invalid_argument("Matrix dimension mismatch");
    }

    Matrix c(m, std::vector<double>(p, 0.0));
    for (size_t i = 0; i < m; ++i) {
        for (size_t j = 0; j < p; ++j) {
            for (size_t k = 0; k < n; ++k) {
                c[i][j] += a[i][k] * b[k][j];
            }
        }
    }
    return c;
}

int main() {
    Matrix a = {{1.0, 2.0}, {3.0, 4.0}};
    Matrix b = {{2.0, 0.0}, {1.0, 2.0}};
    Matrix c = multiply_matrices(a, b);

    std::cout << "[[" << c[0][0] << ", " << c[0][1] << "], [" 
              << c[1][0] << ", " << c[1][1] << "]]\\n";
    return 0;
}`
  },
  rust: {
    language: 'rust',
    label: 'Rust',
    compiler: 'rustc 1.92',
    descriptionTr: 'Result tabanlı güvenli boyut doğrulaması ve idiomatik dilimler.',
    descriptionEn: 'Safe dimension validation via Result and idiomatic slices.',
    expectedOutput: '[[4.0, 4.0], [10.0, 8.0]]',
    code: `fn multiply_matrices(a: &[Vec<f64>], b: &[Vec<f64>]) -> Result<Vec<Vec<f64>>, &'static str> {
    let m = a.len();
    if m == 0 { return Err("Empty matrix A"); }
    let n = a[0].len();
    if b.len() != n { return Err("Matrix dimension mismatch"); }
    let p = b[0].len();

    let mut c = vec![vec![0.0; p]; m];
    for i in 0..m {
        for j in 0..p {
            for k in 0..n {
                c[i][j] += a[i][k] * b[k][j];
            }
        }
    }
    Ok(c)
}

fn main() {
    let a = vec![vec![1.0, 2.0], vec![3.0, 4.0]];
    let b = vec![vec![2.0, 0.0], vec![1.0, 2.0]];
    let c = multiply_matrices(&a, &b).unwrap();
    println!("{:?}", c);  // [[4.0, 4.0], [10.0, 8.0]]
}`
  },
  typescript: {
    language: 'typescript',
    label: 'TypeScript',
    compiler: 'TypeScript 6.0',
    descriptionTr: 'Tarayıcıda math-core paketimizin kullandığı saf ve tür güvenli hesaplama.',
    descriptionEn: 'Pure and type-safe computation mirroring our browser math-core package.',
    expectedOutput: '[[4, 4], [10, 8]]',
    code: `type Matrix = readonly (readonly number[])[];

function multiplyMatrices(a: Matrix, b: Matrix): number[][] {
  const m = a.length;
  const n = a[0]?.length ?? 0;
  const p = b[0]?.length ?? 0;

  if (b.length !== n) {
    throw new Error('Matrix dimension mismatch');
  }

  const c: number[][] = Array.from({length: m}, () => Array(p).fill(0));
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < p; j++) {
      let sum = 0;
      for (let k = 0; k < n; k++) {
        sum += a[i][k] * b[k][j];
      }
      c[i][j] = sum;
    }
  }
  return c;
}

const a: Matrix = [[1, 2], [3, 4]];
const b: Matrix = [[2, 0], [1, 2]];
const c = multiplyMatrices(a, b);
console.log(c);  // [[4, 4], [10, 8]]`
  }
};

export const LANGUAGES: readonly SupportedLanguage[] = ['python', 'c', 'cpp', 'rust', 'typescript'];
