'use client';

import React, { useState } from 'react';

type ConcavityLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'concavity-foundations' | 'test-and-curve-sketching' | 'examples-ai-and-traps';

export function ConcavityLesson({ locale }: ConcavityLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('concavity-foundations');

  return (
    <section className="lesson-panel" aria-labelledby="concavity-lesson-heading">
      <div className="panel-header">
        <h2 id="concavity-lesson-heading" className="panel-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Dışbükeylik ve Eğri Çizimi'
            : '📚 15-Layer Pedagogy: Concavity and Curve Sketching'}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §4.4 (s. 248–258)"}</span>
      </div>

      {/* Tab Navigation */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-concavity-foundations"
          aria-selected={activeTab === 'concavity-foundations'}
          aria-controls="panel-concavity-foundations"
          className={`tab-btn ${activeTab === 'concavity-foundations' ? 'active' : ''}`}
          onClick={() => setActiveTab('concavity-foundations')}
        >
          {isTr ? '1. Konkavlık & Teğet Konumu' : '1. Concavity & Tangent Position'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-concavity-test"
          aria-selected={activeTab === 'test-and-curve-sketching'}
          aria-controls="panel-concavity-test"
          className={`tab-btn ${activeTab === 'test-and-curve-sketching' ? 'active' : ''}`}
          onClick={() => setActiveTab('test-and-curve-sketching')}
        >
          {isTr ? '2. 2. Türev Testi & Eğri Çizimi' : '2. 2nd Derivative Test & Sketching'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-concavity-ai-traps"
          aria-selected={activeTab === 'examples-ai-and-traps'}
          aria-controls="panel-concavity-ai-traps"
          className={`tab-btn ${activeTab === 'examples-ai-and-traps' ? 'active' : ''}`}
          onClick={() => setActiveTab('examples-ai-and-traps')}
        >
          {isTr ? '3. Yapay Zekâ Köprüsü & Tuzaklar' : '3. AI Bridge & Misconceptions'}
        </button>
      </div>

      {/* Tab 1: Foundations */}
      {activeTab === 'concavity-foundations' && (
        <div
          id="panel-concavity-foundations"
          role="tabpanel"
          aria-labelledby="tab-concavity-foundations"
          className="lesson-content space-y-6"
        >
          {/* Layer 1: Hook */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 1 · SEZGİSEL KANCA' : 'LAYER 1 · INTUITIVE HOOK'}</span>
            <h3 className="layer-title">
              {isTr
                ? 'Su Tutan Çanak mı, Su Döken Kubbe mi?'
                : 'Holding Water vs. Shedding Water: The Shape of Curvature'}
            </h3>
            <p className="layer-text">
              {isTr
                ? 'Bir tepeden aşağı inerken veya yukarı tırmanırken eğim (1. türev) tek başına yolun bükülme karakterini anlatamaz. Hem f(x) = x² çanağında hem de f(x) = -x² kubbesinde eğim noktadan noktaya değişir. Ancak x² çanağı gökyüzüne doğru açılır ve içine yağan yağmur suyunu tutar (Yukarı Konkav / Concave Up); -x² kubbesi ise yere doğru bükülür ve üzerindeki suyu döker (Aşağı Konkav / Concave Down). Dışbükeylik (konkavlık), eğrinin yönünün nasıl büküldüğünü ve teğet doğrularının eğrinin neresinde kaldığını tam olarak belirleyen ikinci mertebe geometridir.'
                : 'Slope (the 1st derivative) tells you whether altitude is increasing or decreasing, but not how the path bends. A cup f(x) = x² opens upward toward the sky and holds water (Concave Up); an umbrella or dome f(x) = -x² curves downward and sheds water (Concave Down). Concavity is the second-order geometry that governs how the tangent lines tilt and whether they lie underneath or over the curve.'}
            </p>
          </article>

          {/* Layer 2: Core Definition */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 2 · ÇEKİRDEK TANIM' : 'LAYER 2 · CORE DEFINITION'}</span>
            <h3 className="layer-title">
              {isTr ? 'Dışbükeylik / Konkavlık Tanımı' : 'Definition of Concavity'}
            </h3>
            <div className="math-box">
              <p className="font-semibold text-purple-300">
                {isTr ? 'Tanım (Thomas 13e, s. 248):' : 'Definition (Thomas 13e, p. 248):'}
              </p>
              <p className="mt-2 text-slate-200">
                {isTr
                  ? 'Türevlenebilir bir y = f(x) eğrisi açık bir I aralığında verilsin:'
                  : 'Let y = f(x) be differentiable on an open interval I:'}
              </p>
              <ul className="mt-2 list-disc list-inside space-y-2 text-slate-200">
                <li>
                  <strong className="text-purple-300">
                    {isTr ? 'Yukarı Konkav (Concave Up): ' : 'Concave Up: '}
                  </strong>
                  {isTr
                    ? "f'(x) fonksiyonu I üzerinde artan ise eğri I üzerinde yukarı konkavdır (f''(x) > 0)."
                    : "If f'(x) is increasing on I, the graph of f is concave up on I (f''(x) > 0)."}
                </li>
                <li>
                  <strong className="text-amber-300">
                    {isTr ? 'Aşağı Konkav (Concave Down): ' : 'Concave Down: '}
                  </strong>
                  {isTr
                    ? "f'(x) fonksiyonu I üzerinde azalan ise eğri I üzerinde aşağı konkavdır (f''(x) < 0)."
                    : "If f'(x) is decreasing on I, the graph of f is concave down on I (f''(x) < 0)."}
                </li>
              </ul>
            </div>
          </article>

          {/* Layer 3: Tangent Line Position Theorem */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 3 · GEOMETRİK TEOREM' : 'LAYER 3 · GEOMETRIC THEOREM'}</span>
            <h3 className="layer-title">
              {isTr
                ? 'Teğet Doğrularının Konumu ve İkinci Türev Kuralı'
                : 'Position of Tangents and the Second Derivative Rule'}
            </h3>
            <p className="layer-text">
              {isTr
                ? 'Bir eğrinin konkavlığı, teğet çizgileriyle eğri arasındaki düşey mesafe ilişkisini belirler:'
                : 'Concavity dictates the geometric vertical relation between the curve and its tangents:'}
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
              <div className="rounded-lg border border-purple-500/30 bg-purple-950/20 p-3">
                <span className="font-bold text-purple-300">∪ f&apos;&apos;(x) &gt; 0 (Yukarı Konkav)</span>
                <p className="mt-1 text-slate-300">
                  {isTr
                    ? 'Teğetler her zaman eğrinin ALTINDA kalır. Teğet eğimleri soldan sağa doğru sürekli artar (saat yönünün tersine döner).'
                    : 'All tangent lines lie strictly BELOW the curve. Tangent slopes increase continuously from left to right.'}
                </p>
              </div>
              <div className="rounded-lg border border-amber-500/30 bg-amber-950/20 p-3">
                <span className="font-bold text-amber-300">∩ f&apos;&apos;(x) &lt; 0 (Aşağı Konkav)</span>
                <p className="mt-1 text-slate-300">
                  {isTr
                    ? 'Teğetler her zaman eğrinin ÜSTÜNDE kalır. Teğet eğimleri soldan sağa doğru sürekli azalır (saat yönünde döner).'
                    : 'All tangent lines lie strictly ABOVE the curve. Tangent slopes decrease continuously from left to right.'}
                </p>
              </div>
            </div>
          </article>

          {/* Layer 4: Point of Inflection */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 4 · BÜKÜM NOKTASI' : 'LAYER 4 · POINT OF INFLECTION'}</span>
            <h3 className="layer-title">
              {isTr
                ? 'Büküm / Dönüm Noktası (Point of Inflection)'
                : 'Point of Inflection'}
            </h3>
            <div className="math-box">
              <p className="font-semibold text-sky-300">
                {isTr ? 'Tanım (Thomas 13e, s. 250):' : 'Definition (Thomas 13e, p. 250):'}
              </p>
              <p className="mt-2 text-slate-200">
                {isTr
                  ? 'Eğrinin teğete sahip olduğu ve konkavlığın yön değiştirdiği (yukarıdan aşağıya veya aşağıdan yukarıya) (c, f(c)) noktasına bir Büküm Noktası denir.'
                  : 'A point (c, f(c)) on the curve where f has a tangent and concavity changes (from concave up to concave down or vice versa) is a Point of Inflection.'}
              </p>
              <p className="mt-2 font-mono text-xs text-sky-200">
                {isTr
                  ? 'Gereklilik: f\'\'(c) = 0 veya f\'\'(c) tanımsız olmalıdır VE f\'\'(x) bu noktanın solunda ve sağında işaret değiştirmelidir.'
                  : 'Requirement: Either f\'\'(c) = 0 or f\'\'(c) is undefined, AND f\'\'(x) must change algebraic sign across c.'}
              </p>
            </div>
          </article>
        </div>
      )}

      {/* Tab 2: Second Derivative Test & Curve Sketching */}
      {activeTab === 'test-and-curve-sketching' && (
        <div
          id="panel-concavity-test"
          role="tabpanel"
          aria-labelledby="tab-concavity-test"
          className="lesson-content space-y-6"
        >
          {/* Layer 6: Theorem 5 */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 6 · TEOREM 5' : 'LAYER 6 · THEOREM 5'}</span>
            <h3 className="layer-title">
              {isTr
                ? 'Yerel Ekstremumlar İçin İkinci Türev Testi (Teorem 5)'
                : 'Second Derivative Test for Local Extrema (Theorem 5)'}
            </h3>
            <div className="math-box">
              <p className="font-semibold text-emerald-300">
                {isTr
                  ? 'Teorem 5 (Thomas 13e, s. 251):'
                  : 'Theorem 5 (Thomas 13e, p. 251):'}
              </p>
              <p className="mt-1 text-slate-200">
                {isTr
                  ? "f'(c) = 0 olsun ve f''(x) c noktasını içeren açık bir aralıkta sürekli olsun:"
                  : "Suppose f'(c) = 0 and f'' is continuous on an open interval containing c:"}
              </p>
              <ul className="mt-3 list-decimal list-inside space-y-2 text-slate-200">
                <li>
                  <strong className="text-rose-300">
                    f&apos;&apos;(c) &lt; 0 ⟹ {isTr ? 'x = c noktasında Yerel Maksimum vardır.' : 'f has a local maximum at x = c.'}
                  </strong>
                  <p className="ml-6 text-xs text-slate-300">
                    {isTr
                      ? 'Eğri aşağı konkavdır (kubbe biçimindedir); tepe noktası yerel maksimumdur.'
                      : 'The curve is concave down (cup opening down); the vertex is a local maximum.'}
                  </p>
                </li>
                <li>
                  <strong className="text-emerald-300">
                    f&apos;&apos;(c) &gt; 0 ⟹ {isTr ? 'x = c noktasında Yerel Minimum vardır.' : 'f has a local minimum at x = c.'}
                  </strong>
                  <p className="ml-6 text-xs text-slate-300">
                    {isTr
                      ? 'Eğri yukarı konkavdır (çanak biçimindedir); dip noktası yerel minimumdur.'
                      : 'The curve is concave up (cup opening up); the bottom is a local minimum.'}
                  </p>
                </li>
                <li>
                  <strong className="text-purple-300">
                    f&apos;&apos;(c) = 0 ⟹ {isTr ? 'Test KARARSIZDIR (Inconclusive).' : 'The test is INCONCLUSIVE.'}
                  </strong>
                  <p className="ml-6 text-xs text-slate-300">
                    {isTr
                      ? 'f bu noktada yerel maksimum, yerel minimum veya hiçbiri (büküm) olabilir. Kesin sonuç için 1. Türev Testine başvurulmalıdır.'
                      : 'f may have a local max, a local min, or neither. You must fall back to the First Derivative Test.'}
                  </p>
                </li>
              </ul>
            </div>
          </article>

          {/* Layer 7: Mathematical Proof of Theorem 5 */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 7 · MATEMATİKSEL İSPAT' : 'LAYER 7 · MATHEMATICAL PROOF'}</span>
            <h3 className="layer-title">
              {isTr ? 'Teorem 5 İspatı (Taylor Açılımı ile)' : 'Proof of Theorem 5 (via Taylor Expansion)'}
            </h3>
            <p className="layer-text">
              {isTr
                ? 'c noktası civarında f(x) fonksiyonunun 2. dereceden Taylor açılımını yazalım:'
                : 'Write the 2nd-degree Taylor expansion of f(x) around critical point c:'}
            </p>
            <div className="math-box font-mono text-xs">
              <p className="text-purple-300">
                f(x) = f(c) + f&apos;(c)(x - c) + ½ f&apos;&apos;(c)(x - c)² + R₂(x)
              </p>
              <p className="mt-2 text-slate-300">
                f&apos;(c) = 0 olduğundan birinci mertebe terim kaybolur:
              </p>
              <p className="mt-1 text-emerald-300 font-bold">
                f(x) - f(c) ≈ ½ f&apos;&apos;(c)(x - c)²
              </p>
              <p className="mt-2 text-slate-200">
                (x - c)² her zaman pozitif olduğundan, f(x) - f(c) farkının işaretini YALNIZCA f&apos;&apos;(c) belirler!
              </p>
              <ul className="mt-2 list-disc list-inside space-y-1 text-slate-300">
                <li>f&apos;&apos;(c) &lt; 0 ise f(x) - f(c) &lt; 0 ⟹ f(x) &lt; f(c) (Yerel Maksimum).</li>
                <li>f&apos;&apos;(c) &gt; 0 ise f(x) - f(c) &gt; 0 ⟹ f(x) &gt; f(c) (Yerel Minimum).</li>
                <li>f&apos;&apos;(c) = 0 ise ikinci mertebe de sıfırlanır; yüksek mertebeli türevler sonucu belirler.</li>
              </ul>
            </div>
          </article>

          {/* Layer 8: Step-by-Step Curve Sketching Procedure */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 8 · ADIM ADIM YOL HARİTASI' : 'LAYER 8 · CURVE SKETCHING GUIDE'}</span>
            <h3 className="layer-title">
              {isTr
                ? 'Thomas 5 Adımlı Kusursuz Eğri Çizim Prosedürü'
                : 'Thomas 5-Step Curve Sketching Procedure'}
            </h3>
            <ol className="space-y-3 text-xs text-slate-300">
              <li className="rounded-lg border border-slate-700 bg-slate-800/40 p-2.5">
                <strong className="text-purple-300">1. Tanım Kümesi ve Simetri:</strong> Fonksiyonun tanımsız olduğu noktaları, asimptotları (düşey/yatay) ve simetriyi (tek/çift) belirleyin.
              </li>
              <li className="rounded-lg border border-slate-700 bg-slate-800/40 p-2.5">
                <strong className="text-emerald-300">2. Birinci ve İkinci Türevler:</strong> f&apos;(x) ve f&apos;&apos;(x) ifadelerini sadeleştirilmiş çarpanlarına ayırın.
              </li>
              <li className="rounded-lg border border-slate-700 bg-slate-800/40 p-2.5">
                <strong className="text-yellow-300">3. Kritik Noktalar ve Monotonluk:</strong> f&apos;(x) = 0 köklerini bulun; artan/azalan aralıkları işaret tablosuyla belirleyin.
              </li>
              <li className="rounded-lg border border-slate-700 bg-slate-800/40 p-2.5">
                <strong className="text-sky-300">4. Büküm Noktaları ve Konkavlık:</strong> f&apos;&apos;(x) = 0 köklerini bulun; f&apos;&apos; işaretinin değiştiği büküm noktalarını saptayın.
              </li>
              <li className="rounded-lg border border-slate-700 bg-slate-800/40 p-2.5">
                <strong className="text-rose-300">5. Birleştirme ve Çizim:</strong> Kritik noktalar, büküm noktaları ve eksen kesimlerini işaretleyip konkavlık eğriliklerine sadık kalarak eğriyi çizin.
              </li>
            </ol>
          </article>
        </div>
      )}

      {/* Tab 3: AI Bridge, Misconceptions & Quiz */}
      {activeTab === 'examples-ai-and-traps' && (
        <div
          id="panel-concavity-ai-traps"
          role="tabpanel"
          aria-labelledby="tab-concavity-ai-traps"
          className="lesson-content space-y-6"
        >
          {/* Layer 9: AI Bridge */}
          <article className="layer-card border-indigo-500/30 bg-indigo-950/20">
            <span className="layer-tag">{isTr ? 'KATMAN 9 · YAPAY ZEKÂ KÖPRÜSÜ' : 'LAYER 9 · AI & OPTIMIZATION BRIDGE'}</span>
            <h3 className="layer-title">
              {isTr
                ? 'Hessian Matrisi, Eğrilik ve 2. Mertebe Optimizasyon (Newton-Raphson)'
                : 'Hessian Matrix, Curvature, and 2nd-Order Optimization (Newton-Raphson)'}
            </h3>
            <p className="layer-text">
              {isTr
                ? 'Makine öğreniminde kayıp fonksiyonları çok boyutludur (milyarlarca parametre). İkinci türevin çok boyutlu genellemesi Hessian Matrisidir (H_ij = ∂²L / ∂w_i ∂w_j). Birinci mertebe gradyan inişi (GD), eğriliğin farkında olmadığı için dar ve dik vadilerde aşırı salınım yapar. Newton-Raphson yöntemi ise doğrudan ters Hessian ile ölçekleme yaparak [w_{t+1} = w_t - H⁻¹ ∇L] kuadratik vadilerde tek bir adımda minimuma ulaşır.'
                : 'In machine learning, loss functions span billions of parameters. The multidimensional generalization of the 2nd derivative is the Hessian Matrix (H_ij = ∂²L / ∂w_i ∂w_j). First-order gradient descent oscillates violently across steep valleys because it lacks curvature awareness. Second-order Newton methods scale steps by the inverse Hessian [w_{t+1} = w_t - H⁻¹ ∇L] to leap to quadratic minima in a single iteration.'}
            </p>
          </article>

          {/* Layer 10: Common Pitfalls */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 10 · TUZAKLAR & YANILGILAR' : 'LAYER 10 · COMMON PITFALLS'}</span>
            <h3 className="layer-title">
              {isTr ? 'Öğrencilerin En Çok Düştüğü 3 Kritik Hata' : 'Top 3 Student Misconceptions'}
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="rounded-lg border border-rose-500/20 bg-rose-950/20 p-3">
                <strong className="text-rose-300">
                  {isTr ? 'Tuzak 1: "f\'\'(c) = 0 ise orada kesinlikle bir büküm noktası vardır."' : 'Pitfall 1: "f\'\'(c) = 0 always implies a point of inflection."'}
                </strong>
                <p className="mt-1 text-xs">
                  {isTr
                    ? 'YANLIŞ! f(x) = x⁴ fonksiyonunda f\'\'(0) = 12(0)² = 0\'dır; fakat f\'\'(x) = 12x² her yerde sıfırdan büyük veya eşittir (hiçbir zaman negatif olmaz). İşaret değişimi OLMADIĞI için x = 0 bir büküm noktası DEĞİLDİR (çanak yukarı dönük kalır).'
                    : 'FALSE! For f(x) = x⁴, f\'\'(0) = 0; yet f\'\'(x) = 12x² >= 0 everywhere and never turns negative. Because there is NO sign change, x = 0 is NOT a point of inflection.'}
                </p>
              </li>
              <li className="rounded-lg border border-rose-500/20 bg-rose-950/20 p-3">
                <strong className="text-rose-300">
                  {isTr ? 'Tuzak 2: "2. Türev Testi f\'\'(c) = 0 verdiğinde ekstremum yoktur."' : 'Pitfall 2: "If f\'\'(c) = 0 in Theorem 5, there is no extremum."'}
                </strong>
                <p className="mt-1 text-xs">
                  {isTr
                    ? 'YANLIŞ! f\'\'(c) = 0 demek "ekstremum yok" demek DEĞİLDİR, test "KARARSIZDIR". f(x) = x⁴ için x=0 yerel minimumdur; f(x) = -x⁴ için yerel maksimumdur; f(x) = x³ için ekstremum yoktur. Karar için 1. Türev Testine dönülmelidir.'
                    : 'FALSE! f\'\'(c) = 0 means INCONCLUSIVE, not "no extremum". f(x) = x⁴ has a local min at 0; f(x) = -x⁴ has a local max; f(x) = x³ has neither. You must use the 1st Derivative Test.'}
                </p>
              </li>
              <li className="rounded-lg border border-rose-500/20 bg-rose-950/20 p-3">
                <strong className="text-rose-300">
                  {isTr ? 'Tuzak 3: "Teğet doğrusu eğriyi asla delip geçemez."' : 'Pitfall 3: "A tangent line can never cross the curve."'}
                </strong>
                <p className="mt-1 text-xs">
                  {isTr
                    ? 'YANLIŞ! Bir büküm noktasında teğet doğrusu eğrinin bir tarafında altındayken diğer tarafında üstüne geçer; yani teğet eğriyi TAM BÜKÜM NOKTASINDA KESİP GEÇER (örneğin f(x) = x³ için x = 0 noktasındaki y = 0 teğeti).'
                    : 'FALSE! At a point of inflection, the tangent line transitions from lying below the curve to above it, strictly CUTTING THROUGH the curve (e.g. y = 0 for f(x) = x³ at x = 0).'}
                </p>
              </li>
            </ul>
          </article>

          {/* Layer 11: Self-Check Quiz */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 11 · KAVRAM DENETİMİ (QUIZ)' : 'LAYER 11 · SELF-CHECK QUIZ'}</span>
            <h3 className="layer-title">
              {isTr ? 'Kendinizi Test Edin' : 'Test Your Understanding'}
            </h3>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-3">
                <p className="font-semibold text-white">
                  {isTr
                    ? 'Soru 1: f(x) = x⁴ - 4x³ + 10 fonksiyonunun x = 3 noktasındaki karakteri 2. Türev Testi ile nedir?'
                    : 'Q1: What is the character of f(x) = x⁴ - 4x³ + 10 at x = 3 according to the 2nd Derivative Test?'}
                </p>
                <p className="mt-2 text-slate-400">
                  {isTr
                    ? 'Cevap: f\'(3) = 4(3)³ - 12(3)² = 108 - 108 = 0. f\'\'(3) = 12(3)² - 24(3) = 108 - 72 = 36 > 0. f\'\' > 0 olduğundan eğri yukarı konkavdır ve x = 3 noktasında kesin bir YEREL MİNİMUM vardır (y = -17).'
                    : 'Answer: f\'(3) = 0 and f\'\'(3) = 36 > 0. Since f\'\' > 0, the curve is concave up and x = 3 is a confirmed LOCAL MINIMUM (y = -17).'}
                </p>
              </div>

              <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-3">
                <p className="font-semibold text-white">
                  {isTr
                    ? 'Soru 2: f(x) = 1 / (x² + 1) fonksiyonunun kaç büküm noktası vardır?'
                    : 'Q2: How many inflection points does f(x) = 1 / (x² + 1) possess?'}
                </p>
                <p className="mt-2 text-slate-400">
                  {isTr
                    ? 'Cevap: 2 adet. f\'\'(x) = (6x² - 2) / (x² + 1)³ ifadesi x = ±1/√3 noktalarında sıfır olur ve işaret değiştirir (Aşağı konkavdan yukarı konkava geçiş).'
                    : 'Answer: Exactly 2 points. f\'\'(x) = (6x² - 2) / (x² + 1)³ vanishes and changes sign at x = ±1/√3, transitioning between concave down and concave up.'}
                </p>
              </div>
            </div>
          </article>

          {/* Layer 14 & 15: Summary & Citation */}
          <article className="layer-card border-purple-500/30 bg-purple-950/10">
            <span className="layer-tag">{isTr ? 'KATMAN 14 & 15 · ÖZET & ATIF' : 'LAYER 14 & 15 · SUMMARY & CITATION'}</span>
            <h3 className="layer-title">
              {isTr ? 'Özet ve Kaynakça' : 'Summary & Citation'}
            </h3>
            <p className="layer-text">
              {isTr
                ? 'İkinci türev f\'\'(x), kalkülüste eğrinin geometrik bükülüşünü, teğetlerin eğri altındaki/üstündeki konumunu ve Teorem 5 ile yerel ekstremumların karakterini belirleyen nihai araçtır. Büküm noktaları ise konkavlığın yön değiştirdiği geometrik geçiş eşikleridir.'
                : 'The second derivative f\'\'(x) is the definitive calculus tool governing curvature, tangent orientations, and local extrema classification via Theorem 5. Points of inflection mark geometric phase transitions in concavity.'}
            </p>
            <div className="mt-3 border-t border-slate-700/60 pt-3 text-xs text-slate-400">
              <p>
                <strong>{isTr ? 'Kaynak Kitap:' : 'Source:'}</strong> George B. Thomas Jr., Maurice D. Weir, Joel Hass. <em>Thomas’ Calculus</em>, 13th Edition, Chapter 4.4 “Concavity and Curve Sketching”, pp. 248–258.
              </p>
              <p className="mt-1">
                <strong>{isTr ? 'Geliştirici & Mimari:' : 'Developer & Architecture:'}</strong> Kenan AY — Thomas’ Calculus Lab (2026).
              </p>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
