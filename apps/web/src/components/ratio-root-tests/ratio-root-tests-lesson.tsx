'use client';

import React, { useState } from 'react';

interface RatioRootTestsLessonProps {
  locale: 'tr' | 'en';
}

export function RatioRootTestsLesson({ locale }: RatioRootTestsLessonProps) {
  const isTr = locale === 'tr';
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const handleSelectQuiz = (qIdx: number, optIdx: number) => {
    setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const quizQuestions = isTr
    ? [
        {
          q: '1. ∑_{n=1}^∞ (2^n / n!) serisine Oran Testi (Teorem 13) uygulandığında ρ = lim_{n→∞} |a_{n+1} / a_n| değeri ve yakınsaklık kararı nedir?',
          options: [
            'A) ρ = 0 < 1 olduğundan seri MUTLAK YAKINSAKTIR',
            'B) ρ = 2 > 1 olduğundan seri ıraksaktır',
            'C) ρ = 1 olduğundan test kararsızdır',
            'D) Faktöriyel serileri daima ıraksar',
          ],
          correct: 0,
          explanation:
            'Doğru! |a_{n+1}/a_n| = (2^{n+1}/(n+1)!) / (2^n/n!) = 2 / (n + 1) → 0 = ρ < 1 bulunur. Teorem 13(1) uyarınca seri mutlak yakınsaktır.',
        },
        {
          q: '2. Genel terimi a_n = (n / (2n + 1))^n olan seriye Kök Testi (Teorem 14) uygulandığında ρ = lim_{n→∞} |a_n|^(1/n) değeri ve sonuç nedir?',
          options: [
            'A) ρ = 1 ve test kararsızdır',
            'B) ρ = 1/2 < 1 olduğundan seri MUTLAK YAKINSAKTIR',
            'C) ρ = 2 > 1 olduğundan seri ıraksaktır',
            'D) Kök Testi bu seriye uygulanamaz',
          ],
          correct: 1,
          explanation:
            'Doğru! n. dereceden kök alındığında |a_n|^(1/n) = n / (2n + 1) → 1/2 = 0.5 < 1 bulunur. Teorem 14(1) uyarınca seri mutlak yakınsaktır.',
        },
        {
          q: '3. Bir öğrenci ∑ 1/n ve ∑ 1/n² serilerine Oran Testi uygulayıp ikisinde de ρ = 1 buluyor ve “ρ = 1 çıktığına göre her iki seri de yakınsar” diyor. Bu ifade neden yanlıştır?',
          options: [
            'A) ρ = 1 durumunda tüm seriler ıraksar',
            'B) ρ = 1 durumunda Oran ve Kök Testleri KARARSIZDIR (inconclusive); aslında ∑ 1/n ıraksak, ∑ 1/n² ise yakınsaktır!',
            'C) ∑ 1/n² için ρ = 0 çıkmalıydı',
            'D) Öğrencinin çıkarımı doğrudur',
          ],
          correct: 1,
          explanation:
            'Doğru! ρ = 1 sınırında üstel sönümleme veya büyüme yoktur; Oran ve Kök Testleri polinom hızındaki serileri birbirinden ayırt edemez. Bu durumda p-serisi / İntegral Testi kullanılmalıdır.',
        },
      ]
    : [
        {
          q: '1. Applying the Ratio Test (Theorem 13) to ∑_{n=1}^∞ (2^n / n!) yields what limit ρ = lim_{n→∞} |a_{n+1} / a_n| and conclusion?',
          options: [
            'A) ρ = 0 < 1, so the series CONVERGES ABSOLUTELY',
            'B) ρ = 2 > 1, so the series diverges',
            'C) ρ = 1, so the test is inconclusive',
            'D) Factorial series always diverge',
          ],
          correct: 0,
          explanation:
            'Correct! |a_{n+1}/a_n| = 2 / (n + 1) → 0 = ρ < 1 as n → ∞. By Theorem 13(1), the series converges absolutely.',
        },
        {
          q: '2. Applying the Root Test (Theorem 14) to a_n = (n / (2n + 1))^n yields what limit ρ = lim_{n→∞} |a_n|^(1/n) and conclusion?',
          options: [
            'A) ρ = 1 and the test is inconclusive',
            'B) ρ = 1/2 < 1, so the series CONVERGES ABSOLUTELY',
            'C) ρ = 2 > 1, so the series diverges',
            'D) The Root Test cannot be applied here',
          ],
          correct: 1,
          explanation:
            'Correct! Taking the n-th root gives |a_n|^(1/n) = n / (2n + 1) → 1/2 = 0.5 < 1. By Theorem 14(1), the series converges absolutely.',
        },
        {
          q: '3. A student applies the Ratio Test to ∑ 1/n and ∑ 1/n², obtains ρ = 1 for both, and concludes “Since ρ = 1, both series converge.” Why is this wrong?',
          options: [
            'A) When ρ = 1, all series diverge',
            'B) When ρ = 1, the Ratio and Root Tests are INCONCLUSIVE; in fact ∑ 1/n diverges while ∑ 1/n² converges!',
            'C) For ∑ 1/n², ρ should be 0',
            'D) The student’s conclusion is right',
          ],
          correct: 1,
          explanation:
            'Correct! At ρ = 1, neither the Ratio Test nor the Root Test gives any information; polynomial-rate series require the Integral or Comparison Tests.',
        },
      ];

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8 text-slate-100 space-y-8"
      aria-labelledby="ratio-root-tests-lesson-heading"
    >
      <div className="border-b border-slate-800 pb-4">
        <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
          {isTr
            ? '15 KATMANLI PEDAGOJİK DERS · THOMAS’ CALCULUS 13E §10.5'
            : '15-LAYER PEDAGOGICAL LESSON · THOMAS’ CALCULUS 13E §10.5'}
        </span>
        <h2
          id="ratio-root-tests-lesson-heading"
          className="text-2xl font-bold text-slate-100"
        >
          {isTr
            ? 'Mutlak Yakınsama (Teorem 12), Oran Testi (Teorem 13) ve Kök Testi (Teorem 14)'
            : 'Absolute Convergence (Theorem 12), The Ratio Test (Theorem 13) & The Root Test (Theorem 14)'}
        </h2>
      </div>

      {/* Layers 1-8: Theorem 12, Theorem 13, Theorem 14 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
          <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider mb-2">
            {isTr
              ? 'Katman 1–3 · Teorem 12: Mutlak Yakınsama (Absolute Convergence)'
              : 'Layer 1–3 · Theorem 12: Absolute Convergence (Thomas p. 604)'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            {isTr
              ? 'Hem pozitif hem negatif terimler içeren ∑ a_n serisinde mutlak değerlerin serisi ∑ |a_n| yakınsıyorsa seriye mutlak yakınsak denir.'
              : 'A series ∑ a_n with mixed signs is called absolutely convergent if the series of absolute values ∑ |a_n| converges.'}
          </p>
          <div className="bg-slate-900 border border-slate-800 rounded p-3 text-xs font-mono text-emerald-300 mb-2">
            ∑ |a_n| &lt; ∞ ⟹ ∑ a_n yakınsar (0 ≤ a_n + |a_n| ≤ 2|a_n|)
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTr
              ? 'İspat (Teorem 12): b_n = a_n + |a_n| seçildiğinde 0 ≤ b_n ≤ 2|a_n| olur. Doğrudan Karşılaştırma Testiyle ∑ b_n yakınsar; buradan ∑ a_n = ∑ b_n - ∑ |a_n| yakınsar!'
              : 'Proof (Theorem 12): Since 0 ≤ a_n + |a_n| ≤ 2|a_n|, Direct Comparison proves ∑ (a_n + |a_n|) converges, hence ∑ a_n = ∑ (a_n + |a_n|) - ∑ |a_n| converges!'}
          </p>
        </div>

        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
          <h3 className="text-sm font-bold text-sky-400 uppercase tracking-wider mb-2">
            {isTr
              ? 'Katman 4–6 · Teorem 13: Oran Testi (The Ratio Test)'
              : 'Layer 4–6 · Theorem 13: The Ratio Test (Thomas p. 605)'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-2">
            {isTr
              ? 'Özellikle faktöriyel (n!) ve üstel (c^n) çarpımlar içeren serilerde ardışık terimlerin mutlak oranının limiti incelenir:'
              : 'Ideal for series involving factorials (n!) and exponentials (c^n), we examine the limit of consecutive absolute term ratios:'}
          </p>
          <div className="bg-slate-900 border border-slate-800 rounded p-3 text-xs font-mono text-sky-300 mb-2 space-y-1">
            <div>ρ = lim_(n→∞) |a_(n+1) / a_n|</div>
            <div>• ρ &lt; 1 ⟹ Mutlak Yakınsak</div>
            <div>• ρ &gt; 1 (veya ∞) ⟹ Iraksak</div>
            <div>• ρ = 1 ⟹ Test Kararsız (Inconclusive)</div>
          </div>
        </div>

        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
          <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider mb-2">
            {isTr
              ? 'Katman 7–8 · Teorem 14: Kök Testi (The Root Test)'
              : 'Layer 7–8 · Theorem 14: The Root Test (Thomas p. 607)'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-2">
            {isTr
              ? 'Genel terim n. kuvvet içerdiğinde (ör. a_n = (f(n))^n) n. dereceden kök alınarak geometrik seriyle doğrudan kıyaslama yapılır:'
              : 'When the general term involves an n-th power (e.g., a_n = (f(n))^n), taking the n-th root compares directly with a geometric series:'}
          </p>
          <div className="bg-slate-900 border border-slate-800 rounded p-3 text-xs font-mono text-amber-300 mb-2 space-y-1">
            <div>ρ = lim_(n→∞) |a_n|^(1/n)</div>
            <div>• ρ &lt; 1 ⟹ Mutlak Yakınsak</div>
            <div>• ρ &gt; 1 (veya ∞) ⟹ Iraksak</div>
            <div>• ρ = 1 ⟹ Test Kararsız (Inconclusive)</div>
          </div>
        </div>
      </div>

      {/* Layers 9-10: Geometric Envelope Proof Idea */}
      <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
        <h3 className="text-sm font-bold text-indigo-300 uppercase tracking-wider mb-2">
          {isTr
            ? 'Katman 9–10 · Neden Kritik Eşik ρ = 1’dir? (Geometrik Seri Zarfı İspatı)'
            : 'Layer 9–10 · Why is ρ = 1 the Critical Threshold? (Geometric Series Envelope Proof)'}
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          {isTr
            ? 'Eğer ρ < 1 ise ρ ile 1 arasında bir r sayısı (ρ < r < 1) seçebiliriz. Limit tanımı gereği yeterince büyük n ≥ N için |a_{n+1}/a_n| < r (dolayısıyla |a_{N+k}| < |a_N| r^k) veya |a_n|^(1/n) < r (dolayısıyla |a_n| < r^n) sağlanır. r < 1 için ∑ r^n geometrik serisi yakınsadığından, Doğrudan Karşılaştırma Testiyle ∑ |a_n| yakınsar!'
            : 'If ρ < 1, choose a number r between ρ and 1 (ρ < r < 1). For all sufficiently large n ≥ N, either |a_{n+1}/a_n| < r (so |a_{N+k}| < |a_N| r^k) or |a_n|^(1/n) < r (so |a_n| < r^n). Because the geometric series ∑ r^n converges for r < 1, Direct Comparison guarantees ∑ |a_n| converges!'}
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
                ? 'Tuzak 1: ρ = 1 Çıktığında Yakınsak Sanmak'
                : 'Trap 1: Assuming ρ = 1 Means Convergence'}
            </div>
            <p className="text-slate-300 leading-relaxed">
              {isTr
                ? 'ρ = 1 olduğunda Oran ve Kök Testleri HİÇBİR BİLGİ vermez! Hem ıraksak ∑ 1/n hem de yakınsak ∑ 1/n² serisinde ρ = 1 çıkar. Polinom serilerine Oran Testi uygulanmaz!'
                : 'When ρ = 1, both Ratio and Root Tests give ZERO information! Both divergent ∑ 1/n and convergent ∑ 1/n² yield ρ = 1. Never use the Ratio Test on pure rational/p-series!'}
            </p>
          </div>

          <div className="bg-slate-950/80 border border-rose-900/40 rounded-lg p-3.5">
            <div className="font-bold text-rose-300 mb-1">
              {isTr
                ? 'Tuzak 2: |a_{n+1}/a_n| < 1 İle lim |a_{n+1}/a_n| < 1’i Karıştırmak'
                : 'Trap 2: Confusing |a_{n+1}/a_n| < 1 with lim |a_{n+1}/a_n| < 1'}
            </div>
            <p className="text-slate-300 leading-relaxed">
              {isTr
                ? 'Harmonik seride her n için |a_{n+1}/a_n| = n/(n+1) < 1’dir ama limit ρ = 1’dir ve seri ıraksar! Teorem 13 için oranların yalnız 1’den küçük olması yetmez; limitin kesinlikle ρ < 1 olması şarttır.'
                : 'In the harmonic series, |a_{n+1}/a_n| = n/(n+1) < 1 for every n, yet the limit is ρ = 1 and the series diverges! Theorem 13 requires the LIMIT ρ to be strictly less than 1.'}
            </p>
          </div>

          <div className="bg-slate-950/80 border border-rose-900/40 rounded-lg p-3.5">
            <div className="font-bold text-rose-300 mb-1">
              {isTr
                ? 'Tuzak 3: (2n)! İfadesini (2n + 1)! Yerine (2n + 2)! Olarak Açmamak'
                : 'Trap 3: Algebraic Error Expanding (2(n+1))! as (2n+1)!'}
            </div>
            <p className="text-slate-300 leading-relaxed">
              {isTr
                ? 'a_n içinde (2n)! varsa n yerine n+1 yazdığımızda (2(n+1))! = (2n+2)! = (2n+2)(2n+1)(2n)! olur; aradaki iki çarpanı unutmak ρ değerini hatalı çıkarır.'
                : 'When a_n contains (2n)!, replacing n by n+1 produces (2(n+1))! = (2n+2)! = (2n+2)(2n+1)(2n)!, dropping two factors rather than one.'}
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

