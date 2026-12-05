'use client';

import React, { useState } from 'react';

type NewtonLessonProps = Readonly<{
  locale: string;
}>;

export function NewtonLesson({ locale }: NewtonLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'tangent-and-cubic' | 'error-and-pathologies' | 'ai-and-traps'>(
    'tangent-and-cubic'
  );

  return (
    <section className="lesson-panel" aria-labelledby="newton-lesson-heading">
      <div className="section-header">
        <h2 id="newton-lesson-heading" className="section-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Newton Yöntemi'
            : "📚 15-Layer Pedagogy: Newton's Method"}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §4.7 (s. 276–284)"}</span>
      </div>

      {/* Tab Navigation */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-newton-tangent-cubic"
          aria-selected={activeTab === 'tangent-and-cubic'}
          aria-controls="panel-newton-tangent-cubic"
          className={`tab-btn ${activeTab === 'tangent-and-cubic' ? 'active' : ''}`}
          onClick={() => setActiveTab('tangent-and-cubic')}
        >
          {isTr ? '1. Teğet Doğrusu & Newton Temeli' : '1. Tangent Linearization & Foundations'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-newton-error-pathologies"
          aria-selected={activeTab === 'error-and-pathologies'}
          aria-controls="panel-newton-error-pathologies"
          className={`tab-btn ${activeTab === 'error-and-pathologies' ? 'active' : ''}`}
          onClick={() => setActiveTab('error-and-pathologies')}
        >
          {isTr ? '2. Hata Analizi & Patolojiler' : '2. Error Analysis & Pathologies'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-newton-ai-traps"
          aria-selected={activeTab === 'ai-and-traps'}
          aria-controls="panel-newton-ai-traps"
          className={`tab-btn ${activeTab === 'ai-and-traps' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-and-traps')}
        >
          {isTr ? '3. 2. Mertebe Optimizasyon & Tuzaklar' : '3. 2nd-Order Optimization & Traps'}
        </button>
      </div>

      {/* Tab 1: Tangent Linearization & Foundations */}
      {activeTab === 'tangent-and-cubic' && (
        <div
          id="panel-newton-tangent-cubic"
          role="tabpanel"
          aria-labelledby="tab-newton-tangent-cubic"
          className="space-y-6 text-sm text-slate-300 leading-relaxed"
        >
          {/* Layer 1: Intuitive Hook */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 1 · SEZGİSEL KANCA' : 'LAYER 1 · INTUITIVE HOOK'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr
                ? 'Çözülemeyen Denklemler ve Babil Kök Sezgisi'
                : 'Unsolvable Equations & Babylonian Root Intuition'}
            </h3>
            <p>
              {isTr
                ? 'İkinci derece denklemler için diskriminant formülümüz vardır. Ancak 5. derece polinomlar (Abel-Ruffini teoremi) veya cos(x) = x gibi transandantal denklemler için kapalı analitik formül yoktur. Çözüm nedir? Eğriyi tam durduğu noktada bir doğru (teğet) ile temsil etmek ve doğrunun sıfır noktasını bir sonraki tahmin olarak kullanmak! Bu teğet adımı bizi hedefe roket hızıyla yaklaştırır.'
                : 'While quadratic equations have closed formulas, degree-5 polynomials or transcendental equations like cos(x) = x have no algebraic solution. The breakthrough: replace the curve with its tangent line at our current guess, and trace where that tangent crosses the x-axis. That crossing point becomes our next, dramatically improved estimate.'}
            </p>
          </div>

          {/* Layer 2: Linearization Derivation */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 2 · ÇEKİRDEK FORMÜL VE LINEERLEŞTİRME TÜRETİMİ' : 'LAYER 2 · CORE FORMULA & LINEARIZATION DERIVATION'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Teğet Doğrusundan Newton Yinelemesine' : "From Tangent Line to Newton's Iteration"}
            </h3>
            <p className="mb-2">
              {isTr
                ? 'y = f(x) eğrisine (xₙ, f(xₙ)) noktasında teğet olan L(x) doğrusunun denklemi eğim m = f\'(xₙ) ile şöyledir:'
                : 'The tangent line L(x) to y = f(x) at (xₙ, f(xₙ)) with slope m = f\'(xₙ) is given by:'}
            </p>
            <div className="space-y-1.5 font-mono text-xs text-slate-200">
              <p>{"L(x) - f(xₙ) = f'(xₙ) · (x - xₙ)"}</p>
              <p>{"Teğetin x-eksenini kestiği nokta xₙ₊₁ için L(xₙ₊₁) = 0 koyarsak:"}</p>
              <p>{"0 - f(xₙ) = f'(xₙ) · (xₙ₊₁ - xₙ)"}</p>
              <p>{"f'(xₙ) · (xₙ₊₁ - xₙ) = -f(xₙ)"}</p>
              <p className="text-emerald-400 font-bold">{"xₙ₊₁ = xₙ - [ f(xₙ) / f'(xₙ) ]  (f'(xₙ) ≠ 0 olduğu sürece)"}</p>
            </div>
          </div>

          {/* Layer 3: Thomas Canonical Cubic Example */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 3 · THOMAS 13E KANONİK KÜBİK ÖRNEĞİ' : 'LAYER 3 · THOMAS 13E CANONICAL CUBIC EXAMPLE'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {"Thomas Örnek 1 (s. 277): f(x) = x³ - x - 1 = 0"}
            </h3>
            <p className="mb-2">
              {isTr
                ? 'f(1) = -1 < 0 ve f(2) = 5 > 0 olduğundan Ara Değer Teoremi (IVT) kökün [1, 2] aralığında olduğunu söyler. f\'(x) = 3x² - 1. x₀ = 1 başlangıç tahmini ile adım adım hesaplayalım:'
                : 'Since f(1) = -1 < 0 and f(2) = 5 > 0, the Intermediate Value Theorem ensures a root in [1, 2]. f\'(x) = 3x² - 1. Starting at x₀ = 1:'}
            </p>
            <div className="space-y-1.5 font-mono text-xs text-slate-200">
              <p>{"x₀ = 1.000000 ⟹ f(1) = -1, f'(1) = 2 ⟹ x₁ = 1 - (-1/2) = 1.500000"}</p>
              <p>{"x₁ = 1.500000 ⟹ f(1.5) = 0.875, f'(1.5) = 5.75 ⟹ x₂ = 1.5 - (0.875/5.75) ≈ 1.347826"}</p>
              <p>{"x₂ ≈ 1.347826 ⟹ f(x₂) ≈ 0.10068, f'(x₂) ≈ 4.4499 ⟹ x₃ ≈ 1.325200"}</p>
              <p className="text-emerald-400 font-bold">{"x₃ ≈ 1.325200 ⟹ x₄ ≈ 1.324718 (6 ondalık basamak kesinliği 4 adımda!)"}</p>
            </div>
          </div>

          {/* Layer 4: Babylonian Algorithm for Square Root */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 4 · BABİL KAREKÖK ALGORİTMASI İSPATI' : 'LAYER 4 · BABYLONIAN SQUARE ROOT PROOF'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {"f(x) = x² - a = 0 ⟹ Babil Aritmetik Ortalaması"}
            </h3>
            <p className="mb-2">
              {isTr
                ? 'a sayısının karekökünü bulmak f(x) = x² - a = 0 kökünü bulmaktır. f\'(x) = 2x. Newton formülünü uygulayalım:'
                : 'Finding the square root of a is solving f(x) = x² - a = 0. Here f\'(x) = 2x. Applying Newton:'}
            </p>
            <div className="space-y-1.5 font-mono text-xs text-slate-200">
              <p>{"xₙ₊₁ = xₙ - (xₙ² - a) / (2xₙ) = (2xₙ² - xₙ² + a) / (2xₙ) = (xₙ² + a) / (2xₙ)"}</p>
              <p className="text-amber-300 font-bold">{"xₙ₊₁ = (1/2) · (xₙ + a / xₙ)"}</p>
              <p className="text-slate-300 mt-2">
                {isTr
                  ? 'Bu tam olarak M.Ö. 1700 Babil kil tabletlerinde bulunan formüldür! Tahmin xₙ ile karşılık gelen a/xₙ çarpanının aritmetik ortalaması alınır. a = 2 ve x₀ = 1 için x₁ = 1.5, x₂ = 17/12 ≈ 1.416667, x₃ = 577/408 ≈ 1.41421568 olur.'
                  : 'This is the exact Babylonian method from 1700 BC: taking the arithmetic mean of current guess xₙ and complementary divisor a/xₙ. For a = 2 and x₀ = 1: x₁ = 1.5, x₂ = 17/12 ≈ 1.416667, x₃ = 577/408 ≈ 1.41421568.'}
              </p>
            </div>
          </div>

          {/* Layer 5: Transcendental Root Crossing */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 5 · TRANSANDANTAL KÖKLER (DOTTIE SAYISI)' : 'LAYER 5 · TRANSCENDENTAL ROOTS (DOTTIE NUMBER)'}
            </span>
            <p>
              {isTr
                ? 'cos(x) = x transandantal denklemi f(x) = cos(x) - x = 0 olarak yazılır. f\'(x) = -sin(x) - 1. Newton yinelemesi xₙ₊₁ = xₙ - [cos(xₙ) - xₙ] / [-sin(xₙ) - 1] haline gelir. Bu denklem bilimsel hesap makinelerinde cos tuşuna üst üste basıldığında beliren meşhur Dottie sayısı r ≈ 0.7390851332\'yi saniyeler içinde 15 basamak duyarlılıkla verir.'
                : 'The transcendental equation cos(x) = x rearranges to f(x) = cos(x) - x = 0. With f\'(x) = -sin(x) - 1, Newton iterates xₙ₊₁ = xₙ - (cos xₙ - xₙ)/(-sin xₙ - 1). This converges to the famous Dottie number r ≈ 0.7390851332 with 15-digit precision in a handful of steps.'}
            </p>
          </div>
        </div>
      )}

      {/* Tab 2: Error Analysis & Pathologies */}
      {activeTab === 'error-and-pathologies' && (
        <div
          id="panel-newton-error-pathologies"
          role="tabpanel"
          aria-labelledby="tab-newton-error-pathologies"
          className="space-y-6 text-sm text-slate-300 leading-relaxed"
        >
          {/* Layer 6: Quadratic Convergence */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 6 · KARESEL YAKINSAMA TEOREMİ' : 'LAYER 6 · QUADRATIC CONVERGENCE THEOREM'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {"|eₙ₊₁| ≈ M · |eₙ|²: Doğru Basamak Sayısının Her Adımda İkiye Katlanması"}
            </h3>
            <p className="mb-2">
              {isTr
                ? 'f(r) = 0 olsun ve eₙ = xₙ - r hata miktarını göstersin. Taylor serisi açılımı f(r) = f(xₙ) + f\'(xₙ)(r - xₙ) + (1/2)f\'\'(c)(r - xₙ)² kullanılarak Newton formülüyle birleştirildiğinde:'
                : 'Let r be the root and eₙ = xₙ - r be the error. Combining Taylor expansion f(r) = f(xₙ) + f\'(xₙ)(r - xₙ) + (1/2)f\'\'(c)(r - xₙ)² with Newton:'}
            </p>
            <div className="space-y-1.5 font-mono text-xs text-slate-200">
              <p>{"eₙ₊₁ = - (1/2) · [ f''(cₙ) / f'(xₙ) ] · eₙ²"}</p>
              <p className="text-emerald-400 font-bold">{"|eₙ₊₁| ≤ (M / 2K) · |eₙ|²  (M = max|f''|, K = min|f'|)"}</p>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              {isTr
                ? 'Bu muazzam bir hızdır! Eğer hata 10⁻² ise bir sonraki adımda 10⁻⁴, sonra 10⁻⁸, sonra 10⁻¹⁶ olur. Bisection (aralık yarılayıcı) her adımda sadece 1 bit kazanırken Newton adımları üstel katlanarak IEEE-754 çift duyarlıklı sınırına (16 basamak) 4-5 adımda ulaşır.'
                : 'This is astonishingly fast: an error of 10⁻² becomes 10⁻⁴, then 10⁻⁸, then 10⁻¹⁶. While bisection gains only 1 bit per step linearly, Newton doubles the number of verified decimals each iteration.'}
            </p>
          </div>

          {/* Layer 7: Pathological 2-Cycle Trap */}
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-400 block mb-1">
              {isTr ? 'KATMAN 7 · PATOLOJİ 1: SONSUZ 2-DÖNGÜ TUZAĞI' : 'LAYER 7 · PATHOLOGY 1: INFINITE 2-CYCLE TRAP'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {"Thomas Şekil 4.50 (s. 280): f(x) = x³ - 5x = 0 ve x₀ = 1 Tuzağı"}
            </h3>
            <p className="mb-2">
              {isTr
                ? 'Newton yöntemi her zaman yakınsamaz! f(x) = x³ - 5x fonksiyonunu ele alalım. f\'(x) = 3x² - 5. Başlangıç noktasını x₀ = 1 seçersek:'
                : 'Newton does not always converge! Consider f(x) = x³ - 5x with f\'(x) = 3x² - 5. Selecting initial guess x₀ = 1:'}
            </p>
            <div className="space-y-1.5 font-mono text-xs text-slate-200">
              <p>{"x₁ = 1 - (1³ - 5·1) / (3·1² - 5) = 1 - (-4 / -2) = 1 - 2 = -1"}</p>
              <p>{"x₂ = -1 - ((-1)³ - 5·(-1)) / (3·(-1)² - 5) = -1 - (4 / -2) = -1 - (-2) = +1"}</p>
              <p className="text-rose-400 font-bold">{"x₃ = -1, x₄ = +1, x₅ = -1, ... (Sonsuz Salınım / Periyodik Döngü!)"}</p>
            </div>
            <p className="mt-3 text-xs text-slate-300">
              {isTr
                ? 'Algoritma 1 ve -1 arasında sonsuza kadar ping-pong oynar ve gerçek kökler olan x = 0, x = +√5 ≈ 2.236 veya x = -√5 ≈ -2.236 değerlerinden hiçbirine asla ulaşamaz. Bu tür durumlarda döngü yakalama (cycle detection) algoritmaları devreye girmelidir.'
                : 'The algorithm alternates between 1 and -1 endlessly, never reaching any of the genuine roots x = 0 or x = ±√5 ≈ ±2.236. Production solvers implement cycle-detection heuristics to escape such periodic traps.'}
            </p>
          </div>

          {/* Layer 8: Horizontal Tangent Pathology */}
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 8 · PATOLOJİ 2: YATAY TEĞET VE SIFIRA BÖLME' : 'LAYER 8 · PATHOLOGY 2: HORIZONTAL TANGENT & DIVISION BY ZERO'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {"f'(xₙ) = 0 Olduğunda Teğet x-Eksenine Paralel Kalır"}
            </h3>
            <p>
              {isTr
                ? 'Eğer yineleme yerel bir ekstremum noktasına (örneğin f(x) = x³ - 5x fonksiyonunda x = √(5/3) ≈ 1.291) denk gelirse f\'(xₙ) = 0 olur. Payda sıfırlandığı için xₙ₊₁ tanımsızdır. Geometrik olarak teğet doğrusu yataydır ve x-eksenini hiçbir zaman kesmez.'
                : 'If an iteration lands on a local extremum where f\'(xₙ) = 0, division by zero occurs. Geometrically, the tangent is completely horizontal, running parallel to the x-axis with no intersection.'}
            </p>
          </div>

          {/* Layer 9: Divergence Pathology */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 9 · PATOLOJİ 3: KÖKTEN UZAKLAŞMA (DIVERGENCE)' : 'LAYER 9 · PATHOLOGY 3: ROOT DIVERGENCE'}
            </span>
            <p>
              {isTr
                ? 'f(x) = x^(1/3) küp kök fonksiyonunda gerçek kök x = 0\'dır. f\'(x) = (1/3)x^(-2/3). Newton uygulandığında: xₙ₊₁ = xₙ - xₙ^(1/3) / [(1/3)xₙ^(-2/3)] = xₙ - 3xₙ = -2xₙ. Her adımda tahminin köke olan mesafesi 2 katına çıkar (-2, 4, -8, 16...) ve sonsuza kaçar!'
                : 'For f(x) = x^(1/3), the root is x = 0. Applying Newton: xₙ₊₁ = xₙ - xₙ^(1/3)/[(1/3)xₙ^(-2/3)] = xₙ - 3xₙ = -2xₙ. Every step doubles the error distance (-2, 4, -8, 16...) shooting outward to infinity.'}
            </p>
          </div>
        </div>
      )}

      {/* Tab 3: 2nd-Order Optimization & Traps */}
      {activeTab === 'ai-and-traps' && (
        <div
          id="panel-newton-ai-traps"
          role="tabpanel"
          aria-labelledby="tab-newton-ai-traps"
          className="space-y-6 text-sm text-slate-300 leading-relaxed"
        >
          {/* Layer 10: AI Bridge */}
          <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400 block mb-1">
              {isTr ? 'KATMAN 10 · YAPAY ZEKÂ KÖPRÜSÜ' : 'LAYER 10 · ARTIFICIAL INTELLIGENCE BRIDGE'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr
                ? 'Kök Bulmaktan Kayıp Fonksiyonu Minimize Etmeye (Newton-Raphson Optimizasyonu)'
                : 'From Root Finding to Loss Minimization (Newton-Raphson Optimization)'}
            </h3>
            <p className="mb-2">
              {isTr
                ? 'Yapay zekâda amaç bir kaybı L(w) minimize etmektir. Ekstremum koşulu türevin sıfır olmasıdır: g(w) = L\'(w) = 0. Newton yöntemini bu g(w) fonksiyonuna uygularsak:'
                : 'In machine learning, we seek to minimize a loss L(w). Optimality requires zero derivative: g(w) = L\'(w) = 0. Applying Newton to g(w):'}
            </p>
            <div className="space-y-1.5 font-mono text-xs text-slate-200">
              <p>{"wₜ₊₁ = wₜ - [ g(wₜ) / g'(wₜ) ] ⟹ wₜ₊₁ = wₜ - [ L'(wₜ) / L''(wₜ) ]"}</p>
              <p>{"Çok Boyutlu Vektör Uzayında: wₜ₊₁ = wₜ - H⁻¹ ∇L(wₜ)"}</p>
              <p className="text-sky-300 font-bold">{"(Burada H, kayıp fonksiyonunun 2. türevler matrisi olan Hessian'dır)"}</p>
            </div>
            <p className="mt-3 text-xs text-slate-300">
              {isTr
                ? '1. mertebe Gradient Descent (GD) sadece eğimi (∇L) takip edip körlemesine sabit adım atarken, 2. mertebe Newton yöntemi eğriliği (Hessian) hesaba katar. Karesel bir kasede Newton tek bir adımda tam minimuma oturur.'
                : 'While 1st-order Gradient Descent follows slope blindly with fixed step size α, 2nd-order Newton divides by curvature (Hessian), reaching the exact bottom of any quadratic loss bowl in a single step.'}
            </p>
          </div>

          {/* Layer 11: Deep Learning Compromise */}
          <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400 block mb-1">
              {isTr ? 'KATMAN 11 · DERİN ÖĞRENMEDEKİ MALİYET ÇIKMAZI (L-BFGS VE ADAM)' : 'LAYER 11 · THE HESSIAN BOTTLENECK (L-BFGS & ADAM)'}
            </span>
            <p>
              {isTr
                ? 'Eğer Newton bu kadar hızlıysa neden GPT veya Claude modellerini eğitirken doğrudan Newton kullanmıyoruz? Çünkü modelde d = 70 milyar parametre varsa, Hessian matrisi 70 milyar × 70 milyar boyutunda olur. Bunun tersini almak O(d³) işlem ve trilyonlarca gigabayt bellek gerektirir! Bu yüzden modern yapay zekâda quasi-Newton (L-BFGS) veya 2. momenti köşegen üzerinde tahmin eden Adam optimizer kullanılır.'
                : 'Why not train GPT models with pure Newton? For d = 70 billion parameters, the Hessian is 70B x 70B. Inverting it costs O(d³) operations and petabytes of RAM! Machine learning uses diagonal approximations like Adam or limited-memory quasi-Newton methods (L-BFGS).'}
            </p>
          </div>

          {/* Layer 12: Common Student Traps */}
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 12 · TUZAKLAR & YANILGILAR' : 'LAYER 12 · MISCONCEPTIONS & TRAPS'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Öğrencilerin En Çok Düştüğü 3 Kritik Hata' : '3 Critical Student Misconceptions'}
            </h3>
            <div className="space-y-3 text-xs">
              <div>
                <strong className="text-amber-300">{'Tuzak 1: "Türevi ve fonksiyonu ters yazmak: f\'(x) / f(x)."' }</strong>
                <p>{"Newton güncellemesi f(xₙ) / f'(xₙ) oranını çıkartır. Pay ve payda karıştırılırsa algoritma köke yakınsamak yerine kökten uzağa patlar."}</p>
              </div>
              <div>
                <strong className="text-amber-300">{'Tuzak 2: "f\'(x₀) = 0 olan bir başlangıç noktası seçmek."' }</strong>
                <p>{"Teğet yatay kalacağı için x-eksenini kesmez; x₁ tanımsız olur (sıfıra bölme hatası)."}</p>
              </div>
              <div>
                <strong className="text-amber-300">{'Tuzak 3: "Newton yönteminin her zaman en yakın kökü bulacağını sanmak."' }</strong>
                <p>{"Polinomlarda veya karmaşık eğrilerde x₀ noktasındaki teğet eğimi çok uzak bir noktaya sekebilir ve yakındaki kök yerine çok uzaklardaki bambaşka bir köke yakınsayabilir."}</p>
              </div>
            </div>
          </div>

          {/* Layer 13: Quiz */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 13 · KAVRAM DENETİMİ (QUIZ)' : 'LAYER 13 · CONCEPT CHECK (QUIZ)'}
            </span>
            <div className="space-y-4 text-xs">
              <div>
                <p className="font-semibold text-slate-200">
                  {isTr
                    ? 'Soru 1: f(x) = x³ - 5x fonksiyonunda x₀ = 1 seçildiğinde neden köke ulaşılamaz?'
                    : 'Question 1: In f(x) = x³ - 5x, why does initial guess x₀ = 1 fail to find a root?'}
                </p>
                <p className="text-slate-400 mt-1">
                  {isTr
                    ? 'Cevap: f(1) = -4 ve f\'(1) = -2 olduğundan x₁ = 1 - (-4/-2) = -1 olur. Benzer şekilde f(-1) = 4 ve f\'(-1) = -2 olduğundan x₂ = -1 - (4/-2) = 1 olur. Algoritma 1 ve -1 arasında periyodik bir döngü tuzağına (2-cycle) düşer.'
                    : 'Answer: f(1) = -4 and f\'(1) = -2 produce x₁ = -1. In return, f(-1) = 4 and f\'(-1) = -2 yield x₂ = 1, trapping the algorithm in an endless 2-cycle oscillation between 1 and -1.'}
                </p>
              </div>
              <div>
                <p className="font-semibold text-slate-200">
                  {isTr
                    ? 'Soru 2: Karesel bir kayıp fonksiyonunda L(x) = ax² + bx + c, Newton-Raphson optimizasyonu minimuma kaç adımda ulaşır?'
                    : 'Question 2: For quadratic loss L(x) = ax² + bx + c, how many steps does Newton-Raphson take to reach minimum?'}
                </p>
                <p className="text-slate-400 mt-1">
                  {isTr
                    ? 'Cevap: Tam olarak 1 adımda! L\'(x) = 2ax + b ve L\'\'(x) = 2a olduğundan x₁ = x₀ - (2ax₀ + b)/(2a) = -b/(2a) olur ve bu tam olarak tepe/çukur koordinatıdır.'
                    : 'Answer: Exactly 1 step! Since L\'(x) = 2ax + b and L\'\'(x) = 2a, x₁ = x₀ - (2ax₀ + b)/(2a) = -b/(2a), which is the exact analytical minimum vertex.'}
                </p>
              </div>
            </div>
          </div>

          {/* Layer 14 & 15: Summary and Attribution */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 14 & 15 · ÖZET & ATIF' : 'LAYER 14 & 15 · SUMMARY & CITATION'}
            </span>
            <p className="mb-2">
              {isTr
                ? 'Newton yöntemi, diferansiyel kalkülüsün en güçlü sayısal silahıdır. Teğet doğrusunun lineerleştirme gücünü karesel yakınsamayla birleştirerek hem kök bulmada hem de modern yapay zekâ optimizasyonunda temel referans algoritmasıdır.'
                : "Newton's method combines tangent linearization with quadratic convergence to create the benchmark numerical solver for both nonlinear roots and second-order AI optimization."}
            </p>
            <div className="text-xs text-slate-400 space-y-1">
              <p><strong>Kaynak Kitap:</strong> George B. Thomas Jr., Maurice D. Weir, Joel Hass. Thomas’ Calculus, 13th Edition, Chapter 4.7 “Newton’s Method”, pp. 276–284.</p>
              <p><strong>Geliştirici & Mimari:</strong> Kenan AY — Thomas’ Calculus Lab (2026).</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
