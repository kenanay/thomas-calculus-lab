'use client';

import React, { useState } from 'react';

interface DifferentialLessonProps {
  readonly locale: 'tr' | 'en';
}

export function DifferentialLesson({ locale }: DifferentialLessonProps) {
  const isTr = locale === 'tr';

  const [activeTab, setActiveTab] = useState<'theory' | 'traps' | 'quiz'>('theory');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const quizQuestions = [
    {
      id: 1,
      questionTr: 'dy/dt = k y diferansiyel denkleminin çözümünde entegrasyon sabiti neden çarpım katsayısı y₀ olarak belirir?',
      questionEn: 'Why does the integration constant appear as a multiplicative factor y₀ in the solution to dy/dt = k y?',
      optionsTr: [
        'Sabit sayılar çarpmaya dönüşmeyi sevdiği için.',
        '∫ (1/y) dy = ln|y| = kt + C entegrasyonundan sonra her iki tarafın üsteli alındığında |y| = e^(kt + C) = e^C · e^(kt) olur; A = ±e^C ve t = 0 için y(0) = A = y₀ bulunur.',
        'Sadece doğrusal denklemlerde sabitin önemi olmadığı için.',
        'Euler sayısı e sabit sayıyı yok ettiği için.',
      ],
      optionsEn: [
        'Because constants prefer multiplication.',
        'Exponentiating both sides of ln|y| = kt + C yields |y| = e^(kt + C) = e^C · e^(kt); setting A = ±e^C and evaluating at t = 0 gives y(0) = A = y₀.',
        'Because constants do not matter in linear systems.',
        'Because Euler’s number e absorbs the constant.',
      ],
      correctIndex: 1,
      explanationTr: 'ln|y| = kt + C eşitliğinde üs alma kuralı gereğince y(t) = e^C · e^(kt) elde edilir. Başlangıç zamanı t = 0 için y(0) = e^C · 1 = y₀ olur, bu sebeple formül y(t) = y₀ e^(kt) halini alır.',
      explanationEn: 'Exponentiating ln|y| = kt + C yields y(t) = e^C · e^(kt). At t = 0, y(0) = e^C · 1 = y₀, establishing y(t) = y₀ e^(kt).',
    },
    {
      id: 2,
      questionTr: 'Newton’un Soğuma Yasasında dT/dt = -k(T - T_s) diferansiyel denklemi nasıl çözülür?',
      questionEn: 'How is Newton’s Law of Cooling dT/dt = -k(T - T_s) solved?',
      optionsTr: [
        'u = T - T_s değişken değişimi yapılarak du/dt = -k u formuna dönüştürülür ve u(t) = u₀ e^(-kt) çözümüyle T(t) = T_s + (T₀ - T_s)e^(-kt) elde edilir.',
        'T_s ortam sıcaklığı ihmal edilerek dT/dt = -kT çözülür.',
        'Sıcaklık daima doğrusal azaldığı için T(t) = T₀ - kt formülüyle.',
        'Yalnızca termometre cetvellerinden okuma yapılarak.',
      ],
      optionsEn: [
        'By substituting u = T - T_s to convert into du/dt = -k u, giving u(t) = u₀ e^(-kt) and thus T(t) = T_s + (T₀ - T_s)e^(-kt).',
        'By ignoring ambient temperature T_s and solving dT/dt = -kT.',
        'Because temperature decreases linearly: T(t) = T₀ - kt.',
        'Exclusively by looking up thermometer tables.',
      ],
      correctIndex: 0,
      explanationTr: 'Ortam sıcaklığı sabit T_s olduğunda d(T - T_s)/dt = dT/dt olur. u = T - T_s sıcaklık farkı doğrudan üstel sönümlenir: u(t) = (T₀ - T_s) e^(-kt). Buradan T(t) = T_s + (T₀ - T_s) e^(-kt) bulunur.',
      explanationEn: 'Since ambient temperature T_s is constant, d(T - T_s)/dt = dT/dt. The thermal difference u = T - T_s decays exponentially: u(t) = (T₀ - T_s) e^(-kt), yielding T(t) = T_s + (T₀ - T_s) e^(-kt).',
    },
    {
      id: 3,
      questionTr: 'Yapay zekâ ve derin öğrenmede Weight Decay (Ağırlık Sönümleme) ile Thomas 7.2 üstel diferansiyel denklemi arasındaki bağ nedir?',
      questionEn: 'What connects Weight Decay in deep learning to Thomas 7.2 exponential differential equations?',
      optionsTr: [
        'Ağırlıklar sadece tamsayı olabildiği için bağ yoktur.',
        'L₂ düzenlileştirmenin sürekli gradyan akışı dw/dt = -λ w diferansiyel denklemidir; veri gradyanı yokken ağırlıklar w(t) = w₀ e^(-λt) şeklinde üstel küçülerek aşırı öğrenmeyi (overfitting) engeller.',
        'Weight decay yalnızca doğrusal regresyonda çalışır.',
        'Sadece ağırlıkların sıfır olmasını zorunlu kılar.',
      ],
      optionsEn: [
        'No connection because weights are integers.',
        'L₂ regularization continuous gradient flow is dw/dt = -λ w; in the absence of data gradients, weights decay exponentially w(t) = w₀ e^(-λt), preventing overfitting.',
        'Weight decay functions only in linear regression.',
        'It strictly forces all weights to zero instantly.',
      ],
      correctIndex: 1,
      explanationTr: 'Optimizasyon kaybına eklenen ½ λ ||w||² teriminin gradyanı λ w\'dir. Sürekli gradyan inişi dw/dt = -∇L - λ w akışında, veri etkisi olmadığında denklem tam bir Thomas 7.2 üstel sönümlenmesine (dw/dt = -λ w => w = w₀ e^(-λt)) dönüşür.',
      explanationEn: 'The gradient of the L₂ penalty ½ λ ||w||² is λ w. Continuous gradient descent dw/dt = -∇L - λ w reduces to pure Thomas 7.2 exponential decay dw/dt = -λ w in the absence of loss gradients.',
    },
  ];

  const handleSelectOption = (qId: number, optIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const calculateScore = () => {
    let score = 0;
    quizQuestions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        score++;
      }
    });
    return score;
  };

  return (
    <section className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8" aria-labelledby="diff-lesson-title">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block mb-1">
            {isTr ? '15 KATMANLI PEDAGOJİK DERS & ÖĞRENCİ TUZAKLARI' : '15-LAYER PEDAGOGICAL LESSON & STUDENT TRAPS'}
          </span>
          <h2 id="diff-lesson-title" className="text-xl font-bold text-slate-100">
            {isTr
              ? 'Thomas 7.2: Üstel Değişim, Yarılanma Ömrü ve Ayrılabilir Diferansiyel Denklemler'
              : 'Thomas 7.2: Exponential Change, Half-Life & Separable Differential Equations'}
          </h2>
        </div>

        <div className="flex gap-2" role="tablist" aria-label={isTr ? 'Ders Bölümleri' : 'Lesson Sections'}>
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'theory'}
            onClick={() => setActiveTab('theory')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'theory'
                ? 'bg-indigo-600 text-white shadow'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {isTr ? '📖 Teori (15 Katman)' : '📖 Theory (15 Layers)'}
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'traps'}
            onClick={() => setActiveTab('traps')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'traps'
                ? 'bg-amber-600 text-white shadow'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {isTr ? '⚠️ 3 Öğrenci Tuzağı' : '⚠️ 3 Student Traps'}
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'quiz'}
            onClick={() => setActiveTab('quiz')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'quiz'
                ? 'bg-emerald-600 text-white shadow'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {isTr ? '🎯 İnteraktif Quiz' : '🎯 Interactive Quiz'}
          </button>
        </div>
      </div>

      {/* Tab 1: Theory */}
      {activeTab === 'theory' && (
        <div className="prose prose-invert max-w-none text-xs text-slate-300 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
              <h3 className="text-sm font-bold text-indigo-400 mb-2">
                {isTr ? '1. Üstel Değişim Yasası & Değişken Ayırma' : '1. Law of Exponential Change & Separation'}
              </h3>
              <p>
                {isTr
                  ? 'Doğada bir büyüklüğün anlık değişim hızı mevcut miktarla orantılı olduğunda dy/dt = ky diferansiyel denklemi ortaya çıkar. Değişkenler ayrılarak integrallenir:'
                  : 'When the rate of change is proportional to the current amount, we obtain dy/dt = ky. Separating variables and integrating yields:'}
              </p>
              <div className="p-2 bg-slate-900 rounded font-mono text-center text-amber-300 my-2">
                {'∫ (1/y) dy = ∫ k dt  ⟹  ln|y| = kt + C  ⟹  y(t) = y₀ e^(kt)'}
              </div>
              <ul className="list-disc pl-4 space-y-1 text-slate-300">
                <li><strong>k &gt; 0:</strong> {isTr ? 'Üstel Büyüme (Bakteri, kontrolsüz nüfus, bileşik faiz)' : 'Exponential Growth (Bacteria, population, compound interest)'}</li>
                <li><strong>k &lt; 0:</strong> {isTr ? 'Üstel Bozulma / Sönümleme (Radyoaktivite, sönümlü salınım)' : 'Exponential Decay (Radioactivity, thermal loss)'}</li>
              </ul>
            </div>

            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
              <h3 className="text-sm font-bold text-emerald-400 mb-2">
                {isTr ? '2. Yarılanma Ömrü & İkiye Katlanma Süresi' : '2. Half-Life & Doubling Time'}
              </h3>
              <p>
                {isTr
                  ? 'Maddenin tam yarısının bozunması için gereken süre t₁/₂ yarılanma ömrüdür:'
                  : 'The time required for half the substance to decay is the half-life t₁/₂:'}
              </p>
              <div className="p-2 bg-slate-900 rounded font-mono text-center text-emerald-300 my-2">
                {'½ y₀ = y₀ e^(k t₁/₂)  ⟹  t₁/₂ = (ln 2) / |k|,   k = -(ln 2) / t₁/₂'}
              </div>
              <p>
                {isTr
                  ? 'Karbon-14 için t₁/₂ = 5730 yıldır. Bu sayede organik fosillerdeki C-14 oranı ölçülerek arkeolojik yaş tayini (radiocarbon dating) kesin olarak yapılır.'
                  : 'For Carbon-14, t₁/₂ = 5730 years. By measuring remaining C-14 in fossils, radiocarbon dating accurately reveals archeological age.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
              <h3 className="text-sm font-bold text-cyan-400 mb-2">
                {isTr ? '3. Newton\'un Soğuma Yasası' : '3. Newton\'s Law of Cooling'}
              </h3>
              <p>
                {isTr
                  ? 'Isı transferi yasası: Sıcak bir nesnenin soğuma hızı, çevre sıcaklığı Tₛ ile nesnenin anlık sıcaklığı T arasındaki farkla orantılıdır:'
                  : 'Thermal law: An object’s rate of cooling is proportional to the difference between its temperature T and ambient room temperature Tₛ:'}
              </p>
              <div className="p-2 bg-slate-900 rounded font-mono text-center text-cyan-300 my-2">
                {'dT/dt = -k (T - T_s)  ⟹  T(t) = T_s + (T₀ - T_s) e^(-kt)'}
              </div>
              <p>
                {isTr
                  ? 'Zaman sonsuza giderken e^(-kt) terimi sıfıra yaklaşır ve nesne ortam sıcaklığı Tₛ değerinde ısıl dengeye ulaşır.'
                  : 'As time t -> infinity, e^(-kt) approaches zero and the object asymptotically reaches thermal equilibrium at ambient Tₛ.'}
              </p>
            </div>

            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
              <h3 className="text-sm font-bold text-amber-400 mb-2">
                {isTr ? '4. Eğim Alanı (Slope Field) & Euler Sayısal Yöntemi' : '4. Slope Fields & Euler Numerical Method'}
              </h3>
              <p>
                {isTr
                  ? 'Diferansiyel denklemler analitik olarak çözülemediğinde türev dy/dx = f(x, y) ızgara noktalarında teğet eğimleri olarak çizilir (Eğim Alanı). Euler yöntemi bu eğimleri takip eder:'
                  : 'When ODEs lack closed-form solutions, tangent slopes dy/dx = f(x, y) are mapped as a vector direction field. Euler’s method traces these slopes:'}
              </p>
              <div className="p-2 bg-slate-900 rounded font-mono text-center text-amber-300 my-2">
                {'y_{n+1} = y_n + h · f(t_n, y_n),   h = Δt'}
              </div>
              <p>
                {isTr
                  ? 'Adım boyutu h küçüldükçe Euler sayısal yörüngesi analitik eğriye O(h) global hata mertebesiyle yakınsar.'
                  : 'As step size h decreases, the Euler polygonal path converges to the exact curve with global error order O(h).'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Traps */}
      {activeTab === 'traps' && (
        <div className="space-y-4">
          <div className="bg-rose-950/40 border border-rose-800/60 rounded-xl p-4">
            <h3 className="text-sm font-bold text-rose-300 mb-1 flex items-center gap-2">
              <span>⚠️ Tuzak 1:</span> {isTr ? 'Sabiti Toplam Olarak Eklemek (y = e^(kt) + C Hatası)' : 'Adding the Constant as an Additive Term (y = e^(kt) + C Blunder)'}
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              {isTr
                ? 'Öğrenciler integrasyonu tamamladıktan sonra sabiti doğrudan üs fonksiyonuna toplamsal olarak ekleme hatasına düşerler: y = e^(kt) + C (YANLIŞ!). Doğrusu: ln|y| = kt + C => y = e^(kt + C) = e^C · e^(kt) = y₀ e^(kt) çarpımsal biçimdir.'
                : 'Students often incorrectly tack on the constant additively at the end: y = e^(kt) + C (FALSE!). The correct calculus step exponentiates the entire side: ln|y| = kt + C => y = e^C · e^(kt) = y₀ e^(kt).'}
            </p>
          </div>

          <div className="bg-rose-950/40 border border-rose-800/60 rounded-xl p-4">
            <h3 className="text-sm font-bold text-rose-300 mb-1 flex items-center gap-2">
              <span>⚠️ Tuzak 2:</span> {isTr ? 'Newton Soğumasında Ortam Sıcaklığını Unutmak' : 'Neglecting Ambient Temperature in Newton’s Law'}
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              {isTr
                ? 'Newton soğuma denklemini dT/dt = -kT şeklinde yazmak nesnenin mutlak sıfıra (0°C veya 0 K) soğuyacağını varsayar. Gerçekte soğuma hızı çevre ile nesne arasındaki farkla (T - Tₛ) orantılıdır.'
                : 'Writing Newton’s law as dT/dt = -kT implies the object cools toward absolute zero. In reality, heat dissipation is governed by the difference from ambient surroundings: (T - Tₛ).'}
            </p>
          </div>

          <div className="bg-rose-950/40 border border-rose-800/60 rounded-xl p-4">
            <h3 className="text-sm font-bold text-rose-300 mb-1 flex items-center gap-2">
              <span>⚠️ Tuzak 3:</span> {isTr ? 'Ayrılabilir Diferansiyel Denklemde Sıfıra Bölme' : 'Singular Division by Zero in Separation of Variables'}
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              {isTr
                ? 'dy/dx = g(x) h(y) denkleminde h(y) ile bölerken h(y) = 0 yapan kökler sabit (denge) çözümlerdir. Bu kökleri kontrol etmeden bölmek tekil denge çözümlerinin kaybolmasına yol açar.'
                : 'When dividing by h(y) in dy/dx = g(x) h(y), any roots where h(y) = 0 represent constant equilibrium solutions. Blind division loses these singular solutions.'}
            </p>
          </div>
        </div>
      )}

      {/* Tab 3: Quiz */}
      {activeTab === 'quiz' && (
        <div className="space-y-6">
          {quizQuestions.map((q) => {
            const isCorrect = selectedAnswers[q.id] === q.correctIndex;

            return (
              <div key={q.id} className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-4">
                <p className="text-xs font-semibold text-slate-200 mb-3">
                  <span className="text-indigo-400 font-bold mr-1">Soru {q.id}:</span>
                  {isTr ? q.questionTr : q.questionEn}
                </p>

                <div className="space-y-2">
                  {(isTr ? q.optionsTr : q.optionsEn).map((opt, idx) => {
                    const isSelected = selectedAnswers[q.id] === idx;
                    let optStyle = 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700/60';

                    if (showResults) {
                      if (idx === q.correctIndex) {
                        optStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-semibold';
                      } else if (isSelected) {
                        optStyle = 'bg-rose-950/80 border-rose-500 text-rose-200';
                      }
                    } else if (isSelected) {
                      optStyle = 'bg-indigo-900/80 border-indigo-500 text-indigo-100';
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectOption(q.id, idx)}
                        className={`w-full text-left p-2.5 rounded-lg text-xs border transition-all ${optStyle}`}
                      >
                        <span className="font-mono mr-2 font-bold">{String.fromCharCode(65 + idx)})</span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {showResults && (
                  <div className={`mt-3 p-3 rounded-lg text-xs ${isCorrect ? 'bg-emerald-900/30 border border-emerald-800 text-emerald-300' : 'bg-rose-900/30 border border-rose-800 text-rose-300'}`}>
                    <span className="font-bold">{isCorrect ? (isTr ? '✓ Doğru!' : '✓ Correct!') : (isTr ? '✗ Yanlış!' : '✗ Incorrect!')}</span>{' '}
                    {isTr ? q.explanationTr : q.explanationEn}
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex justify-between items-center pt-2">
            <button
              type="button"
              onClick={() => setShowResults(!showResults)}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shadow transition-colors"
            >
              {showResults
                ? (isTr ? 'Cevapları Gizle' : 'Hide Answers')
                : (isTr ? 'Sonuçları Değerlendir' : 'Submit & Check Answers')}
            </button>

            {showResults && (
              <span className="text-xs font-mono font-bold text-slate-200 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
                {isTr ? 'Skor:' : 'Score:'} {calculateScore()} / {quizQuestions.length}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Developer Attribution */}
      <div className="mt-6 pt-4 border-t border-slate-800 text-center text-[11px] text-slate-500">
        <span>{isTr ? 'Geliştirici:' : 'Developer:'} <strong className="text-slate-400">Kenan AY</strong> | Thomas’ Calculus 13e Bölüm 7.2 (s. 429–438)</span>
      </div>
    </section>
  );
}
