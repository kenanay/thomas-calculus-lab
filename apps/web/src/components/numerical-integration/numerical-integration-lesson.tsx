'use client';

import React, { useState } from 'react';

interface LessonProps {
  locale: 'tr' | 'en';
}

export function NumericalIntegrationLesson({ locale }: LessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'theory' | 'traps' | 'quiz'>('theory');

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  const quizQuestions = [
    {
      id: 1,
      questionTr: 'Simpson 1/3 kuralını uygularken alt aralık sayısı n hakkında hangi koşul ZORUNLUDUR?',
      questionEn: 'Which condition is MANDATORY for the number of subintervals n when applying Simpson\'s 1/3 rule?',
      optionsTr: [
        'n herhangi bir pozitif tamsayı olabilir.',
        'n çift bir pozitif tamsayı olmak zorundadır (her parabol 2 alt aralığı kapsar).',
        'n asal sayı olmalıdır.',
        'n bir 2\'nin kuvveti (2, 4, 8, 16...) olmak zorundadır.'
      ],
      optionsEn: [
        'n can be any arbitrary positive integer.',
        'n must be an even positive integer (each parabola spans 2 subintervals).',
        'n must be a prime number.',
        'n must be a power of two (2, 4, 8, 16...).'
      ],
      correctIndex: 1,
      explanationTr: 'Simpson kuralında her parabolik segment ardışık 3 noktadan (2 alt aralıktan) geçer. Dolayısıyla n toplamda çift sayı olmak zorundadır.',
      explanationEn: 'In Simpson\'s rule, each parabolic strip passes through 3 consecutive points (2 subintervals). Thus total n must be even.'
    },
    {
      id: 2,
      questionTr: 'f(x) = 5x³ - 2x² + 7x - 4 kübik polinomu için n=2 seçilirse Simpson kuralı hatası ne olur?',
      questionEn: 'For the cubic polynomial f(x) = 5x³ - 2x² + 7x - 4 with n=2, what is the error of Simpson\'s rule?',
      optionsTr: [
        'Hata sıfırdır (|E_S| = 0), çünkü f^(4)(x) ≡ 0 olduğundan kübik polinomlarda Simpson kesin sonuç verir.',
        'Hata O(h²) mertebesindedir ve yaklaşık 0.15\'tir.',
        'Simpson kuralı kübik polinomlara uygulanamaz.',
        'Sadece sonsuz sayıda n seçildiğinde hata sıfıra yaklaşır.'
      ],
      optionsEn: [
        'Error is exactly zero (|E_S| = 0), because f^(4)(x) ≡ 0 and Simpson is exact for polynomials up to degree 3.',
        'Error is of order O(h²) and approximately 0.15.',
        'Simpson\'s rule cannot be applied to cubic polynomials.',
        'The error only approaches zero as n approaches infinity.'
      ],
      correctIndex: 0,
      explanationTr: 'Simpson hata formülü E_S = -((b-a)⁵ / 180n⁴) f^(4)(c) içerir. Derecesi ≤ 3 olan polinomların 4. türevi sıfır olduğundan n=2 bile kesin sonuç verir!',
      explanationEn: 'Simpson\'s error formula has f^(4)(c) in the numerator. Since the 4th derivative of any polynomial of degree ≤ 3 is identically zero, even n=2 gives the exact value!'
    },
    {
      id: 3,
      questionTr: 'Trapez kuralı ile Simpson kuralının yakınsama hızları (h = (b-a)/n) sırasıyla hangi düzenlerdedir?',
      questionEn: 'What are the convergence orders of the Trapezoidal and Simpson\'s rules with step size h?',
      optionsTr: [
        'Trapez: O(h), Simpson: O(h²)',
        'Trapez: O(h²), Simpson: O(h⁴)',
        'Trapez: O(h³), Simpson: O(h³)',
        'Trapez: O(1/h), Simpson: O(1/h²)'
      ],
      optionsEn: [
        'Trapezoidal: O(h), Simpson: O(h²)',
        'Trapezoidal: O(h²), Simpson: O(h⁴)',
        'Trapezoidal: O(h³), Simpson: O(h³)',
        'Trapezoidal: O(1/h), Simpson: O(1/h²)'
      ],
      correctIndex: 1,
      explanationTr: 'Trapez kuralının hatası h² ile orantılıdır (O(h²)). Simpson kuralı ise simetri sayesinde tek derece kazanç sağlayarak O(h⁴) düzeninde olağanüstü hızlı yakınsar.',
      explanationEn: 'Trapezoidal error scales with h² (O(h²)). Simpson\'s rule gains an extra degree due to symmetry, converging at the rapid rate of O(h⁴).'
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
      aria-labelledby="num-integ-lesson-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
            {isTr ? '15 KATMANLI PEDAGOJİK DERS VE TUZAKLAR' : '15-LAYER PEDAGOGICAL LESSON & TRAPS'}
          </span>
          <h2 id="num-integ-lesson-title" className="text-2xl font-bold text-slate-100">
            {isTr
              ? 'Sayısal Kuadratürün Kuramsal Temelleri (Thomas 8.7)'
              : 'Theoretical Foundations of Numerical Quadrature (Thomas 8.7)'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl">
            {isTr
              ? 'Analitik ters türevi bulunamayan integralleri yaklaştırma, hata sınırları, Simpson tekillik kesinliği ve yuvarlama hatası dengesi.'
              : 'Approximating non-elementary integrals, theoretical error bounds, Simpson polynomial exactness, and floating-point roundoff trade-offs.'}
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
              {isTr ? '1. Neden Sayısal Kuadratür? (Motivasyon)' : '1. Why Numerical Quadrature? (Motivation)'}
            </h3>
            <p className="text-xs text-slate-300">
              {isTr
                ? 'Kalkülüsün Temel Teoremi ∫ₐᵇ f(x)dx = F(b) - F(a) bağıntısını kurar; ancak e^(-x²), sin(x²), √(1 + x⁴) veya (sin x)/x gibi pek çok temel fonksiyonun kapalı formda ters türevi F(x) mevcut değildir (Liouville teoremi). Ayrıca deneysel mühendislik ölçümleri (hız sensörleri, rüzgar tüneli debisi) fonksiyon kuralı yerine ayrık veri tabloları üretir. Bu durumlarda sayısal integrasyon tek kesin seçenektir.'
                : 'The Fundamental Theorem of Calculus states ∫ₐᵇ f(x)dx = F(b) - F(a); however, elementary antiderivatives do not exist for functions such as e^(-x²), sin(x²), or √(1 + x⁴). Furthermore, physical measurements yield discrete tables rather than symbolic formulas. Numerical quadrature is the indispensable tool for these problems.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800">
              <h3 className="text-base font-bold text-amber-400 mb-2">
                {isTr ? '2. Trapez Kuralı ve O(h²) Hata Sınırı' : '2. Trapezoidal Rule & O(h²) Error Bound'}
              </h3>
              <p className="text-xs text-slate-300 mb-2">
                {isTr
                  ? 'Her [xᵢ₋₁, xᵢ] aralığında eğri bir doğru parçası ile bağlanır. Oluşan yamukların alanları toplanarak şu formül elde edilir:'
                  : 'On each subinterval [xᵢ₋₁, xᵢ], the curve is approximated by a straight line segment. Summing all trapezoids yields:'}
              </p>
              <div className="font-mono text-xs bg-slate-900 p-2 rounded text-amber-300 mb-2">
                T_n = (h / 2) [y₀ + 2y₁ + 2y₂ + ... + 2y_{'{n-1}'} + y_n]
              </div>
              <p className="text-xs text-slate-400">
                {isTr
                  ? 'Hata Sınırı: |E_T| ≤ (b-a)³ / (12n²) · M₂ (burada M₂ = max |f\'\'(x)|). Adım sayısı 2 katına çıktığında hata yaklaşık 4 kat azalır (h² yakınsaması).'
                  : 'Error Bound: |E_T| ≤ (b-a)³ / (12n²) · M₂ (where M₂ = max |f\'\'(x)|). Doubling n quarters the error (h² scaling).'}
              </p>
            </div>

            <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800">
              <h3 className="text-base font-bold text-emerald-400 mb-2">
                {isTr ? '3. Simpson 1/3 Kuralı ve O(h⁴) Hata Sınırı' : '3. Simpson\'s 1/3 Rule & O(h⁴) Error Bound'}
              </h3>
              <p className="text-xs text-slate-300 mb-2">
                {isTr
                  ? 'Doğrular yerine, ardışık 3 nokta üzerinden geçen 2. derece paraboller kullanılır. Toplam aralık sayısı n ÇİFT olmalıdır:'
                  : 'Instead of straight lines, quadratic parabolas fit sets of 3 consecutive points. Total subintervals n MUST BE EVEN:'}
              </p>
              <div className="font-mono text-xs bg-slate-900 p-2 rounded text-emerald-300 mb-2">
                S_n = (h / 3) [y₀ + 4y₁ + 2y₂ + 4y₃ + ... + 4y_{'{n-1}'} + y_n]
              </div>
              <p className="text-xs text-slate-400">
                {isTr
                  ? 'Hata Sınırı: |E_S| ≤ (b-a)⁵ / (180n⁴) · M₄ (burada M₄ = max |f⁴(x)|). n 2 katına çıktığında hata 16 kat azalır!'
                  : 'Error Bound: |E_S| ≤ (b-a)⁵ / (180n⁴) · M₄ (where M₄ = max |f⁴(x)|). Doubling n reduces error by a factor of 16!'}
              </p>
            </div>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800">
            <h3 className="text-base font-bold text-purple-400 mb-2">
              {isTr ? '4. Simpson Kuralının Mucizevi Kübik Kesinliği' : '4. Simpson\'s Remarkable Cubic Exactness'}
            </h3>
            <p className="text-xs text-slate-300">
              {isTr
                ? 'Simpson kuralı parabollerle (2. derece) kurulmasına rağmen, simetri sayesinde x³ teriminin hatası pozitif ve negatif yönde birbirini tam olarak yok eder. Bu nedenle f(x) = Ax³ + Bx² + Cx + D gibi 3. dereceye kadar olan TÜM polinomlarda f⁴(x) ≡ 0 olduğundan, Simpson kuralı n=2 için bile SIFIR HATAYLA tam analitik sonucu verir!'
                : 'Although derived using quadratic parabolas, symmetry causes the cubic error terms to cancel completely. Therefore, for ANY polynomial up to degree 3, f⁴(x) ≡ 0 and Simpson\'s rule computes the EXACT analytical integral even with n=2!'}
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
              {isTr ? 'TUZAK 1: Simpson Kuralında Tek n Seçmek' : 'TRAP 1: Choosing Odd n for Simpson\'s Rule'}
            </span>
            <p className="text-xs text-slate-300">
              {isTr
                ? 'Simpson 1/3 kuralı her parabol için 2 alt aralığa ihtiyaç duyar (ardışık x₀, x₁, x₂ üçlüsü). Eğer n=3 veya n=5 seçilirse formülün 1, 4, 2, 4, ... 1 ağırlık dizilimi son noktada tutarsızlaşır. n daima çift (2, 4, 6...) olmalıdır; tek aralıklar için Simpson 3/8 kuralı veya trapez hibriti gerekir.'
                : 'Simpson\'s 1/3 rule requires pairs of subintervals for each parabola. Choosing an odd n breaks the 1, 4, 2, 4, ... 1 weight sequence. Subinterval count n must always be even.'}
            </p>
          </div>

          <div className="bg-rose-950/30 p-4 rounded-lg border border-rose-900/50">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wide block mb-1">
              {isTr ? 'TUZAK 2: Türev Üst Sınırında (M) Mutlak Değeri Unutmak' : 'TRAP 2: Forgetting Absolute Value in Derivative Bounds (M)'}
            </span>
            <p className="text-xs text-slate-300">
              {isTr
                ? 'Hata sınır formülündeki M₂ ve M₄ katsayıları f\'\'(x) veya f⁴(x)\'in aralıktaki maksimum değeri DEĞİL, MUTLAK DEĞERİNİN maksimumudur (max |f\'\'(x)|). Eğer türev negatif değerler alıyorsa (örneğin f\'\'(x) = -8), M=8 alınmalıdır, aksi takdirde hata sınırı anlamsızlaşır.'
                : 'M₂ and M₄ in the error bounds represent the maximum of the ABSOLUTE VALUE max |f\'\'(x)|, not simply the maximum value. If f\'\'(x) = -8, then M₂ = 8.'}
            </p>
          </div>

          <div className="bg-rose-950/30 p-4 rounded-lg border border-rose-900/50">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wide block mb-1">
              {isTr ? 'TUZAK 3: h\'yi Aşırı Küçültüp Yuvarlama Hatasına Boğulmak' : 'TRAP 3: Making h Extremely Small and Accumulating Roundoff Errors'}
            </span>
            <p className="text-xs text-slate-300">
              {isTr
                ? 'Matematiksel olarak n → ∞ iken kesme hatası (truncation error) sıfıra gider. Ancak bilgisayarlarda IEEE 754 64-bit kayan nokta aritmetiğinde her işlem ~10⁻¹⁶ bağıl hata üretir. n = 10⁸ yapıldığında milyonlarca toplama işlemi yuvarlama hatasını büyüterek toplam hatayı tekrar artırır. Bu nedenle Simpson ile orta boy bir n (ör. 100) seçmek en güvenli yoldur.'
                : 'Mathematically truncation error approaches zero as n → ∞. However, in finite-precision IEEE 754 arithmetic, millions of additions accumulate machine roundoff error. Simpson\'s rule with moderate n (e.g., 100) yields optimal accuracy without roundoff catastrophe.'}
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
