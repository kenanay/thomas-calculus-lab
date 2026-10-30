'use client';

import React, {useState} from 'react';

type ContinuityLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'concept' | 'formal-3cond' | 'ivt-theorem' | 'ai-optimization';

export function ContinuityLesson({locale}: ContinuityLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('concept');

  return (
    <section className="lesson-panel" aria-labelledby="continuity-lesson-heading">
      <div className="panel-header">
        <h2 id="continuity-lesson-heading" className="panel-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Süreklilik ve Ara Değer Teoremi'
            : '📚 15-Layer Pedagogy: Continuity & Intermediate Value Theorem'}
        </h2>
        <span className="source-tag">Thomas’ Calculus 13e §2.5 (s. 93)</span>
      </div>

      {/* Tabs */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-concept"
          aria-selected={activeTab === 'concept'}
          aria-controls="panel-concept"
          className={`tab-btn ${activeTab === 'concept' ? 'active' : ''}`}
          onClick={() => setActiveTab('concept')}
        >
          {isTr ? '1. Sezgi & Kalem Analojisi' : '1. Intuition & Continuity'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-formal-3cond"
          aria-selected={activeTab === 'formal-3cond'}
          aria-controls="panel-formal-3cond"
          className={`tab-btn ${activeTab === 'formal-3cond' ? 'active' : ''}`}
          onClick={() => setActiveTab('formal-3cond')}
        >
          {isTr ? '2. 3 Koşullu Test & Delikler' : '2. 3-Condition Test & Holes'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-ivt-theorem"
          aria-selected={activeTab === 'ivt-theorem'}
          aria-controls="panel-ivt-theorem"
          className={`tab-btn ${activeTab === 'ivt-theorem' ? 'active' : ''}`}
          onClick={() => setActiveTab('ivt-theorem')}
        >
          {isTr ? '3. Ara Değer Teoremi (IVT)' : '3. Intermediate Value Theorem'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-ai-optimization"
          aria-selected={activeTab === 'ai-optimization'}
          aria-controls="panel-ai-optimization"
          className={`tab-btn ${activeTab === 'ai-optimization' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-optimization')}
        >
          {isTr ? '4. AI & Sürekli Optimizasyon' : '4. AI & Continuous Optimization'}
        </button>
      </div>

      {/* Tab 1: Sezgi & Kalem Analojisi */}
      {activeTab === 'concept' && (
        <div id="panel-concept" role="tabpanel" aria-labelledby="tab-concept" tabIndex={0} className="tab-content">
          <h3 className="section-title">
            {isTr
              ? 'Katman 1-4: Sezgisel Kanca — Kalemi Kâğıttan Kaldırmadan Çizilen Eğriler'
              : 'Layers 1-4: Intuitive Hook — Drawing Curves Without Lifting the Pen'}
          </h3>
          <p>
            {isTr
              ? 'Calculus öncesinde sürekli bir fonksiyon, grafiği kâğıttan kalemi hiç kaldırmadan tek bir kesintisiz çizgiyle çizilebilen eğri olarak anlatılır. Bir fidanın boyunun uzaması, bir uçağın irtifa kazanması veya bir kahvenin soğuması anlık sıçramalar yapamaz; aradaki tüm değerleri sırayla geçer.'
              : 'Informally, a continuous function is one whose graph can be sketched in a single unbroken stroke without lifting the pen from the paper. Physical processes like a cooling engine or an ascending rocket pass smoothly through every intermediate state without instantaneous teleports.'}
          </p>

          <div className="card-subgrid">
            <div className="mini-card">
              <h4>{isTr ? '🟢 Sürekliliğin Fiziksel Anlamı' : '🟢 Physical Meaning of Continuity'}</h4>
              <p>
                {isTr
                  ? 'Girdi x\'teki minik bir değişim (Δx → 0), çıktıda da minik bir değişime (Δy → 0) yol açar. Ani şoklar, patlamalar ve kırılmalar yoktur.'
                  : 'A tiny perturbation in input x produces an arbitrarily tiny change in output y. There are no sudden cliffs, teleportations, or infinite explosions.'}
              </p>
            </div>
            <div className="mini-card">
              <h4>{isTr ? '🔴 Süreksizlik Türleri' : '🔴 Discontinuity Anatomy'}</h4>
              <p>
                {isTr
                  ? 'Kalemi kaldırmamıza neden olan üç klasik senaryo vardır: (1) Kaldırılabilir delik (tek bir nokta eksik veya ayrık), (2) Sıçrama (sol ve sağ yollar farklı seviyede), (3) Sonsuz asimptot (eğri sonsuza kaçar).'
                  : 'Three classic scenarios break continuity: (1) Removable hole (a single missing or displaced point), (2) Jump (left and right limits disagree), (3) Infinite asymptote.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: 3 Koşullu Test & Delikler */}
      {activeTab === 'formal-3cond' && (
        <div id="panel-formal-3cond" role="tabpanel" aria-labelledby="tab-formal-3cond" tabIndex={0} className="tab-content">
          <h3 className="section-title">
            {isTr
              ? 'Katman 5-8: Matematiksel Teori — 3 Koşullu Süreklilik Testi'
              : 'Layers 5-8: Mathematical Theory — The 3-Condition Continuity Test'}
          </h3>

          <div className="math-proof-box">
            <h4>{isTr ? 'Thomas 13e Süreklilik Tanımı (Definition of Continuity)' : 'Thomas 13e Definition of Continuity'}</h4>
            <p>
              {isTr
                ? 'Bir f(x) fonksiyonunun tanım kümesinin bir iç c noktasında sürekli olması için aşağıdaki üç koşulun eksiksiz sağlanması gerekir:'
                : 'A function f(x) is continuous at an interior point c of its domain if:'}
            </p>
            <div className="math-display">
              {'$$\\lim_{x \\to c} f(x) = f(c)$$'}
            </div>

            <div className="proof-step-card" style={{marginTop: '12px', borderLeft: '4px solid #38bdf8'}}>
              <h4 style={{color: '#38bdf8'}}>{isTr ? '1. Koşul: f(c) Tanımlı Olmalıdır' : 'Condition 1: f(c) Must Be Defined'}</h4>
              <p>
                {isTr
                  ? 'c noktası fonksiyonun tanım kümesinde yer almalıdır. Eğer f(c) tanımsızsa grafikte bir delik oluşur ve fonksiyon süreksizdir.'
                  : 'c must lie within the domain of f. If f(c) is undefined, a hole exists and the function is immediately discontinuous.'}
              </p>
            </div>

            <div className="proof-step-card" style={{marginTop: '12px', borderLeft: '4px solid #f472b6'}}>
              <h4 style={{color: '#f472b6'}}>{isTr ? '2. Koşul: lim_{x→c} f(x) Mevcut Olmalıdır' : 'Condition 2: Two-Sided Limit Must Exist'}</h4>
              <p>
                {isTr
                  ? 'Sol limit ile sağ limit hem sonlu birer reel sayı olmalı hem de birbirine eşit olmalıdır: lim_{x→c⁻} f(x) = lim_{x→c⁺} f(x) = L. Sıçrama ve asimptotlarda bu koşul çöker.'
                  : 'Left-hand and right-hand limits must be finite real numbers and agree: lim_{x→c⁻} f(x) = lim_{x→c⁺} f(x) = L. Fails in jumps and infinite asymptotes.'}
              </p>
            </div>

            <div className="proof-step-card" style={{marginTop: '12px', borderLeft: '4px solid #10b981'}}>
              <h4 style={{color: '#10b981'}}>{isTr ? '3. Koşul: Limit Değeri ile Fonksiyon Değeri Eşit Olmalıdır' : 'Condition 3: Limit Must Equal f(c)'}</h4>
              <p>
                {isTr
                  ? 'lim_{x→c} f(x) = f(c). Limit 2 iken f(1) = 4 olarak tanımlanırsa nokta deliğin üzerinde asılı kalır; süreklilik ancak f(1) = 2 seçildiğinde sağlanır (kaldırılabilir delik süreksizliği onarımı).'
                  : 'lim_{x→c} f(x) = f(c). If limit is 2 but f(1) is defined as 4, the isolated point floats detached above the hole. Continuity is achieved if and only if f(1) is patched to 2.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Ara Değer Teoremi (IVT) */}
      {activeTab === 'ivt-theorem' && (
        <div id="panel-ivt-theorem" role="tabpanel" aria-labelledby="tab-ivt-theorem" tabIndex={0} className="tab-content">
          <h3 className="section-title">
            {isTr
              ? 'Katman 9-11: Thomas 13e Teorem 11 — Ara Değer Teoremi (IVT)'
              : 'Layers 9-11: Thomas 13e Theorem 11 — Intermediate Value Theorem (IVT)'}
          </h3>

          <div className="math-proof-box">
            <h4>{isTr ? 'Ara Değer Teoremi (Intermediate Value Theorem)' : 'Theorem 11 (Intermediate Value Theorem)'}</h4>
            <p>
              {isTr
                ? 'Eğer f fonksiyonu [a, b] kapalı aralığında SÜREKLİ ise ve y₀ sayısı f(a) ile f(b) arasında herhangi bir değer ise, o halde f(c) = y₀ olacak şekilde [a, b] aralığında en az bir c sayısı vardır:'
                : 'If f is continuous on a closed interval [a, b], and if y₀ is any value between f(a) and f(b), then there exists at least one number c in [a, b] for which f(c) = y₀:'}
            </p>
            <div className="math-display">
              {'$$\\forall y_0 \\in [\\min(f(a), f(b)), \\max(f(a), f(b))], \\; \\exists c \\in [a, b] : f(c) = y_0$$'}
            </div>

            <div className="step-breakdown-list" style={{marginTop: '16px'}}>
              <div className="breakdown-item">
                <span className="step-num">1</span>
                <div>
                  <h4>{isTr ? 'Süreklilik Şartı Zorunludur' : 'Continuity Hypothesis is Essential'}</h4>
                  <p>
                    {isTr
                      ? 'Eğer fonksiyonda bir sıçrama veya delik varsa, fonksiyon ara değerleri atlayabilir. IVT yalnızca sürekli fonksiyonlar için garantilidir.'
                      : 'If f has a jump discontinuity, it can leap directly over intermediate values without hitting them. Continuity guarantees no skipped values.'}
                  </p>
                </div>
              </div>

              <div className="breakdown-item">
                <span className="step-num">2</span>
                <div>
                  <h4>{isTr ? 'Kök Bulma ve İkiye Bölme (Bisection Method)' : 'Root Finding & Bisection Algorithm'}</h4>
                  <p>
                    {isTr
                      ? 'Eğer f(a) ve f(b) zıt işaretli ise (biri negatif, biri pozitif), 0 sayısı bu ikisinin arasındadır. Dolayısıyla f(c) = 0 sağlayan en az bir kök c ∈ [a, b] mevcuttur. Bisection yöntemi her adımda aralığı ikiye bölerek kökü kesin toleransla yakalar.'
                      : 'If f(a) and f(b) have opposite signs, 0 lies between them. By IVT, f(c) = 0 has at least one root in [a, b]. The bisection algorithm halves the interval iteratively to locate the root.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: AI & Sürekli Optimizasyon */}
      {activeTab === 'ai-optimization' && (
        <div id="panel-ai-deep-learning" role="tabpanel" aria-labelledby="tab-ai-optimization" tabIndex={0} className="tab-content">
          <h3 className="section-title">
            {isTr
              ? 'Katman 12-15: Modern Yapay Zekâ — Neden Süreklilik Olmadan Derin Öğrenme Olamaz?'
              : 'Layers 12-15: Modern AI — Why Deep Learning Impossible Without Continuity'}
          </h3>
          <p>
            {isTr
              ? 'Yapay zekânın temel motoru olan ters yayılım (backpropagation), zincir kuralını uygulayabilmek için kayıp fonksiyonunun ve aktivasyonların sürekli olmasına mutlak ihtiyaç duyar.'
              : 'Backpropagation relies on the chain rule and gradient descent. Both collapse when functions are discontinuous.'}
          </p>

          <div className="card-subgrid">
            <div className="mini-card">
              <h4>{isTr ? '⚙️ Ayrık Kararların Gradyan Çöküşü' : '⚙️ Discrete Decisions & Gradient Collapse'}</h4>
              <p>
                {isTr
                  ? 'Klasik mantıkta bir sınıflandırma kararı Heaviside basamağıdır (Evet/Hayır). Ancak basamak fonksiyonunun türevi her yerde 0\'dır. ∇L = 0 olduğunda ağırlıklar güncellenemez (ölü gradyan).'
                  : 'Discrete switches (if-else, argmax) have zero gradient everywhere. When ∇L = 0, weights cannot learn via SGD or Adam.'}
              </p>
            </div>
            <div className="mini-card">
              <h4>{isTr ? '🚀 Sigmoid ve Softmax Yumuşak Köprüsü' : '🚀 Sigmoid & Softmax Continuous Bridges'}</h4>
              <p>
                {isTr
                  ? 'Yapay zekâ, basamak fonksiyonunun yerine sürekli Sigmoid σ(kx) ve argmax yerine sıcaklık parametreli Softmax kullanır. Bu sayede model ayrık mantık kararlarını sürekli ve türevlenebilir bir uzayda optimize eder.'
                  : 'Deep learning replaces discontinuous steps with smooth Sigmoid and argmax with temperature-scaled Softmax, enabling gradient flow across billions of parameters.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
