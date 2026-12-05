'use client';

import React, { useState } from 'react';

interface LessonProps {
  locale: 'tr' | 'en';
}

export function SequencesLesson({ locale }: LessonProps) {
  const isTr = locale === 'tr';

  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState<Record<number, boolean>>({});

  const handleSelect = (questionId: number, optionIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
    setShowResults((prev) => ({ ...prev, [questionId]: true }));
  };

  const quizQuestions = [
    {
      id: 1,
      questionTr:
        'Thomas 10.1 Teorem 5 tablosuna göre a_n = (1 + x/n)^n dizisinin n → ∞ iken limiti nedir ve x = 1 için bu limit hangi değere eşittir?',
      questionEn:
        'According to Thomas 10.1 Theorem 5, what is the limit of the sequence a_n = (1 + x/n)^n as n → ∞, and what is its value for x = 1?',
      optionsTr: [
        'Her x için limit 1 olur; çünkü x/n → 0 olduğundan 1^∞ = 1 çıkar.',
        'Limit e^x olur; x = 1 için dizi monoton artarak e ≈ 2.7183 sayısına yakınsar.',
        'Dizi üstten sınırsız olduğu için sonsuza ıraksar.',
        'Limit x · e olur.',
      ],
      optionsEn: [
        'The limit is 1 for all x, because x/n → 0 and 1^∞ = 1.',
        'The limit is e^x; for x = 1 the sequence increases monotonically to e ≈ 2.7183.',
        'The sequence diverges to infinity because the exponent n grows without bound.',
        'The limit is x · e.',
      ],
      correct: 1,
      explanationTr:
        'Doğru: 1^∞ belirsiz bir şekildir (1 değildir!). ln(a_n) = n · ln(1 + x/n) yazılıp L’Hôpital kuralı uygulandığında limit x çıkar; sürekli üstel fonksiyon yardımıyla lim a_n = e^x bulunur (x = 1 için e ≈ 2.7183).',
      explanationEn:
        'Correct: 1^∞ is an indeterminate form, NOT 1! Taking the natural logarithm ln(a_n) = n · ln(1 + x/n) and applying L’Hôpital’s rule yields x, so lim a_n = e^x (for x = 1, e ≈ 2.7183).',
    },
    {
      id: 2,
      questionTr:
        'a_n = cos(n) / n dizisinin n → ∞ iken limitini bulmak için hangi teorem kullanılır ve sonuç nedir?',
      questionEn:
        'Which theorem is used to determine the limit of a_n = cos(n) / n as n → ∞, and what is the limit?',
      optionsTr: [
        'L’Hôpital Kuralı kullanılır; türevinden -sin(n)/1 elde edilir ve limit yoktur.',
        'Diziler İçin Sıkıştırma (Sandwich) Teoremi kullanılır: -1/n ≤ cos(n)/n ≤ 1/n olduğundan limit 0 olur.',
        'Limit 1 olur, çünkü cos(n)/n ifadesi sin(n)/n gibi 1’e gider.',
        'cos(n) salındığı için dizi ıraksaktır.',
      ],
      optionsEn: [
        'L’Hôpital’s Rule; differentiating gives -sin(n)/1 so the limit does not exist.',
        'The Sandwich (Squeeze) Theorem for Sequences: since -1/n ≤ cos(n)/n ≤ 1/n and ±1/n → 0, the limit is 0.',
        'The limit is 1, analogous to sin(x)/x as x → 0.',
        'The sequence diverges because cos(n) oscillates.',
      ],
      correct: 1,
      explanationTr:
        'Doğru: Her n ≥ 1 için -1 ≤ cos(n) ≤ 1 olduğundan -1/n ≤ cos(n)/n ≤ 1/n eşitsizliği geçerlidir. Alt sınır -1/n → 0 ve üst sınır 1/n → 0 olduğundan Teorem 2 (Sıkıştırma Teoremi) gereği cos(n)/n → 0 olur.',
      explanationEn:
        'Correct: Since -1 ≤ cos(n) ≤ 1 for all n ≥ 1, we have -1/n ≤ cos(n)/n ≤ 1/n. Because both -1/n → 0 and 1/n → 0, Theorem 2 (Sandwich Theorem) proves cos(n)/n → 0.',
    },
    {
      id: 3,
      questionTr:
        'Thomas 10.1 Teorem 6 (Monoton Dizi Teoremi / Monotonic Sequence Theorem) bir gerçek sayı dizisinin yakınsak olması için hangi iki koşulun birlikte sağlanmasını yeterli görür?',
      questionEn:
        'According to Thomas 10.1 Theorem 6 (Monotonic Sequence Theorem), which two conditions together guarantee that a sequence of real numbers converges?',
      optionsTr: [
        'Dizinin tüm terimlerinin pozitif olması ve paydasında n bulunması.',
        'Dizinin hem Sınırlı (Bounded) hem de Monoton (Artan Olmayan veya Azalan Olmayan) olması.',
        'Dizinin yalnızca sınırlı olması (örneğin (-1)^n gibi).',
        'Dizinin yalnızca monoton artan olması (örneğin a_n = n gibi).',
      ],
      optionsEn: [
        'All terms being positive and having n in the denominator.',
        'Being both Bounded (above and below) and Monotonic (nondecreasing or nonincreasing).',
        'Being bounded alone (such as (-1)^n).',
        'Being strictly increasing alone (such as a_n = n).',
      ],
      correct: 1,
      explanationTr:
        'Doğru: Yalnızca sınırlı bir dizi ((-1)^n gibi) salınarak ıraksayabilir; yalnızca monoton bir dizi (a_n = n gibi) sonsuza kaçabilir. Ancak hem sınırlı hem monoton olan her dizi (Teorem 6) tavan veya taban sınırına mutlaka yakınsar.',
      explanationEn:
        'Correct: A bounded sequence alone (like (-1)^n) can oscillate and diverge, and a monotonic sequence alone (like a_n = n) can grow to infinity. Both Boundedness and Monotonicity together guarantee convergence (Theorem 6).',
    },
  ];

  return (
    <article
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8 text-slate-200"
      aria-labelledby="sequences-lesson-heading"
    >
      <div className="border-b border-slate-800 pb-4 mb-6">
        <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
          {isTr ? '15 KATMANLI PEDAGOJİK DERS PLANI' : '15-LAYER PEDAGOGICAL LESSON PLAN'}
        </span>
        <h2 id="sequences-lesson-heading" className="text-2xl font-bold text-slate-100">
          {isTr
            ? 'Sonsuz Diziler: ε-N Yakınsama Koridoru, Sıkıştırma Teoremi ve Monoton Diziler'
            : 'Infinite Sequences: ε-N Convergence Corridor, Sandwich Theorem & Monotonic Sequences'}
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Thomas’ Calculus 13e, Chapter 10.1, s. 572–583 · {isTr ? 'Geliştirici:' : 'Developer:'} Kenan AY
        </p>
      </div>

      <div className="space-y-6 text-sm leading-relaxed text-slate-300">
        <div>
          <h3 className="text-base font-bold text-emerald-300 mb-2">
            1. {isTr ? 'Sonsuz Dizilerin Tanımı ve ε - N Limit Koridoru' : 'Definition of Infinite Sequences & The ε - N Limit Corridor'}
          </h3>
          <p>
            {isTr
              ? 'Bir sonsuz sayı dizisi {a_n}, tanım kümesi pozitif tam sayılar (n = 1, 2, 3, ...) olan ayrık bir fonksiyondur. n indisi sonsuza büyürken a_n terimleri tek bir L gerçek sayısına yaklaşıyorsa dizi L sayısına yakınsar (converges) denir:'
              : 'An infinite sequence {a_n} is a function whose domain is the set of positive integers (n = 1, 2, 3, ...). If the terms a_n approach a unique real number L as n grows large, the sequence converges to L:'}
          </p>
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-cyan-300 text-center my-2 text-sm font-bold">
            {'\\forall \\varepsilon > 0, \\quad \\exists N \\in \\mathbb{N} \\quad \\text{öyle ki} \\quad n > N \\implies |a_n - L| < \\varepsilon'}
          </div>
          <p>
            {isTr
              ? 'Geometrik olarak bu tanım şunu söyler: L doğrusunun etrafına ne kadar dar bir [L - ε, L + ε] yatay şeridi (ε-tüpü) çizersek çizelim, belirli bir N eşik adımından sonraki TÜM dizi noktaları bu şeridin içine girer ve bir daha dışarı çıkmaz.'
              : 'Geometrically, no matter how narrow a horizontal strip [L - ε, L + ε] we draw around y = L, every term after threshold index N stays permanently trapped inside the ε-tube.'}
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold text-emerald-300 mb-2">
            2. {isTr ? 'Sıkıştırma (Sandwich) Teoremi ve Sürekli Fonksiyon Köprüsü' : 'The Sandwich Theorem & Continuous Function Bridge'}
          </h3>
          <p>
            {isTr
              ? 'Doğrudan türevi alınamayan salınımlı dizilerde Teorem 2 (Sıkıştırma Teoremi) ve sürekli fonksiyon uzantılarında Teorem 3 & 4 (L’Hôpital Kuralı) kullanılır:'
              : 'For oscillating sequences we apply Theorem 2 (Sandwich Theorem), and for indeterminate forms we apply Theorems 3 & 4 (L’Hôpital’s Rule on f(x)):'}
          </p>
          <div className="space-y-2 my-2 text-xs md:text-sm">
            <div className="bg-slate-950 p-2.5 rounded border border-cyan-800/60 font-mono text-cyan-300">
              {isTr
                ? 'Teorem 2 (Sıkıştırma): l_n ≤ a_n ≤ u_n ve lim l_n = lim u_n = L ⟹ lim a_n = L (Ör: -1/n ≤ cos(n)/n ≤ 1/n ⟹ 0).'
                : 'Theorem 2 (Sandwich): l_n ≤ a_n ≤ u_n and lim l_n = lim u_n = L ⟹ lim a_n = L (e.g., cos(n)/n → 0).'}
            </div>
            <div className="bg-slate-950 p-2.5 rounded border border-amber-800/60 font-mono text-amber-300">
              {isTr
                ? 'Teorem 5 (6 Temel Limit): (ln n)/n → 0,  n^(1/n) → 1,  x^(1/n) → 1,  x^n → 0 (|x|<1),  (1+x/n)^n → e^x,  x^n/n! → 0.'
                : 'Theorem 5 (6 Fundamental Limits): (ln n)/n → 0,  n^(1/n) → 1,  x^(1/n) → 1,  x^n → 0 (|x|<1),  (1+x/n)^n → e^x,  x^n/n! → 0.'}
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-base font-bold text-emerald-300 mb-2">
            3. {isTr ? 'Teorem 6: Monoton Dizi Teoremi (Monotonic Sequence Theorem)' : 'Theorem 6: The Monotonic Sequence Theorem'}
          </h3>
          <p>
            {isTr
              ? 'Bir dizinin açık limitini hesaplayamadığımız durumlarda dahi yakınsak olup olmadığını Teorem 6 ile kesin olarak kanıtlayabiliriz: Hem sınırlı (bounded: tüm n için m ≤ a_n ≤ M) hem de monoton (daima artan veya daima azalan) olan her dizi yakınsaktır! Artan ve üstten sınırlı bir dizi en küçük üst sınırına (supremum), azalan ve alttan sınırlı bir dizi ise en büyük alt sınırına (infimum) yakınsar.'
              : 'Even when the exact limit value L is hard to compute directly, Theorem 6 proves existence: Every bounded, monotonic sequence of real numbers converges! A nondecreasing sequence bounded above converges to its least upper bound (supremum); a nonincreasing sequence bounded below converges to its greatest lower bound (infimum).'}
          </p>
        </div>

        {/* 3 Student Traps */}
        <div className="bg-slate-950/80 p-5 rounded-xl border border-amber-500/30">
          <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-2">
            <span>⚠️</span>
            <span>{isTr ? 'En Sık Yapılan 3 Öğrenci Tuzağı' : 'Top 3 Common Student Traps'}</span>
          </h3>
          <div className="space-y-3 text-xs md:text-sm">
            <div className="border-l-2 border-red-500 pl-3">
              <span className="font-bold text-red-400">
                {isTr
                  ? 'Tuzak 1: (1 + 1/n)^n Dizisinde 1/n → 0 Deyip Limite 1^∞ = 1 Demek'
                  : 'Trap 1: Claiming (1 + 1/n)^n → 1^∞ = 1'}
              </span>
              <p className="text-slate-400 mt-0.5">
                {isTr
                  ? 'Taban 1’e yaklaşırken üs sonsuza gidiyorsa bu 1^∞ belirsizliğidir; sonuç 1 değildir! Terimler n = 1 için 2.0 değerinden başlar ve monoton artarak e ≈ 2.7183 sayısına yakınsar.'
                  : 'When the base approaches 1 while the exponent grows to infinity, 1^∞ is an indeterminate form, NOT 1! The sequence starts at a₁ = 2.0 and increases monotonically to e ≈ 2.7183.'}
              </p>
            </div>
            <div className="border-l-2 border-amber-500 pl-3">
              <span className="font-bold text-amber-400">
                {isTr
                  ? 'Tuzak 2: Sınırlı Her Diziyi Yakınsak Sanmak ((-1)^n Örneği)'
                  : 'Trap 2: Assuming Every Bounded Sequence Converges'}
              </span>
              <p className="text-slate-400 mt-0.5">
                {isTr
                  ? 'a_n = (-1)^n veya a_n = cos(n) dizileri [-1, 1] aralığında sınırlıdır; ancak monoton olmadıkları ve tek bir L değerine oturmadıkları için salınarak ıraksarlar. Teorem 6 için hem sınırlılık hem monotonluk şarttır.'
                  : 'Sequences like a_n = (-1)^n are bounded between -1 and 1, yet they diverge by oscillation! Theorem 6 requires BOTH boundedness and monotonicity.'}
              </p>
            </div>
            <div className="border-l-2 border-cyan-500 pl-3">
              <span className="font-bold text-cyan-400">
                {isTr
                  ? 'Tuzak 3: Ayrık Dizi Terimlerine Doğrudan Türev Almak'
                  : 'Trap 3: Differentiating Discrete Index n Directly'}
              </span>
              <p className="text-slate-400 mt-0.5">
                {isTr
                  ? 'L’Hôpital Kuralı yalnızca türevlenebilir sürekli f(x) fonksiyonlarına uygulanır (Teorem 4). Örneğin (-1)^n veya cos(πn) gibi ayrık ifadelerin doğrudan n’ye göre türevi alınırken sürekli davranış ile tam sayı noktalarındaki davranış karıştırılmamalıdır.'
                  : 'L’Hôpital’s Rule applies to differentiable functions f(x) of a continuous variable x (Theorem 4), not directly to discrete integer expressions.'}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Concept Quiz */}
        <div className="mt-8 border-t border-slate-800 pt-6">
          <h3 className="text-base font-bold text-slate-100 mb-4 flex items-center gap-2">
            <span>📝</span>
            <span>{isTr ? 'Kavram Doğrulama Testi (Anında Geri Bildirim)' : 'Concept Check Quiz (Instant Feedback)'}</span>
          </h3>

          <div className="space-y-6">
            {quizQuestions.map((q) => {
              const isAnswered = showResults[q.id];
              const selectedOpt = selectedAnswers[q.id];
              const isCorrect = selectedOpt === q.correct;

              return (
                <div
                  key={q.id}
                  className="bg-slate-950/60 p-4 rounded-xl border border-slate-800"
                >
                  <div className="font-semibold text-slate-200 text-sm mb-3">
                    {q.id}. {isTr ? q.questionTr : q.questionEn}
                  </div>

                  <div className="grid grid-cols-1 gap-2 mb-3">
                    {(isTr ? q.optionsTr : q.optionsEn).map((opt, optIdx) => {
                      let btnStyle =
                        'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800 hover:border-slate-700';

                      if (isAnswered) {
                        if (optIdx === q.correct) {
                          btnStyle =
                            'bg-emerald-950/60 border-emerald-500 text-emerald-200 ring-1 ring-emerald-500/50';
                        } else if (optIdx === selectedOpt) {
                          btnStyle =
                            'bg-rose-950/60 border-rose-500 text-rose-200 ring-1 ring-rose-500/50';
                        } else {
                          btnStyle = 'bg-slate-900/40 border-slate-800/60 text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handleSelect(q.id, optIdx)}
                          className={`text-left p-3 rounded-lg text-xs md:text-sm border transition-all ${btnStyle}`}
                        >
                          <span className="font-mono font-bold mr-2">
                            {String.fromCharCode(65 + optIdx)})
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`p-3 rounded-lg text-xs md:text-sm border ${
                        isCorrect
                          ? 'bg-emerald-950/40 border-emerald-800/60 text-emerald-300'
                          : 'bg-rose-950/40 border-rose-800/60 text-rose-300'
                      }`}
                    >
                      <span className="font-bold mr-1">
                        {isCorrect
                          ? isTr
                            ? '✓ Doğru!'
                            : '✓ Correct!'
                          : isTr
                            ? '✗ Yanlış.'
                            : '✗ Incorrect.'}
                      </span>
                      <span>{isTr ? q.explanationTr : q.explanationEn}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}

