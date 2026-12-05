'use client';

import React, { useState } from 'react';

interface AlternatingSeriesLessonProps {
  locale: 'tr' | 'en';
}

export function AlternatingSeriesLesson({ locale }: AlternatingSeriesLessonProps) {
  const isTr = locale === 'tr';
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const handleSelectQuiz = (qIdx: number, optIdx: number) => {
    setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const quizQuestions = isTr
    ? [
        {
          q: '1. Alternanslı Harmonik Seri ∑_{n=1}^∞ (-1)^(n-1) / n = 1 - 1/2 + 1/3 - 1/4 + ... için aşağıdakilerden hangisi doğrudur?',
          options: [
            'A) Teorem 15 (Leibniz) uyarınca L = ln 2 değerine yakınsar, ancak ∑ 1/n = ∞ olduğu için KOŞULLU YAKINSAKTIR',
            'B) Mutlak yakınsaktır',
            'C) Terimleri sıfıra gittiği halde ıraksaktır',
            'D) Teorem 15 uygulanamaz',
          ],
          correct: 0,
          explanation:
            'Doğru! u_n = 1/n > 0 azalandır ve 0’a gider, dolayısıyla Teorem 15 ile yakınsar. Ancak mutlak değer serisi ∑ 1/n harmonik seridir ve ıraksar; bu yüzden seri koşullu yakınsaktır.',
        },
        {
          q: '2. Teorem 16 (Alternanslı Seri Kestirim Teoremi) uyarınca ∑_{n=1}^∞ (-1)^(n-1) / n² serisinin ilk 10 teriminin toplamı s₁₀ kullanıldığında kesme hatası |L - s₁₀| için kesin üst sınır nedir?',
          options: [
            'A) u₁₀ = 1 / 100 = 0.0100',
            'B) Kullanılmayan ilk terim u₁₁ = 1 / 11² = 1 / 121 ≈ 0.0083',
            'C) 1 / 10 = 0.1000',
            'D) Hata hesaplanamaz',
          ],
          correct: 1,
          explanation:
            'Doğru! Teorem 16 uyarınca |L - s_n| ≤ u_{n+1} olduğundan n = 10 için hata doğrudan kullanılmayan ilk terim u₁₁ = 1 / 11² = 1 / 121 ≈ 0.0083 ile üstten sınırlanır.',
        },
        {
          q: '3. Koşullu yakınsak bir serinin (ör. 1 - 1/2 + 1/3 - 1/4 + ...) terimlerinin toplanma sırası sonsuz sayıda değiştirilirse (Riemann Yeniden Düzenleme Teoremi) ne olur?',
          options: [
            'A) Toplam her zaman ln 2 olarak kalır',
            'B) Yalnız mutlak yakınsak serilerde (Teorem 17) sıra toplamı değiştirmez; koşullu yakınsak bir seri yeniden düzenlenerek istenen HERHANGİ BİR gerçek sayıya yakınsatılabilir!',
            'C) Seri daima sıfıra yakınsar',
            'D) Terim sırası hiçbir seride önemli değildir',
          ],
          correct: 1,
          explanation:
            'Doğru! Teorem 17 yalnız mutlak yakınsak serilerde yeniden düzenlemenin toplamı koruduğunu garanti eder. Koşullu yakınsak serilerde pozitif ve negatif alt serilerin ikisi de +∞ ve -∞’a ıraksadığı için terim sırası toplamı tamamen değiştirir!',
        },
      ]
    : [
        {
          q: '1. Which statement is true for the Alternating Harmonic Series ∑_{n=1}^∞ (-1)^(n-1) / n = 1 - 1/2 + 1/3 - 1/4 + ...?',
          options: [
            'A) It converges to L = ln 2 by Theorem 15 (Leibniz), but is CONDITIONALLY CONVERGENT because ∑ 1/n = ∞',
            'B) It is absolutely convergent',
            'C) It diverges even though terms approach zero',
            'D) Theorem 15 does not apply',
          ],
          correct: 0,
          explanation:
            'Correct! Since u_n = 1/n > 0 is decreasing and approaches 0, the series converges by Theorem 15. However, ∑ 1/n diverges, making it conditionally convergent.',
        },
        {
          q: '2. By Theorem 16 (Alternating Series Estimation Theorem), what is the upper bound on the truncation error |L - s₁₀| when summing the first 10 terms of ∑_{n=1}^∞ (-1)^(n-1) / n²?',
          options: [
            'A) u₁₀ = 1 / 100 = 0.0100',
            'B) The first unused term u₁₁ = 1 / 11² = 1 / 121 ≈ 0.0083',
            'C) 1 / 10 = 0.1000',
            'D) The error cannot be bounded',
          ],
          correct: 1,
          explanation:
            'Correct! Theorem 16 states |L - s_n| ≤ u_{n+1}, so for n = 10 the error is bounded by the first unused term u₁₁ = 1 / 11² = 1 / 121 ≈ 0.0083.',
        },
        {
          q: '3. What happens if we infinitely rearrange the order of terms in a conditionally convergent series such as 1 - 1/2 + 1/3 - 1/4 + ...?',
          options: [
            'A) The sum always remains ln 2',
            'B) Only absolutely convergent series (Theorem 17) are invariant under rearrangement; a conditionally convergent series can be rearranged to converge to ANY real number!',
            'C) The series always converges to 0',
            'D) Summation order never matters in infinite series',
          ],
          correct: 1,
          explanation:
            'Correct! Theorem 17 guarantees rearrangement invariance ONLY for absolutely convergent series. By Riemann’s Rearrangement Theorem, a conditionally convergent series can be rearranged to sum to any prescribed real number!',
        },
      ];

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8 text-slate-100 space-y-8"
      aria-labelledby="alternating-series-lesson-heading"
    >
      <div className="border-b border-slate-800 pb-4">
        <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
          {isTr
            ? '15 KATMANLI PEDAGOJİK DERS · THOMAS’ CALCULUS 13E §10.6'
            : '15-LAYER PEDAGOGICAL LESSON · THOMAS’ CALCULUS 13E §10.6'}
        </span>
        <h2
          id="alternating-series-lesson-heading"
          className="text-2xl font-bold text-slate-100"
        >
          {isTr
            ? 'Alternanslı Seriler (Teorem 15), Kalan Kestirimi (Teorem 16) ve Koşullu Yakınsama (Teorem 17)'
            : 'Alternating Series (Theorem 15), Remainder Estimation (Theorem 16) & Conditional Convergence (Theorem 17)'}
        </h2>
      </div>

      {/* Layers 1-8: Theorem 15, Theorem 16, Theorem 17 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
          <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider mb-2">
            {isTr
              ? 'Katman 1–3 · Teorem 15: Alternanslı Seri Testi (Leibniz Teoremi)'
              : 'Layer 1–3 · Theorem 15: The Alternating Series Test (Leibniz)'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            {isTr
              ? '∑_{n=1}^∞ (-1)^(n-1) u_n = u_1 - u_2 + u_3 - u_4 + ... serisi aşağıdaki üç koşulun tamamı sağlandığında yakınsar:'
              : 'The alternating series ∑_{n=1}^∞ (-1)^(n-1) u_n = u_1 - u_2 + u_3 - u_4 + ... converges if all three conditions hold:'}
          </p>
          <div className="bg-slate-900 border border-slate-800 rounded p-3 text-xs font-mono text-emerald-300 mb-2 space-y-1">
            <div>1) u_n &gt; 0 (tüm n için pozitif büyüklük)</div>
            <div>2) u_n ≥ u_(n+1) (n ≥ N için monoton azalan)</div>
            <div>3) lim_(n→∞) u_n = 0</div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTr
              ? 'Çift kısmi toplamlar s_{2m} artan, tek kısmi toplamlar s_{2m-1} azalan iki monoton dizi oluşturur ve s_{2m} ≤ L ≤ s_{2m-1} ortak limitinde buluşur.'
              : 'Even partial sums s_{2m} form an increasing sequence while odd partial sums s_{2m-1} form a decreasing sequence, meeting at the common limit s_{2m} ≤ L ≤ s_{2m-1}.'}
          </p>
        </div>

        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
          <h3 className="text-sm font-bold text-sky-400 uppercase tracking-wider mb-2">
            {isTr
              ? 'Katman 4–6 · Teorem 16: Alternanslı Seri Kestirim Teoremi'
              : 'Layer 4–6 · Theorem 16: Alternating Series Estimation Theorem'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-2">
            {isTr
              ? 'Teorem 15’in üç koşulu sağlandığında gerçek toplam L her zaman ardışık iki kısmi toplam s_n ve s_{n+1} arasındadır:'
              : 'When all three conditions of Theorem 15 hold, the true sum L always lies between any two consecutive partial sums s_n and s_{n+1}:'}
          </p>
          <div className="bg-slate-900 border border-slate-800 rounded p-3 text-xs font-mono text-sky-300 mb-2 space-y-1">
            <div>|R_n| = |L - s_n| ≤ u_(n+1)</div>
            <div>sign(L - s_n) = sign(a_(n+1))</div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTr
              ? 'Kesme hatası, kullanılmayan ilk terimin büyüklüğü u_{n+1}’i asla aşamaz ve kalan terim kullanılmayan ilk terimle aynı işaretlidir!'
              : 'The truncation error never exceeds the magnitude u_{n+1} of the first unused term, and has the exact same sign as that first unused term!'}
          </p>
        </div>

        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
          <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider mb-2">
            {isTr
              ? 'Katman 7–8 · Koşullu Yakınsama ve Teorem 17 (Yeniden Düzenleme)'
              : 'Layer 7–8 · Conditional Convergence & Theorem 17 (Rearrangement)'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-2">
            {isTr
              ? '∑ a_n yakınsıyor fakat ∑ |a_n| = ∞ ıraksıyorsa seriye koşullu yakınsak (conditionally convergent) denir:'
              : 'A series ∑ a_n that converges while ∑ |a_n| = ∞ diverges is called conditionally convergent:'}
          </p>
          <div className="bg-slate-900 border border-slate-800 rounded p-3 text-xs font-mono text-amber-300 mb-2 space-y-1">
            <div>• Mutlak Yakınsak: Sıra değişse de toplam L aynıdır (Teorem 17)</div>
            <div>• Koşullu Yakınsak: Sıra değişirse toplam herhangi bir C ∈ ℝ olabilir!</div>
          </div>
        </div>
      </div>

      {/* Layers 9-10: Summary Decision Procedure for Infinite Series (Thomas p. 613 Table) */}
      <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
        <h3 className="text-sm font-bold text-indigo-300 uppercase tracking-wider mb-2">
          {isTr
            ? 'Katman 9–10 · Thomas 10.6 Özeti: Sonsuz Serilerde 7 Adımlı Yakınsaklık Karar Rehberi (s. 613)'
            : 'Layer 9–10 · Thomas 10.6 Summary: 7-Step Strategy for Testing Series (p. 613)'}
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          {isTr
            ? '1) n. Terim Testi: lim a_n ≠ 0 ise ıraksar. 2) Özel seri mi? Geometrik (|r| < 1), p-serisi (p > 1) veya teleskopik. 3) İntegral Testi: f(x) pozitif, azalan ve kolay integrallenebilir mi? 4) Karşılaştırma Testleri (Teorem 10/11): Rasyonel veya cebirsel terimler. 5) Oran ve Kök Testleri (Teorem 13/14): Faktöriyel (n!) veya n. kuvvet. 6) Alternanslı Seri Testi (Teorem 15): İşaret değiştiren serilerde u_n > 0, azalan ve u_n → 0 kontrolü.'
            : '1) n-th Term Test: diverges if lim a_n ≠ 0. 2) Special series: Geometric (|r| < 1), p-series (p > 1), or telescoping. 3) Integral Test: positive, decreasing, integrable f(x). 4) Comparison Tests (Thm 10/11): rational or algebraic terms. 5) Ratio & Root Tests (Thm 13/14): factorials or n-th powers. 6) Alternating Series Test (Thm 15): check u_n > 0, decreasing, and u_n → 0.'}
        </p>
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
                ? 'Tuzak 1: Monoton Azalma Koşulunu (u_n ≥ u_{n+1}) Atlamak'
                : 'Trap 1: Skipping the Nonincreasing Condition (u_n ≥ u_{n+1})'}
            </div>
            <p className="text-slate-300 leading-relaxed">
              {isTr
                ? 'Yalnızca işaretlerin değişmesi ve u_n → 0 olması yakınsama için YETERLİ DEĞİLDİR! Thomas Örnek 2’deki 1 - 1/2 + 1/2 - 1/4 + 1/3 - 1/8 + ... serisinde u_n → 0 olduğu halde u_n azalan değildir ve seri ıraksar!'
                : 'Alternating signs and u_n → 0 are NOT enough! In Thomas Example 2 (1 - 1/2 + 1/2 - 1/4 + 1/3 - 1/8 + ...), u_n → 0 but u_n is not decreasing and the series diverges!'}
            </p>
          </div>

          <div className="bg-slate-950/80 border border-rose-900/40 rounded-lg p-3.5">
            <div className="font-bold text-rose-300 mb-1">
              {isTr
                ? 'Tuzak 2: Teorem 16 Hata Sınırını Pozitif Serilere Uygulamak'
                : 'Trap 2: Applying Theorem 16 Error Bound to Non-Alternating Series'}
            </div>
            <p className="text-slate-300 leading-relaxed">
              {isTr
                ? '|L - s_n| ≤ u_{n+1} kestirimi yalnızca Teorem 15’in üç koşulunu sağlayan alternanslı serilerde geçerlidir! Pozitif terimli ∑ 1/n² serisinde hata 1/(n+1)²’den çok daha büyüktür (≈ 1/n).'
                : 'The bound |L - s_n| ≤ u_{n+1} holds strictly for alternating series satisfying Theorem 15! For positive ∑ 1/n², the remainder is O(1/n), much larger than 1/(n+1)².'}
            </p>
          </div>

          <div className="bg-slate-950/80 border border-rose-900/40 rounded-lg p-3.5">
            <div className="font-bold text-rose-300 mb-1">
              {isTr
                ? 'Tuzak 3: Koşullu Yakınsak Serilerde Terimleri Keyfi Gruplamak/Sıralamak'
                : 'Trap 3: Arbitrarily Rearranging a Conditionally Convergent Series'}
            </div>
            <p className="text-slate-300 leading-relaxed">
              {isTr
                ? 'Thomas s. 613’te gösterildiği gibi 1 - 1/2 + 1/3 - 1/4 + ... = ln 2 serisinin terimlerini yeniden sıralayıp sadeleştirerek (1/2) ln 2 elde etmek klasik bir yanılgıdır; koşullu yakınsak serilerde sıra değiştirilemez!'
                : 'As shown on Thomas p. 613, rearranging 1 - 1/2 + 1/3 - 1/4 + ... = ln 2 to cancel terms and get (1/2) ln 2 is invalid because conditionally convergent series cannot be rearranged without changing their sum!'}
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

