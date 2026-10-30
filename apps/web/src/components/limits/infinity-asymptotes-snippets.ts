export type InfinitySnippetLanguage = 'typescript' | 'python' | 'rust' | 'cpp' | 'c';

export type InfinitySnippet = Readonly<{
  language: InfinitySnippetLanguage;
  label: string;
  compiler: string;
  code: string;
}>;

export const INFINITY_ASYMPTOTE_EXPECTED = {
  functionAt100: 1 + 1 / 98,
  softmax: [0.66524096, 0.24472847, 0.09003057] as const
};

export const INFINITY_ASYMPTOTE_SNIPPETS: readonly InfinitySnippet[] = [
  {
    language: 'typescript', label: 'TypeScript', compiler: 'TypeScript 6.0 / Node 22',
    code: `// Thomas §2.6: same asymptote + stable Softmax case in every language
const shiftedReciprocal = (x: number) => 1 + 1 / (x - 2);
function stableSoftmax(logits: number[]) {
  const max = Math.max(...logits);
  const exponentials = logits.map((z) => Math.exp(z - max));
  const total = exponentials.reduce((sum, value) => sum + value, 0);
  return exponentials.map((value) => value / total);
}
const M = 100;
console.log(shiftedReciprocal(M).toFixed(8)); // 1.01020408; horizontal asymptote y=1
console.log(stableSoftmax([1000, 999, 998]).map((p) => p.toFixed(8)).join(' '));
// 0.66524096 0.24472847 0.09003057`
  },
  {
    language: 'python', label: 'Python', compiler: 'Python 3.11+',
    code: `# Thomas §2.6: asymptote + overflow-safe normalization
import math

def shifted_reciprocal(x: float) -> float:
    return 1.0 + 1.0 / (x - 2.0)

def stable_softmax(logits: list[float]) -> list[float]:
    maximum = max(logits)
    exponentials = [math.exp(z - maximum) for z in logits]
    total = sum(exponentials)
    return [value / total for value in exponentials]

M = 100.0
print(f"{shifted_reciprocal(M):.8f}")  # horizontal asymptote y=1
print(" ".join(f"{p:.8f}" for p in stable_softmax([1000.0, 999.0, 998.0])))
# 1.01020408 / 0.66524096 0.24472847 0.09003057`
  },
  {
    language: 'rust', label: 'Rust', compiler: 'Rust 1.92+',
    code: `// Thomas §2.6: asymptote + overflow-safe normalization
fn shifted_reciprocal(x: f64) -> f64 { 1.0 + 1.0 / (x - 2.0) }
fn stable_softmax(logits: &[f64]) -> Vec<f64> {
    let maximum = logits.iter().copied().fold(f64::NEG_INFINITY, f64::max);
    let exponentials: Vec<f64> = logits.iter().map(|z| (z - maximum).exp()).collect();
    let total: f64 = exponentials.iter().sum();
    exponentials.iter().map(|value| value / total).collect()
}
fn main() {
    println!("{:.8}", shifted_reciprocal(100.0)); // horizontal asymptote y=1
    let probabilities = stable_softmax(&[1000.0, 999.0, 998.0]);
    println!("{:.8} {:.8} {:.8}", probabilities[0], probabilities[1], probabilities[2]);
} // 1.01020408 / 0.66524096 0.24472847 0.09003057`
  },
  {
    language: 'cpp', label: 'C++', compiler: 'C++20',
    code: `// Thomas §2.6: asymptote + overflow-safe normalization
#include <algorithm>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>
double shifted_reciprocal(double x) { return 1.0 + 1.0 / (x - 2.0); }
std::vector<double> stable_softmax(const std::vector<double>& logits) {
  const double maximum = *std::max_element(logits.begin(), logits.end());
  std::vector<double> result; double total = 0.0;
  for (double z : logits) { result.push_back(std::exp(z - maximum)); total += result.back(); }
  for (double& value : result) value /= total;
  return result;
}
int main() {
  const auto probabilities = stable_softmax({1000.0, 999.0, 998.0});
  std::cout << std::fixed << std::setprecision(8) << shifted_reciprocal(100.0) << "\\n";
  for (double value : probabilities) std::cout << value << " ";
} // 1.01020408; horizontal asymptote y=1; 0.66524096 0.24472847 0.09003057`
  },
  {
    language: 'c', label: 'C', compiler: 'C11',
    code: `// Thomas §2.6: asymptote + overflow-safe normalization
#include <math.h>
#include <stdio.h>
double shifted_reciprocal(double x) { return 1.0 + 1.0 / (x - 2.0); }
void stable_softmax(const double logits[3], double probabilities[3]) {
  double maximum = logits[0];
  for (int i = 1; i < 3; ++i) if (logits[i] > maximum) maximum = logits[i];
  double total = 0.0;
  for (int i = 0; i < 3; ++i) { probabilities[i] = exp(logits[i] - maximum); total += probabilities[i]; }
  for (int i = 0; i < 3; ++i) probabilities[i] /= total;
}
int main(void) {
  const double logits[3] = {1000.0, 999.0, 998.0}; double probabilities[3];
  stable_softmax(logits, probabilities);
  printf("%.8f\\n", shifted_reciprocal(100.0)); /* horizontal asymptote y=1 */
  printf("%.8f %.8f %.8f\\n", probabilities[0], probabilities[1], probabilities[2]);
  return 0;
} /* 1.01020408 / 0.66524096 0.24472847 0.09003057 */`
  }
];
