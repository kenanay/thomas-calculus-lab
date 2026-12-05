'use client';

import React, { useState } from 'react';

interface ComparisonTestsLessonProps {
  locale: 'tr' | 'en';
}

export function ComparisonTestsLesson({ locale }: ComparisonTestsLessonProps) {
  const isTr = locale === 'tr';
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const handleSelectQuiz = (qIdx: number, optIdx: number) => {
    setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const quizQuestions = isTr
    ? [
        {
          q: '1. ∑_{n=1}^∞ (2 + cos n) / n² serisinin yakınsaklığını Doğrudan Karşılaştırma Testiyle (Teorem 10) göstermek için hangi kıyaslama eşitsizliği kullanılır?',
          options: [
            'A) 0 < (2 + cos n) / n² ≤ 3 / n² (Üstteki ∑ 3/n² yakınsak p = 2 serisidir)',
            'B) (2 + cos n) / n² ≥ 1 / n (Harmonik seri ile)',
            'C) cos n → 0 olduğundan terimler sıfırdır',
            'D) Seri ıraksaktır',
          ],
          correct: 0,
          explanation:
            'Doğru! Her n için -1 ≤ cos n ≤ 1 olduğundan 1 ≤ 2 + cos n ≤ 3 olur. Böylece 0 < a_n ≤ 3/n² bulunur ve ∑ 3/n² yakınsak olduğundan Teorem 10(a) uyarınca seri yakınsar.',
        },
        {
          q: '2. ∑_{n=1}^∞ (2n + 1) / (n³ + n + 1) serisine b_n = 1 / n² kıyaslama serisiyle Limit Karşılaştırma Testi (Teorem 11) uygulandığında lim_{n→∞} (a_n / b_n) = c değeri ve sonuç nedir?',
          options: [
            'A) c = 0 ve seri ıraksaktır',
            'B) c = 2 > 0 ve ∑ 1/n² yakınsak olduğundan seri YAKINSAKTIR',
            'C) c = ∞ ve seri ıraksaktır',
            'D) Test sonuç vermez',
          ],
          correct: 1,
          explanation:
            'Doğru! lim [(2n³ + n²) / (n³ + n + 1)] = 2 > 0 bulunur. Teorem 11(1) uyarınca c sonlu ve pozitif olduğundan her iki seri birlikte yakınsar.',
        },
        {
          q: '3. Bir öğrenci 0 < a_n ≤ 1/n eşitsizliğini bulup “a_n terimleri 1/n’den küçük, o halde ∑ a_n yakınsar” diyor. Bu çıkarım neden yanlıştır?',
          options: [
            'A) Çünkü ∑ 1/n yakınsak bir seridir',
            'B) Çünkü ıraksak bir seriden (∑ 1/n = ∞) küçük olmak yakınsamayı garanti etmez (ör. 1/(2n) < 1/n iken ∑ 1/(2n) de ıraksaktır!)',
            'C) Çünkü 1/n negatif terimlidir',
            'D) Çıkarım tamamen doğrudur',
          ],
          correct: 1,
          explanation:
            'Doğru! Iraksak bir üst sınır (∑ b_n = ∞) altındaki serinin sonlu kalıp kalmadığı hakkında hiçbir bilgi vermez. Üstten sınırlama yalnız ∑ b_n yakınsak olduğunda çalışır!',
        },
      ]
    : [
        {
          q: '1. Which inequality proves the convergence of ∑_{n=1}^∞ (2 + cos n) / n² via the Direct Comparison Test (Theorem 10)?',
          options: [
            'A) 0 < (2 + cos n) / n² ≤ 3 / n² (where ∑ 3/n² is a convergent p = 2 series)',
            'B) (2 + cos n) / n² ≥ 1 / n (using the harmonic series)',
            'C) Since cos n → 0, the terms vanish',
            'D) The series diverges',
          ],
          correct: 0,
          explanation:
            'Correct! Since -1 ≤ cos n ≤ 1, we have 0 < (2 + cos n)/n² ≤ 3/n². Because ∑ 3/n² converges (p = 2 > 1), Theorem 10(a) guarantees convergence.',
        },
        {
          q: '2. Applying the Limit Comparison Test (Theorem 11) to ∑_{n=1}^∞ (2n + 1) / (n³ + n + 1) with benchmark b_n = 1 / n² yields what limit c = lim (a_n / b_n) and conclusion?',
          options: [
            'A) c = 0 and the series diverges',
            'B) c = 2 > 0 and since ∑ 1/n² converges, the series CONVERGES',
            'C) c = ∞ and the series diverges',
            'D) The test is inconclusive',
          ],
          correct: 1,
          explanation:
            'Correct! lim [(2n³ + n²) / (n³ + n + 1)] = 2 > 0. By Theorem 11(1), since 0 < c < ∞, both series converge together.',
        },
        {
          q: '3. A student finds 0 < a_n ≤ 1/n and claims “Since a_n is smaller than 1/n, ∑ a_n must converge.” Why is this reasoning invalid?',
          options: [
            'A) Because ∑ 1/n converges',
            'B) Because being smaller than a DIVERGENT series (∑ 1/n = ∞) gives no upper bound (e.g., 1/(2n) < 1/n yet ∑ 1/(2n) diverges!)',
            'C) Because 1/n has negative terms',
            'D) The student’s reasoning is valid',
          ],
          correct: 1,
          explanation:
            'Correct! Being smaller than a divergent series proves nothing. Upper bounding only proves convergence when the larger series ∑ b_n converges!',
        },
      ];

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8 text-slate-100 space-y-8"
      aria-labelledby="comparison-tests-lesson-heading"
    >
      <div className="border-b border-slate-800 pb-4">
        <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
          {isTr
            ? '15 KATMANLI PEDAGOJİK DERS · THOMAS’ CALCULUS 13E §10.4'
            : '15-LAYER PEDAGOGICAL LESSON · THOMAS’ CALCULUS 13E §10.4'}
        </span>
        <h2 id="comparison-tests-lesson-heading" className="text-2xl font-bold text-slate-100">
          {isTr
            ? 'Karşılaştırma Testleri: Doğrudan Karşılaştırma (Teorem 10) ve Limit Karşılaştırma (Teorem 11)'
            : 'Comparison Tests: Direct Comparison (Theorem 10) & Limit Comparison (Theorem 11)'}
        </h2>
      </div>

      {/* Layers 1-5: Direct Comparison Test (Theorem 10) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
          <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider mb-2">
            {isTr
              ? 'Katman 1–4 · Teorem 10: Doğrudan Karşılaştırma Testi (Direct Comparison Test)'
              : 'Layer 1–4 · Theorem 10: Direct Comparison Test (Thomas p. 600)'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            {isTr
              ? 'Tüm n ≥ N için 0 ≤ a_n ≤ b_n eşitsizliğini sağlayan iki pozitif terimli seri düşünelim. Kısmi toplamlar monoton artan olduğundan (Teorem 6):'
              : 'Suppose 0 ≤ a_n ≤ b_n for all n ≥ N. Because partial sums of nonnegative series are nondecreasing (Theorem 6):'}
          </p>
          <div className="bg-slate-900 border border-slate-800 rounded p-3 text-xs font-mono text-emerald-300 mb-2 space-y-1">
            <div>(a) ∑ b_n yakınsaksa ⟹ s_n(a) ≤ ∑ b_n &lt; ∞ ⟹ ∑ a_n YAKINSAKTIR.</div>
            <div>(b) ∑ a_n ıraksaksa ⟹ s_n(b) ≥ s_n(a) → ∞ ⟹ ∑ b_n IRAKSAKTIR.</div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTr
              ? 'Referans havuzumuz iki temel aileden oluşur: Geometrik seriler ∑ r^n (|r| < 1 yakınsak) ve p-serileri ∑ 1/n^p (p > 1 yakınsak).'
              : 'Our benchmark library consists of two primary families: Geometric series ∑ r^n (|r| < 1 converges) and p-series ∑ 1/n^p (p > 1 converges).'}
          </p>
        </div>

        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
          <h3 className="text-sm font-bold text-sky-400 uppercase tracking-wider mb-2">
            {isTr
              ? 'Katman 5–8 · Teorem 11: Limit Karşılaştırma Testi (Limit Comparison Test)'
              : 'Layer 5–8 · Theorem 11: Limit Comparison Test (Thomas p. 601)'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-2">
            {isTr
              ? 'Paydadaki eksi işaretleri (ör. 1/(2^n - 1) veya (2n+1)/(n³ - 5)) doğrudan eşitsizlik kurmayı zorlaştırdığında a_n / b_n oranının limitini alırız (a_n, b_n > 0):'
              : 'When minus signs in the denominator (e.g., 1/(2^n - 1) or (2n+1)/(n³ - 5)) make direct inequalities awkward, we take the limit of a_n / b_n (for a_n, b_n > 0):'}
          </p>
          <div className="bg-slate-900 border border-slate-800 rounded p-3 text-xs font-mono text-sky-300 mb-2 space-y-1">
            <div>1) lim (a_n/b_n) = c &gt; 0 (sonlu) ⟹ ∑ a_n ve ∑ b_n BİRLİKTE yakınsar/ıraksar.</div>
            <div>2) lim (a_n/b_n) = 0 ve ∑ b_n yakınsaksa ⟹ ∑ a_n YAKINSAKTIR.</div>
            <div>3) lim (a_n/b_n) = ∞ ve ∑ b_n ıraksaksa ⟹ ∑ a_n IRAKSAKTIR.</div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTr
              ? 'İspat Fikri: lim (a_n/b_n) = c > 0 ise ε = c/2 seçildiğinde n ≥ N için (c/2)b_n < a_n < (3c/2)b_n kıskacı oluşur ve Teorem 10 devreye girer!'
              : 'Proof Idea: If lim (a_n/b_n) = c > 0, choosing ε = c/2 traps (c/2)b_n < a_n < (3c/2)b_n for n ≥ N, reducing directly to Theorem 10!'}
          </p>
        </div>
      </div>

      {/* Layers 9-10: Leading-Term Extraction Strategy */}
      <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
        <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider mb-2">
          {isTr
            ? 'Katman 9–10 · Kıyaslama Serisi b_n Nasıl Seçilir? (Baskın Terim Kuralı)'
            : 'Layer 9–10 · How to Choose the Benchmark Series b_n? (Leading-Term Rule)'}
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          {isTr
            ? 'Rasyonel veya köklü ifadelerde pay ve paydadaki en yüksek dereceli n kuvvetlerini koruyup geri kalan düşük dereceli terimleri atarak b_n adayını belirleriz: Örneğin a_n = √(n² + 1) / (n³ + 2n) için pay ∼ n¹ ve payda ∼ n³ olduğundan b_n = n / n³ = 1 / n² seçilir ve lim (a_n / b_n) = 1 > 0 bulunur.'
            : 'For rational or algebraic terms, keep only the highest powers of n in numerator and denominator to form b_n: for example, in a_n = √(n² + 1) / (n³ + 2n), numerator ∼ n¹ and denominator ∼ n³, so choose b_n = n / n³ = 1 / n² and obtain lim (a_n / b_n) = 1 > 0.'}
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
                ? 'Tuzak 1: Yanlış Yönde Eşitsizlik Kurmak (Ters Kıyaslama)'
                : 'Trap 1: Reversed Inequality Direction (Inconclusive Bound)'}
            </div>
            <p className="text-slate-300 leading-relaxed">
              {isTr
                ? 'Iraksak bir seriden küçük olmak (a_n ≤ 1/n) veya yakınsak bir seriden büyük olmak (a_n ≥ 1/n²) HİÇBİR ŞEY kanıtlamaz! Bu durumda Limit Karşılaştırma Testine geçilmelidir.'
                : 'Being smaller than a divergent series (a_n ≤ 1/n) or larger than a convergent series (a_n ≥ 1/n²) proves NOTHING! Switch to the Limit Comparison Test instead.'}
            </p>
          </div>

          <div className="bg-slate-950/80 border border-rose-900/40 rounded-lg p-3.5">
            <div className="font-bold text-rose-300 mb-1">
              {isTr
                ? 'Tuzak 2: Pozitif Terim Koşulunu (a_n, b_n > 0) İhlal Etmek'
                : 'Trap 2: Violating the Positive-Term Hypothesis (a_n, b_n > 0)'}
            </div>
            <p className="text-slate-300 leading-relaxed">
              {isTr
                ? 'Teorem 10 ve Teorem 11 yalnızca n ≥ N için negatif olmayan (pozitif) terimli serilere uygulanır. İşaret değiştiren (alternating) serilere doğrudan uygulanamaz.'
                : 'Theorems 10 and 11 apply strictly to series with nonnegative (positive) terms for n ≥ N. They cannot be applied directly to alternating series.'}
            </p>
          </div>

          <div className="bg-slate-950/80 border border-rose-900/40 rounded-lg p-3.5">
            <div className="font-bold text-rose-300 mb-1">
              {isTr
                ? 'Tuzak 3: lim (a_n / b_n) = 0 İken Iraksak b_n Seçmek'
                : 'Trap 3: Getting lim (a_n / b_n) = 0 with a Divergent b_n'}
            </div>
            <p className="text-slate-300 leading-relaxed">
              {isTr
                ? 'lim (a_n / b_n) = 0 bulmak yalnız a_n’nin b_n’den hızlı küçüldüğünü söyler. Eğer ∑ b_n ıraksaksa (ör. b_n = 1/n) sonuç belirsizdir; yakınsak bir b_n (ör. 1/n^(1.25)) seçilmelidir.'
                : 'Finding lim (a_n / b_n) = 0 only means a_n shrinks faster than b_n. If ∑ b_n diverges, the test is inconclusive; pick a convergent benchmark b_n instead.'}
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

