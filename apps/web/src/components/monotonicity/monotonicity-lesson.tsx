'use client';

import React, { useState } from 'react';

type MonotonicityLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'monotonicity-foundations' | 'proofs-and-test' | 'examples-ai-and-traps';

export function MonotonicityLesson({ locale }: MonotonicityLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('monotonicity-foundations');

  return (
    <section className="lesson-panel" aria-labelledby="monotonicity-lesson-heading">
      <div className="panel-header">
        <h2 id="monotonicity-lesson-heading" className="panel-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Monoton Fonksiyonlar ve Birinci Türev Testi'
            : '📚 15-Layer Pedagogy: Monotonic Functions and the First Derivative Test'}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §4.3 (s. 242–248)"}</span>
      </div>

      {/* Tabs */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-mono-foundations"
          aria-selected={activeTab === 'monotonicity-foundations'}
          aria-controls="panel-mono-foundations"
          className={`tab-btn ${activeTab === 'monotonicity-foundations' ? 'active' : ''}`}
          onClick={() => setActiveTab('monotonicity-foundations')}
        >
          {isTr ? '1. Monotonluk & Teorem 3' : '1. Monotonicity & Theorem 3'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-mono-proofs"
          aria-selected={activeTab === 'proofs-and-test'}
          aria-controls="panel-mono-proofs"
          className={`tab-btn ${activeTab === 'proofs-and-test' ? 'active' : ''}`}
          onClick={() => setActiveTab('proofs-and-test')}
        >
          {isTr ? '2. İspatlar & 1. Türev Testi' : '2. Proofs & 1st Derivative Test'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-mono-ai-traps"
          aria-selected={activeTab === 'examples-ai-and-traps'}
          aria-controls="panel-mono-ai-traps"
          className={`tab-btn ${activeTab === 'examples-ai-and-traps' ? 'active' : ''}`}
          onClick={() => setActiveTab('examples-ai-and-traps')}
        >
          {isTr ? '3. Modeller, AI Köprüsü & Tuzaklar' : '3. Models, AI Bridge & Traps'}
        </button>
      </div>

      {/* Tab 1: Foundations */}
      {activeTab === 'monotonicity-foundations' && (
        <div
          id="panel-mono-foundations"
          role="tabpanel"
          aria-labelledby="tab-mono-foundations"
          className="lesson-content space-y-6"
        >
          {/* Layer 1: Hook */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 1 · SEZGİSEL KANCA' : 'LAYER 1 · INTUITIVE HOOK'}</span>
            <h3 className="layer-title">
              {isTr
                ? 'Sisli Dağ Yürüyüşü: Önünüzü Göremeden Tepeye Ulaşmak'
                : 'Hiking in the Fog: Reaching the Peak Without Seeing Ahead'}
            </h3>
            <p className="layer-text">
              {isTr
                ? 'Yoğun sis altında bir dağa tırmandığınızı hayal edin. Görüş mesafeniz sıfırdır; ileride tepe mi yoksa uçurum mu olduğunu gözlerinizle göremezsiniz. Fakat tek bir duyunuz kusursuz çalışır: ayağınızın altındaki eğim (türev). Adım attığınız her anda zemin yukarı doğru eğimliyse (f\'(x) > 0), kesinlikle irtifa kazanıyorsunuzdur (artan fonksiyon). Eğim aniden sıfırlanıp ardından zemin aşağı doğru meyillenmeye başladığında (f\'(x) < 0), az önce bir zirveden (yerel maksimum) geçtiğinizi kesin olarak bilirsiniz. Birinci Türev Testi, tam olarak bu eğim işaretinin rehberliğidir.'
                : 'Imagine hiking a mountain in thick fog. Visibility is zero; you cannot see if a peak or a canyon lies ahead. Yet your feet feel the slope (the derivative) under every step. As long as the ground tilts upward (f\'(x) > 0), you are strictly gaining altitude (increasing function). The moment the slope flattens to zero and tilts downward (f\'(x) < 0), you know with mathematical certainty that you have just crossed a summit (local maximum). The First Derivative Test formalizes this exact intuition.'}
            </p>
          </article>

          {/* Layer 2: Core Definition */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 2 · ÇEKİRDEK TANIM' : 'LAYER 2 · CORE DEFINITION'}</span>
            <h3 className="layer-title">
              {isTr
                ? 'Monoton Fonksiyonlar (Monotonic Functions)'
                : 'Monotonic Functions'}
            </h3>
            <div className="math-box">
              <p className="font-semibold text-emerald-300">
                {isTr ? 'Tanım (Thomas 13e, s. 242):' : 'Definition (Thomas 13e, p. 242):'}
              </p>
              <ul className="mt-2 list-disc list-inside space-y-1 text-slate-200">
                <li>
                  {isTr
                    ? 'Bir I aralığında x₁ < x₂ olan her ikili için f(x₁) < f(x₂) ise f bu aralıkta KESİN ARTAN (strictly increasing) bir fonksiyondur.'
                    : 'A function f is strictly increasing on an interval I if, for any two points x₁ < x₂, f(x₁) < f(x₂).'}
                </li>
                <li>
                  {isTr
                    ? 'Bir I aralığında x₁ < x₂ olan her ikili için f(x₁) > f(x₂) ise f bu aralıkta KESİN AZALAN (strictly decreasing) bir fonksiyondur.'
                    : 'A function f is strictly decreasing on an interval I if, for any two points x₁ < x₂, f(x₁) > f(x₂).'}
                </li>
                <li>
                  {isTr
                    ? 'Yalnızca artan veya yalnızca azalan fonksiyonlara MONOTON fonksiyon denir.'
                    : 'A function that is either increasing or decreasing is called monotonic.'}
                </li>
              </ul>
            </div>
          </article>

          {/* Layer 3: Theorem 3 */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 3 · TEOREM 3' : 'LAYER 3 · THEOREM 3'}</span>
            <h3 className="layer-title">
              {isTr
                ? 'Teorem 3: Artış ve Azalış için Birinci Türev Testi'
                : 'Theorem 3: First Derivative Test for Increasing and Decreasing'}
            </h3>
            <div className="math-box">
              <p className="text-slate-200">
                {isTr
                  ? 'f fonksiyonu [a, b] kapalı aralığında sürekli ve (a, b) açık aralığında türevlenebilir olsun:'
                  : 'Suppose that f is continuous on [a, b] and differentiable on (a, b):'}
              </p>
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-3">
                  <span className="rounded bg-emerald-500/20 px-2 py-1 font-mono text-emerald-300 font-bold">
                    f&apos;(x) &gt; 0
                  </span>
                  <span>
                    {isTr
                      ? '∀x ∈ (a, b) için ⇒ f, [a, b] üzerinde kesin artandır (strictly increasing).'
                      : 'for all x in (a, b) ⇒ f is strictly increasing on [a, b].'}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded bg-rose-500/20 px-2 py-1 font-mono text-rose-300 font-bold">
                    f&apos;(x) &lt; 0
                  </span>
                  <span>
                    {isTr
                      ? '∀x ∈ (a, b) için ⇒ f, [a, b] üzerinde kesin azalandır (strictly decreasing).'
                      : 'for all x in (a, b) ⇒ f is strictly decreasing on [a, b].'}
                  </span>
                </div>
              </div>
            </div>
          </article>

          {/* Layer 4: Geometric & Physical Intuition */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 4 · FİZİKSEL & GEOMETRİK SEZGİ' : 'LAYER 4 · PHYSICAL & GEOMETRIC INTUITION'}</span>
            <h3 className="layer-title">
              {isTr ? 'Teğet Eğimleri ve Doğrusal Hareket' : 'Tangent Slopes & Rectilinear Motion'}
            </h3>
            <p className="layer-text">
              {isTr
                ? 'Geometrik olarak: f\'(x) fonksiyon grafiğine (x, f(x)) noktasında çizilen teğetin eğimidir. Eğim pozitifse teğet sağa doğru yükselir (artan); negatifse sağa doğru alçalır (azalan).'
                : 'Geometrically: f\'(x) is the slope of the tangent line to the graph at (x, f(x)). A positive slope rises to the right (increasing); a negative slope falls to the right (decreasing).'}
            </p>
            <p className="layer-text mt-2">
              {isTr
                ? 'Fiziksel olarak: s(t) bir parçacığın konum fonksiyonu ise, v(t) = s\'(t) anlık hızdır. v(t) > 0 iken parçacık ileri yönde hareket eder (konum artar); v(t) < 0 iken geri yönde hareket eder (konum azalır). Hızın sıfır olduğu anlar ise yön değiştirme potansiyeli olan durma anlarıdır.'
                : 'Physically: If s(t) is position, v(t) = s\'(t) is velocity. When v(t) > 0, the object moves forward; when v(t) < 0, it moves backward. Points where v(t) = 0 are turnaround points.'}
            </p>
          </article>
        </div>
      )}

      {/* Tab 2: Proofs & 1st Derivative Test */}
      {activeTab === 'proofs-and-test' && (
        <div
          id="panel-mono-proofs"
          role="tabpanel"
          aria-labelledby="tab-mono-proofs"
          className="lesson-content space-y-6"
        >
          {/* Layer 5: Formal Proof */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 5 · MATEMATİKSEL İSPAT' : 'LAYER 5 · FORMAL PROOF'}</span>
            <h3 className="layer-title">
              {isTr
                ? 'MVT Koro 3: f\'(x) > 0 İse Fonksiyon Neden Artandır?'
                : 'MVT Corollary 3: Why f\'(x) > 0 Implies Increasing'}
            </h3>
            <div className="math-box text-sm leading-relaxed text-slate-200">
              <p className="font-semibold text-emerald-300">
                {isTr ? 'İspat Adımları (Thomas 13e, s. 242):' : 'Proof Steps (Thomas 13e, p. 242):'}
              </p>
              <ol className="mt-2 list-decimal list-inside space-y-2">
                <li>
                  {isTr
                    ? '[a, b] aralığında x₁ < x₂ olacak şekilde herhangi iki nokta seçelim.'
                    : 'Let x₁ and x₂ be any two points in [a, b] with x₁ < x₂.'}
                </li>
                <li>
                  {isTr
                    ? 'f fonksiyonu [x₁, x₂] kapalı aralığında sürekli ve (x₁, x₂) açık aralığında türevlenebilir olduğundan, Ortalama Değer Teoremi (MVT) gereği:'
                    : 'Since f is continuous on [x₁, x₂] and differentiable on (x₁, x₂), by the Mean Value Theorem:'}
                  <div className="my-2 rounded bg-slate-900 p-2 font-mono text-center text-cyan-300">
                    f(x₂) - f(x₁) = f&apos;(c) · (x₂ - x₁) &emsp; (c ∈ (x₁, x₂))
                  </div>
                </li>
                <li>
                  {isTr
                    ? 'x₁ < x₂ olduğundan (x₂ - x₁) > 0 farkı kesinlikle pozitiftir.'
                    : 'Since x₁ < x₂, the difference (x₂ - x₁) is strictly positive.'}
                </li>
                <li>
                  {isTr
                    ? 'Hipotez gereği f\'(c) > 0 olduğundan, pozitif iki sayının çarpımı pozitiftir: f(x₂) - f(x₁) > 0, yani f(x₁) < f(x₂).'
                    : 'Since f\'(c) > 0 by hypothesis, the product is positive: f(x₂) - f(x₁) > 0, so f(x₁) < f(x₂).'}
                </li>
                <li>
                  {isTr
                    ? 'Dolayısıyla f fonksiyonu [a, b] üzerinde kesin artandır. (f\' < 0 durumu da tamamen benzer şekilde kanıtlanır). ∎'
                    : 'Thus f is strictly increasing on [a, b]. (The decreasing case f\' < 0 is proved analogously). ∎'}
                </li>
              </ol>
            </div>
          </article>

          {/* Layer 6: First Derivative Test */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 6 · TEOREM 4' : 'LAYER 6 · THEOREM 4'}</span>
            <h3 className="layer-title">
              {isTr
                ? 'Teorem 4: Yerel Ekstremumlar İçin Birinci Türev Testi'
                : 'Theorem 4: The First Derivative Test for Local Extrema'}
            </h3>
            <div className="math-box">
              <p className="text-slate-200">
                {isTr
                  ? 'c noktası f fonksiyonunun bir kritik noktası olsun (f\'(c) = 0 veya f\'(c) tanımsız). f, c\'yi içeren bir (a, b) açık aralığında sürekli olsun:'
                  : 'Let c be a critical point of a continuous function f (f\'(c) = 0 or f\'(c) undefined):'}
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-amber-500/40 bg-amber-950/20 p-3">
                  <div className="font-bold text-amber-300">
                    {isTr ? '1. Yerel Maksimum' : '1. Local Maximum'}
                  </div>
                  <div className="mt-1 font-mono text-xs text-white">+ → -</div>
                  <p className="mt-1 text-xs text-slate-300">
                    {isTr
                      ? 'f\' işareti c\'nin solunda pozitiften sağında negatife geçer.'
                      : 'f\' changes from positive to negative at c.'}
                  </p>
                </div>

                <div className="rounded-lg border border-cyan-500/40 bg-cyan-950/20 p-3">
                  <div className="font-bold text-cyan-300">
                    {isTr ? '2. Yerel Minimum' : '2. Local Minimum'}
                  </div>
                  <div className="mt-1 font-mono text-xs text-white">- → +</div>
                  <p className="mt-1 text-xs text-slate-300">
                    {isTr
                      ? 'f\' işareti c\'nin solunda negatiften sağında pozitife geçer.'
                      : 'f\' changes from negative to positive at c.'}
                  </p>
                </div>

                <div className="rounded-lg border border-purple-500/40 bg-purple-950/20 p-3">
                  <div className="font-bold text-purple-300">
                    {isTr ? '3. Ekstremum Yok' : '3. No Extremum'}
                  </div>
                  <div className="mt-1 font-mono text-xs text-white">+ → + veya - → -</div>
                  <p className="mt-1 text-xs text-slate-300">
                    {isTr
                      ? 'f\' işareti değişmez; fonksiyon tırmanmaya veya inmeye devam eder.'
                      : 'f\' does not change sign; function continues rising or falling.'}
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* Layer 7: 4-Step Sign Chart Procedure */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 7 · 4 ADIMLI METODOLOJİ' : 'LAYER 7 · 4-STEP PROCEDURE'}</span>
            <h3 className="layer-title">
              {isTr ? 'İşaret Tablosu Kurma Metodolojisi' : 'Sign Chart Construction Methodology'}
            </h3>
            <div className="space-y-2 text-sm text-slate-200">
              <div className="flex gap-3">
                <span className="font-bold text-emerald-400">1.</span>
                <p>
                  <strong>{isTr ? 'Kritik Noktaları Bul:' : 'Find Critical Points:'}</strong>{' '}
                  {isTr ? 'f\'(x) = 0 denklemini çözün ve f\'(x)\'in tanımsız olduğu noktaları listeleyin.' : 'Solve f\'(x) = 0 and list points where f\'(x) is undefined.'}
                </p>
              </div>
              <div className="flex gap-3">
                <span className="font-bold text-emerald-400">2.</span>
                <p>
                  <strong>{isTr ? 'Aralıkları Böl:' : 'Partition Domain:'}</strong>{' '}
                  {isTr ? 'Sayı doğrusunu kritik noktalara ve tanım kümesi süreksizliklerine göre açık aralıklara ayırın.' : 'Divide the number line into open intervals using critical points.'}
                </p>
              </div>
              <div className="flex gap-3">
                <span className="font-bold text-emerald-400">3.</span>
                <p>
                  <strong>{isTr ? 'Test Değeri Seç:' : 'Pick Test Values:'}</strong>{' '}
                  {isTr ? 'Her aralık içinden pratik bir test noktası k seçip f\'(k) işaretini (+ veya -) belirleyin.' : 'Select a test value k in each interval and evaluate sign of f\'(k).'}
                </p>
              </div>
              <div className="flex gap-3">
                <span className="font-bold text-emerald-400">4.</span>
                <p>
                  <strong>{isTr ? 'Sonuç Çıkar:' : 'Conclude Extrema:'}</strong>{' '}
                  {isTr ? 'İşaret değişimlerine göre Teorem 4 ile yerel tepe, çukur veya terasları belirleyin.' : 'Apply Theorem 4 to classify peaks, valleys, and saddle terraces.'}
                </p>
              </div>
            </div>
          </article>

          {/* Layer 8: Endpoints Behavior */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 8 · UÇ NOKTALAR' : 'LAYER 8 · ENDPOINTS'}</span>
            <h3 className="layer-title">
              {isTr ? 'Kapalı Aralık Uç Noktalarında 1. Türev Testi' : '1st Derivative Test at Domain Endpoints'}
            </h3>
            <p className="layer-text">
              {isTr
                ? 'Sol uç nokta a\'da: Sağ türev f\'(x) < 0 ise f sağa doğru azalır ⇒ a bir YEREL MAKSİMUMDUR. Sağ türev f\'(x) > 0 ise a bir YEREL MİNİMUMDUR. Sağ uç nokta b\'de ise mantık tersinedir: f\'(x) > 0 ise sola doğru alçalır ⇒ b bir YEREL MAKSİMUMDUR.'
                : 'At left endpoint a: If right derivative f\'(x) < 0, f decreases to the right ⇒ a is a LOCAL MAXIMUM. If f\'(x) > 0 ⇒ a is a LOCAL MINIMUM. At right endpoint b, the logic inverts: If f\'(x) > 0 ⇒ b is a LOCAL MAXIMUM.'}
            </p>
          </article>
        </div>
      )}

      {/* Tab 3: Models, AI & Traps */}
      {activeTab === 'examples-ai-and-traps' && (
        <div
          id="panel-mono-ai-traps"
          role="tabpanel"
          aria-labelledby="tab-mono-ai-traps"
          className="lesson-content space-y-6"
        >
          {/* Layer 9: AI Optimization Bridge */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 9 · KÖPRÜ (YAPAY ZEKÂ)' : 'LAYER 9 · BRIDGE (AI OPTIMIZATION)'}</span>
            <h3 className="layer-title">
              {isTr
                ? 'Derin Öğrenmede Gradyan Yönü, Eyer Noktaları ve Momentum'
                : 'Gradient Direction, Saddle Points, and Momentum in Deep Learning'}
            </h3>
            <p className="layer-text">
              {isTr
                ? 'Yapay zekâ modellerinin optimizasyonunda (örneğin sinir ağı ağırlık güncellemelerinde), kayıp fonksiyonunun azalan yönde ilerlemesi zorunludur: w_{t+1} = w_t - η ∇f(w_t). Buradaki eksi işareti (-), 1. türevin işaretinin tersine giderek fonksiyonu kesin olarak azalan aralığa çekme arzusunu temsil eder.'
                : 'In AI optimization (neural network weight updates), the loss function must decrease: w_{t+1} = w_t - η ∇f(w_t). The negative sign moves opposite to the derivative sign, seeking strictly decreasing intervals.'}
            </p>
            <div className="mt-3 rounded-lg border border-indigo-500/30 bg-indigo-950/20 p-3 text-xs text-slate-300">
              <strong className="text-indigo-300">
                {isTr ? 'Plato ve Eyer Noktası Tehlikesi (Vanishing Gradient):' : 'Plateau and Saddle Point Hazard:'}
              </strong>
              <p className="mt-1">
                {isTr
                  ? 'f(x) = x³ modelinde olduğu gibi, f\'(0) = 0 olmasına rağmen nokta bir minimum değildir (teras/plato). Standart gradyan inişi (SGD), gradyan sıfıra yaklaştığı için burada durur ve takılır. Momentum algoritması (v_{t+1} = β v_t + ∇f) ise geçmiş eğimlerin momentumunu koruyarak bu düzlükten fırlayıp gerçek minimuma doğru yol alır.'
                  : 'Like f(x) = x³, where f\'(0) = 0 without being a minimum, vanilla SGD stalls on plateaus because the gradient vanishes. Momentum (v_{t+1} = β v_t + ∇f) preserves past velocity to shoot through these flat regions.'}
              </p>
            </div>
          </article>

          {/* Layer 10: Common Pitfalls */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 10 · TUZAKLAR & YANILGILAR' : 'LAYER 10 · PITFALLS & MISCONCEPTIONS'}</span>
            <h3 className="layer-title">
              {isTr ? 'Öğrencilerin En Çok Düştüğü 3 Kritik Hata' : 'Top 3 Student Misconceptions'}
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="rounded-lg border border-rose-500/20 bg-rose-950/20 p-3">
                <strong className="text-rose-300">
                  {isTr ? 'Tuzak 1: "f\'(c) = 0 ise kesinlikle tepe veya çukur vardır."' : 'Pitfall 1: "f\'(c) = 0 always means a peak or valley."'}
                </strong>
                <p className="mt-1 text-xs">
                  {isTr
                    ? 'YANLIŞ! f(x) = x³ fonksiyonunda f\'(0) = 0\'dır fakat 0\'ın her iki yanında türev pozitiftir (+ → +). Fonksiyon artmaya devam eder, ekstremum YOKTUR.'
                    : 'FALSE! For f(x) = x³, f\'(0) = 0, but the derivative is positive on both sides (+ → +). There is NO local extremum.'}
                </p>
              </li>
              <li className="rounded-lg border border-rose-500/20 bg-rose-950/20 p-3">
                <strong className="text-rose-300">
                  {isTr ? 'Tuzak 2: "Türevi olmayan noktalarda ekstremum aranmaz."' : 'Pitfall 2: "Points without derivatives cannot be extrema."'}
                </strong>
                <p className="mt-1 text-xs">
                  {isTr
                    ? 'YANLIŞ! f(x) = |x| fonksiyonunda x = 0\'da türev yoktur fakat türev işareti - \'den + \'ya geçer. Bu nokta global bir minimumdur!'
                    : 'FALSE! For f(x) = |x|, no derivative exists at x = 0, yet the sign changes from - to +, making it a global minimum!'}
                </p>
              </li>
              <li className="rounded-lg border border-rose-500/20 bg-rose-950/20 p-3">
                <strong className="text-rose-300">
                  {isTr ? 'Tuzak 3: "Test değerini türevde değil orijinal fonksiyonda hesaplamak."' : 'Pitfall 3: "Evaluating test points in f(x) instead of f\'(x)."'}{' '}
                </strong>
                <p className="mt-1 text-xs">
                  {isTr
                    ? 'İşaret tablosu fonksiyonun yüksekliğini değil, EĞİMİNİ (+/-) inceler. Test noktaları mutlaka f\'(x)\'e yazılmalıdır.'
                    : 'The sign chart tracks SLOPE (+/-), not height. Test values must be evaluated in f\'(x), never f(x).'}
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
                    ? 'Soru 1: f\'(x) = (x - 2)²(x + 1) türevine sahip bir fonksiyon için x = 2 bir yerel ekstremum mudur?'
                    : 'Q1: For a function with f\'(x) = (x - 2)²(x + 1), is x = 2 a local extremum?'}
                </p>
                <p className="mt-2 text-slate-400">
                  {isTr
                    ? 'Cevap: Hayır! (x - 2)² çift katlı kök olduğundan x = 2 civarında işaret değiştirmez (+ → +). Dolayısıyla x = 2 bir teras noktasıdır, ekstremum değildir.'
                    : 'Answer: No! Since (x - 2)² is squared, the derivative does not change sign (+ → +) at x = 2. It is a terrace point, not an extremum.'}
                </p>
              </div>

              <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-3">
                <p className="font-semibold text-white">
                  {isTr
                    ? 'Soru 2: f\'(x) bir kritik noktada - \'den + \'ya geçerse hangi teorem gereği minimum oluşur?'
                    : 'Q2: By which theorem does a minimum occur when f\'(x) changes from - to +?'}
                </p>
                <p className="mt-2 text-slate-400">
                  {isTr
                    ? 'Cevap: Thomas Teorem 4 (Birinci Türev Testi). Solunda azalan, sağında artan olduğu için c noktası yerel bir vadi tabanıdır.'
                    : 'Answer: Thomas Theorem 4 (First Derivative Test). Decreasing on the left and increasing on the right forms a local valley.'}
                </p>
              </div>
            </div>
          </article>

          {/* Layer 14 & 15: Summary & Citation */}
          <article className="layer-card border-emerald-500/30 bg-emerald-950/10">
            <span className="layer-tag">{isTr ? 'KATMAN 14 & 15 · ÖZET & ATIF' : 'LAYER 14 & 15 · SUMMARY & CITATION'}</span>
            <h3 className="layer-title">
              {isTr ? 'Özet ve Kaynakça' : 'Summary & Citation'}
            </h3>
            <p className="layer-text">
              {isTr
                ? 'Birinci Türev Testi, türevin cebirsel işaretini geometriye tercüme eden en güçlü analitik araçtır. Kritik noktalar (f\'=0 veya tanımsız) test noktası aralıklarıyla kuşatılır; işaret değişimi dağın zirvesini veya vadinin tabanını hatasız ortaya koyar.'
                : 'The First Derivative Test translates the algebraic sign of the derivative into geometry. Critical points are bounded by test intervals; sign changes pinpoint summits and valleys reliably.'}
            </p>
            <div className="mt-3 border-t border-slate-700/60 pt-3 text-xs text-slate-400">
              <p>
                <strong>{isTr ? 'Kaynak Kitap:' : 'Source:'}</strong> George B. Thomas Jr., Maurice D. Weir, Joel Hass. <em>Thomas’ Calculus</em>, 13th Edition, Chapter 4.3 “Monotonic Functions and the First Derivative Test”, pp. 242–248.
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
