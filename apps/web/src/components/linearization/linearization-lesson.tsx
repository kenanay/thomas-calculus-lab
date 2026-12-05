'use client';

import React, { useState } from 'react';

type LinearizationLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'foundations-and-differentials' | 'error-analysis-and-proofs' | 'optimization-and-checklist';

export function LinearizationLesson({ locale }: LinearizationLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('foundations-and-differentials');

  return (
    <section className="lesson-panel" aria-labelledby="linearization-lesson-heading">
      <div className="panel-header">
        <h2 id="linearization-lesson-heading" className="panel-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Lineerleştirme ve Diferansiyeller (Linearization & Differentials)'
            : '📚 15-Layer Pedagogy: Linearization & Differentials'}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §3.11 (s. 202–211)"}</span>
      </div>

      {/* Tabs */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-foundations"
          aria-selected={activeTab === 'foundations-and-differentials'}
          aria-controls="panel-foundations"
          className={`tab-btn ${activeTab === 'foundations-and-differentials' ? 'active' : ''}`}
          onClick={() => setActiveTab('foundations-and-differentials')}
        >
          {isTr ? '1. Lineer Teğet & Diferansiyeller' : '1. Linear Tangent & Differentials'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-error-proofs"
          aria-selected={activeTab === 'error-analysis-and-proofs'}
          aria-controls="panel-error-proofs"
          className={`tab-btn ${activeTab === 'error-analysis-and-proofs' ? 'active' : ''}`}
          onClick={() => setActiveTab('error-analysis-and-proofs')}
        >
          {isTr ? '2. Hata Yayılımı & İspatlar' : '2. Error Propagation & Proofs'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-optimization"
          aria-selected={activeTab === 'optimization-and-checklist'}
          aria-controls="panel-optimization"
          className={`tab-btn ${activeTab === 'optimization-and-checklist' ? 'active' : ''}`}
          onClick={() => setActiveTab('optimization-and-checklist')}
        >
          {isTr ? '3. 1. Mertebe Optimizasyon & Denetim' : '3. 1st-Order Optimization & Review'}
        </button>
      </div>

      {/* Tab 1: Foundations and Differentials */}
      {activeTab === 'foundations-and-differentials' && (
        <div
          id="panel-foundations"
          role="tabpanel"
          aria-labelledby="tab-foundations"
          className="lesson-content"
        >
          {/* Layer 1: Story */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 01 · Story / Hikâye' : 'Layer 01 · Story'}</span>
            <h3>{isTr ? 'Otonom Sensörün Mikro Saniyeleri' : 'Microseconds of an Autonomous Sensor'}</h3>
            <p>
              {isTr
                ? 'Bir otonom yarış aracının yön bulma bilgisayarı, saniyede binlerce kez doğrusal olmayan hava direnci ve lastik sürtünme katsayılarını hesaplamak zorundadır. Ancak her döngüde karmaşık köklü ve trigonometrik formülleri doğrudan hesaplamak mikroişlemcinin çevrim süresini aşar. Mühendisler bunun yerine ne yapar? Mevcut çalışma noktası civarında eğriye teğet olan doğruyu—yani standart lineerleştirmeyi—kullanırlar. Bu doğrusal model, çalışma noktasına yakınken inanılmaz derecede hızlı ve yeterince hassastır.'
                : 'An autonomous racing vehicle calculates aerodynamic drag and tire friction thousands of times per second. Calculating full non-linear functions every cycle exceeds microcontroller real-time deadlines. Instead, control engineers substitute the tangent line—the standard linearization—near the current operating point. This linear model is ultra-fast and remarkably precise locally.'}
            </p>
          </article>

          {/* Layer 2: Definition of Linearization */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 02 · Tanım: Standart Lineerleştirme' : 'Layer 02 · Definition: Linearization'}</span>
            <h3>{isTr ? 'x = a Merkezinde Lineerleştirme L(x)' : 'Linearization L(x) at Center x = a'}</h3>
            <p>
              {isTr
                ? 'f(x) fonksiyonu x = a noktasında türevlenebilirse, (a, f(a)) noktasındaki teğet doğrusunun denklemi f\'nin standart lineerleştirmesidir:'
                : 'If f(x) is differentiable at x = a, the tangent line equation at (a, f(a)) is the standard linearization of f at a:'}
            </p>
            <div className="math-display">
              <code>{'L(x) = f(a) + f\'(a)(x - a)'}</code>
            </div>
            <p>
              {isTr
                ? 'x ≈ a iken f(x) ≈ L(x) yaklaşımına "standart lineer yaklaşım" (standard linear approximation) denir. Burada a noktası yaklaşımın "merkezi"dir.'
                : 'The approximation f(x) ≈ L(x) for x near a is called the standard linear approximation. Point a is the center of the approximation.'}
            </p>
          </article>

          {/* Layer 3: Differentials */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 03 · Diferansiyeller: dx ve dy' : 'Layer 03 · Differentials: dx and dy'}</span>
            <h3>{isTr ? 'Bağımsız ve Bağımlı Değişken Diferansiyelleri' : 'Independent & Dependent Differentials'}</h3>
            <p>
              {isTr
                ? 'y = f(x) türevlenebilir bir fonksiyon olsun:'
                : 'Let y = f(x) be a differentiable function:'}
            </p>
            <ul>
              <li>
                <strong>dx:</strong>{' '}
                {isTr
                  ? 'Bağımsız değişkenin diferansiyelidir ve doğrudan girdideki keyfi değişime eşittir: dx = Δx.'
                  : 'Differential of the independent variable, identical to arbitrary input change: dx = Δx.'}
              </li>
              <li>
                <strong>dy:</strong>{' '}
                {isTr
                  ? 'Bağımlı değişkenin diferansiyelidir ve türev ile dx\'in çarpımıdır: dy = f\'(a) dx.'
                  : 'Differential of the dependent variable, defined as derivative times dx: dy = f\'(a) dx.'}
              </li>
            </ul>
          </article>

          {/* Layer 4: Geometric Comparison */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 04 · Geometrik Ayrım: Δy vs. dy' : 'Layer 04 · Geometric Distinction: Δy vs. dy'}</span>
            <h3>{isTr ? 'Teğetteki Yükseliş vs. Eğrideki Yükseliş' : 'Rise on Tangent vs. Rise on Curve'}</h3>
            <p>
              {isTr
                ? 'En yaygın kavram yanılgısı dy ile Δy\'yi birbirine karıştırmaktır:'
                : 'The most common confusion is conflating dy with Δy:'}
            </p>
            <ul>
              <li>
                <code>{'dy = f\'(a) dx'}</code>:{' '}
                {isTr
                  ? 'Teğet doğrusu (L(x)) boyunca dikey yükseliştir.'
                  : 'Vertical rise along the tangent line L(x).'}
              </li>
              <li>
                <code>{'Δy = f(a + Δx) - f(a)'}</code>:{' '}
                {isTr
                  ? 'Eğri (f(x)) üzerindeki gerçek dikey değişimdir.'
                  : 'Actual vertical change along the curve f(x).'}
              </li>
              <li>
                <code>{'Yaklaşım Hatası = |Δy - dy| = |f(x) - L(x)|'}</code>:{' '}
                {isTr
                  ? 'dx sıfıra yaklaşırken hatanın kendisi dx\'ten çok daha hızlı bir şekilde (o(dx)) sıfıra çöker.'
                  : 'As dx approaches zero, the error shrinks much faster than dx itself (o(dx)).'}
              </li>
            </ul>
          </article>

          {/* Layer 5: Standard Approximations */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 05 · Thomas Klasik Lineer Yaklaşımları' : 'Layer 05 · Common Thomas Approximations'}</span>
            <h3>{isTr ? 'x = 0 Merkezinde Sık Kullanılan Standart Formüller' : 'Standard Linear Formulas Centered at x = 0'}</h3>
            <div className="table-responsive">
              <table className="lesson-table">
                <thead>
                  <tr>
                    <th>{isTr ? 'Fonksiyon f(x)' : 'Function f(x)'}</th>
                    <th>{isTr ? 'Türev f\'(0)' : 'Derivative f\'(0)'}</th>
                    <th>{isTr ? 'Lineerleştirme L(x)' : 'Linearization L(x)'}</th>
                    <th>{isTr ? 'Örnek Tahmin' : 'Example'}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>{'√(1 + x)'}</code></td>
                    <td>1/2</td>
                    <td><code>{'1 + (1/2)x'}</code></td>
                    <td><code>{'√1.2 ≈ 1 + 0.1 = 1.1'}</code></td>
                  </tr>
                  <tr>
                    <td><code>{'cos(x)'}</code></td>
                    <td>0</td>
                    <td><code>{'1'}</code></td>
                    <td><code>{'cos(0.1) ≈ 1.0'}</code></td>
                  </tr>
                  <tr>
                    <td><code>{'1/(1 - x)'}</code></td>
                    <td>1</td>
                    <td><code>{'1 + x'}</code></td>
                    <td><code>{'1/0.95 ≈ 1 + 0.05 = 1.05'}</code></td>
                  </tr>
                  <tr>
                    <td><code>{'∛(1 + x)'}</code></td>
                    <td>1/3</td>
                    <td><code>{'1 + (1/3)x'}</code></td>
                    <td><code>{'∛1.03 ≈ 1 + 0.01 = 1.01'}</code></td>
                  </tr>
                  <tr>
                    <td><code>{'(1 + x)ᵏ'}</code></td>
                    <td>k</td>
                    <td><code>{'1 + kx'}</code></td>
                    <td><code>{'(1.01)⁵⁰ ≈ 1 + 50(0.01) = 1.50'}</code></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </article>
        </div>
      )}

      {/* Tab 2: Error Analysis and Proofs */}
      {activeTab === 'error-analysis-and-proofs' && (
        <div
          id="panel-error-proofs"
          role="tabpanel"
          aria-labelledby="tab-error-proofs"
          className="lesson-content"
        >
          {/* Layer 6: Error Analysis */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 06 · Hata Analizi: Mutlak, Bağıl ve Yüzde' : 'Layer 06 · Error Analysis: Absolute, Relative & %'}</span>
            <h3>{isTr ? 'Tahmin Hatasının Üç Ölçüsü' : 'Three Measures of Approximation Error'}</h3>
            <ul>
              <li>
                <strong>{isTr ? 'Mutlak Hata (Absolute Error):' : 'Absolute Error:'}</strong>{' '}
                <code>{'|Gerçek Değer - Yaklaşım| = |f(x) - L(x)| = |Δy - dy|'}</code>
              </li>
              <li>
                <strong>{isTr ? 'Bağıl Hata (Relative Error):' : 'Relative Error:'}</strong>{' '}
                <code>{'Mutlak Hata / |Gerçek Değer| = |Δy - dy| / |f(x)|'}</code>{' '}
                {isTr ? '(veya ölçüm belirsizliğinde dy / f(a))' : '(or dy / f(a) for measurement)'}
              </li>
              <li>
                <strong>{isTr ? 'Yüzde Hata (Percentage Error):' : 'Percentage Error:'}</strong>{' '}
                <code>{'Bağıl Hata × %100'}</code>
              </li>
            </ul>
          </article>

          {/* Layer 7: Measurement Uncertainty Propagation */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 07 · Ölçüm Belirsizliği ve Hata Yayılımı' : 'Layer 07 · Uncertainty Propagation'}</span>
            <h3>{isTr ? 'Küre Hacminde 3 Kat Hata Kuralı' : 'The 3× Error Rule in Sphere Volume'}</h3>
            <p>
              {isTr
                ? 'Yarıçapı r = 10 cm olan bir bilyenin yarıçapını dr = 0.1 cm (%1) hata payı ile ölçtüğümüzü varsayalım. Hacim formülü V = (4/3)πr³ olduğuna göre diferansiyel:'
                : 'Suppose a sphere with radius r = 10 cm is measured with uncertainty dr = 0.1 cm (1%). Since V = (4/3)πr³, the differential is:'}
            </p>
            <div className="math-display">
              <code>{'dV = 4πr² dr'}</code>
            </div>
            <p>
              {isTr
                ? 'Hacimdeki bağıl diferansiyel hatasını bulmak için V\'ye böleriz:'
                : 'To find the relative differential error in volume, divide by V:'}
            </p>
            <div className="math-display">
              <code>{'dV / V = (4πr² dr) / ((4/3)πr³) = 3 (dr / r)'}</code>
            </div>
            <p>
              {isTr
                ? 'Yarıçaptaki %1\'lik girdi ölçüm hatası, hacim çıktısına tam olarak 3 katı (%3) olarak yayılır!'
                : 'A 1% input error in radius propagates as exactly 3× (3%) to the calculated volume!'}
            </p>
          </article>

          {/* Layer 8: Proofs with KaTeX */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 08 · İspat: Neden L(x) En İyi Doğrusal Yaklaşımdır?' : 'Layer 08 · Proof: Why L(x) is Best'}</span>
            <h3>{isTr ? 'Teğet Doğrusunun Biricikliği İspatı' : 'Uniqueness Proof of the Tangent Line'}</h3>
            <p>
              {isTr
                ? 'Herhangi bir doğrusal yaklaşım P(x) = m(x - a) + c olsun. x = a noktasında P(a) = f(a) olması için c = f(a) olmalıdır. Hata fonksiyonu E(x) = f(x) - [f(a) + m(x - a)] incelendiğinde:'
                : 'Let any linear approximation be P(x) = m(x - a) + c. For P(a) = f(a), we must have c = f(a). Examining error E(x) = f(x) - [f(a) + m(x - a)]:'}
            </p>
            <div className="math-display">
              <code>{'lim_{x→a} E(x)/(x - a) = lim_{x→a} [(f(x) - f(a))/(x - a) - m] = f\'(a) - m'}</code>
            </div>
            <p>
              {isTr
                ? 'Bu limitin 0 olması—yani hatanın (x - a) mesafesinden çok daha hızlı küçülmesi—ancak ve ancak m = f\'(a) olduğunda mümkündür. Dolayısıyla L(x) = f(a) + f\'(a)(x - a) en iyi ve tek 1. mertebe yaklaşımdır.'
                : 'This limit is 0 (meaning error shrinks faster than linear distance) if and only if m = f\'(a). Thus L(x) = f(a) + f\'(a)(x - a) is the unique best first-order approximation.'}
            </p>
          </article>

          {/* Layer 9: Common Misconceptions */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 09 · Yaygın Kavram Yanılgıları' : 'Layer 09 · Common Pitfalls'}</span>
            <h3>{isTr ? 'Sık Yapılan 3 Kritik Hata' : '3 Critical Misconceptions'}</h3>
            <ul>
              <li>
                <strong>{isTr ? '1. Merkezden Çok Uzakta Yaklaşım Yapmak:' : '1. Evaluating Too Far from Center a:'}</strong>{' '}
                {isTr
                  ? '√(1 + x) ≈ 1 + x/2 kuralı x = 0 civarında geçerlidir. x = 8 için √9 = 3 iken L(8) = 1 + 4 = 5 verir (%66 hata!). Uzak noktalarda yeni bir merkez (örneğin a = 8) seçilmelidir.'
                  : '√(1 + x) ≈ 1 + x/2 is only valid near x = 0. For x = 8, actual √9 = 3, while L(8) = 1 + 4 = 5 (66% error!). Choose a closer center.'}
              </li>
              <li>
                <strong>{isTr ? '2. dx yerine dy Almak:' : '2. Confusing dx with dy:'}</strong>{' '}
                {isTr
                  ? 'dx girdideki değişimi (Δx), dy ise teğetteki dikey yükselişi (f\'(a)dx) temsil eder. İkisi aynı şey değildir.'
                  : 'dx is input change (Δx); dy is tangent vertical rise (f\'(a)dx).'}
              </li>
              <li>
                <strong>{isTr ? '3. Bağıl Hatada Paydaya dy Koymak:' : '3. Dividing by dy in Relative Error:'}</strong>{' '}
                {isTr
                  ? 'Bağıl hata daima taban değere bölünür: dV / V, asla dV / dr değil!'
                  : 'Relative error is always normalized by the base quantity: dV / V, never dV / dr.'}
              </li>
            </ul>
          </article>

          {/* Layer 10: Golden Verification Table */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 10 · Altın Sayısal Doğrulama Tablosu' : 'Layer 10 · Golden Verification Table'}</span>
            <h3>{isTr ? 'Thomas 13e s. 204 & 208 Altın Test Değerleri' : 'Thomas 13e pp. 204 & 208 Golden Values'}</h3>
            <div className="table-responsive">
              <table className="lesson-table">
                <thead>
                  <tr>
                    <th>{isTr ? 'Model' : 'Model'}</th>
                    <th>x veya r</th>
                    <th>Lineer L(x) / dV</th>
                    <th>Gerçek f(x) / ΔV</th>
                    <th>{isTr ? 'Hata' : 'Error'}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>{'√(1 + x) @ a = 0'}</code></td>
                    <td>0.200000</td>
                    <td>1.100000</td>
                    <td>1.095445</td>
                    <td>0.004555</td>
                  </tr>
                  <tr>
                    <td><code>{'√(1 + x) @ a = 0'}</code></td>
                    <td>0.050000</td>
                    <td>1.025000</td>
                    <td>1.024695</td>
                    <td>0.000305</td>
                  </tr>
                  <tr>
                    <td><code>{'cos(x) @ a = 0'}</code></td>
                    <td>0.100000</td>
                    <td>1.000000</td>
                    <td>0.995004</td>
                    <td>0.004996</td>
                  </tr>
                  <tr>
                    <td><code>{'Küre Hacmi (r=10, dr=0.1)'}</code></td>
                    <td>10.100000</td>
                    <td>125.6637 cm³</td>
                    <td>126.9294 cm³</td>
                    <td>1.2657 cm³ (%3.00)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </article>
        </div>
      )}

      {/* Tab 3: Optimization and Review */}
      {activeTab === 'optimization-and-checklist' && (
        <div
          id="panel-optimization"
          role="tabpanel"
          aria-labelledby="tab-optimization"
          className="lesson-content"
        >
          {/* Layer 11: AI and Optimization Bridge */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 11 · Yapay Zekâ ve Optimizasyon Köprüsü' : 'Layer 11 · AI & Optimization Bridge'}</span>
            <h3>{isTr ? 'Gradyan İnişi Güven Bölgesi (Trust Region)' : 'Gradient Descent Trust Region'}</h3>
            <p>
              {isTr
                ? 'Yapay zekâ modellerinde birinci mertebe optimizasyon algoritmaları (SGD, Adam, RMSprop), kayıp yüzeyini L(w) ≈ L(w_t) + ∇L(w_t) · (w - w_t) şeklinde yerel bir düzlem olarak kabul eder. Öğrenme oranı η bu yerel lineerleştirmenin geçerli kaldığı "güven bölgesi" yarıçapıdır. Eğer η çok büyük seçilirse, kayıp yüzeyinin ikinci türevi (Hessian) lineer modeli yıkar ve gradyan inişi ıraksar (divergence / oscillation).'
                : 'First-order optimization methods in AI (SGD, Adam) approximate the loss surface as a local hyperplane. The learning rate η is the effective trust region radius. If η is chosen too large, non-linear curvature dominates, invalidating the first-order surrogate and causing divergence or oscillations.'}
            </p>
          </article>

          {/* Layer 12: Polyglot Equivalence */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 12 · 4 Dilde Kod İkizleri Eşdeğerliği' : 'Layer 12 · Polyglot Code Equivalence'}</span>
            <h3>{isTr ? 'Python, TypeScript, C++, Rust İle Deterministik Çıktı' : 'Deterministic Output across Python, TypeScript, C++, Rust'}</h3>
            <p>
              {isTr
                ? 'Bu laboratuvardaki tüm sayısal değerler; Python 3, modern TypeScript, C++20 ve Rust dillerinde aynı algoritmalarla derlenip doğrulanmıştır. Her dört dilde de √(1.2) lineerleştirmesi L(0.2) = 1.100000 ve küre hacim diferansiyeli dV = 125.663706 cm³ çıktıları tam mutabakatla üretilir.'
                : 'All numerical values are validated across Python 3, modern TypeScript, C++20, and Rust. All four languages produce identical golden values for √(1.2) linearization L(0.2) = 1.100000 and sphere differential dV = 125.663706 cm³.'}
            </p>
          </article>

          {/* Layer 13: Interactive Checklist */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 13 · Özdenetim Kontrol Listesi' : 'Layer 13 · Self-Audit Checklist'}</span>
            <h3>{isTr ? 'Problem Çözümünde 4 Adımlı Kontrol' : '4-Step Solution Checklist'}</h3>
            <ul className="checklist">
              <li>
                <strong>✓ {isTr ? 'Merkezi Belirle:' : 'Identify Center a:'}</strong>{' '}
                {isTr ? 'İstenen x değerine en yakın, fonksiyonun kolayca hesaplanabildiği bir a seçin.' : 'Pick center a close to target x where f(a) is exact.'}
              </li>
              <li>
                <strong>✓ {isTr ? 'Türevi Al ve f\'(a)\'yı Bul:' : 'Find Derivative f\'(a):'}</strong>{' '}
                {isTr ? 'Teğetin eğimini tam değer olarak hesaplayın.' : 'Calculate exact slope of the tangent line.'}
              </li>
              <li>
                <strong>✓ {isTr ? 'L(x) Formülünü Kur:' : 'Build L(x):'}</strong>{' '}
                {isTr ? 'L(x) = f(a) + f\'(a)(x - a) bağıntısını yazın.' : 'Assemble L(x) = f(a) + f\'(a)(x - a).'}
              </li>
              <li>
                <strong>✓ {isTr ? 'Hata Mertebesini Denetle:' : 'Check Error Magnitude:'}</strong>{' '}
                {isTr ? 'dx = x - a küçük mü? Hata payı beklenen tolerans dahilinde mi?' : 'Is dx small enough to ensure tolerable approximation error?'}
              </li>
            </ul>
          </article>

          {/* Layer 14: Practice Problems */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 14 · Alıştırma Soruları' : 'Layer 14 · Practice Exercises'}</span>
            <h3>{isTr ? 'Kendinizi Deneyin' : 'Test Yourself'}</h3>
            <ol>
              <li>
                {isTr
                  ? 'f(x) = 1/x fonksiyonunun a = 2 merkezindeki lineerleştirmesini bulunuz ve 1/2.05 değerini tahmin ediniz.'
                  : 'Find the linearization of f(x) = 1/x at a = 2 and approximate 1/2.05.'}
              </li>
              <li>
                {isTr
                  ? 'Bir küpün kenarı x = 10 cm olup ölçüm hatası dx = 0.05 cm\'dir. Hacimdeki yüzde hata nedir?'
                  : 'A cube side is x = 10 cm with uncertainty dx = 0.05 cm. What is the percentage error in volume?'}
              </li>
            </ol>
          </article>

          {/* Layer 15: Attribution and License */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 15 · Atıf ve Proje Bilgisi' : 'Layer 15 · Attribution & Project'}</span>
            <h3>{isTr ? 'Geliştirici ve Akademik Standart' : 'Developer & Academic Standard'}</h3>
            <p>
              {isTr ? (
                <>
                  Bu interaktif eğitim modülü <strong>Kenan AY</strong> tarafından geliştirilmiştir.
                  İçerik Thomas’ Calculus 13. Basım Bölüm 3.11 (s. 202–211) müfredatına sadık kalınarak
                  özgün metinler, dinamik simülasyonlar ve çok dilli algoritmalarla üretilmiştir.
                  Sistem istemci tarafında saf RAM üzerinde çalışır; kullanıcı verisi veya izleme kodu içermez.
                </>
              ) : (
                <>
                  Developed by <strong>Kenan AY</strong> as an independent open educational laboratory.
                  Aligned with Thomas’ Calculus 13th Edition Section 3.11 (pp. 202–211) using original explanations,
                  real-time simulations, and polyglot code snippets. Runs strictly in volatile client RAM without tracking.
                </>
              )}
            </p>
          </article>
        </div>
      )}
    </section>
  );
}
