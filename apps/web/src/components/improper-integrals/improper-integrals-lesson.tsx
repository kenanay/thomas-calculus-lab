'use client';

import React, { useState } from 'react';

interface LessonProps {
  locale: 'tr' | 'en';
}

export function ImproperIntegralsLesson({ locale }: LessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'theory' | 'traps' | 'quiz'>('theory');

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  const quizQuestions = [
    {
      id: 1,
      questionTr: '∫₋₁¹ (1 / x²) dx integralini hesaplarken doğrudan [-1/x]₋₁¹ = -1 - 1 = -2 demek neden BÜYÜK bir matematiksel hatadır?',
      questionEn: 'Why is evaluating ∫₋₁¹ (1 / x²) dx as [-1/x]₋₁¹ = -1 - 1 = -2 a FATAL mathematical fallacy?',
      optionsTr: [
        'Türev alma kuralı yanlış uygulanmıştır.',
        'x = 0 noktasında integrant sonsuza giden düşey bir asimptota (Tip II tekillik) sahiptir; aralık bölünmeden doğrudan FTC uygulanamaz ve integral gerçekte sonsuza (+∞) ıraksar.',
        'Sonucun negatif değil pozitif 2 olması gerekirdi.',
        'Sınırlar simetrik olduğu için tek fonksiyon kuralıyla sonuç 0 olmalıydı.'
      ],
      optionsEn: [
        'The differentiation rule was applied incorrectly.',
        'The integrand has a vertical asymptote (Type II singularity) at x = 0; FTC cannot be blindly applied across unbounded singularities and the integral actually diverges to +∞.',
        'The result should have been +2 instead of -2.',
        'Since limits are symmetric, the result must be 0 by odd function symmetry.'
      ],
      correctIndex: 1,
      explanationTr: 'Kalkülüsün Temel Teoremi yalnızca integrant kapalı [a, b] aralığında sürekli olduğunda geçerlidir. f(x)=1/x² fonksiyonu [ -1, 1 ] aralığında sürekli olmayıp x=0\'da düşey asimptota sahiptir. Doğru yaklaşım aralığı [-1, 0) ve (0, 1] olarak ikiye bölmektir ve her iki parça da +∞\'a ıraksar.',
      explanationEn: 'The FTC requires continuity on the closed interval [a, b]. 1/x² is discontinuous with an asymptote at x=0. The integral must be split at x=0 into two separate limits, both of which diverge to +∞.'
    },
    {
      id: 2,
      questionTr: 'Tip I sonsuz sınır integrali ∫₁^∞ (1/xᵖ) dx ile Tip II düşey asimptot integrali ∫₀¹ (1/xᵖ) dx yakınsaklık koşulları nasıldır?',
      questionEn: 'What are the exact convergence conditions for Type I (∫₁^∞ 1/xᵖ dx) and Type II (∫₀¹ 1/xᵖ dx) improper p-integrals?',
      optionsTr: [
        'Her ikisi de p > 1 için yakınsar.',
        'Her ikisi de p < 1 için yakınsar.',
        'Tip I (sonsuz uzay) p > 1 için yakınsar; Tip II (sıfır tekilliği) ise tam tersine p < 1 için yakınsar!',
        'p = 1 durumunda her iki integral de sonlu değerlere yakınsar.'
      ],
      optionsEn: [
        'Both converge for p > 1.',
        'Both converge for p < 1.',
        'Type I (infinite domain) converges for p > 1; Type II (zero singularity) converges for p < 1!',
        'Both converge to finite values when p = 1.'
      ],
      correctIndex: 2,
      explanationTr: 'Sonsuz kuyrukta (Tip I) alanın sonlu kalması için eğrinin x eksenine yeterince hızlı yaklaşması gerekir (p > 1). Sıfır tekilliğinde ise (Tip II) asimptotun aşırı sivrilmemesi gerekir (p < 1).',
      explanationEn: 'For infinite tails (Type I), the curve must decay rapidly to the axis (p > 1). Near vertical singularities (Type II), the spike must not be too steep (p < 1).'
    },
    {
      id: 3,
      questionTr: 'Gabriel\'in Borusu (Torricelli Borusu) paradoksu neyi kanıtlar?',
      questionEn: 'What does the famous Gabriel\'s Horn (Torricelli\'s Trumpet) paradox demonstrate?',
      optionsTr: [
        'Bir cismin hem hacmi hem de yüzey alanı sonsuzdur.',
        'Bir cisim sonlu hacme (V = π) sahipken aynı zamanda sonsuz yüzey alanına (A = ∞) sahip olabilir (içi boya ile doldurulabilir ama yüzeyi tamamen boyanamaz).',
        'Kalkülüste hacim integralleri her zaman yüzey alanı integrallerinden büyüktür.',
        'Dönel cisimlerin integralleri fiziksel gerçekliği yansıtmaz.'
      ],
      optionsEn: [
        'Both volume and surface area of the shape are infinite.',
        'A geometric solid can have finite volume (V = π) yet infinite surface area (A = ∞), meaning it can hold a finite amount of paint but cannot be painted on the outside.',
        'Volume integrals in calculus are always strictly greater than surface area integrals.',
        'Solids of revolution do not reflect physical reality.'
      ],
      correctIndex: 1,
      explanationTr: 'y=1/x eğrisi döndürüldüğünde hacim ∫₁^∞ (1/x²) dx = 1 (V = π) sonlu kalır; ancak yüzey alanı çevresi 2π/x integrali ∫₁^∞ (1/x) dx = ∞ sonsuza ıraksar.',
      explanationEn: 'Rotating y=1/x yields volume proportional to ∫₁^∞ (1/x²) dx = 1 (finite), while surface area involves ∫₁^∞ (1/x) dx = ∞ (divergent).'
    }
  ];

  const handleSelect = (qId: number, optIdx: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setSubmitted(false);
  };

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="improper-lesson-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
            {isTr ? '15 KATMANLI PEDAGOJİK DERS VE TUZAKLAR' : '15-LAYER PEDAGOGICAL LESSON & TRAPS'}
          </span>
          <h2 id="improper-lesson-title" className="text-2xl font-bold text-slate-100">
            {isTr
              ? 'Has Olmayan İntegrallerin Kuramsal Temelleri (Thomas 8.8)'
              : 'Theoretical Foundations of Improper Integrals (Thomas 8.8)'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl">
            {isTr
              ? 'Sonsuz sınırlar, düşey asimptotlar, Gabriel Borusu paradoksu, p-integrali kriterleri ve doğrudan karşılaştırma teoremi.'
              : 'Infinite limits, vertical singularities, Gabriel\'s horn paradox, p-integral criteria, and direct comparison tests.'}
          </p>
        </div>

        {/* Tab selection */}
        <div
          role="tablist"
          aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}
          className="flex gap-2 bg-slate-800/80 p-1 rounded-lg border border-slate-700"
        >
          <button
            role="tab"
            aria-selected={activeTab === 'theory'}
            aria-controls="panel-theory"
            id="tab-theory"
            tabIndex={activeTab === 'theory' ? 0 : -1}
            onClick={() => setActiveTab('theory')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              activeTab === 'theory'
                ? 'bg-cyan-500 text-slate-950 font-bold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {isTr ? '15 Katmanlı Teori' : '15-Layer Theory'}
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'traps'}
            aria-controls="panel-traps"
            id="tab-traps"
            tabIndex={activeTab === 'traps' ? 0 : -1}
            onClick={() => setActiveTab('traps')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              activeTab === 'traps'
                ? 'bg-amber-500 text-slate-950 font-bold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {isTr ? '3 Öğrenci Tuzağı' : '3 Student Traps'}
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'quiz'}
            aria-controls="panel-quiz"
            id="tab-quiz"
            tabIndex={activeTab === 'quiz' ? 0 : -1}
            onClick={() => setActiveTab('quiz')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              activeTab === 'quiz'
                ? 'bg-emerald-500 text-slate-950 font-bold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {isTr ? 'Kavram Testi' : 'Concept Quiz'}
          </button>
        </div>
      </div>

      {/* Tab Panels */}
      {activeTab === 'theory' && (
        <div
          id="panel-theory"
          role="tabpanel"
          aria-labelledby="tab-theory"
          className="space-y-6 text-sm text-slate-300 leading-relaxed"
        >
          <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800">
            <h3 className="text-base font-bold text-cyan-400 mb-2">
              {isTr ? '1. Riemann İntegralinin Sınırları ve İki Tür Has Olmayan İntegral' : '1. Limits of the Riemann Integral & Two Types of Improper Integrals'}
            </h3>
            <p className="text-xs text-slate-300">
              {isTr
                ? 'Standart belirli integral ∫ₐᵇ f(x)dx iki temel koşul gerektirir: [a, b] aralığı sonlu olmalı ve f(x) bu aralıkta sınırlı (bounded) kalmalıdır. Bu koşullardan en az biri bozulduğunda integral "has olmayan" (improper) adını alır. İntegral bir sınır limiti olarak tanımlanır: limit sonlu bir sayıya eşitse integral YAKINSAR (converges); limit mevcut değilse veya sonsuza gidiyorsa integral IRAKSAR (diverges).'
                : 'Standard definite integration requires a finite interval [a, b] and a bounded function f(x). If either fails, the integral is termed "improper". An improper integral is defined via a limiting process: if the limit is a finite number, the integral CONVERGES; otherwise, it DIVERGES.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800">
              <h3 className="text-base font-bold text-amber-400 mb-2">
                {isTr ? '2. Tip I: Sonsuz İntegrasyon Sınırları ve p-Kriteri' : '2. Type I: Infinite Limits & p-Test'}
              </h3>
              <p className="text-xs text-slate-300 mb-2">
                {isTr
                  ? 'Üst veya alt sınır sonsuzdur. Sonlu bir R kesmesi alınarak limit incelenir:'
                  : 'The upper or lower limit is infinite. A finite cutoff R is evaluated:'}
              </p>
              <div className="font-mono text-xs bg-slate-900 p-2 rounded text-amber-300 mb-2">
                ∫₁^∞ (1 / xᵖ) dx = 1 / (p - 1)  [p &gt; 1 ise Yakınsak]
              </div>
              <p className="text-xs text-slate-400">
                {isTr
                  ? 'p ≤ 1 durumunda integral sonsuza (+∞) ıraksar. p = 1 (harmonik integral) sonsuz yüzey alanı üretir.'
                  : 'For p ≤ 1, the integral diverges to +∞. p = 1 produces the infinite surface area of Torricelli\'s trumpet.'}
              </p>
            </div>

            <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800">
              <h3 className="text-base font-bold text-emerald-400 mb-2">
                {isTr ? '3. Tip II: Sınırsız İntegrandlar ve Düşey Asimptotlar' : '3. Type II: Vertical Asymptotes & p-Test'}
              </h3>
              <p className="text-xs text-slate-300 mb-2">
                {isTr
                  ? 'İntegrant uç noktada veya aralık içinde sonsuza uçar. Yaklaşma mesafesi ε → 0⁺ limitine bakılır:'
                  : 'The integrand shoots to infinity at an endpoint. The proximity limit ε → 0⁺ is evaluated:'}
              </p>
              <div className="font-mono text-xs bg-slate-900 p-2 rounded text-emerald-300 mb-2">
                ∫₀¹ (1 / xᵖ) dx = 1 / (1 - p)  [p &lt; 1 ise Yakınsak]
              </div>
              <p className="text-xs text-slate-400">
                {isTr
                  ? 'Tip I\'in tam tersi: p < 1 iken yakınsar (ör. 1/√x integrali 2.0\'dir); p ≥ 1 iken ıraksar!'
                  : 'Exact opposite of Type I: converges when p < 1 (e.g. ∫₀¹ 1/√x dx = 2.0); diverges when p ≥ 1!'}
              </p>
            </div>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800">
            <h3 className="text-base font-bold text-purple-400 mb-2">
              {isTr ? '4. Doğrudan ve Limit Karşılaştırma Testleri' : '4. Direct & Limit Comparison Tests'}
            </h3>
            <p className="text-xs text-slate-300">
              {isTr
                ? 'Ters türevi kapalı formda bulunamayan karmaşık fonksiyonların (ör. e^(-x²), 1/(x² + sin²x)) yakınsaklığı bilinen referans p-integralleriyle karşılaştırılarak kanıtlanır: 0 ≤ f(x) ≤ g(x) iken eğer büyük olan ∫ g(x)dx yakınsıyorsa küçük olan ∫ f(x)dx de ZORUNLU OLARAK yakınsar.'
                : 'Non-elementary improper integrals (e.g. e^(-x²), 1/(x² + sin²x)) are analyzed via comparison tests: if 0 ≤ f(x) ≤ g(x) on [a, ∞) and ∫ g(x)dx converges, then ∫ f(x)dx is guaranteed to converge.'}
            </p>
          </div>
        </div>
      )}

      {activeTab === 'traps' && (
        <div
          id="panel-traps"
          role="tabpanel"
          aria-labelledby="tab-traps"
          className="space-y-4 text-sm text-slate-300"
        >
          <div className="bg-rose-950/30 p-4 rounded-lg border border-rose-900/50">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wide block mb-1">
              {isTr ? 'TUZAK 1: Gizli İç Tekillikte Körü Körüne FTC Uygulamak' : 'TRAP 1: Blindly Applying FTC Across an Interior Singularity'}
            </span>
            <p className="text-xs text-slate-300">
              {isTr
                ? '∫₋₁¹ (1/x²) dx integralinde [-1/x]₋₁¹ = -2 sonucunu bulmak tipik bir sınav tuzağıdır. x = 0 noktasında fonksiyon sonsuza uçar. Doğru çözüm aralığı x=0 noktasından bölmektir; her iki parça da +∞\'a ıraksar, dolayısıyla integral tanımsız/ıraksaktır!'
                : 'Evaluating ∫₋₁¹ (1/x²) dx as [-1/x]₋₁¹ = -2 is a fatal mistake. The function blows up at x=0. The integral must be split at x=0; both pieces diverge to +∞, so the integral is divergent.'}
            </p>
          </div>

          <div className="bg-rose-950/30 p-4 rounded-lg border border-rose-900/50">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wide block mb-1">
              {isTr ? 'TUZAK 2: Tip I ve Tip II p-Üs Kriterlerini Karıştırmak' : 'TRAP 2: Confusing p-Test Exponents Between Type I and Type II'}
            </span>
            <p className="text-xs text-slate-300">
              {isTr
                ? 'Öğrenciler sıklıkla p > 1 kuralını her iki duruma da uygular. Oysa Tip I (sonsuz kuyruk) için p > 1 yakınsarken, Tip II (sıfır civarı düşey asimptot) için tam tersi p < 1 yakınsar! Örneğin 1/√x integrali sonsuzda ıraksar ama [0, 1] aralığında 2.0\'a yakınsar.'
                : 'Students frequently conflate the two rules. Type I (infinite tail) converges for p > 1, while Type II (vertical asymptote at 0) converges for p < 1. For example, 1/√x diverges on [1, ∞) but converges to 2.0 on (0, 1].'}
            </p>
          </div>

          <div className="bg-rose-950/30 p-4 rounded-lg border border-rose-900/50">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wide block mb-1">
              {isTr ? 'TUZAK 3: İki Taraflı Sonsuz Sınırda Tek Simetrik Limit Almak' : 'TRAP 3: Using a Single Symmetric Limit for ∫_{-∞}^∞'}
            </span>
            <p className="text-xs text-slate-300">
              {isTr
                ? '∫₋∞^∞ f(x) dx tanımı gereği ∫₋∞^c + ∫_c^∞ şeklinde iki bağımsız limite ayrılmalıdır. lim_{R → ∞} ∫₋_R^R x dx = 0 çıkar; ancak x integrali gerçekte her iki tarafta da bağımsız olarak ıraksar ve integral tanımsızdır (Cauchy Temel Değeri standart integralle karıştırılmamalıdır).'
                : '∫₋∞^∞ f(x) dx requires two independent limits: lim_{a → -∞} ∫_a^c + lim_{b → ∞} ∫_c^b. A symmetric limit lim_{R → ∞} ∫₋_R^R x dx = 0 yields zero due to odd symmetry, but the improper integral itself is divergent.'}
            </p>
          </div>
        </div>
      )}

      {activeTab === 'quiz' && (
        <div
          id="panel-quiz"
          role="tabpanel"
          aria-labelledby="tab-quiz"
          className="space-y-6 text-sm text-slate-300"
        >
          {quizQuestions.map((q) => {
            const isCorrect = selectedAnswers[q.id] === q.correctIndex;
            const options = isTr ? q.optionsTr : q.optionsEn;

            return (
              <div key={q.id} className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
                <span className="text-xs font-bold text-cyan-400 block mb-2">
                  {isTr ? `Soru ${q.id}:` : `Question ${q.id}:`} {isTr ? q.questionTr : q.questionEn}
                </span>

                <div className="space-y-2 mt-3">
                  {options.map((opt, oIdx) => {
                    const isSelected = selectedAnswers[q.id] === oIdx;
                    let btnStyle = 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-700';

                    if (submitted) {
                      if (oIdx === q.correctIndex) {
                        btnStyle = 'bg-emerald-950/60 text-emerald-300 border-emerald-500 font-semibold';
                      } else if (isSelected && !isCorrect) {
                        btnStyle = 'bg-rose-950/60 text-rose-300 border-rose-500 line-through';
                      }
                    } else if (isSelected) {
                      btnStyle = 'bg-cyan-950/60 text-cyan-300 border-cyan-400 font-semibold';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => handleSelect(q.id, oIdx)}
                        className={`w-full text-left p-2.5 text-xs rounded-lg border transition-colors flex items-center justify-between ${btnStyle}`}
                      >
                        <span>{opt}</span>
                        {submitted && oIdx === q.correctIndex && (
                          <span className="text-emerald-400 text-xs font-bold">✓ Doğru</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div
                    className={`mt-3 p-3 rounded text-xs ${
                      isCorrect ? 'bg-emerald-950/40 text-emerald-300' : 'bg-rose-950/40 text-rose-300'
                    }`}
                  >
                    <span className="font-bold block mb-1">
                      {isCorrect ? (isTr ? '✓ Tebrikler!' : '✓ Correct!') : isTr ? '✗ Yanlış' : '✗ Incorrect'}
                    </span>
                    {isTr ? q.explanationTr : q.explanationEn}
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex gap-4">
            {!submitted ? (
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                disabled={Object.keys(selectedAnswers).length === 0}
                className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-bold text-xs rounded-lg transition-colors"
              >
                {isTr ? 'Cevapları Onayla' : 'Submit Answers'}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleResetQuiz}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-lg transition-colors border border-slate-700"
              >
                {isTr ? 'Testi Sıfırla' : 'Reset Quiz'}
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
