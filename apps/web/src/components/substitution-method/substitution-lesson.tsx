'use client';

import React, { useState } from 'react';

type SubstitutionLessonProps = Readonly<{
  locale: string;
}>;

export function SubstitutionLesson({ locale }: SubstitutionLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'sub-rule' | 'procedure-cases' | 'ai-traps-quiz'>('sub-rule');

  // Interactive Quiz state
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  return (
    <section className="lesson-panel" aria-labelledby="sub-lesson-heading">
      <div className="section-header">
        <h2 id="sub-lesson-heading" className="section-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Belirsiz İntegraller ve Değişken Değiştirme Yöntemi'
            : '📚 15-Layer Pedagogy: Indefinite Integrals & The Substitution Method'}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §5.5 (s. 339–347)"}</span>
      </div>

      {/* Tab Navigation */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-sub-rule"
          aria-selected={activeTab === 'sub-rule'}
          aria-controls="panel-sub-rule"
          className={`tab-btn ${activeTab === 'sub-rule' ? 'active' : ''}`}
          onClick={() => setActiveTab('sub-rule')}
        >
          {isTr ? '1. Zincir Kuralı & u-İkamesi' : '1. Chain Rule & u-Substitution'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-sub-procedure"
          aria-selected={activeTab === 'procedure-cases'}
          aria-controls="panel-sub-procedure"
          className={`tab-btn ${activeTab === 'procedure-cases' ? 'active' : ''}`}
          onClick={() => setActiveTab('procedure-cases')}
        >
          {isTr ? '2. 5 Aşamalı Metot & Örnekler' : '2. 5-Step Method & Case Studies'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-sub-ai-traps"
          aria-selected={activeTab === 'ai-traps-quiz'}
          aria-controls="panel-sub-ai-traps"
          className={`tab-btn ${activeTab === 'ai-traps-quiz' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-traps-quiz')}
        >
          {isTr ? '3. AI Köprüsü, Tuzaklar & Quiz' : '3. AI Bridge, Traps & Quiz'}
        </button>
      </div>

      {/* TAB 1: Chain Rule in Reverse & Substitution Rule */}
      {activeTab === 'sub-rule' && (
        <div
          id="panel-sub-rule"
          role="tabpanel"
          aria-labelledby="tab-sub-rule"
          className="space-y-6 pt-4"
        >
          {/* Layer 1: Historical Hook */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-sky-400 mb-2">
              {isTr
                ? '1. Tarihsel Kanca: Leibniz Diferansiyelleri ve Tersine Zincir Kuralı'
                : '1. Historical Hook: Leibniz Differentials & The Chain Rule in Reverse'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr ? (
                <>
                  Gottfried Wilhelm Leibniz’in diferansiyel notasyonu (<strong>du = g&apos;(x) dx</strong>), kalkülüsün en zarif cebirsel hesaplama araçlarından biridir. Bir bileşke fonksiyonun türevi Zincir Kuralı ile <strong>d/dx [F(g(x))] = F&apos;(g(x)) · g&apos;(x)</strong> olarak hesaplanırken; bu işlemin her iki tarafının belirsiz integrali alındığında, integrasyonun en temel ve vazgeçilmez yöntemi olan <strong>Değişken Değiştirme (u-Substitution)</strong> ortaya çıkar.
                </>
              ) : (
                <>
                  Leibniz’s differential notation (<strong>du = g&apos;(x) dx</strong>) provides the algebraic engine of integration. By running the Chain Rule <strong>d/dx [F(g(x))] = F&apos;(g(x)) · g&apos;(x)</strong> in reverse, we obtain the cornerstone technique of integral calculus: <strong>The Substitution Rule</strong>.
                </>
              )}
            </p>
          </div>

          {/* Layer 2: Intuitive Analogy */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-emerald-400 mb-2">
              {isTr ? '2. Sezgisel Analoji: Para Birimi Değişimi ve Koordinat Esnemesi' : '2. Intuitive Analogy: Currency Exchange & Coordinate Stretching'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed mb-3">
              {isTr ? (
                <>
                  Yurt dışı harcamalarınızı kendi para biriminiz cinsinden hesaplamak için fiyatı kur katsayısı ile çarparak dönüştürürsünüz. Değişken değiştirmede de x eksenindeki diferansiyel adımı (dx), u eksenine taşınırken yerel türev kur katsayısı olan <strong>du/dx = g&apos;(x)</strong> ile ölçeklenir: <strong>dx = du / g&apos;(x)</strong>. Bu sayede alan veya ilkel fonksiyon büyüklüğü bozulmadan korunur.
                </>
              ) : (
                <>
                  Converting monetary values across currencies requires scaling by the exchange rate. In u-substitution, an infinitesimal step dx is mapped into u-space scaled by the local derivative conversion rate <strong>du/dx = g&apos;(x)</strong>, ensuring that total accumulation remains invariant.
                </>
              )}
            </p>
          </div>

          {/* Layer 3: Formal Theorem Statement */}
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4">
            <h3 className="text-sm font-bold text-emerald-400 mb-2">
              {isTr
                ? '3. Teorem: Değişken Değiştirme Kuralı (Thomas 13e Teorem 5.5)'
                : '3. Theorem: The Substitution Rule for Indefinite Integrals (Thomas 13e Theorem 5.5)'}
            </h3>
            <div className="text-xs text-slate-200 font-mono bg-slate-900/80 p-3 rounded-lg border border-slate-700 space-y-1">
              <div>u = g(x) türevlenebilir bir fonksiyon ve f, g&apos;nin görüntü kümesinde sürekli ise:</div>
              <div className="text-emerald-400 font-bold text-sm">
                {"∫ f(g(x)) · g'(x) dx = ∫ f(u) du = F(u) + C = F(g(x)) + C"}
              </div>
              <div className="text-slate-400 text-[11px]">
                {"Burada F, f'in ters türevidir: F'(u) = f(u)."}
              </div>
            </div>
          </div>

          {/* Layer 4: Rigorous Step-by-Step Proof */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-amber-400 mb-2">
              {isTr ? '4. Titiz Matematiksel İspat' : '4. Rigorous Mathematical Proof'}
            </h3>
            <div className="text-xs text-slate-300 space-y-2">
              <p>
                {isTr
                  ? 'F, f fonksiyonunun bir ters türevi olsun (F\' = f). Şimdi F(g(x)) bileşke fonksiyonunun türevini Zincir Kuralı ile alalım:'
                  : 'Let F be an antiderivative of f (F\' = f). Differentiate the composite function F(g(x)) via Chain Rule:'}
              </p>
              <div className="font-mono bg-slate-950 p-2 rounded text-emerald-400">
                {"d/dx [ F(g(x)) ] = F'(g(x)) · g'(x) = f(g(x)) · g'(x)"}
              </div>
              <p>
                {isTr
                  ? 'Belirsiz integral tanımı gereğince, sağ tarafın integrali sol taraftaki fonksiyon ailesini vermelidir:'
                  : 'By definition of the indefinite integral, integrating the right-hand side yields the family on the left:'}
              </p>
              <div className="font-mono bg-slate-950 p-2 rounded text-sky-400 font-bold">
                {"∫ f(g(x)) · g'(x) dx = F(g(x)) + C = F(u) + C = ∫ f(u) du ■ (Q.E.D.)"}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 5-Step Procedure & Case Studies */}
      {activeTab === 'procedure-cases' && (
        <div
          id="panel-sub-procedure"
          role="tabpanel"
          aria-labelledby="tab-sub-procedure"
          className="space-y-6 pt-4"
        >
          {/* Layer 6: 5-Step Algorithm */}
          <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-4">
            <h3 className="text-sm font-bold text-sky-400 mb-3">
              {isTr ? '6. Kanonik 5 Aşamalı Çözüm Protokolü' : '6. The Canonical 5-Step Solution Protocol'}
            </h3>
            <ol className="list-decimal list-inside space-y-2 text-xs text-slate-300">
              <li>
                <strong>{isTr ? 'İç Fonksiyonu Seçin:' : 'Choose Inner Function:'}</strong> {isTr ? 'Genellikle kök içi, parantez içi veya trigonometrik açıyı u = g(x) olarak belirleyin.' : 'Identify inner terms inside roots, parentheses, or angles as u = g(x).'}
              </li>
              <li>
                <strong>{isTr ? 'Diferansiyeli Bulun:' : 'Compute Differential:'}</strong> {isTr ? "du = g'(x) dx türevini alın; gerekiyorsa dx = du / g'(x) şeklinde çözün." : 'Differentiate du = g\'(x) dx; solve dx = du / g\'(x) if necessary.'}
              </li>
              <li>
                <strong>{isTr ? 'u Dilinde Yeniden Yazın:' : 'Transform to u-Space:'}</strong> {isTr ? 'Tüm x değişkenlerini yok edin. İntegralde hiçbir x kalmamalıdır!' : 'Substitute all terms; no lingering x variables may remain.'}
              </li>
              <li>
                <strong>{isTr ? 'Temel İntegrali Alın:' : 'Integrate with Respect to u:'}</strong> {isTr ? '∫ f(u) du integralini hesaplayıp +C sabitini ekleyin.' : 'Evaluate the simpler standard integral ∫ f(u) du and add +C.'}
              </li>
              <li>
                <strong>{isTr ? 'Geri İkame ve Sağlama:' : 'Back-Substitute & Check:'}</strong> {isTr ? "u yerine g(x) yazarak F(x) elde edin; türev alarak integrande eşitliğini (F' = f) doğrulayın." : 'Substitute u = g(x) back; verify by differentiation that F\' = f.'}
              </li>
            </ol>
          </div>

          {/* Layer 8 & 9: Case Studies */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4 space-y-2">
              <span className="font-bold text-amber-400 block">
                {isTr ? 'Örnek Olay 1: Trigonometrik Açı İkamesi' : 'Case Study 1: Trigonometric Angle Substitution'}
              </span>
              <p className="text-slate-300">
                {"∫ 3x² cos(x³) dx ⟹ u = x³, du = 3x² dx"}
              </p>
              <div className="p-2 rounded bg-slate-950 font-mono text-emerald-400">
                {"= ∫ cos(u) du = sin(u) + C = sin(x³) + C"}
              </div>
            </div>

            <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4 space-y-2">
              <span className="font-bold text-rose-400 block">
                {isTr ? 'Örnek Olay 2: Cebirsel Öteleme (Thomas Örnek 5)' : 'Case Study 2: Algebraic Shift (Thomas Example 5)'}
              </span>
              <p className="text-slate-300">
                {"∫ x √(2x + 1) dx ⟹ u = 2x + 1 ⟹ x = (u - 1)/2"}
              </p>
              <div className="p-2 rounded bg-slate-950 font-mono text-emerald-400">
                {"= (1/4) ∫ (u^(3/2) - u^(1/2)) du = (1/10)(2x+1)^(5/2) - (1/6)(2x+1)^(3/2) + C"}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: AI Bridge, Traps & Quiz */}
      {activeTab === 'ai-traps-quiz' && (
        <div
          id="panel-sub-ai-traps"
          role="tabpanel"
          aria-labelledby="tab-sub-ai-traps"
          className="space-y-6 pt-4"
        >
          {/* Layer 10: 3 Critical Student Traps */}
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-4">
            <h3 className="text-sm font-bold text-rose-400 mb-3">
              {isTr ? '⚠️ 3 Kritik Öğrenci Tuzağı ve Kavram Yanılgısı' : '⚠️ 3 Critical Student Traps & Misconceptions'}
            </h3>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="p-2.5 rounded-lg bg-slate-900/80 border border-rose-900/40">
                <strong className="text-rose-300 block mb-1">
                  {isTr ? 'Tuzak 1: Karışık Değişken Bırakmak (Incomplete Substitution)' : 'Trap 1: Leaving Mixed Variables in the Integrand'}
                </strong>
                <p>
                  {"∫ x √(u) du gibi hem x hem u içeren bir integral asla hesaplanamaz. Tüm x'ler ya u ya da du cinsinden elenmelidir."}
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-900/80 border border-rose-900/40">
                <strong className="text-rose-300 block mb-1">
                  {isTr ? 'Tuzak 2: Değişkeni İntegral Dışına Çıkarmak (Factoring Variables Out)' : 'Trap 2: Factoring Variables Outside the Integral'}
                </strong>
                <p>
                  {"∫ x f(x) dx ifadesi ASLA x ∫ f(x) dx olarak yazılamaz! Sadece sıfırdan farklı sabit sayılar (k) integral dışına alınabilir."}
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-900/80 border border-rose-900/40">
                <strong className="text-rose-300 block mb-1">
                  {isTr ? 'Tuzak 3: Geri İkameyi ve +C Sabitini Unutmak' : 'Trap 3: Forgetting Back-Substitution or Arbitrary Constant'}
                </strong>
                <p>
                  {isTr
                    ? 'Belirsiz integral x değişkeniyle sorulduğunda cevap u cinsinden bırakılamaz; daima x cinsine geri dönülmeli ve +C eklenmelidir.'
                    : 'Indefinite integrals posed in terms of x must conclude in terms of x, not u, and must never omit +C.'}
                </p>
              </div>
            </div>
          </div>

          {/* Layer 11: Interactive Concept Quiz */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-sky-400 mb-2">
              {isTr ? '🎯 İnteraktif Kavram Testi' : '🎯 Interactive Concept Quiz'}
            </h3>
            <p className="text-xs text-slate-300 mb-3">
              {isTr
                ? 'Soru: ∫ x² · e^(x³) dx integralini çözmek için en uygun u seçimi ve diferansiyel dönüşümü nedir?'
                : 'Question: What is the optimal substitution choice and differential for ∫ x² · e^(x³) dx?'}
            </p>

            <div className="space-y-2 text-xs">
              {[
                { id: 0, text: 'u = e^(x³), du = 3x² dx' },
                { id: 1, text: 'u = x³, du = 3x² dx ⟹ x² dx = (1/3) du' },
                { id: 2, text: 'u = x², du = 2x dx' },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`flex items-center gap-3 p-2.5 rounded-lg border cursor-pointer transition-colors ${
                    selectedQuizAnswer === opt.id
                      ? 'border-sky-500 bg-sky-950/40 text-slate-100'
                      : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <input
                    type="radio"
                    name="sub-quiz-answer"
                    checked={selectedQuizAnswer === opt.id}
                    onChange={() => {
                      setSelectedQuizAnswer(opt.id);
                      setQuizSubmitted(false);
                    }}
                    className="accent-sky-500"
                  />
                  <span className="font-mono">{opt.text}</span>
                </label>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                disabled={selectedQuizAnswer === null}
                onClick={() => setQuizSubmitted(true)}
                className="rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-500 disabled:opacity-50 transition-colors"
              >
                {isTr ? 'Cevabı Doğrula' : 'Verify Answer'}
              </button>

              {quizSubmitted && (
                <div
                  className={`text-xs font-medium ${
                    selectedQuizAnswer === 1 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {selectedQuizAnswer === 1
                    ? isTr
                      ? '✓ Tebrikler! u = x³ seçildiğinde du = 3x² dx olur ve integral (1/3)∫ e^u du = (1/3)e^(x³) + C şeklinde çözülür.'
                      : '✓ Correct! Setting u = x³ yields du = 3x² dx, integrating into (1/3)∫ e^u du = (1/3)e^(x³) + C.'
                    : isTr
                    ? '✗ Hatalı. Üstel fonksiyonda üs olan x³ iç fonksiyon olarak seçilmelidir (Seçenek B).'
                    : '✗ Incorrect. The exponent x³ is the composite inner function (Option B).'}
                </div>
              )}
            </div>
          </div>

          {/* Layer 15: Developer Attribution */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-3 text-center text-xs text-slate-500">
            {isTr
              ? "Thomas' Calculus 13e Bölüm 5.5 için Kenan AY tarafından geliştirilmiştir."
              : "Developed by Kenan AY for Thomas' Calculus 13e Section 5.5."}
          </div>
        </div>
      )}
    </section>
  );
}
