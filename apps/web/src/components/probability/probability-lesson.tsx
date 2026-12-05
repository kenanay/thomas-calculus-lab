'use client';

import React, { useState } from 'react';

interface LessonProps {
  locale: 'tr' | 'en';
}

export function ProbabilityLesson({ locale }: LessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'theory' | 'traps' | 'quiz'>('theory');

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  const quizQuestions = [
    {
      id: 1,
      questionTr: 'Sürekli bir rastgele değişken için f(c) = 2.5 olması neden olasılık kurallarına AYKIRI DEĞİLDİR?',
      questionEn: 'Why is f(c) = 2.5 NOT a violation of probability axioms for a continuous random variable?',
      optionsTr: [
        'Olasılık yoğunluğu f(x) bir olasılık değil, birim uzunluk başına düşen yoğunluktur; yalnızca integralin [a, b] alanının 1\'i aşmaması gerekir.',
        'f(c) her zaman 1\'den küçük olmak zorundadır, bu bir yazım hatasıdır.',
        'Sadece normal dağılımda f(x) 1\'i aşabilir.',
        'f(c) tek bir noktanın olasılığı olduğu için 2.5 olamaz.'
      ],
      optionsEn: [
        'The density f(x) is not an absolute probability but probability per unit length; only the integrated area is capped at 1.0.',
        'f(c) must always be strictly <= 1; this is a typo.',
        'Only the Gaussian distribution is allowed to exceed 1.0.',
        'Since f(c) is the probability of a single point, it cannot equal 2.5.'
      ],
      correctIndex: 0,
      explanationTr: 'Kesikli olasılıkta p(x) <= 1 zorunludur; ancak sürekli olasılıkta f(x) bir "yoğunluktur" (örneğin [0, 0.2] üzerinde tekdüze dağılımda f(x) = 5.0\'dır). Tek bir noktanın olasılığı P(X = c) = ∫_c^c f(x)dx = 0\'dır.',
      explanationEn: 'In discrete probability, p(x) <= 1 is mandatory; in continuous probability, f(x) is a density (e.g. Uniform[0, 0.2] has f(x) = 5.0). The probability of a single exact point is P(X = c) = 0.'
    },
    {
      id: 2,
      questionTr: 'Kalkülüsün Temel Teoremi (FTC), Olasılık Yoğunluk Fonksiyonu f(x) ile Kümülatif Dağılım F(x) arasında hangi bağıntıyı kurar?',
      questionEn: 'What fundamental calculus relationship connects the PDF f(x) and the CDF F(x) via the Fundamental Theorem of Calculus?',
      optionsTr: [
        'F(x) = f\'(x)',
        'f(x) = F\'(x) (Yoğunluk, kümülatif birikimin anlık türevidir)',
        'f(x) = ∫ F(t) dt',
        'f(x) ve F(x) birbirinin ters fonksiyonlarıdır'
      ],
      optionsEn: [
        'F(x) = f\'(x)',
        'f(x) = F\'(x) (The density is the instantaneous derivative of cumulative accumulation)',
        'f(x) = ∫ F(t) dt',
        'f(x) and F(x) are inverses of each other'
      ],
      correctIndex: 1,
      explanationTr: 'F(x) = ∫_{-∞}^x f(t)dt olarak tanımlandığından, FTC uyarınca dF/dx = f(x)\'tir. Kümülatif birikimin eğimi (türevi) o noktadaki olasılık yoğunluğunu verir.',
      explanationEn: 'Since F(x) = ∫_{-∞}^x f(t)dt, by the FTC we have dF/dx = f(x). The slope of cumulative accumulation is the local probability density.'
    },
    {
      id: 3,
      questionTr: 'E[X²] ile (E[X])² arasındaki ilişki ve varyans Var(X) için hangisi DAİMA doğrudur?',
      questionEn: 'Which statement is ALWAYS true regarding the relationship between E[X²], (E[X])², and variance Var(X)?',
      optionsTr: [
        'E[X²] daima (E[X])²\'ye eşittir.',
        'Var(X) = E[X²] - (E[X])² >= 0 olup eşitlik yalnız değişken sabit (deterministik) olduğunda sağlanır.',
        'Varyans negatif çıkabilir.',
        'E[X²] daima (E[X])²\'den küçüktür.'
      ],
      optionsEn: [
        'E[X²] is always identical to (E[X])².',
        'Var(X) = E[X²] - (E[X])² >= 0, with equality holding if and only if the random variable is constant (deterministic).',
        'Variance can take negative values for heavy tails.',
        'E[X²] is strictly smaller than (E[X])².'
      ],
      correctIndex: 1,
      explanationTr: 'Var(X) = E[(X - μ)²] >= 0 tanımı gereği bir kare ortalamasıdır ve asla negatif olamaz. Bu nedenle E[X²] >= (E[X])² (Jensen / Cauchy-Schwarz eşitsizliği) daima geçerlidir.',
      explanationEn: 'Var(X) = E[(X - μ)²] >= 0 is the expectation of a non-negative squared deviation, guaranteeing E[X²] >= (E[X])².'
    }
  ];

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setSubmitted(false);
  };

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="prob-lesson-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
            {isTr ? '15 KATMANLI PEDAGOJİK DERS VE TUZAKLAR' : '15-LAYER PEDAGOGICAL LESSON & TRAPS'}
          </span>
          <h2 id="prob-lesson-title" className="text-2xl font-bold text-slate-100">
            {isTr
              ? 'Sürekli Olasılık Yoğunluğu ve Dağılımların Kuramsal Temelleri (Thomas 8.9)'
              : 'Theoretical Foundations of Continuous Probability & Distributions (Thomas 8.9)'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl">
            {isTr
              ? 'Olasılık yoğunluk fonksiyonları, kümülatif dağılım, Kalkülüsün Temel Teoremi köprüsü, beklenen değer kütle merkezi ve varyans yayılımı.'
              : 'Probability density functions, cumulative distributions, Fundamental Theorem of Calculus duality, expected value centers of mass, and variance.'}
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
            id="tab-prob-theory"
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
            id="tab-prob-traps"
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
            id="tab-prob-quiz"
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

      {activeTab === 'theory' && (
        <div className="space-y-6 text-sm text-slate-300 leading-relaxed">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800">
              <span className="text-xs font-bold text-cyan-400 block mb-1">
                {isTr ? '1. Olasılık Yoğunluğu (PDF)' : '1. Probability Density (PDF)'}
              </span>
              <p className="text-xs text-slate-400">
                {isTr
                  ? 'f(x) >= 0 ve ∫₋∞^∞ f(x)dx = 1.0. Sürekli değişkenlerde tek bir noktanın olasılığı daima sıfırdır: P(X = c) = 0. Olasılık yalnızca aralıkların integrali olarak tanımlıdır.'
                  : 'f(x) >= 0 and ∫_{-∞}^∞ f(x)dx = 1.0. For continuous variables, the probability of any single exact point is zero: P(X = c) = 0. Probability exists only over intervals.'}
              </p>
            </div>

            <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800">
              <span className="text-xs font-bold text-purple-400 block mb-1">
                {isTr ? '2. Kümülatif Dağılım & FTC' : '2. Cumulative Distribution & FTC'}
              </span>
              <p className="text-xs text-slate-400">
                {isTr
                  ? 'F(x) = P(X <= x) = ∫₋∞^x f(t)dt. FTC gereğince f(x) = F\'(x)\'tir. İki sınır arasındaki olasılık F(b) - F(a) farkına eşittir.'
                  : 'F(x) = P(X <= x) = ∫_{-∞}^x f(t)dt. By the FTC, f(x) = F\'(x). The probability between two bounds is given directly by F(b) - F(a).'}
              </p>
            </div>

            <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800">
              <span className="text-xs font-bold text-amber-400 block mb-1">
                {isTr ? '3. Beklenen Değer ve Varyans' : '3. Expected Value & Variance'}
              </span>
              <p className="text-xs text-slate-400">
                {isTr
                  ? 'μ = ∫ x f(x) dx dağılım levhasının kütle merkezidir. σ² = ∫ (x - μ)² f(x) dx = E[X²] - μ² ise kütle merkezine göre eylemsizlik / yayılım momentidir.'
                  : 'μ = ∫ x f(x) dx is the center of mass of the density lamina. σ² = ∫ (x - μ)² f(x) dx = E[X²] - μ² is the moment of inertia / spread around the mean.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'traps' && (
        <div className="space-y-4 text-sm text-slate-300">
          <div className="bg-rose-950/30 p-4 rounded-lg border border-rose-900/50">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wide block mb-1">
              {isTr
                ? 'TUZAK 1: Olasılık Yoğunluğu f(x)\'i Olasılık ile Karıştırmak'
                : 'TRAP 1: Conflating Density f(x) with Probability'}
            </span>
            <p className="text-xs text-slate-300">
              {isTr
                ? 'f(x) bir yoğunluktur ve 1\'den büyük değerler alabilir! Örneğin [0, 0.2] üzerinde tekdüze dağılımda f(x) = 5.0\'dır. "Olasılık 1\'den büyük olamaz" kuralı f(x) için değil, integral sonucu olan P(a <= X <= b) için geçerlidir.'
                : 'f(x) is a density rate and can easily exceed 1.0 (e.g. Uniform[0, 0.2] has f(x) = 5.0). The axiom that probabilities cannot exceed 1 applies to the integrated area, not the height of f(x).'}
            </p>
          </div>

          <div className="bg-rose-950/30 p-4 rounded-lg border border-rose-900/50">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wide block mb-1">
              {isTr
                ? 'TUZAK 2: Sürekli Dağılımda Tek Bir Noktanın Olasılığını Sıfırdan Farklı Sanmak'
                : 'TRAP 2: Believing P(X = c) > 0 for a Continuous Variable'}
            </span>
            <p className="text-xs text-slate-300">
              {isTr
                ? 'Sürekli bir rastgele değişkende P(X = c) = ∫_c^c f(x) dx = 0\'dır. Bu nedenle P(a <= X <= b) ile P(a < X < b) tamamen eşdeğerdir; uç noktaların dahil edilmesi veya çıkarılması olasılığı değiştirmez.'
                : 'For continuous variables, P(X = c) = ∫_c^c f(x) dx = 0. Therefore, P(a <= X <= b) and P(a < X < b) are identical; including or excluding endpoints does not affect the integral.'}
            </p>
          </div>

          <div className="bg-rose-950/30 p-4 rounded-lg border border-rose-900/50">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wide block mb-1">
              {isTr
                ? 'TUZAK 3: E[X²] Değerini (E[X])² ile Eşit Görmek (Jensen Yanılgısı)'
                : 'TRAP 3: Assuming E[X²] = (E[X])² (Jensen\'s Fallacy)'}
            </span>
            <p className="text-xs text-slate-300">
              {isTr
                ? 'E[X²] yalnızca varyans sıfır olduğunda (yani X sabit bir sayı olduğunda) (E[X])²\'ye eşit olur. Rastgele değişken belirsizlik içerdiği sürece E[X²] daima (E[X])²\'den kesinlikle büyüktür: Var(X) = E[X²] - μ² > 0.'
                : 'E[X²] equals (E[X])² only if variance is zero (X is deterministic). For any random variable with non-zero dispersion, E[X²] is strictly greater than (E[X])².'}
            </p>
          </div>
        </div>
      )}

      {activeTab === 'quiz' && (
        <div className="space-y-6 text-sm text-slate-300">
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
                        btnStyle = 'bg-emerald-950/60 border-emerald-500 text-emerald-200';
                      } else if (isSelected) {
                        btnStyle = 'bg-rose-950/60 border-rose-500 text-rose-200';
                      }
                    } else if (isSelected) {
                      btnStyle = 'bg-cyan-950/60 border-cyan-400 text-cyan-200';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => {
                          if (submitted) return;
                          setSelectedAnswers((prev) => ({ ...prev, [q.id]: oIdx }));
                        }}
                        className={`w-full text-left p-3 rounded-lg border text-xs transition-colors flex justify-between items-center ${btnStyle}`}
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
