/**
 * Computational Differentiation Rules Bridge Card - Thomas 3.3
 * Connects symbolic differentiation to automatic differentiation systems
 */

'use client';

import React, { useState } from 'react';

type ComputationalDiffRulesBridgeCardProps = Readonly<{
  locale: string;
}>;

export function ComputationalDiffRulesBridgeCard({
  locale,
}: ComputationalDiffRulesBridgeCardProps) {
  const isTr = locale === 'tr';
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bridge-card">
      <button
        type="button"
        className="bridge-card-header"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        <span className="bridge-tag">
          {isTr ? 'YAPAY ZEKÂ & YAZILIM KÖPRÜSÜ' : 'AI & SOFTWARE BRIDGE'}
        </span>
        <h3 className="bridge-title">
          {isTr
            ? '⚙️ Sembolik Türevleme ve Otomatik Türevleme Sistemleri'
            : '⚙️ Symbolic Differentiation & Automatic Differentiation Systems'}
        </h3>
        <span className="bridge-toggle">{expanded ? '▼' : '▶'}</span>
      </button>

      {expanded && (
        <div className="bridge-content">
          {/* Introduction */}
          <section className="bridge-section">
            <h4 className="bridge-section-title">
              {isTr ? 'Türev Kuralları Neden Önemli?' : 'Why Differentiation Rules Matter'}
            </h4>
            <p>
              {isTr
                ? 'Thomas 3.3\'te öğrendiğimiz türev kuralları, modern bilgisayar sistemlerinin iki temel türev hesaplama yönteminin temelidir: sembolik türevleme (symbolic differentiation) ve otomatik türevleme (automatic differentiation).'
                : 'The differentiation rules we learned in Thomas 3.3 form the foundation of two fundamental approaches in modern computing: symbolic differentiation and automatic differentiation.'}
            </p>
          </section>

          {/* Symbolic Differentiation */}
          <section className="bridge-section">
            <h4 className="bridge-section-title">
              {isTr ? '1. Sembolik Türevleme (SymPy, Mathematica)' : '1. Symbolic Differentiation (SymPy, Mathematica)'}
            </h4>
            <p>
              {isTr
                ? 'SymPy, Mathematica gibi bilgisayar cebir sistemleri (CAS), tam olarak bu derste öğrendiğiniz kuralları uygular: kuvvet, toplam, çarpım ve bölüm kuralları.'
                : 'Computer Algebra Systems (CAS) like SymPy and Mathematica apply exactly the rules you learned: power, sum, product, and quotient rules.'}
            </p>

            <div className="code-example">
              <pre className="code-block-small">
                <code className="language-python">
                  {`# SymPy ile sembolik türev
import sympy as sp

x = sp.Symbol('x')
f = 3*x**2 + 5*x + 2

# Türev kurallarını otomatik uygular
df_dx = sp.diff(f, x)
print(df_dx)  # 6*x + 5

# Adım adım gösterim
print(sp.diff(3*x**2, x))  # 6*x (kuvvet kuralı)
print(sp.diff(5*x, x))     # 5 (sabit çarpan)
print(sp.diff(2, x))       # 0 (sabit kural)`}
                </code>
              </pre>
            </div>

            <p className="bridge-note">
              <strong>{isTr ? 'Önemli:' : 'Key Point:'}</strong>{' '}
              {isTr
                ? 'Sembolik sistemler formül üretir; sonuç bir sayı değil, başka bir formüldür.'
                : 'Symbolic systems produce formulas; the result is not a number but another formula.'}
            </p>
          </section>

          {/* Automatic Differentiation */}
          <section className="bridge-section">
            <h4 className="bridge-section-title">
              {isTr ? '2. Otomatik Türevleme (JAX, PyTorch, TensorFlow)' : '2. Automatic Differentiation (JAX, PyTorch, TensorFlow)'}
            </h4>
            <p>
              {isTr
                ? 'Derin öğrenme kütüphaneleri otomatik türevleme (autodiff) kullanır. Bu, türev kurallarını işlem grafiğine kaydederek, zincir kuralı (chain rule) ile geri yayılım yapar.'
                : 'Deep learning libraries use automatic differentiation (autodiff). They record derivative rules in a computation graph and apply backpropagation via the chain rule.'}
            </p>

            <div className="code-example">
              <pre className="code-block-small">
                <code className="language-python">
                  {`# JAX ile otomatik türev
import jax.numpy as jnp
from jax import grad

def f(x):
    return 3*x**2 + 5*x + 2

# grad() fonksiyonu türev kurallarını uygular
df_dx = grad(f)

# Belirli bir noktada değerlendir
print(df_dx(2.0))  # 17.0 = 6(2) + 5

# PyTorch ile
import torch
x = torch.tensor(2.0, requires_grad=True)
f = 3*x**2 + 5*x + 2
f.backward()
print(x.grad)  # tensor(17.)`}
                </code>
              </pre>
            </div>

            <p className="bridge-note">
              <strong>{isTr ? 'Fark:' : 'Difference:'}</strong>{' '}
              {isTr
                ? 'Autodiff sayısal sonuç verir; formül değil, belirli bir x değerinde türev sayısı.'
                : 'Autodiff gives numerical results; not a formula, but the derivative value at a specific x.'}
            </p>
          </section>

          {/* Comparison */}
          <section className="bridge-section">
            <h4 className="bridge-section-title">
              {isTr ? '3. Karşılaştırma Tablosu' : '3. Comparison Table'}
            </h4>
            <div className="comparison-table">
              <table>
                <thead>
                  <tr>
                    <th>{isTr ? 'Yöntem' : 'Method'}</th>
                    <th>{isTr ? 'Çıktı' : 'Output'}</th>
                    <th>{isTr ? 'Kullanım' : 'Use Case'}</th>
                    <th>{isTr ? 'Örnek' : 'Example'}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>{isTr ? 'El ile' : 'By Hand'}</strong>
                      <br />
                      (Thomas 3.3)
                    </td>
                    <td>{isTr ? 'Formül' : 'Formula'}</td>
                    <td>{isTr ? 'Öğrenme, ispat' : 'Learning, proofs'}</td>
                    <td>
                      d/dx[3x²] = 6x
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>{isTr ? 'Sembolik' : 'Symbolic'}</strong>
                      <br />
                      (SymPy)
                    </td>
                    <td>{isTr ? 'Formül' : 'Formula'}</td>
                    <td>{isTr ? 'Analiz, basitleştirme' : 'Analysis, simplification'}</td>
                    <td>diff(3*x**2, x) → 6*x</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>{isTr ? 'Otomatik' : 'Automatic'}</strong>
                      <br />
                      (JAX/PyTorch)
                    </td>
                    <td>{isTr ? 'Sayı' : 'Number'}</td>
                    <td>{isTr ? 'ML gradyanları' : 'ML gradients'}</td>
                    <td>grad(f)(2.0) → 17.0</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Real-World Connection */}
          <section className="bridge-section">
            <h4 className="bridge-section-title">
              {isTr ? '4. Gerçek Dünya Uygulaması' : '4. Real-World Application'}
            </h4>
            <p>
              {isTr
                ? 'ChatGPT gibi büyük dil modelleri milyarlarca parametre içerir. Her parametre güncellenmesi, türev kuralları (özellikle çarpım ve zincir kuralı) kullanarak loss fonksiyonunun gradyanını hesaplar.'
                : 'Large language models like ChatGPT contain billions of parameters. Every parameter update computes the gradient of the loss function using derivative rules (especially product and chain rule).'}
            </p>

            <div className="example-box">
              <strong>{isTr ? 'Örnek İş Akışı:' : 'Example Workflow:'}</strong>
              <ol>
                <li>
                  {isTr
                    ? 'Model tahmin yapar → Loss hesaplanır'
                    : 'Model makes prediction → Loss is computed'}
                </li>
                <li>
                  {isTr
                    ? 'Autodiff, geri yayılımla her parametrenin gradyanını hesaplar (chain rule + product rule)'
                    : 'Autodiff computes gradient of each parameter via backpropagation (chain rule + product rule)'}
                </li>
                <li>
                  {isTr
                    ? 'Parametreler gradient descent ile güncellenir'
                    : 'Parameters are updated via gradient descent'}
                </li>
              </ol>
            </div>
          </section>

          {/* Learn More */}
          <section className="bridge-section">
            <h4 className="bridge-section-title">
              {isTr ? '📚 Daha Fazla Öğrenin' : '📚 Learn More'}
            </h4>
            <ul className="resource-list">
              <li>
                <strong>SymPy Tutorial:</strong>{' '}
                <a
                  href="https://docs.sympy.org/latest/tutorials/intro-tutorial/calculus.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bridge-link"
                >
                  Symbolic Calculus
                </a>
              </li>
              <li>
                <strong>JAX Autodiff:</strong>{' '}
                <a
                  href="https://jax.readthedocs.io/en/latest/notebooks/autodiff_cookbook.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bridge-link"
                >
                  Autodiff Cookbook
                </a>
              </li>
              <li>
                <strong>PyTorch Autograd:</strong>{' '}
                <a
                  href="https://pytorch.org/tutorials/beginner/blitz/autograd_tutorial.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bridge-link"
                >
                  Autograd Tutorial
                </a>
              </li>
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}
