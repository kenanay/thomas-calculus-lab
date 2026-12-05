'use client';

import React, { useState } from 'react';

interface PowerSeriesLessonProps {
  locale: 'tr' | 'en';
}

export function PowerSeriesLesson({ locale }: PowerSeriesLessonProps) {
  const isTr = locale === 'tr';
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const handleSelectQuiz = (qIdx: number, optIdx: number) => {
    setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const quizQuestions = isTr
    ? [
        {
          q: '1. Teorem 18 ve Üç Olasılık Sonucu (Corollary) uyarınca x = a merkezli bir ∑ c_n (x - a)^n kuvvet serisinin yakınsama kümesi aşağıdakilerden hangisi OLAMAZ?',
          options: [
            'A) Sonlu bir açık veya yarı açık aralık: (a - R, a + R] veya [a - R, a + R]',
            'B) Tüm gerçek sayılar doğrusu: (-∞, ∞)',
            'C) Yalnızca merkez noktadan oluşan tek noktalı küme: {a}',
            'D) Birbirinden kopuk iki ayrı aralık: (-3, -1) ∪ (1, 3)',
          ],
          correct: 3,
          explanation:
            'Doğru! Teorem 18 uyarınca bir kuvvet serisi |x - a| < R içinde mutlak yakınsar ve |x - a| > R dışında ıraksar; dolayısıyla yakınsama kümesi her zaman x = a merkezli tek ve bağlantılı bir aralıktır (veya {a} ya da ℝ). Kopuk iki aralık olamaz!',
        },
        {
          q: '2. ∑_{n=1}^∞ (-1)^(n-1) x^n / n = ln(1 + x) kuvvet serisinin yakınsama yarıçapı R = 1 ve yakınsama aralığı I = (-1, 1]’dir. Teorem 21 ile bu serinin terim terim türevi alındığında elde edilen ∑_{n=1}^∞ (-1)^(n-1) x^(n-1) = 1/(1 + x) serisi için ne söylenebilir?',
          options: [
            'A) Yakınsama yarıçapı R = 1 olarak korunur, ancak x = 1 sağ uç noktasındaki koşullu yakınsama kaybolur ve aralık I = (-1, 1) olur!',
            'B) Yakınsama yarıçapı yarıya düşer (R = 0.5)',
            'C) Yakınsama aralığı [-1, 1] olarak genişler',
            'D) Türev serisi hiçbir noktada yakınsamaz',
          ],
          correct: 0,
          explanation:
            'Doğru! Teorem 21 uyarınca terim terim türev alma işlemi yakınsama yarıçapı R = 1’i aynen korur; ancak uç noktalarda yakınsama kaybolabilir: x = 1 için türev serisi ∑ (-1)^(n-1) ıraksar.',
        },
        {
          q: '3. Thomas 10.7 Örnek 2c’deki ∑_{n=0}^∞ n! x^n kuvvet serisinin yakınsama yarıçapı R ve yakınsama kümesi I nedir?',
          options: [
            'A) R = 1, I = (-1, 1)',
            'B) R = ∞, I = (-∞, ∞)',
            'C) R = 0, I = {0} (Oran Testinde (n+1)|x| → ∞ olduğu için yalnızca x = 0 merkezinde yakınsar)',
            'D) Hiçbir gerçek x için yakınsamaz',
          ],
          correct: 2,
          explanation:
            'Doğru! x ≠ 0 olan her noktada Oran Testi |u_{n+1}/u_n| = (n+1)|x| → ∞ > 1 verir. Bu nedenle seri yalnızca x = 0 merkezinde (toplam = 1 olarak) yakınsar; R = 0 ve I = {0}.',
        },
      ]
    : [
        {
          q: '1. By Theorem 18 and its Corollary (Three Possibilities), which of the following CANNOT be the convergence set of a power series ∑ c_n (x - a)^n centered at x = a?',
          options: [
            'A) A bounded interval centered at a: (a - R, a + R] or [a - R, a + R]',
            'B) The entire real line: (-∞, ∞)',
            'C) A single point at the center: {a}',
            'D) Two disconnected intervals: (-3, -1) ∪ (1, 3)',
          ],
          correct: 3,
          explanation:
            'Correct! By Theorem 18, a power series converges absolutely for |x - a| < R and diverges for |x - a| > R, so its convergence set is always a single connected interval centered at x = a (or {a} or ℝ), never two disjoint intervals!',
        },
        {
          q: '2. The power series ∑_{n=1}^∞ (-1)^(n-1) x^n / n = ln(1 + x) has radius R = 1 and interval of convergence I = (-1, 1]. When differentiated term by term via Theorem 21 to obtain ∑_{n=1}^∞ (-1)^(n-1) x^(n-1) = 1/(1 + x), what happens?',
          options: [
            'A) The radius of convergence remains R = 1, while conditional convergence at the right endpoint x = 1 is lost, giving I = (-1, 1)!',
            'B) The radius of convergence shrinks to R = 0.5',
            'C) The interval of convergence expands to [-1, 1]',
            'D) The differentiated series diverges everywhere',
          ],
          correct: 0,
          explanation:
            'Correct! Theorem 21 guarantees that term-by-term differentiation preserves the exact radius of convergence R = 1, though convergence at endpoints may be lost (at x = 1, ∑ (-1)^(n-1) diverges).',
        },
        {
          q: '3. What are the radius of convergence R and interval of convergence I for the factorial power series ∑_{n=0}^∞ n! x^n (Thomas 10.7 Example 2c)?',
          options: [
            'A) R = 1, I = (-1, 1)',
            'B) R = ∞, I = (-∞, ∞)',
            'C) R = 0, I = {0} (since the Ratio Test gives (n+1)|x| → ∞ for every x ≠ 0, it converges only at x = 0)',
            'D) It diverges for every real x',
          ],
          correct: 2,
          explanation:
            'Correct! For any x ≠ 0, the Ratio Test yields |u_{n+1}/u_n| = (n+1)|x| → ∞ > 1. Hence the series converges only at the center x = 0 (to 1), with R = 0 and I = {0}.',
        },
      ];

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8 text-slate-100 space-y-8"
      aria-labelledby="power-series-lesson-heading"
    >
      <div className="border-b border-slate-800 pb-4">
        <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
          {isTr
            ? '15 KATMANLI PEDAGOJİK DERS · THOMAS’ CALCULUS 13E §10.7'
            : '15-LAYER PEDAGOGICAL LESSON · THOMAS’ CALCULUS 13E §10.7'}
        </span>
        <h2
          id="power-series-lesson-heading"
          className="text-2xl font-bold text-slate-100"
        >
          {isTr
            ? 'Kuvvet Serileri, Yakınsama Yarıçapı (Teorem 18) ve Terim Terim Kalkülüs (Teorem 20, 21 & 22)'
            : 'Power Series, Radius of Convergence (Theorem 18) & Term-by-Term Calculus (Theorems 20, 21 & 22)'}
        </h2>
      </div>

      {/* Layers 1-8: Core Theorems */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
          <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider mb-2">
            {isTr
              ? 'Katman 1–3 · Teorem 18 & Üç Olasılık'
              : 'Layers 1–3 · Theorem 18 & Three Possibilities'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            {isTr
              ? 'x = a merkezli ∑ c_n (x - a)^n kuvvet serisi sonsuz dereceli bir polinom gibidir. Teorem 18 (s. 618) ve Sonucu (s. 619) uyarınca yakınsama için yalnızca 3 olasılık vardır:'
              : 'A power series ∑ c_n (x - a)^n centered at x = a behaves like an infinite-degree polynomial. By Theorem 18 (p. 618) and its Corollary (p. 619), there are only 3 possibilities:'}
          </p>
          <ul className="text-xs text-slate-300 space-y-1.5 list-disc pl-4 font-mono">
            <li>
              {isTr
                ? '1) R > 0: |x - a| < R içinde mutlak yakınsar, |x - a| > R dışında ıraksar.'
                : '1) R > 0: converges absolutely for |x - a| < R, diverges for |x - a| > R.'}
            </li>
            <li>
              {isTr
                ? '2) R = ∞: tüm x ∈ (-∞, ∞) için mutlak yakınsar (ör. J₀(x), eˣ).'
                : '2) R = ∞: converges absolutely for all x ∈ (-∞, ∞) (e.g., J₀(x), eˣ).'}
            </li>
            <li>
              {isTr
                ? '3) R = 0: yalnızca merkez x = a noktasında yakınsar (ör. ∑ n! x^n).'
                : '3) R = 0: converges only at the center x = a (e.g., ∑ n! x^n).'}
            </li>
          </ul>
        </div>

        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
          <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider mb-2">
            {isTr
              ? 'Katman 4–6 · Yakınsama Aralığını Bulma Yordamı'
              : 'Layers 4–6 · How to Find the Interval of Convergence'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            {isTr
              ? 'Thomas 10.7 (s. 619) yakınsama aralığı I’yı bulmak için 2 aşamalı zorunlu algoritma tanımlar:'
              : 'Thomas 10.7 (p. 619) defines a mandatory two-stage algorithm to find the interval of convergence I:'}
          </p>
          <div className="bg-slate-900 border border-slate-700 rounded p-2.5 text-xs font-mono text-amber-300 mb-2">
            1. Oran/Kök Testi ⟹ |x - a| &lt; R
            <br />
            2. x = a - R ve x = a + R Ayrı Test!
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTr
              ? 'Oran veya Kök Testi uç noktalarda L = 1 verdiği için sonuçsuzdur! Bu yüzden x = a - R ve x = a + R değerleri seride yerine yazılıp Karşılaştırma, İntegral veya Alternanslı Seri Testi ile ayrı ayrı sınanır.'
              : 'Because the Ratio/Root Tests yield L = 1 (inconclusive) at the endpoints, you MUST substitute x = a - R and x = a + R directly and test each endpoint using Comparison, Integral, or Alternating Series Tests.'}
          </p>
        </div>

        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-5">
          <h3 className="text-sm font-bold text-indigo-400 uppercase tracking-wider mb-2">
            {isTr
              ? 'Katman 7–9 · Teorem 20, 21 & 22: Terim Terim Kalkülüs'
              : 'Layers 7–9 · Theorems 20, 21 & 22: Term-by-Term Calculus'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            {isTr
              ? 'f(x) = ∑ c_n (x - a)^n serisi |x - a| < R (R > 0) açık aralığında yakınsıyorsa:'
              : 'If f(x) = ∑ c_n (x - a)^n converges on |x - a| < R (R > 0):'}
          </p>
          <div className="bg-slate-900 border border-slate-700 rounded p-2.5 text-xs font-mono text-indigo-300 mb-2">
            f&apos;(x) = ∑ n c_n (x - a)^(n-1)
            <br />∫ f(x) dx = C + ∑ c_n (x - a)^(n+1)/(n+1)
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTr
              ? 'Teorem 21 ve 22 uyarınca türev ve integral serilerinin yakınsama yarıçapı da tam olarak aynı R değeridir! Türev alırken uç nokta yakınsaması kaybedilebilir; integral alırken uç nokta yakınsaması kazanılabilir.'
              : 'By Theorems 21 and 22, both the differentiated and integrated series have the exact same radius of convergence R! Differentiation may lose endpoint convergence, while integration may gain endpoint convergence.'}
          </p>
        </div>
      </div>

      {/* Layers 10-12: 3 Common Student Pitfalls */}
      <div className="bg-rose-950/20 border border-rose-800/40 rounded-xl p-5">
        <h3 className="text-sm font-bold text-rose-300 uppercase tracking-wider mb-3">
          {isTr
            ? 'Katman 10–12 · 3 Kritik Öğrenci Tuzağı (Thomas 10.7 Uyarıları)'
            : 'Layers 10–12 · 3 Critical Student Pitfalls (Thomas 10.7 Warnings)'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-300">
          <div className="bg-slate-950/70 border border-rose-900/40 rounded-lg p-3.5">
            <div className="font-bold text-rose-300 mb-1">
              {isTr
                ? 'Tuzak 1: Uç Noktaları Test Etmeyi Unutmak'
                : 'Pitfall 1: Forgetting to Test the Endpoints'}
            </div>
            <p className="text-slate-400">
              {isTr
                ? 'Oran Testinden |x - a| < R bulup aralığı doğrudan (a - R, a + R) yazmak yanlıştır! Örneğin ∑ x^n/n serisinde x = -1 ıraksarken x = +1 koşullu yakınsar ve doğru aralık [-1, 1) veya (-1, 1] olur.'
                : 'Stopping after |x - a| < R from the Ratio Test is incomplete! For ∑ (-1)^(n-1) x^n/n, x = -1 diverges while x = +1 converges conditionally, giving I = (-1, 1].'}
            </p>
          </div>

          <div className="bg-slate-950/70 border border-rose-900/40 rounded-lg p-3.5">
            <div className="font-bold text-rose-300 mb-1">
              {isTr
                ? 'Tuzak 2: Türevde Uç Noktaların Korunduğunu Sanmak'
                : 'Pitfall 2: Assuming Differentiation Preserves Endpoints'}
            </div>
            <p className="text-slate-400">
              {isTr
                ? 'Teorem 21 açık yakınsama yarıçapı R’yi korur ancak kapalı uç noktaları korumaz! ln(1+x) serisi (-1, 1] üzerinde yakınsarken türevi 1/(1+x) = ∑ (-x)^n serisi x = 1 noktasında ıraksar: (-1, 1).'
                : 'Theorem 21 preserves the open radius R, NOT closed endpoints! While ln(1+x) converges on (-1, 1], its derivative 1/(1+x) = ∑ (-x)^n diverges at x = 1: (-1, 1).'}
            </p>
          </div>

          <div className="bg-slate-950/70 border border-rose-900/40 rounded-lg p-3.5">
            <div className="font-bold text-rose-300 mb-1">
              {isTr
                ? 'Tuzak 3: Polinomun Her Yerde Fonksiyona Yaklaştığını Sanmak'
                : 'Pitfall 3: Expecting Global Polynomial Convergence'}
            </div>
            <p className="text-slate-400">
              {isTr
                ? '1/(1-x) fonksiyonu x = 2 noktasında gayet iyi tanımlıdır (f(2) = -1), ancak ∑ x^n kuvvet serisi yalnızca |x| < 1 içinde 1/(1-x)’i temsil eder; x = 2 için P_N(2) = 1 + 2 + 4 + ... → ∞ patlar!'
                : 'Although f(x) = 1/(1-x) is smooth at x = 2 (f(2) = -1), its power series ∑ x^n represents 1/(1-x) ONLY on |x| < 1; at x = 2, P_N(2) = 1 + 2 + 4 + ... → ∞ blows up!'}
            </p>
          </div>
        </div>
      </div>

      {/* Layers 13-15: Interactive 3-Question Concept Check Quiz */}
      <div className="border-t border-slate-800 pt-6">
        <h3 className="text-base font-bold text-emerald-400 mb-4">
          {isTr
            ? 'Katman 13–15 · Kavramsal Doğrulama Testi (Thomas 10.7 Öz-Değerlendirme)'
            : 'Layers 13–15 · Concept Verification Quiz (Thomas 10.7 Self-Check)'}
        </h3>
        <div className="space-y-4">
          {quizQuestions.map((item, qIdx) => {
            const selected = quizAnswers[qIdx];
            const isAnswered = selected !== undefined;
            const isCorrect = selected === item.correct;
            return (
              <div
                key={qIdx}
                className="bg-slate-950/80 border border-slate-800 rounded-lg p-4"
              >
                <p className="text-sm font-semibold text-slate-200 mb-3">{item.q}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {item.options.map((opt, optIdx) => {
                    const isThisSelected = selected === optIdx;
                    let btnClass =
                      'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800';
                    if (isAnswered && isThisSelected) {
                      btnClass = isCorrect
                        ? 'bg-emerald-950/90 border-emerald-500 text-emerald-200'
                        : 'bg-rose-950/90 border-rose-500 text-rose-200';
                    }
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelectQuiz(qIdx, optIdx)}
                        className={`text-left text-xs p-2.5 rounded-lg border transition-colors ${btnClass}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {isAnswered && (
                  <p
                    className={`mt-3 text-xs font-medium ${
                      isCorrect ? 'text-emerald-300' : 'text-amber-300'
                    }`}
                  >
                    {item.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

