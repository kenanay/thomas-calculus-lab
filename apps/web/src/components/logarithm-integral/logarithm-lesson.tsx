'use client';

import React, { useState } from 'react';

interface LogarithmLessonProps {
  readonly locale: 'tr' | 'en';
}

export function LogarithmLesson({ locale }: LogarithmLessonProps) {
  const isTr = locale === 'tr';

  const [activeTab, setActiveTab] = useState<'theory' | 'traps' | 'quiz'>('theory');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const quizQuestions = [
    {
      id: 1,
      questionTr: 'Kalkülüs neden doğal logaritmayı ln(x) = ∫₁ˣ (1/t) dt integrali olarak tanımlar?',
      questionEn: 'Why does calculus define the natural logarithm as the integral ln(x) = ∫₁ˣ (1/t) dt?',
      optionsTr: [
        'Sadece logaritma cetvellerini kolay hesaplamak için.',
        'Kuvvet integrasyon kuralı ∫ xⁿ dx = xⁿ⁺¹/(n+1), n = -1 durumunda sıfıra bölme nedeniyle çöktüğü için oluşan matematiksel boşluğu doldurmak amacıyla.',
        'Tüm integraller logaritma vermek zorunda olduğu için.',
        'Sadece tabanı 10 olan logaritmaları ispatlamak için.',
      ],
      optionsEn: [
        'Merely to simplify logarithmic table lookups.',
        'To fill the mathematical void where the power integration rule ∫ xⁿ dx = xⁿ⁺¹/(n+1) breaks down at n = -1 due to division by zero.',
        'Because all definite integrals must produce logarithms.',
        'Solely to prove base-10 common logarithms.',
      ],
      correctIndex: 1,
      explanationTr: 'Kuvvet kuralı ∫ xⁿ dx = xⁿ⁺¹/(n+1) formülünde n = -1 konulduğunda payda sıfır olur. Bu nedenle 1/x fonksiyonunun ters türevi cebirsel kuvvetlerle ifade edilemez; Kalkülüsün Temel Teoremi uyarınca 1/t altındaki birikimli alan ln(x) olarak tanımlanır.',
      explanationEn: 'The power rule breaks down at n = -1 due to division by zero in the denominator. The antiderivative of 1/x cannot be an algebraic power; by the Fundamental Theorem of Calculus, the accumulated area under 1/t from 1 to x defines ln(x).',
    },
    {
      id: 2,
      questionTr: 'Euler sayısı e, kalkülüs integral tanımıyla nasıl karakterize edilir?',
      questionEn: 'How is Euler\'s number e uniquely characterized via its calculus integral definition?',
      optionsTr: [
        'y = 1/t eğrisi altında 1\'den e\'ye kadar olan birikimli net alanı tam 1 birim kare yapan biricik reel sayıdır (ln e = 1).',
        'Sonsuza giden geometrik bir dizinin toplamıdır.',
        'Türevi sıfır olan tek aşkın sabittir.',
        'Sadece çemberin çevresinin çapına oranıdır.',
      ],
      optionsEn: [
        'It is the unique positive real number such that the accumulated area under y = 1/t from 1 to e is exactly 1 unit (ln e = 1).',
        'It is the sum of an infinite geometric progression.',
        'It is the only transcendental constant whose derivative is identically zero.',
        'It is merely the ratio of a circle\'s circumference to diameter.',
      ],
      correctIndex: 0,
      explanationTr: 'Thomas 7.1 tanımı: e sayısı, doğal logaritmanın tanım kümesinde ∫₁ᵉ (1/t) dt = 1 eşitliğini sağlayan biricik sayıdır. Sayısal değeri e ≈ 2.718281828459\'dur.',
      explanationEn: 'Thomas 7.1 definition: The number e is that unique real number in the domain of the natural logarithm satisfying ∫₁ᵉ (1/t) dt = 1. Numerically e ≈ 2.718281828459.',
    },
    {
      id: 3,
      questionTr: 'Makine öğrenmesinde neden doğrudan olasılıklar çarpımı P = ∏ pᵢ yerine Log-Likelihood ve Log-Sum-Exp kullanılır?',
      questionEn: 'Why does machine learning use Log-Likelihood and Log-Sum-Exp instead of directly multiplying probabilities P = ∏ pᵢ?',
      optionsTr: [
        'Logaritma hesaplamak donanımda daha yavaş çalıştığı için.',
        'Çok sayıda küçük olasılık çarpıldığında IEEE kayan nokta sayılarında sıfıra çökme (underflow) meydana gelir; logaritma çarpımları toplamlara çevirir ve LSE üstel taşmayı (overflow) engeller.',
        'Olasılıklar negatif olmak zorunda olduğu için.',
        'Yalnızca doğrusal regresyonda kullanılabildiği için.',
      ],
      optionsEn: [
        'Because computing logarithms runs slower on hardware.',
        'Multiplying many small probabilities causes floating-point underflow to zero; logarithms convert products to stable sums and Log-Sum-Exp prevents exponential overflow in Softmax.',
        'Because probabilities are required to be negative.',
        'Because it can only be applied in linear regression.',
      ],
      correctIndex: 1,
      explanationTr: 'Yüzlerce token olasılığı (örneğin p = 0.05) çarpıldığında 64-bit float limitlerini aşarak 0.0\'a çöker (underflow). ln(∏ pᵢ) = ∑ ln(pᵢ) kalkülüs kuralı bu çarpımı kararlı bir toplama dönüştürür. Log-Sum-Exp ise Softmax paydasındaki exp(z) taşmasını (overflow) max kaydırmasıyla önler.',
      explanationEn: 'Multiplying hundreds of probabilities (e.g. p = 0.05) underflows to 0.0 in float precision. The calculus rule ln(∏ pᵢ) = ∑ ln(pᵢ) converts products to stable sums. Log-Sum-Exp avoids exp(z) overflow in Softmax via max subtraction.',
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
    <section className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8" aria-labelledby="log-lesson-title">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block mb-1">
            {isTr ? '15 KATMANLI PEDAGOJİK DERS & ÖĞRENCİ TUZAKLARI' : '15-LAYER PEDAGOGICAL LESSON & STUDENT TRAPS'}
          </span>
          <h2 id="log-lesson-title" className="text-xl font-bold text-slate-100">
            {isTr
              ? 'Thomas 7.1: İntegral Olarak Tanımlanan Doğal Logaritma ve Euler Sayısı'
              : 'Thomas 7.1: The Natural Logarithm Defined as an Integral & Euler\'s Number'}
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
                {isTr ? '1. Kuvvet Kuralının Boşluğu & İntegral Tanımı' : '1. Power Rule Void & Integral Definition'}
              </h3>
              <p>
                {isTr
                  ? 'Kalkülüste ∫ xⁿ dx = xⁿ⁺¹/(n+1) kuralı n = -1 için sıfıra bölme nedeniyle çalışmaz. Bu fonksiyonel boşluk, kalkülüsün en zarif yapısıyla çözülür: Doğal logaritma cebirsel bir üs alma tersi olarak değil, doğrudan hiperbolik birikimli alan olarak tanımlanır:'
                  : 'In calculus, the power rule ∫ xⁿ dx = xⁿ⁺¹/(n+1) breaks down at n = -1 due to division by zero. This void is resolved by defining the natural logarithm directly as accumulated hyperbolic area:'}
              </p>
              <div className="p-2 bg-slate-900 rounded font-mono text-center text-amber-300 my-2">
                ln(x) = ∫₁ˣ (1/t) dt, \quad x &gt; 0
              </div>
              <ul className="list-disc pl-4 space-y-1 text-slate-300">
                <li><strong>x = 1:</strong> ln(1) = ∫₁¹ (1/t) dt = 0</li>
                <li><strong>x &gt; 1:</strong> ln(x) &gt; 0 (sağa doğru pozitif alan)</li>
                <li><strong>0 &lt; x &lt; 1:</strong> ln(x) = -∫ₓ¹ (1/t) dt &lt; 0 (sola geriye doğru negatif alan)</li>
              </ul>
            </div>

            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
              <h3 className="text-sm font-bold text-emerald-400 mb-2">
                {isTr ? '2. Kalkülüsün Temel Teoremi (FTC) & Türev' : '2. Fundamental Theorem of Calculus & Derivative'}
              </h3>
              <p>
                {isTr
                  ? 'Kalkülüsün Temel Teoremi (Bölüm 1) doğrudan türevi verir. Üst sınır değişken x olduğundan integralin türevi içerideki fonksiyondur:'
                  : 'FTC Part 1 directly delivers the derivative. With upper limit x, differentiating the integral yields the integrand:'}
              </p>
              <div className="p-2 bg-slate-900 rounded font-mono text-center text-emerald-300 my-2">
                d/dx [ln(x)] = d/dx [∫₁ˣ (1/t) dt] = 1/x, \quad x &gt; 0
              </div>
              <p>
                {isTr
                  ? 'Zincir kuralı gereğince diferansiyellenebilir pozitif bir u = g(x) fonksiyonu için: d/dx [ln(u)] = (1/u) * du/dx olur. Genel ters türev: ∫ (1/u) du = ln|u| + C.'
                  : 'By the chain rule, for any differentiable positive u = g(x): d/dx [ln(u)] = (1/u) * du/dx. General antiderivative: ∫ (1/u) du = ln|u| + C.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
              <h3 className="text-sm font-bold text-cyan-400 mb-2">
                {isTr ? '3. Cebirsel Kuralların İntegralle İspatı' : '3. Proof of Algebraic Rules via Integration'}
              </h3>
              <p>
                {isTr
                  ? 'Kalkülüste ln(ax) = ln a + ln x kuralı bir aksiyom değildir, u = t/a değişken değişimiyle kesin olarak ispatlanır:'
                  : 'In calculus, ln(ax) = ln a + ln x is not an axiom; it is rigorously proved via substitution u = t/a:'}
              </p>
              <div className="p-2 bg-slate-900 rounded font-mono text-xs text-slate-300 my-2">
                ∫₁ᵃˣ (1/t) dt = ∫₁ᵃ (1/t) dt + ∫ₐᵃˣ (1/t) dt = ln a + ∫₁ˣ (1/au)(a du) = ln a + ln x
              </div>
              <p>
                {isTr
                  ? 'Aynı şekilde bölme kuralı ln(a/b) = ln a - ln b ve kuvvet kuralı ln(xʳ) = r ln x integral özellikleri üzerinden inşa edilir.'
                  : 'Similarly, quotient ln(a/b) = ln a - ln b and power rule ln(xʳ) = r ln x are constructed directly on integral foundations.'}
              </p>
            </div>

            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
              <h3 className="text-sm font-bold text-amber-400 mb-2">
                {isTr ? '4. Euler Sayısı e & Newton-Raphson Kökü' : '4. The Number e & Newton-Raphson Root'}
              </h3>
              <p>
                {isTr
                  ? 'Euler sayısı e, y = 1/t hiperbolü altında t = 1\'den başlayıp biriken alanı tam 1 yapan sayıdır: ∫₁ᵉ (1/t) dt = 1. Newton-Raphson ile g(x) = ln(x) - 1 kökü:'
                  : 'The number e is uniquely defined as the upper limit enclosing area 1: ∫₁ᵉ (1/t) dt = 1. Using Newton-Raphson on g(x) = ln(x) - 1:'}
              </p>
              <div className="p-2 bg-slate-900 rounded font-mono text-center text-amber-300 my-2">
                xₖ₊₁ = xₖ * (2 - ln(xₖ)) \implies e \approx 2.718281828459
              </div>
              <p>
                {isTr
                  ? 'Fonksiyon artandır (f\' = 1/x &gt; 0) ve daima içbükeydir (f\'\' = -1/x² &lt; 0), bu sayede e sayısı biriciktir.'
                  : 'The function is strictly increasing (f\' = 1/x &gt; 0) and strictly concave down (f\'\' = -1/x² &lt; 0), guaranteeing uniqueness.'}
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
              <span>⚠️ Tuzak 1:</span> {isTr ? 'Tanım Kümesini İhmal Etmek ve Mutlak Değeri Unutmak' : 'Ignoring Domain & Omitting Absolute Values'}
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              {isTr
                ? 'ln(x) fonksiyonu yalnızca x > 0 için tanımlıdır. Negatif sayılarda integral reel düzlemde tanımsızdır. Bu sebeple ters türev yazılırken ∫ (1/x) dx = ln|x| + C mutlak değer işareti zorunludur.'
                : 'The natural logarithm is only defined on x > 0. For negative x, the integral is undefined on the real line. Hence the antiderivative strictly requires absolute values: ∫ (1/x) dx = ln|x| + C.'}
            </p>
          </div>

          <div className="bg-rose-950/40 border border-rose-800/60 rounded-xl p-4">
            <h3 className="text-sm font-bold text-rose-300 mb-1 flex items-center gap-2">
              <span>⚠️ Tuzak 2:</span> {isTr ? 'Toplamın Logaritması ile Çarpımın Logaritmasını Karıştırmak' : 'Confusing Logarithm of Sum with Logarithm of Product'}
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              {isTr
                ? 'Öğrencilerin en yaygın hatası ln(a + b) ifadesini ln(a) + ln(b) şeklinde yazmaktır. Bu TAMAMEN YANLIŞTIR! Çarpım kuralı ln(a · b) = ln(a) + ln(b)\'dir. ln(a + b) ifadesi sadeleştirilemez.'
                : 'A very common student blunder is writing ln(a + b) = ln(a) + ln(b). This is CATEGORICALLY FALSE! The correct rule is ln(a · b) = ln(a) + ln(b). The expression ln(a + b) has no expansion.'}
            </p>
          </div>

          <div className="bg-rose-950/40 border border-rose-800/60 rounded-xl p-4">
            <h3 className="text-sm font-bold text-rose-300 mb-1 flex items-center gap-2">
              <span>⚠️ Tuzak 3:</span> {isTr ? 'Kesirli Bölgede İntegral Yönü İşaret Hatası' : 'Directional Sign Error in Fractional Range (0 < x < 1)'}
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              {isTr
                ? '0 < x < 1 iken ln(x) = ∫₁ˣ (1/t) dt integralinin alt sınırı 1, üst sınırı x olduğundan integrasyon yönü geriyedir (1\'den x\'e). Bu sebeple ln(x) = -∫ₓ¹ (1/t) dt negatiftir (örneğin ln(0.5) = -ln(2) ≈ -0.6931).'
                : 'When 0 < x < 1, the integral ln(x) = ∫₁ˣ (1/t) dt runs backward from 1 to x. Thus ln(x) = -∫ₓ¹ (1/t) dt < 0 is strictly negative (e.g. ln(0.5) = -ln(2) ≈ -0.6931).'}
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
        <span>{isTr ? 'Geliştirici:' : 'Developer:'} <strong className="text-slate-400">Kenan AY</strong> | Thomas’ Calculus 13e Bölüm 7.1 (s. 420–429)</span>
      </div>
    </section>
  );
}
