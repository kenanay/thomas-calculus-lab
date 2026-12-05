'use client';

import React, { useState } from 'react';

type FiniteSumsLessonProps = Readonly<{
  locale: string;
}>;

export function FiniteSumsLesson({ locale }: FiniteSumsLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'area-and-rules' | 'convergence-and-kinematics' | 'ai-and-traps'>(
    'area-and-rules'
  );

  return (
    <section className="lesson-panel" aria-labelledby="finite-sums-lesson-heading">
      <div className="section-header">
        <h2 id="finite-sums-lesson-heading" className="section-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Sonlu Toplamlarla Alan Tahmini'
            : '📚 15-Layer Pedagogy: Area and Estimating with Finite Sums'}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §5.1 (s. 299–310)"}</span>
      </div>

      {/* Tab Navigation */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-finite-area-rules"
          aria-selected={activeTab === 'area-and-rules'}
          aria-controls="panel-finite-area-rules"
          className={`tab-btn ${activeTab === 'area-and-rules' ? 'active' : ''}`}
          onClick={() => setActiveTab('area-and-rules')}
        >
          {isTr ? '1. Alan Problemi & Riemann Kuralları' : '1. The Area Problem & Riemann Rules'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-finite-convergence"
          aria-selected={activeTab === 'convergence-and-kinematics'}
          aria-controls="panel-finite-convergence"
          className={`tab-btn ${activeTab === 'convergence-and-kinematics' ? 'active' : ''}`}
          onClick={() => setActiveTab('convergence-and-kinematics')}
        >
          {isTr ? '2. Yakınsama Hızı & Kinematik' : '2. Convergence Rates & Kinematics'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-finite-ai-traps"
          aria-selected={activeTab === 'ai-and-traps'}
          aria-controls="panel-finite-ai-traps"
          className={`tab-btn ${activeTab === 'ai-and-traps' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-and-traps')}
        >
          {isTr ? '3. Yapay Zekâ & Tuzaklar' : '3. AI Bridge & Misconceptions'}
        </button>
      </div>

      {/* Tab 1: Area Problem and Riemann Rules */}
      {activeTab === 'area-and-rules' && (
        <div
          id="panel-finite-area-rules"
          role="tabpanel"
          aria-labelledby="tab-finite-area-rules"
          className="space-y-6 text-sm text-slate-300 leading-relaxed"
        >
          {/* Layer 1: Intuitive Hook */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 1 · SEZGİSEL KANCA' : 'LAYER 1 · INTUITIVE HOOK'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr
                ? 'Eğrileri Düzleştirmek: Arşimet’in Tükenme Yönteminden Piksel Sayımına'
                : 'Flattening Curves: From Archimedes Exhaustion to Pixel Counting'}
            </h3>
            <p>
              {isTr
                ? 'Bir odanın dikdörtgen zeminini halıyla kaplamak basittir: boy × en. Peki bir nehir kıyısının veya kubbe tavanın alanını nasıl hesaplarız? Antik Yunan matematikçisi Arşimet, dairenin içine ve dışına çokgenler çizerek daire alanını iki sınır arasına sıkıştırmıştı. Modern kalkülüste aynı deha dikdörtgenlerle yaşatılır: Eğrinin altındaki bölgeyi n adet ince dikey şeride böler, her şeridi bir dikdörtgenle yaklaştırırız. Şeritler inceldikçe dikdörtgenlerin basamaklı testere dişi profili, eğrinin pürüzsüz hatlarıyla birebir örtüşür.'
                : 'Tiling a rectangular room is straightforward: length × width. But how do we compute the acreage under an irregular riverbank or parabola? Archimedes approximated the area of a circle by sandwiching it between inscribed and circumscribed polygons. In calculus, we partition the region under y = f(x) into n vertical strips of width Δx = (b - a)/n. As the rectangles become microscopically thin, their stepped serrated profile fuses into the smooth curve.'}
            </p>
          </div>

          {/* Layer 2: Mathematical Definition */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 2 · MATEMATİKSEL TANIM VE BÖLÜNTÜ' : 'LAYER 2 · FORMAL PARTITION & RECTANGLES'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Aralık Bölüntüsü (Partition) ve Dilim Genişliği' : 'Interval Partition & Strip Width'}
            </h3>
            <div className="rounded-lg bg-slate-950/70 p-3.5 border border-slate-800 font-mono text-xs text-amber-200">
              {"Δx = (b - a) / n,   x_k = a + k · Δx,   k = 0, 1, ..., n"}
            </div>
            <p className="mt-2 text-xs">
              {isTr
                ? '[a, b] aralığı n adet eşit genişlikte [x_{k-1}, x_k] alt aralığına ayrılır. Her aralıkta seçilen bir c_k örnekleme noktasındaki f(c_k) değeri dikdörtgenin yüksekliğini, f(c_k)·Δx ise o dilimin alanını verir.'
                : 'The interval [a, b] is divided into n equal subintervals [x_{k-1}, x_k]. Choosing a sample point c_k in each subinterval gives rectangle height f(c_k) and strip area f(c_k)·Δx.'}
            </p>
          </div>

          {/* Layer 3: Sandwich Squeeze Proof */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 3 · SIKIŞTIRMA (SANDWICH) TEOREMİ & İSPAT' : 'LAYER 3 · THE SANDWICH THEOREM & RIGOROUS PROOF'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr
                ? 'Monoton Fonksiyonlarda Alt ve Üst Toplamların Sıkışması'
                : 'Squeezing Upper and Lower Sums for Monotonic Functions'}
            </h3>
            <div className="rounded-lg bg-slate-950/70 p-3.5 border border-slate-800 text-xs space-y-2">
              <p className="font-semibold text-slate-200">
                {isTr
                  ? 'f(x), [a, b] üzerinde sürekli ve azalan bir fonksiyon olsun. Her n için: R_n ≤ Gerçek Alan A ≤ L_n.'
                  : 'Let f(x) be continuous and decreasing on [a, b]. For any n: R_n ≤ True Area A ≤ L_n.'}
              </p>
              <div className="border-t border-slate-800 pt-2 text-slate-300">
                <strong>{isTr ? 'İspat (Hata Sınırı):' : 'Proof (Error Bound):'}</strong>
                <p className="mt-1">
                  {isTr
                    ? 'L_n ile R_n arasındaki fark, tüm ara terimlerin birbirini götürdüğü bir teleskopik toplam oluşturur: L_n - R_n = [f(a) - f(b)] · Δx = [f(a) - f(b)] · (b - a)/n. n → ∞ limitinde (b - a)/n → 0 olduğundan: lim (L_n - R_n) = 0 olur. Sıkıştırma (Sandwich) Teoremi gereğince alt ve üst toplamlar aynı A limitine yakınsamak zorundadır. ■'
                    : 'The difference between L_n and R_n forms a telescoping sum where intermediate values cancel: L_n - R_n = [f(a) - f(b)] · Δx = [f(a) - f(b)] · (b - a)/n. As n → ∞, (b - a)/n → 0, yielding lim (L_n - R_n) = 0. By the Squeeze Theorem, both upper and lower approximations converge to the unique true area A. ■'}
                </p>
              </div>
            </div>
          </div>

          {/* Layer 4: Geometric Interpretation */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 4 · GEOMETRİK YORUM' : 'LAYER 4 · GEOMETRIC INTERPRETATION'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Dikdörtgen Taşmaları ve Boşlukların Dengelenmesi' : 'Rectangle Overhangs and Gap Balancing'}
            </h3>
            <p>
              {isTr
                ? 'LRAM veya RRAM tek taraflı seçim yaptığı için dikdörtgenler ya tamamen eğrinin dışına taşar ya da eğrinin altında boşluk bırakır. MRAM (Orta Nokta) yönteminde ise dikdörtgenin üst kenarı eğriyi tam ortasından keser: eğrinin üstünde kalan üçgenimsi taşma ile altında kalan üçgenimsi boşluk birbirini neredeyse kusursuz bir şekilde dengeler.'
                : 'In LRAM or RRAM, rectangles consistently overshoot or undershoot the curve across monotonic intervals. In MRAM (Midpoint Rule), the rectangle top edge bisects the curve segment: the triangular excess outside the curve almost perfectly cancels the triangular deficit inside, yielding second-order accuracy.'}
            </p>
          </div>

          {/* Layer 5: Algebraic Formulas */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 5 · CEBİRSEL FORMÜLLER' : 'LAYER 5 · ALGEBRAIC QUADRATURE FORMULAS'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? '4 Temel Sonlu Toplam Kuralı' : '4 Canonical Finite Sum Rules'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
              <div className="rounded-lg bg-slate-950/70 p-2.5 border border-slate-800 text-sky-200">
                <strong>LRAM:</strong> ∑ f(x_{'{k-1}'}) · Δx
              </div>
              <div className="rounded-lg bg-slate-950/70 p-2.5 border border-slate-800 text-indigo-200">
                <strong>RRAM:</strong> ∑ f(x_k) · Δx
              </div>
              <div className="rounded-lg bg-slate-950/70 p-2.5 border border-slate-800 text-amber-200">
                <strong>MRAM:</strong> ∑ f((x_{'{k-1}'}+x_k)/2) · Δx
              </div>
              <div className="rounded-lg bg-slate-950/70 p-2.5 border border-slate-800 text-emerald-200">
                <strong>Yamuk:</strong> (L_n + R_n) / 2
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Convergence and Kinematics */}
      {activeTab === 'convergence-and-kinematics' && (
        <div
          id="panel-finite-convergence"
          role="tabpanel"
          aria-labelledby="tab-finite-convergence"
          className="space-y-6 text-sm text-slate-300 leading-relaxed"
        >
          {/* Layer 6: Error Analysis */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 6 · HATA ANALİZİ VE YAKINSAMA HIZI' : 'LAYER 6 · ERROR CONVERGENCE RATES'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Birinci Mertebe O(1/n) vs İkinci Mertebe O(1/n²)' : 'First-Order O(1/n) vs Second-Order O(1/n²)'}
            </h3>
            <p>
              {isTr
                ? 'LRAM ve RRAM yöntemlerinde hata O(1/n) oranında azalır; yani hatayı yarıya indirmek için dikdörtgen sayısını iki katına çıkarmak gerekir. MRAM ve Yamuk kurallarında ise hata O(1/n²) ile küçülür; n iki katına çıktığında hata dörtte birine (1/4) düşer! Bu nedenle 10 dilimli bir MRAM yaklaşımı, 100 dilimli bir LRAM yaklaşımından bile daha hassas sonuç verebilir.'
                : 'In LRAM and RRAM, error decays linearly as O(1/n); halving the error requires doubling the rectangle count. In MRAM and Trapezoid rules, error drops quadratically as O(1/n²); doubling n slashes the error to one quarter (1/4)! Consequently, a 10-slice MRAM approximation often outperforms a 100-slice LRAM.'}
            </p>
          </div>

          {/* Layer 7: Thomas Canonical Parabola Example */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 7 · THOMAS KANONİK ÖRNEK 1 (s. 300)' : 'LAYER 7 · THOMAS CANONICAL EXAMPLE 1 (p. 300)'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'f(x) = 1 - x² Parabolünün [0, 1] Aralığında n = 4 Hesabı' : 'Parabola f(x) = 1 - x² on [0, 1] with n = 4'}
            </h3>
            <div className="space-y-1.5 font-mono text-xs">
              <p className="text-sky-300">Δx = (1 - 0) / 4 = 0.25</p>
              <p>L₄ = 0.25 · [f(0) + f(0.25) + f(0.5) + f(0.75)] = 0.25 · [1 + 0.9375 + 0.75 + 0.4375] = <strong>0.78125</strong> (Üst)</p>
              <p>R₄ = 0.25 · [f(0.25) + f(0.5) + f(0.75) + f(1)] = 0.25 · [0.9375 + 0.75 + 0.4375 + 0] = <strong>0.53125</strong> (Alt)</p>
              <p className="text-amber-300">M₄ = 0.25 · [f(0.125) + f(0.375) + f(0.625) + f(0.875)] = <strong>0.671875</strong></p>
              <p className="text-emerald-300">Analitik Kesin Alan = ∫₀¹ (1 - x²) dx = [x - x³/3]₀¹ = 1 - 1/3 = <strong>2/3 ≈ 0.666667</strong></p>
            </div>
          </div>

          {/* Layer 8: Kinematic Physical Interpretation */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 8 · KİNEMATİK: HIZDAN MESAFE HESABI' : 'LAYER 8 · KINEMATICS: DISTANCE FROM VELOCITY'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Hız Eğrisinin Altındaki Alan = Toplam Katedilen Yol' : 'Area Under the Velocity Curve = Total Distance Traveled'}
            </h3>
            <p>
              {isTr
                ? 'Sabit hızda mesafe = hız × zaman formülü bir dikdörtgenin alanıdır. Hız v(t) sürekli değiştiğinde, zamanı küçük Δt aralıklarına bölerek her aralıkta v(t_k)·Δt yol parçacıklarını toplarız. Bu sonlu toplam, aracın odometresinin (kilometre sayacının) mekanik veya dijital olarak yaptığı işlemin ta kendisidir.'
                : 'At constant speed, distance = speed × time represents the area of a single rectangle. When velocity v(t) varies continuously, slicing time into small Δt intervals accumulates infinitesimal displacements v(t_k)·Δt. This finite sum is the exact physical mechanism powering a vehicle odometer.'}
            </p>
          </div>

          {/* Layer 9: Average Value */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 9 · BİR FONKSİYONUN ORTALAMA DEĞERİ' : 'LAYER 9 · AVERAGE VALUE ESTIMATION'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Sürekli Bir Eğrinin Ortalama Yüksekliği' : 'Average Height of a Continuous Curve'}
            </h3>
            <p>
              {isTr
                ? 'Sonlu sayıda sayının aritmetik ortalaması (y₁ + y₂ + ... + y_n) / n ile bulunur. y_k = f(c_k) ve n = (b - a)/Δx yazıldığında ortalama: [1/(b - a)] ∑ f(c_k)·Δx haline gelir. Yani fonksiyonun ortalama değeri, eğri altındaki toplam alanın taban uzunluğuna (b - a) bölünmesidir.'
                : 'The arithmetic mean of n numbers is (y₁ + ... + y_n) / n. Substituting y_k = f(c_k) and 1/n = Δx / (b - a) transforms this into [1/(b - a)] ∑ f(c_k)·Δx. The continuous average value is simply the area under the curve divided by the base width (b - a).'}
            </p>
          </div>
        </div>
      )}

      {/* Tab 3: AI and Traps */}
      {activeTab === 'ai-and-traps' && (
        <div
          id="panel-finite-ai-traps"
          role="tabpanel"
          aria-labelledby="tab-finite-ai-traps"
          className="space-y-6 text-sm text-slate-300 leading-relaxed"
        >
          {/* Layer 10: AI Bridge */}
          <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400 block mb-1">
              {isTr ? 'KATMAN 10 · YAPAY ZEKÂ KÖPRÜSÜ' : 'LAYER 10 · ARTIFICIAL INTELLIGENCE BRIDGE'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr
                ? 'AUC-ROC / PR Metrikleri ve Monte Carlo Sayısal İntegrasyonu'
                : 'AUC-ROC / PR Metrics and Monte Carlo Numerical Integration'}
            </h3>
            <p>
              {isTr
                ? "Makine öğreniminde model değerlendirme metriklerinin şahı olan AUC-ROC (Area Under Receiver Operating Characteristic Curve), sınıflandırma eşikleri boyunca çizilen eğrinin yamuk toplamıdır. Ayrıca yüksek boyutlu yapay zekâda (örneğin Difüzyon Modelleri ve VAE'ler) analitik integral alınamadığında, aralık rastgele örneklenerek Monte Carlo toplamı (stokastik Riemann toplamı) ile alan hesaplanır."
                : "In modern machine learning, the gold standard for model evaluation—AUC-ROC—is computed via the trapezoidal rule over threshold sweeps. In high-dimensional generative architectures (Diffusion Models, VAEs) where analytical integration is intractable, expectations are estimated through Monte Carlo integration, which is mathematically a stochastic Riemann summation."}
            </p>
          </div>

          {/* Layer 11: Common Misconceptions */}
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 11 · TUZAKLAR & YANILGILAR' : 'LAYER 11 · CRITICAL MISCONCEPTIONS'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Öğrencilerin En Çok Düştüğü 3 Kritik Hata' : '3 Critical Student Misconceptions'}
            </h3>
            <div className="space-y-3 text-xs">
              <div>
                <strong className="text-amber-300">
                  {isTr ? 'Tuzak 1: "LRAM daima alt toplam, RRAM daima üst toplamdır yanılgısı."' : 'Trap 1: "Believing LRAM is always a lower sum and RRAM is always an upper sum."'}
                </strong>
                <p>
                  {isTr
                    ? 'Bu kural yalnızca artan fonksiyonlar için geçerlidir! Azalan fonksiyonlarda (örneğin f(x) = 1 - x²), sol uç her zaman sağ uçtan daha yüksek olduğu için LRAM üst toplam (overestimate), RRAM ise alt toplam (underestimate) olur.'
                    : 'This holds solely for increasing functions! For decreasing functions (e.g. f(x) = 1 - x²), the left edge is strictly taller, making LRAM an upper sum and RRAM a lower sum.'}
                </p>
              </div>
              <div>
                <strong className="text-amber-300">
                  {isTr ? 'Tuzak 2: "Δx genişliğiyle çarpmayı unutmak."' : 'Trap 2: "Forgetting to multiply by strip width Δx."'}
                </strong>
                <p>
                  {isTr
                    ? 'Yalnızca f(c_k) değerlerini toplayıp Δx = (b - a)/n ile çarpmamak yapılan en yaygın cebirsel hatadır. Toplamın boyutu alan değil, yüksekliklerin toplamı olur.'
                    : 'Summing heights f(c_k) without scaling by Δx = (b - a)/n yields a dimension of length rather than area.'}
                </p>
              </div>
              <div>
                <strong className="text-amber-300">
                  {isTr ? 'Tuzak 3: "MRAM ile Yamuk kuralını aynı şey sanmak."' : 'Trap 3: "Confusing MRAM with the Trapezoidal rule."'}
                </strong>
                <p>
                  {isTr
                    ? 'MRAM orta noktadaki fonksiyon değerini alır: f((x₁ + x₂)/2). Yamuk kuralı ise uçlardaki değerlerin ortalamasını alır: (f(x₁) + f(x₂))/2. Doğrusal olmayan eğrilerde bu iki değer kesinlikle farklıdır!'
                    : 'MRAM evaluates the function at the midpoint: f((x₁ + x₂)/2). The Trapezoid rule averages the endpoint evaluations: (f(x₁) + f(x₂))/2. For non-linear curves, these produce distinct values!'}
                </p>
              </div>
            </div>
          </div>

          {/* Layer 12: Concept Quiz */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 12 · KAVRAM DENETİMİ (QUIZ)' : 'LAYER 12 · CONCEPT QUIZ'}
            </span>
            <div className="space-y-4 text-xs">
              <div>
                <p className="font-semibold text-slate-200">
                  {isTr
                    ? "Soru 1: f(x) = 1 - x² fonksiyonu için n = 4 iken neden R₄ < 2/3 < L₄ eşitsizliği sağlanır?"
                    : "Question 1: For f(x) = 1 - x² with n = 4, why does R₄ < 2/3 < L₄ strictly hold?"}
                </p>
                <p className="text-slate-400 mt-1">
                  {isTr
                    ? 'Cevap: [0, 1] aralığında f\'(x) = -2x ≤ 0 olduğundan fonksiyon kesin azalandır. Her alt aralıkta sol uç en büyük değeri (f(x_{k-1}) ≥ f(x)), sağ uç ise en küçük değeri (f(x_k) ≤ f(x)) alır. Bu nedenle L₄ üst toplam (0.78125), R₄ alt toplamdır (0.53125).'
                    : 'Answer: Since f\'(x) = -2x ≤ 0 on [0, 1], the function is strictly decreasing. The left endpoint is the maximum on each slice and the right endpoint is the minimum, rigorously sandwiching the exact area 2/3 between R₄ (0.53125) and L₄ (0.78125).'}
                </p>
              </div>

              <div>
                <p className="font-semibold text-slate-200">
                  {isTr
                    ? "Soru 2: MRAM neden LRAM ve RRAM'den çok daha hızlı kesin değere yakınsar?"
                    : "Question 2: Why does MRAM converge to the exact area significantly faster than LRAM or RRAM?"}
                </p>
                <p className="text-slate-400 mt-1">
                  {isTr
                    ? 'Cevap: MRAM dikdörtgeninin tepe kenarı eğriyi ortadan keser. Dikdörtgenin eğrinin üzerinde kalan üçgenimsi taşma parçası, eğrinin altında kalan boşluk parçasını birinci mertebeden dengeler ve net hata O(1/n²) mertebesine iner.'
                    : 'Answer: The top of the MRAM rectangle bisects the curve slice. The triangular overshoot above the curve cancels the triangular undershoot beneath it to first order, accelerating convergence from O(1/n) to O(1/n²).'}
                </p>
              </div>
            </div>
          </div>

          {/* Layer 13-15: Summary, Next Step, Attribution */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 13, 14 & 15 · ÖZET, MÜFREDAT KÖPRÜSÜ & ATIF' : 'LAYERS 13-15 · SUMMARY, ROADMAP & CITATION'}
            </span>
            <p className="mb-2">
              {isTr
                ? 'Sonlu toplamlar, eğrilerin altındaki alanı dikdörtgen basamaklarıyla yaklaştırarak integral hesabının temelini atar. Bir sonraki konu olan 5.2 Sigma Notasyonu ve 5.3 Belirli İntegral, bu sonlu toplamların n → ∞ limitini alarak modern kalkülüsün zirvesine ulaşacaktır.'
                : 'Finite sums establish the foundational mechanics of integral calculus by approximating irregular areas through step functions. Next in 5.2 (Sigma Notation) and 5.3 (The Definite Integral), taking the limit n → ∞ will formalize continuous integration.'}
            </p>
            <div className="text-xs text-slate-400 space-y-1">
              <p><strong>Kaynak Kitap:</strong> George B. Thomas Jr., Maurice D. Weir, Joel Hass. Thomas’ Calculus, 13th Edition, Chapter 5.1 “Area and Estimating with Finite Sums”, pp. 299–310.</p>
              <p><strong>Geliştirici & Mimari:</strong> Kenan AY — Thomas’ Calculus Lab (2026).</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
