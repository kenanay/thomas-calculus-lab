'use client';

import React, { useState } from 'react';

type ChainRuleLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'chain-concept-proof' | 'outside-inside-power' | 'multi-stage-gear';

export function ChainRuleLesson({ locale }: ChainRuleLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('chain-concept-proof');

  return (
    <section className="lesson-panel" aria-labelledby="chain-lesson-heading">
      <div className="panel-header">
        <h2 id="chain-lesson-heading" className="panel-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Zincir Kuralı (The Chain Rule)'
            : '📚 15-Layer Pedagogy: The Chain Rule'}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §3.6 (s. 163–170)"}</span>
      </div>

      {/* Tabs */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-chain-concept"
          aria-selected={activeTab === 'chain-concept-proof'}
          aria-controls="panel-chain-concept"
          className={`tab-btn ${activeTab === 'chain-concept-proof' ? 'active' : ''}`}
          onClick={() => setActiveTab('chain-concept-proof')}
        >
          {isTr ? '1. Dişli Sezgisi ve Leibniz İspatı' : '1. Gear Intuition & Leibniz Proof'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-chain-outside-inside"
          aria-selected={activeTab === 'outside-inside-power'}
          aria-controls="panel-chain-outside-inside"
          className={`tab-btn ${activeTab === 'outside-inside-power' ? 'active' : ''}`}
          onClick={() => setActiveTab('outside-inside-power')}
        >
          {isTr ? '2. Dış-İç Kuralı ve Kuvvet Genellemesi' : '2. Outside-Inside Rule & Power Chain'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-chain-multi-stage"
          aria-selected={activeTab === 'multi-stage-gear'}
          aria-controls="panel-chain-multi-stage"
          className={`tab-btn ${activeTab === 'multi-stage-gear' ? 'active' : ''}`}
          onClick={() => setActiveTab('multi-stage-gear')}
        >
          {isTr ? '3. Çok Kademeli Zincirleme ve Yaygın Tuzaklar' : '3. Multi-Stage Chain & Common Pitfalls'}
        </button>
      </div>

      {/* Panel 1 */}
      {activeTab === 'chain-concept-proof' && (
        <div
          id="panel-chain-concept"
          role="tabpanel"
          aria-labelledby="tab-chain-concept"
          className="tab-content"
        >
          <div className="theory-block">
            <h3>{isTr ? '1. Sezgisel Başlangıç: Dişli Çarklar ve Hız Çarpanı' : '1. Intuition: Gears and Rate Multipliers'}</h3>
            <p>
              {isTr ? (
                <>
                  Diyelim ki üç dişli çark birbirine bağlıdır: Çark <strong>x</strong> dönerken Çark <strong>u</strong>&apos;yu döndürür; Çark <strong>u</strong> da Çark <strong>y</strong>&apos;yi döndürür.
                  Eğer Çark <strong>u</strong>, Çark <strong>x</strong>&apos;ten <strong>3 kat hızlı</strong> dönüyorsa ($du/dx = 3$) ve Çark <strong>y</strong>, Çark <strong>u</strong>&apos;dan <strong>2 kat hızlı</strong> dönüyorsa ($dy/du = 2$),
                  Çark <strong>y</strong> nihai olarak Çark <strong>x</strong>&apos;ten <strong>3 × 2 = 6 kat hızlı</strong> döner!
                  Değişim oranları (türevler) ardışık kademelerde <em>toplanmaz</em>, <strong>çarpılır</strong>.
                </>
              ) : (
                <>
                  Imagine three interconnected gears: gear <strong>x</strong> drives gear <strong>u</strong>, which in turn drives gear <strong>y</strong>.
                  If gear <strong>u</strong> turns <strong>3 times as fast</strong> as gear <strong>x</strong> ($du/dx = 3$) and gear <strong>y</strong> turns <strong>2 times as fast</strong> as gear <strong>u</strong> ($dy/du = 2$),
                  then gear <strong>y</strong> turns <strong>3 × 2 = 6 times as fast</strong> as gear <strong>x</strong>!
                  Rates of change across sequential stages do not add; they <strong>multiply</strong>.
                </>
              )}
            </p>
          </div>

          <div className="theory-block">
            <h3>{isTr ? '2. Thomas Teorem 2: Zincir Kuralı İfadesi' : '2. Thomas Theorem 2: The Chain Rule Statement'}</h3>
            <p>
              {isTr ? (
                <>
                  Eğer $g$ fonksiyonu $x$ noktasında türevlenebilir ve $f$ fonksiyonu $u = g(x)$ noktasında türevlenebilir ise,
                  $F = f \circ g$ bileşke fonksiyonu da $x$ noktasında türevlenebilirdir ve türevi:
                  <br />
                  <strong style={{ fontSize: '1.1rem', color: '#38bdf8' }}>
                    {"F'(x) = f'(g(x)) \\cdot g'(x)"}
                  </strong>
                  <br />
                  Leibniz notasyonu ile $y = f(u)$ ve $u = g(x)$ olduğunda:
                  <br />
                  <strong style={{ fontSize: '1.1rem', color: '#a78bfa' }}>
                    {"\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}"}
                  </strong>
                </>
              ) : (
                <>
                  If $g$ is differentiable at $x$ and $f$ is differentiable at $u = g(x)$,
                  then the composite $F = f \circ g$ is differentiable at $x$ and its derivative is:
                  <br />
                  <strong style={{ fontSize: '1.1rem', color: '#38bdf8' }}>
                    {"F'(x) = f'(g(x)) \\cdot g'(x)"}
                  </strong>
                  <br />
                  In Leibniz notation with $y = f(u)$ and $u = g(x)$:
                  <br />
                  <strong style={{ fontSize: '1.1rem', color: '#a78bfa' }}>
                    {"\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}"}
                  </strong>
                </>
              )}
            </p>
          </div>

          <div className="theory-block">
            <h3>{isTr ? '3. İspat Detayı ve Sıfıra Bölünme Hassasiyeti' : '3. Proof Nuance: The Division-by-Zero Challenge'}</h3>
            <p>
              {isTr ? (
                <>
                  Basit bir yaklaşımda <code>Δy/Δx = (Δy/Δu) · (Δu/Δx)</code> yazmak cazip gelse de,
                  eğer x&apos;e yakın noktalarda <code>Δu = 0</code> oluyorsa (örneğin sabit bir fonksiyonda veya salınan fonksiyonlarda) paydaya sıfır gelir.
                  Thomas Calculus bu engeli aşmak için hata fonksiyonu <code>ε(u)</code> yaklaşımını kullanır:
                  <br />
                  <strong>{"Δy = f'(u) Δu + ε Δu (burada Δu → 0 iken ε → 0)"}</strong>
                  <br />
                  Her iki tarafı Δx&apos;e böldüğümüzde:
                  <br />
                  <strong>{"Δy/Δx = f'(u) (Δu/Δx) + ε (Δu/Δx)"}</strong>
                  <br />
                  Δx → 0 limitine geçildiğinde ikinci terim 0 · g&apos;(x) = 0 olur ve <strong>dy/dx = f&apos;(u) g&apos;(x)</strong> kesin olarak ispatlanır.
                </>
              ) : (
                <>
                  Writing <code>Δy/Δx = (Δy/Δu) · (Δu/Δx)</code> is intuitive, but fails if <code>Δu = 0</code> near x (causing division by zero).
                  Thomas overcomes this via the differentiable error function <code>ε(u)</code>:
                  <br />
                  <strong>{"Δy = f'(u) Δu + ε Δu (where ε → 0 as Δu → 0)"}</strong>
                  <br />
                  Dividing by Δx:
                  <br />
                  <strong>{"Δy/Δx = f'(u) (Δu/Δx) + ε (Δu/Δx)"}</strong>
                  <br />
                  Taking the limit as Δx → 0 yields <strong>f&apos;(u) g&apos;(x) + 0 · g&apos;(x) = f&apos;(u) g&apos;(x)</strong>, completing the rigorous proof.
                </>
              )}
            </p>
          </div>
        </div>
      )}

      {/* Panel 2 */}
      {activeTab === 'outside-inside-power' && (
        <div
          id="panel-chain-outside-inside"
          role="tabpanel"
          aria-labelledby="tab-chain-outside-inside"
          className="tab-content"
        >
          <div className="theory-block">
            <h3>{isTr ? '4. "Dış-İç" Kuralı (Outside-Inside Rule)' : '4. The Outside-Inside Rule'}</h3>
            <p>
              {isTr ? (
                <>
                  Zincir kuralını uygularken zihinsel bir formül takip edilir:
                  <br />
                  <strong>1. Dışın Türevi:</strong> Dış fonksiyon $f$&apos;in türevini alın, fakat içine dokunmayın: <code>f&apos;(iç)</code>
                  <br />
                  <strong>2. İçin Türevi:</strong> Sonucu içinin türevi ile çarpın: <code>× iç&apos;</code>
                  <br />
                  Örnek: <code>{"F(x) = (3x² + 1)³"}</code> için Dış türev <code>{"3(iç)² = 3(3x² + 1)²"}</code>, içinin türevi <code>6x</code>, çarpım: <code>{"18x(3x² + 1)²"}</code>.
                </>
              ) : (
                <>
                  In practice, think of the composite as nested shells:
                  <br />
                  <strong>1. Outside derivative:</strong> Differentiate outer function $f$, leaving the inside unchanged: <code>f&apos;(inside)</code>
                  <br />
                  <strong>2. Inside derivative:</strong> Multiply by the derivative of the inside: <code>× inside&apos;</code>
                  <br />
                  Example: <code>{"F(x) = (3x² + 1)³"}</code> gives Outer <code>{"3(inside)² = 3(3x² + 1)²"}</code>, inside derivative <code>6x</code>, product: <code>{"18x(3x² + 1)²"}</code>.
                </>
              )}
            </p>
          </div>

          <div className="theory-block">
            <h3>{isTr ? '5. Genelleştirilmiş Kuvvet Kuralı (Power Chain Rule)' : '5. The Power Chain Rule'}</h3>
            <p>
              {isTr ? (
                <>
                  Eğer $u = g(x)$ türevlenebilir bir fonksiyon ve $n$ bir rasyonel sayı ise:
                  <br />
                  <strong style={{ fontSize: '1.1rem', color: '#38bdf8' }}>
                    {"\\frac{d}{dx}[u^n] = n u^{n-1} \\cdot \\frac{du}{dx}"}
                  </strong>
                  <br />
                  Bu kural karekökler (√u = u^(1/2)) ve paydadaki rasyonel ifadeler (1/u = u^(-1)) için olağanüstü hesaplama hızı sağlar.
                </>
              ) : (
                <>
                  If $u = g(x)$ is differentiable and $n$ is any rational number:
                  <br />
                  <strong style={{ fontSize: '1.1rem', color: '#38bdf8' }}>
                    {"\\frac{d}{dx}[u^n] = n u^{n-1} \\cdot \\frac{du}{dx}"}
                  </strong>
                  <br />
                  This formulation handles square roots (√u = u^(1/2)) and rational quotients (1/u = u^(-1)) with unified elegance.
                </>
              )}
            </p>
          </div>

          <div className="theory-block">
            <h3>{isTr ? '6. Trigonometrik Zincir Kuralı' : '6. Trigonometric Chain Rules'}</h3>
            <p>
              {isTr ? (
                <>
                  Trigonometrik fonksiyonların argümanı saf x yerine bir u(x) fonksiyonu olduğunda:
                  <br />
                  • <code>d/dx[sin(u)] = cos(u) · (du/dx)</code>
                  <br />
                  • <code>d/dx[cos(u)] = -sin(u) · (du/dx)</code>
                  <br />
                  • <code>d/dx[tan(u)] = sec²(u) · (du/dx)</code>
                </>
              ) : (
                <>
                  When trigonometric arguments contain an inner function u(x):
                  <br />
                  • <code>d/dx[sin(u)] = cos(u) · (du/dx)</code>
                  <br />
                  • <code>d/dx[cos(u)] = -sin(u) · (du/dx)</code>
                  <br />
                  • <code>d/dx[tan(u)] = sec²(u) · (du/dx)</code>
                </>
              )}
            </p>
          </div>
        </div>
      )}

      {/* Panel 3 */}
      {activeTab === 'multi-stage-gear' && (
        <div
          id="panel-chain-multi-stage"
          role="tabpanel"
          aria-labelledby="tab-chain-multi-stage"
          className="tab-content"
        >
          <div className="theory-block">
            <h3>{isTr ? '7. Çok Kademeli Zincirleme (Üç veya Daha Fazla Basamak)' : '7. Multi-Stage Chains (Three or More Stages)'}</h3>
            <p>
              {isTr ? (
                <>
                  Zincir kuralı ikiden fazla katmana kolayca genişletilir:
                  <br />
                  Eğer $y = f(u)$, $u = g(v)$ ve $v = h(x)$ ise:
                  <br />
                  <strong style={{ fontSize: '1.1rem', color: '#a78bfa' }}>
                    {"\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dv} \\cdot \\frac{dv}{dx}"}
                  </strong>
                  <br />
                  Örnek (Thomas Örnek 6): <code>{"F(x) = √(4x² + 1)"}</code> fonksiyonunda <code>v = 2x</code>, <code>u = v² + 1</code>, <code>y = √u</code> ayrılarak her aşama bağımsızca türetilir.
                </>
              ) : (
                <>
                  The chain rule extends naturally to cascades of any depth:
                  <br />
                  If $y = f(u)$, $u = g(v)$, and $v = h(x)$:
                  <br />
                  <strong style={{ fontSize: '1.1rem', color: '#a78bfa' }}>
                    {"\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dv} \\cdot \\frac{dv}{dx}"}
                  </strong>
                  <br />
                  Example (Thomas Ex. 6): In <code>{"F(x) = √(4x² + 1)"}</code>, we set <code>v = 2x</code>, <code>u = v² + 1</code>, and <code>y = √u</code>, differentiating each stage independently.
                </>
              )}
            </p>
          </div>

          <div className="theory-block">
            <h3>{isTr ? '8. Sık Yapılan Kritik Hatalar ve Kaçınma Yolları' : '8. Critical Pitfalls and How to Avoid Them'}</h3>
            <p>
              {isTr ? (
                <>
                  ⚠️ <strong>Hata 1 (İç Çarpanı Unutmak):</strong> <code>d/dx[(2x+1)⁵] = 5(2x+1)⁴</code> yazmak yanlıştır; mutlaka <code>× 2 = 10(2x+1)⁴</code> olmalıdır.
                  <br />
                  ⚠️ <strong>Hata 2 (Dış Türevin İçini de Türetmek):</strong> <code>f&apos;(g&apos;(x))</code> yazmak en yaygın hatadır. Dış fonksiyon türetilirken içi <em>aynı</em> kalmalıdır: <code>f&apos;(g(x))</code>.
                  <br />
                  ⚠️ <strong>Hata 3 (Kuvvet Notasyonu Karışıklığı):</strong> <code>sin²(x) = (sin x)²</code> ile <code>sin(x²)</code> tamamen farklı zincirlerdir:
                  <code>d/dx[sin² x] = 2 sin x cos x</code>, ancak <code>d/dx[sin(x²)] = 2x cos(x²)</code>.
                </>
              ) : (
                <>
                  ⚠️ <strong>Pitfall 1 (Forgetting the Inner Derivative):</strong> Differentiating <code>(2x+1)⁵</code> to <code>5(2x+1)⁴</code> misses the factor of 2, yielding an incorrect rate.
                  <br />
                  ⚠️ <strong>Pitfall 2 (Differentiating Inside the Outer Derivative):</strong> Writing <code>f&apos;(g&apos;(x))</code> is a fatal mistake; the outer derivative must evaluate at the unchanged inner value <code>g(x)</code>.
                  <br />
                  ⚠️ <strong>Pitfall 3 (Notation Ambiguity):</strong> <code>sin²(x) = (sin x)²</code> versus <code>sin(x²)</code> represent different composite structures:
                  <code>d/dx[sin² x] = 2 sin x cos x</code>, while <code>d/dx[sin(x²)] = 2x cos(x²)</code>.
                </>
              )}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
