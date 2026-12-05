'use client';

import React, { useState } from 'react';

interface IntegralTestLessonProps {
  locale: 'tr' | 'en';
}

export function IntegralTestLesson({ locale }: IntegralTestLessonProps) {
  const isTr = locale === 'tr';
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const handleSelectQuiz = (qIdx: number, optIdx: number) => {
    setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const quizQuestions = isTr
    ? [
        {
          q: '1. Aşağıdaki p-serilerinden hangisi Thomas 10.3 p-Serisi Teoremi uyarınca YAKINSAKTIR?',
          options: [
            'A) ∑ 1 / n^(0.99)',
            'B) ∑ 1 / √n = ∑ 1 / n^(0.5)',
            'C) ∑ 1 / (n·√n) = ∑ 1 / n^(1.5)',
            'D) ∑ 1 / n',
          ],
          correct: 2,
          explanation:
            'Doğru! ∑ 1 / n^p serisi yalnız ve yalnız p > 1 olduğunda yakınsar. 1 / (n√n) = 1 / n^(1.5) ifadesinde p = 1.5 > 1 olduğundan seri yakınsaktır.',
        },
        {
          q: '2. ∑_{n=1}^∞ 1 / n² serisini ilk n = 10 terimiyle (s₁₀ ≈ 1.5498) yaklaştırdığımızda İntegral Kalan Kestirimi R₁₀ = S - s₁₀ için hangi aralığı verir?',
          options: [
            'A) 1/11 ≤ R₁₀ ≤ 1/10 (0.0909 ≤ R₁₀ ≤ 0.1000)',
            'B) 1/100 ≤ R₁₀ ≤ 1/10',
            'C) R₁₀ = 0',
            'D) 1/20 ≤ R₁₀ ≤ 1/15',
          ],
          correct: 0,
          explanation:
            'Doğru! ∫_{11}^∞ x^(-2) dx = 1/11 ≈ 0.0909 alt sınırını ve ∫_{10}^∞ x^(-2) dx = 1/10 = 0.1000 üst sınırını verir.',
        },
        {
          q: '3. İntegral Testini (Teorem 9) bir ∑ a_n serisine uygulayabilmek için f(x) fonksiyonunun sağlaması gereken 3 zorunlu hipotez nedir?',
          options: [
            'A) Yalnız türevlenebilir olması yeterlidir',
            'B) x ≥ N için Sürekli (Continuous), Pozitif (Positive) ve Azalan (Decreasing) olması',
            'C) Sadece lim f(x) = 0 olması',
            'D) Periyodik ve sınırlı olması',
          ],
          correct: 1,
          explanation:
            'Doğru! Dikdörtgen alanlarının eğri altı alanla monoton biçimde kıyaslanabilmesi için f(x) fonksiyonunun [N, ∞) üzerinde sürekli, pozitif ve azalan olması şarttır.',
        },
      ]
    : [
        {
          q: '1. Which of the following p-series CONVERGES according to the Thomas 10.3 p-Series Theorem?',
          options: [
            'A) ∑ 1 / n^(0.99)',
            'B) ∑ 1 / √n = ∑ 1 / n^(0.5)',
            'C) ∑ 1 / (n·√n) = ∑ 1 / n^(1.5)',
            'D) ∑ 1 / n',
          ],
          correct: 2,
          explanation:
            'Correct! A p-series ∑ 1 / n^p converges if and only if p > 1. Here 1 / (n√n) = 1 / n^(1.5) has p = 1.5 > 1.',
        },
        {
          q: '2. When approximating ∑_{n=1}^∞ 1 / n² by its 10th partial sum s₁₀ ≈ 1.5498, what bounds does the Integral Remainder Estimate give for R₁₀ = S - s₁₀?',
          options: [
            'A) 1/11 ≤ R₁₀ ≤ 1/10 (0.0909 ≤ R₁₀ ≤ 0.1000)',
            'B) 1/100 ≤ R₁₀ ≤ 1/10',
            'C) R₁₀ = 0',
            'D) 1/20 ≤ R₁₀ ≤ 1/15',
          ],
          correct: 0,
          explanation:
            'Correct! Evaluating ∫_{11}^∞ x^(-2) dx = 1/11 ≈ 0.0909 and ∫_{10}^∞ x^(-2) dx = 1/10 = 0.1000 bounds R₁₀ tightly.',
        },
        {
          q: '3. What three hypotheses must f(x) satisfy on [N, ∞) to apply the Integral Test (Theorem 9) to ∑ a_n where a_n = f(n)?',
          options: [
            'A) Only differentiability is needed',
            'B) Continuous, Positive, and Decreasing for x ≥ N',
            'C) Only lim f(x) = 0',
            'D) Periodic and bounded',
          ],
          correct: 1,
          explanation:
            'Correct! Comparing inscribed and circumscribed rectangles with the area under y = f(x) requires f(x) to be continuous, positive, and decreasing on [N, ∞).',
        },
      ];

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8 text-slate-100 space-y-8"
      aria-labelledby="integral-test-lesson-heading"
    >
      <div className="border-b border-slate-800 pb-4">
        <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
          {isTr
            ? '15 KATMANLI PEDAGOJİK DERS · THOMAS’ CALCULUS 13E §10.3'
            : '15-LAYER PEDAGOGICAL LESSON · THOMAS’ CALCULUS 13E §10.3'}
        </span>
        <h2 id="integral-test-lesson-heading" className="text-2xl font-bold text-slate-100">
          {isTr
            ? 'İntegral Testi (Teorem 9), p-Serileri ve Kalan Kestirimi Kıskacı'
            : 'The Integral Test (Theorem 9), p-Series & Remainder Estimate Bounds'}
        </h2>
      </div>

      {/* Layers 1-5: Nondecreasing Partial Sums & Theorem 9 Geometric Proof */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
          <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider mb-2">
            {isTr
              ? 'Katman 1–3 · Azalmayan Kısmi Toplamlar ve Üst Sınır Kriteri'
              : 'Layer 1–3 · Nondecreasing Partial Sums & Upper Bound Criterion'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            {isTr
              ? 'Terimleri negatif olmayan (a_n ≥ 0) bir ∑ a_n serisinde her yeni terim kısmi toplamı büyütür: s_{n+1} = s_n + a_{n+1} ≥ s_n. Dolayısıyla Thomas 10.1 Monoton Dizi Teoremi (Teorem 6) doğrudan şu sonucu verir:'
              : 'For a series ∑ a_n with nonnegative terms (a_n ≥ 0), partial sums form a nondecreasing sequence: s_{n+1} = s_n + a_{n+1} ≥ s_n. By the Monotonic Sequence Theorem (Theorem 6):'}
          </p>
          <div className="bg-slate-900 border border-slate-800 rounded p-3 text-xs font-mono text-emerald-300 mb-2">
            a_n ≥ 0 iken: ∑ a_n yakınsaktır ⟺ {`{s_n}`} dizisi üstten sınırlıdır (s_n ≤ M)
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTr
              ? 'Böylece serinin tam toplamını hesaplamadan yalnız kısmi toplamların bir M üst sınırını aşmadığını göstermek yakınsamayı kanıtlamaya yeter!'
              : 'Thus, proving convergence only requires showing that the partial sums are bounded above by some constant M, even when the exact sum is unknown!'}
          </p>
        </div>

        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
          <h3 className="text-sm font-bold text-sky-400 uppercase tracking-wider mb-2">
            {isTr
              ? 'Katman 4–6 · Teorem 9 (İntegral Testi) ve Dikdörtgen Kıskacı İspatı'
              : 'Layer 4–6 · Theorem 9 (The Integral Test) & Rectangle Proof'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-2">
            {isTr
              ? 'f(x) fonksiyonu x ≥ 1 için sürekli, pozitif ve azalan olsun (a_n = f(n)). Tabanı 1 olan dikdörtgenleri eğrinin altına ve üstüne yerleştirdiğimizde:'
              : 'Let f(x) be continuous, positive, and decreasing for x ≥ 1 with a_n = f(n). Comparing inscribed and circumscribed unit-width rectangles with the area under y = f(x) yields:'}
          </p>
          <div className="bg-slate-900 border border-slate-800 rounded p-3 text-xs font-mono text-sky-300 mb-2">
            ∫_1^(n+1) f(x) dx ≤ a₁ + a₂ + ... + a_n ≤ a₁ + ∫_1^n f(x) dx
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTr
              ? 'Bu çift taraflı eşitsizlik nedeniyle ∑_{n=1}^∞ a_n serisi ile ∫_1^∞ f(x) dx has olmayan integrali aynı kaderi paylaşır: İkisi birlikte yakınsar veya birlikte ıraksar.'
              : 'This sandwich inequality proves that ∑_{n=1}^∞ a_n and ∫_1^∞ f(x) dx share the exact same fate: both converge or both diverge.'}
          </p>
        </div>
      </div>

      {/* Layers 7-10: p-Series Threshold & Remainder Estimate Bounds */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
          <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider mb-2">
            {isTr
              ? 'Katman 7–8 · p-Serileri (∑ 1/n^p) ve p = 1 Keskin Sınırı (Thomas s. 595)'
              : 'Layer 7–8 · The p-Series (∑ 1/n^p) & Sharp Threshold at p = 1'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-2">
            {isTr
              ? 'p > 1 için ∫_1^∞ x^(-p) dx = [x^(1-p)/(1-p)]_1^∞ = 1/(p-1) sonludur. p = 1 için ln x → ∞ ve p < 1 için x^(1-p)/(1-p) → ∞ olur:'
              : 'For p > 1, ∫_1^∞ x^(-p) dx = [x^(1-p)/(1-p)]_1^∞ = 1/(p-1) is finite. For p = 1 it is ln x → ∞, and for p < 1 it grows as x^(1-p) → ∞:'}
          </p>
          <div className="bg-slate-900 border border-slate-800 rounded p-3 text-xs font-mono text-amber-300 mb-2">
            ∑_(n=1)^∞ 1 / n^p : &nbsp; p &gt; 1 ⟹ Yakınsak (Converges), &nbsp; p ≤ 1 ⟹ Iraksak (Diverges)
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTr
              ? 'Özel durum p = 2 (Euler Basel Problemi, 1734): ∑ 1/n² = π²/6 ≈ 1.644934.'
              : 'Special case p = 2 (Euler’s Basel Problem, 1734): ∑ 1/n² = π²/6 ≈ 1.644934.'}
          </p>
        </div>

        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
          <h3 className="text-sm font-bold text-purple-400 uppercase tracking-wider mb-2">
            {isTr
              ? 'Katman 9–10 · İntegral Kalan Kestirimi ve Toplam Kıskacı (Thomas s. 597)'
              : 'Layer 9–10 · Integral Remainder Estimate & Sum Bounds (Thomas p. 597)'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-2">
            {isTr
              ? 'Kalan terim R_n = S - s_n = a_{n+1} + a_{n+2} + ... kuyruk serisine aynı dikdörtgen kıyaslaması uygulandığında:'
              : 'Applying the same inscribed/circumscribed rectangle comparison to the tail R_n = S - s_n = a_{n+1} + a_{n+2} + ... gives:'}
          </p>
          <div className="bg-slate-900 border border-slate-800 rounded p-3 text-xs font-mono text-purple-300 mb-2">
            ∫_(n+1)^∞ f(x) dx ≤ R_n ≤ ∫_n^∞ f(x) dx &nbsp; ⟹ &nbsp; s_n + ∫_(n+1)^∞ f dx ≤ S ≤ s_n + ∫_n^∞ f dx
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTr
              ? 'Böylece yalnız s_n değerini değil, kesilen kuyruğun (R_n) alt ve üst sınırını da ekleyerek gerçek toplam S’yi çok dar bir aralığa hapsederiz!'
              : 'Adding these tail integral bounds to s_n traps the true infinite sum S inside a remarkably narrow interval!'}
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
                ? 'Tuzak 1: “Serinin Toplamı İntegralin Değerine Eşittir” Yanılgısı'
                : 'Trap 1: “The Series Sum Equals the Integral Value” Fallacy'}
            </div>
            <p className="text-slate-300 leading-relaxed">
              {isTr
                ? 'Çok dikkat! ∑_{n=1}^∞ 1/n² = π²/6 ≈ 1.6449 iken ∫_1^∞ (1/x²) dx = 1 değerindedir. İntegral Testi serinin yakınsadığını söyler ama integralin değeri serinin toplamı S DEĞİLDİR!'
                : 'Careful! While ∑_{n=1}^∞ 1/n² = π²/6 ≈ 1.6449, the improper integral is ∫_1^∞ (1/x²) dx = 1. The Integral Test determines convergence, NOT the exact value of S!'}
            </p>
          </div>

          <div className="bg-slate-950/80 border border-rose-900/40 rounded-lg p-3.5">
            <div className="font-bold text-rose-300 mb-1">
              {isTr
                ? 'Tuzak 2: Azalma (Decreasing) Hipotezini Kontrol Etmemek'
                : 'Trap 2: Forgetting to Check the Decreasing Hypothesis'}
            </div>
            <p className="text-slate-300 leading-relaxed">
              {isTr
                ? 'f(x) fonksiyonu başlangıçtaki birkaç terimde artıp sonra azalabilir (ör. x·e^(-cx)). İntegral Testi için f’(x) < 0 koşulunun belirli bir x ≥ N eşiğinden itibaren sağlanması yeterlidir ve zorunludur.'
                : 'f(x) may increase for the first few terms before decreasing (e.g., x·e^(-cx)). Checking f’(x) < 0 for all x ≥ N is mandatory before applying Theorem 9.'}
            </p>
          </div>

          <div className="bg-slate-950/80 border border-rose-900/40 rounded-lg p-3.5">
            <div className="font-bold text-rose-300 mb-1">
              {isTr
                ? 'Tuzak 3: Kalan Alt Sınırında ∫_{n+1}^∞ Yerine ∫_n^∞ Yazmak'
                : 'Trap 3: Confusing Lower Bound ∫_{n+1}^∞ with Upper Bound ∫_n^∞'}
            </div>
            <p className="text-slate-300 leading-relaxed">
              {isTr
                ? 'R_n = a_{n+1} + a_{n+2} + ... toplamında ilk kutunun yüksekliği f(n+1)’dir. Dolayısıyla üst sınır ∫_n^∞ f(x) dx iken alt sınır n+1 noktasından başlayan ∫_{n+1}^∞ f(x) dx integralidir.'
                : 'Because R_n starts at a_{n+1} = f(n+1), the upper bound integrates from x = n while the lower bound integrates from x = n + 1.'}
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

