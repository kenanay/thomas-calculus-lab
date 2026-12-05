'use client';

import React, { useState } from 'react';

interface InfiniteSeriesLessonProps {
  locale: 'tr' | 'en';
}

export function InfiniteSeriesLesson({ locale }: InfiniteSeriesLessonProps) {
  const isTr = locale === 'tr';
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const handleSelectQuiz = (qIdx: number, optIdx: number) => {
    setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const quizQuestions = isTr
    ? [
        {
          q: '1. İlk terimi a = 3 ve ortak çarpanı r = 1/3 olan ∑_{n=1}^∞ 3·(1/3)^(n-1) geometrik serisinin gerçek toplamı S kaçtır?',
          options: ['A) S = 1.5', 'B) S = 4.5 (9/2)', 'C) S = 3.0', 'D) Iraksaktır'],
          correct: 1,
          explanation:
            'Doğru! |r| = 1/3 < 1 olduğundan seri yakınsaktır ve toplamı S = a / (1 - r) = 3 / (1 - 1/3) = 3 / (2/3) = 9/2 = 4.5 olur.',
        },
        {
          q: '2. Bir ∑ a_n serisi için lim_{n→∞} a_n = 0 olduğu biliniyor. Thomas 10.2 Teorem 7 (n. Terim Testi) uyarınca bu seri hakkında ne söylenebilir?',
          options: [
            'A) Seri kesinlikle yakınsaktır',
            'B) Seri kesinlikle 0 toplamına yakınsar',
            'C) Teorem 7 kararsızdır; seri yakınsak da olabilir (ör. ∑ 1/[n(n+1)]), ıraksak da olabilir (ör. Harmonik seri ∑ 1/n)',
            'D) Seri kesinlikle ıraksaktır',
          ],
          correct: 2,
          explanation:
            'Doğru! lim a_n = 0 koşulu yakınsama için gerekli (necessary) ama yeterli (sufficient) değildir. Harmonik seri ∑ 1/n için 1/n → 0 olduğu halde seri ıraksaktır.',
        },
        {
          q: '3. ∑_{n=1}^∞ 1 / [n(n+1)] = ∑ (1/n - 1/(n+1)) teleskopik serisinin n. kısmi toplamı s_n ve sonsuz toplamı S nedir?',
          options: [
            'A) s_n = 1 - 1/(n+1) ve S = 1',
            'B) s_n = 1/n ve S = 0',
            'C) s_n = n/(n+2) ve S = 2',
            'D) Seri ıraksaktır',
          ],
          correct: 0,
          explanation:
            'Doğru! Ara terimler (-1/2 + 1/2, -1/3 + 1/3, ...) birbirini götürür ve s_n = 1 - 1/(n+1) = n/(n+1) kalır. n → ∞ iken S = 1 elde edilir.',
        },
      ]
    : [
        {
          q: '1. What is the exact sum S of the geometric series ∑_{n=1}^∞ 3·(1/3)^(n-1) with first term a = 3 and common ratio r = 1/3?',
          options: ['A) S = 1.5', 'B) S = 4.5 (9/2)', 'C) S = 3.0', 'D) Diverges'],
          correct: 1,
          explanation:
            'Correct! Since |r| = 1/3 < 1, the series converges to S = a / (1 - r) = 3 / (1 - 1/3) = 9/2 = 4.5.',
        },
        {
          q: '2. Suppose lim_{n→∞} a_n = 0 for a series ∑ a_n. According to Thomas 10.2 Theorem 7 (n-th Term Test), what can we conclude?',
          options: [
            'A) The series definitely converges',
            'B) The series converges to 0',
            'C) Theorem 7 is inconclusive; the series may converge (e.g., ∑ 1/[n(n+1)]) or diverge (e.g., Harmonic series ∑ 1/n)',
            'D) The series definitely diverges',
          ],
          correct: 2,
          explanation:
            'Correct! Having lim a_n = 0 is necessary for convergence, but NOT sufficient. For the harmonic series ∑ 1/n, terms go to 0 yet the series diverges.',
        },
        {
          q: '3. What are the n-th partial sum s_n and exact sum S of the telescoping series ∑_{n=1}^∞ 1 / [n(n+1)] = ∑ (1/n - 1/(n+1))?',
          options: [
            'A) s_n = 1 - 1/(n+1) and S = 1',
            'B) s_n = 1/n and S = 0',
            'C) s_n = n/(n+2) and S = 2',
            'D) The series diverges',
          ],
          correct: 0,
          explanation:
            'Correct! Intermediate terms cancel telescopically, leaving s_n = 1 - 1/(n+1) → S = 1 as n → ∞.',
        },
      ];

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8 text-slate-100 space-y-8"
      aria-labelledby="infinite-series-lesson-heading"
    >
      <div className="border-b border-slate-800 pb-4">
        <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
          {isTr
            ? '15 KATMANLI PEDAGOJİK DERS · THOMAS’ CALCULUS 13E §10.2'
            : '15-LAYER PEDAGOGICAL LESSON · THOMAS’ CALCULUS 13E §10.2'}
        </span>
        <h2 id="infinite-series-lesson-heading" className="text-2xl font-bold text-slate-100">
          {isTr
            ? 'Sonsuz Seriler: Kısmi Toplamlar, Geometrik/Teleskopik Seriler ve Teorem 7'
            : 'Infinite Series: Partial Sums, Geometric/Telescoping Series & Theorem 7'}
        </h2>
      </div>

      {/* Layers 1-4: Intuition, Formal Definition, Partial Sums & Geometric Proof */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
          <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider mb-2">
            {isTr
              ? 'Katman 1–2 · Sezgi ve Kesin Tanım (Kısmi Toplamlar Dizisi)'
              : 'Layer 1–2 · Intuition & Formal Definition (Partial Sums)'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            {isTr
              ? 'Sonsuz sayıda sayıyı doğrudan toplayamayız; bunun yerine ilk n terimin toplamından oluşan kısmi toplamlar dizisini (sequence of partial sums) {s_n} inceleriz:'
              : 'We cannot add infinitely many numbers all at once; instead we form the sequence of partial sums {s_n} from the first n terms:'}
          </p>
          <div className="bg-slate-900 border border-slate-800 rounded p-3 text-xs font-mono text-emerald-300 mb-2">
            s_n = ∑_(k=1)^n a_k = a₁ + a₂ + ... + a_n, &nbsp; S = lim_(n→∞) s_n
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTr
              ? 'Eğer {s_n} dizisi sonlu bir S gerçek sayısına yakınsıyorsa ∑ a_n serisi yakınsar (converges) ve toplamı S olur; aksi halde seri ıraksar (diverges).'
              : 'If the sequence {s_n} converges to a finite real number S, the infinite series ∑ a_n converges with sum S; otherwise the series diverges.'}
          </p>
        </div>

        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
          <h3 className="text-sm font-bold text-sky-400 uppercase tracking-wider mb-2">
            {isTr
              ? 'Katman 3–5 · Geometrik Seri Teoremi ve Cebirsel İspat (Thomas s. 585)'
              : 'Layer 3–5 · Geometric Series Theorem & Algebraic Proof (Thomas p. 585)'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-2">
            {isTr
              ? 's_n = a + ar + ar² + ... + ar^(n-1) ifadesini r ile çarpıp taraf tarafa çıkardığımızda ara terimler yok olur:'
              : 'Multiplying s_n = a + ar + ar² + ... + ar^(n-1) by r and subtracting cancels all middle terms:'}
          </p>
          <div className="bg-slate-900 border border-slate-800 rounded p-3 text-xs font-mono text-sky-300 mb-2">
            s_n - r·s_n = a - a·r^n ⟹ s_n = a(1 - r^n) / (1 - r) &nbsp; (r ≠ 1)
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTr
              ? 'Thomas 10.1 Teorem 5(4) uyarınca |r| < 1 ise lim r^n = 0 olur ve S = a / (1 - r) bulunur. |r| ≥ 1 ise terimler sıfıra gitmez ve seri ıraksar.'
              : 'By Theorem 5(4), when |r| < 1 we have lim r^n = 0, yielding S = a / (1 - r). When |r| ≥ 1, terms do not approach 0 and the series diverges.'}
          </p>
        </div>
      </div>

      {/* Layers 6-9: Telescoping Series, Theorem 7, Oresme Harmonic Proof & Theorem 8 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
          <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider mb-2">
            {isTr
              ? 'Katman 6–7 · Teleskopik İptal ve Harmonik Seri İspatı (Oresme, 1350)'
              : 'Layer 6–7 · Telescoping Cancellation & Harmonic Series Proof (Oresme, 1350)'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-2">
            {isTr
              ? 'Teleskopik seride ∑ [1/n - 1/(n+1)] ara terimler birbirini götürür ve s_n = 1 - 1/(n+1) → 1 yakınsar. Harmonik seride ∑ 1/n ise terimleri 2’nin kuvvetleri halinde gruplarız:'
              : 'In the telescoping series ∑ [1/n - 1/(n+1)], inner terms cancel so s_n = 1 - 1/(n+1) → 1. In the harmonic series ∑ 1/n, grouping by powers of 2 gives:'}
          </p>
          <div className="bg-slate-900 border border-slate-800 rounded p-3 text-xs font-mono text-amber-300 mb-2">
            1 + 1/2 + (1/3 + 1/4) + (1/5 + ... + 1/8) &gt; 1 + 1/2 + 2/4 + 4/8 = 1 + k/2 → ∞
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTr
              ? 'Böylece s_{2^k} > 1 + k/2 alt sınırı sınırsız büyür; yani a_n = 1/n → 0 olmasına rağmen harmonik seri ıraksaktır!'
              : 'Thus the partial sums s_{2^k} > 1 + k/2 grow without bound; even though a_n = 1/n → 0, the harmonic series diverges!'}
          </p>
        </div>

        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
          <h3 className="text-sm font-bold text-purple-400 uppercase tracking-wider mb-2">
            {isTr
              ? 'Katman 8–10 · Teorem 7 (n. Terim Testi) ve Teorem 8 (Seri Cebiri)'
              : 'Layer 8–10 · Theorem 7 (n-th Term Test) & Theorem 8 (Series Algebra)'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-2">
            {isTr
              ? 'Teorem 7 Kanıtı: ∑ a_n yakınsak ve toplamı S ise, a_n = s_n - s_{n-1} olduğundan lim a_n = lim s_n - lim s_{n-1} = S - S = 0 olmak zorundadır.'
              : 'Proof of Theorem 7: If ∑ a_n converges to S, then since a_n = s_n - s_{n-1}, we must have lim a_n = lim s_n - lim s_{n-1} = S - S = 0.'}
          </p>
          <div className="bg-slate-900 border border-slate-800 rounded p-3 text-xs font-mono text-purple-300 mb-2">
            lim_(n→∞) a_n ≠ 0 (veya yok) ⟹ ∑ a_n KESİNLİKLE IRAKSAKTIR
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTr
              ? 'Teorem 8: Yakınsak ∑ a_n = A ve ∑ b_n = B serileri terim terime toplanabilir (∑(a_n ± b_n) = A ± B) ve sabit k ile çarpılabilir (∑ k·a_n = k·A).'
              : 'Theorem 8: Convergent series ∑ a_n = A and ∑ b_n = B can be added/subtracted term-by-term (∑(a_n ± b_n) = A ± B) and scaled (∑ k·a_n = k·A).'}
          </p>
        </div>
      </div>

      {/* Layers 11-13: 3 Common Student Traps */}
      <div className="bg-rose-950/20 border border-rose-500/30 rounded-xl p-5">
        <h3 className="text-sm font-bold text-rose-400 uppercase tracking-wider mb-3">
          {isTr
            ? 'Katman 11–13 · 3 Yaygın Öğrenci Tuzağı (Student Pitfalls)'
            : 'Layer 11–13 · 3 Common Student Pitfalls'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-slate-950/80 border border-rose-900/40 rounded-lg p-3.5">
            <div className="font-bold text-rose-300 mb-1">
              {isTr
                ? 'Tuzak 1: “lim a_n = 0 ise seri yakınsar” Yanılgısı'
                : 'Trap 1: “If lim a_n = 0, the series converges” Fallacy'}
            </div>
            <p className="text-slate-300 leading-relaxed">
              {isTr
                ? 'En sık yapılan hatadır! lim a_n = 0 yalnız bir ön koşuldur. Harmonik seride 1/n → 0 ve ∑ 1/√n serisinde 1/√n → 0 olduğu halde her ikisi de sonsuza ıraksar.'
                : 'The most frequent mistake! lim a_n = 0 is necessary, never sufficient. Both ∑ 1/n and ∑ 1/√n have terms approaching 0 yet diverge to ∞.'}
            </p>
          </div>

          <div className="bg-slate-950/80 border border-rose-900/40 rounded-lg p-3.5">
            <div className="font-bold text-rose-300 mb-1">
              {isTr
                ? 'Tuzak 2: Dizi {a_n} ile Kısmi Toplam {s_n} Karışıklığı'
                : 'Trap 2: Confusing Sequence {a_n} with Partial Sums {s_n}'}
            </div>
            <p className="text-slate-300 leading-relaxed">
              {isTr
                ? 'a_n = n/(n+1) dizisi L = 1 değerine yakınsar; fakat bu terimlerin toplamı olan ∑ n/(n+1) serisi 1 + 1 + 1 + ... gibi davranarak ıraksar.'
                : 'The sequence a_n = n/(n+1) converges to L = 1; however, the infinite series ∑ n/(n+1) adds terms near 1 forever and diverges.'}
            </p>
          </div>

          <div className="bg-slate-950/80 border border-rose-900/40 rounded-lg p-3.5">
            <div className="font-bold text-rose-300 mb-1">
              {isTr
                ? 'Tuzak 3: Geometrik Seride Başlangıç İndisi Kayması'
                : 'Trap 3: Index Shift Error in Geometric Series'}
            </div>
            <p className="text-slate-300 leading-relaxed">
              {isTr
                ? '∑ r^n toplamında n = 0’dan mı yoksa n = 1’den mi başlandığına dikkat edilmelidir. Paydaki a her zaman serinin gerçekten yazılan İLK terimidir.'
                : 'Always check whether the index starts at n = 0 or n = 1. In S = a / (1 - r), the numerator a is always the actual FIRST term of the series.'}
            </p>
          </div>
        </div>
      </div>

      {/* Layers 14-15: Interactive 3-Question Conceptual Quiz */}
      <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-5">
        <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider mb-4">
          {isTr
            ? 'Katman 14–15 · Etkileşimli Kavramsal Doğrulama Testi'
            : 'Layer 14–15 · Interactive Conceptual Verification Quiz'}
        </h3>
        <div className="space-y-5">
          {quizQuestions.map((item, qIdx) => {
            const selected = quizAnswers[qIdx];
            const isAnswered = selected !== undefined;
            const isCorrect = selected === item.correct;

            return (
              <div
                key={qIdx}
                className="bg-slate-900/80 border border-slate-800 rounded-lg p-4"
              >
                <p className="text-xs md:text-sm font-semibold text-slate-200 mb-3">
                  {item.q}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {item.options.map((opt, optIdx) => {
                    const isThisSelected = selected === optIdx;
                    let btnClass =
                      'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800 hover:border-slate-700';
                    if (isAnswered) {
                      if (optIdx === item.correct) {
                        btnClass =
                          'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-semibold';
                      } else if (isThisSelected) {
                        btnClass = 'bg-rose-950/80 border-rose-500 text-rose-200';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelectQuiz(qIdx, optIdx)}
                        className={`text-left p-3 rounded-lg text-xs border transition-all ${btnClass}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {isAnswered && (
                  <div
                    className={`mt-3 p-3 rounded-lg text-xs border ${
                      isCorrect
                        ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                        : 'bg-amber-950/40 border-amber-500/40 text-amber-200'
                    }`}
                  >
                    {item.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

