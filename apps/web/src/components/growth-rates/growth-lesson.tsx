'use client';

import React, { useState } from 'react';

interface GrowthLessonProps {
  readonly locale: 'tr' | 'en';
}

interface QuizQuestion {
  readonly id: number;
  readonly questionTr: string;
  readonly questionEn: string;
  readonly optionsTr: readonly string[];
  readonly optionsEn: readonly string[];
  readonly correctIndex: number;
  readonly explanationTr: string;
  readonly explanationEn: string;
}

export function GrowthLesson({ locale }: GrowthLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'theory' | 'traps' | 'quiz'>('theory');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const quizQuestions: readonly QuizQuestion[] = [
    {
      id: 1,
      questionTr: "lim_{x→∞} eˣ / x¹⁰⁰ limitinin sonucu nedir ve bu ne anlama gelir?",
      questionEn: "What is the limit lim_{x→∞} eˣ / x¹⁰⁰ and what does it signify?",
      optionsTr: [
        "Sonuç 0'dır; çünkü 100. kuvvet üstel fonksiyondan çok daha büyüktür.",
        "Sonuç ∞'dur; L'Hôpital kuralı 100 kez uygulandığında pay eˣ kalırken payda 100! sabitine ulaşır, dolayısıyla eˣ herhangi bir polinomdan daima daha hızlı büyür.",
        "Sonuç 1'dir; x sonsuza giderken ikisi dengelenir.",
        "Limit belirsizdir ve hesaplanamaz.",
      ],
      optionsEn: [
        "The limit is 0 because the 100th power is much larger than the exponential.",
        "The limit is ∞; applying L'Hôpital's rule 100 times leaves eˣ in the numerator while the denominator becomes 100!, proving eˣ strictly dominates any polynomial.",
        "The limit is 1 because they balance out at infinity.",
        "The limit is indeterminate and cannot be determined.",
      ],
      correctIndex: 1,
      explanationTr: "L'Hôpital kuralı n kez ardışık uygulandığında türev dⁿ/dxⁿ (xⁿ) = n! sabitine ulaşır, pay ise daima eˣ kalır. Dolayısıyla lim eˣ / xⁿ = ∞ olur.",
      explanationEn: "Repeated differentiation n times reduces xⁿ to constant n! while eˣ remains invariant, yielding lim eˣ / xⁿ = ∞ strictly.",
    },
    {
      id: 2,
      questionTr: "f(x) = √(x² + 9) ve g(x) = x fonksiyonlarının büyüme oranı ilişkisi nasıldır?",
      questionEn: "What is the relative growth rate relationship between f(x) = √(x² + 9) and g(x) = x?",
      optionsTr: [
        "f ve g aynı hızda büyür; çünkü lim_{x→∞} √(x² + 9)/x = lim_{x→∞} √(1 + 9/x²) = 1 olup sonlu ve pozitif bir L değeridir (f = O(g) ve g = O(f)).",
        "f daha hızlı büyür çünkü +9 eklenmiştir.",
        "g daha hızlı büyür çünkü karekök yoktur.",
        "Oranları tanımsızdır.",
      ],
      optionsEn: [
        "f and g grow at the same rate because lim_{x→∞} √(x² + 9)/x = lim_{x→∞} √(1 + 9/x²) = 1, a finite positive limit L (f = O(g) and g = O(f)).",
        "f grows faster because 9 is added.",
        "g grows faster because it has no square root.",
        "Their ratio is undefined.",
      ],
      correctIndex: 0,
      explanationTr: "lim_{x→∞} f(x)/g(x) = L ve 0 < L < ∞ ise kalkülüste iki fonksiyon aynı hızda büyüyor (grow at the same rate) kabul edilir.",
      explanationEn: "Whenever lim_{x→∞} f(x)/g(x) = L with 0 < L < ∞, calculus formally defines that f and g grow at the exact same asymptotic rate.",
    },
    {
      id: 3,
      questionTr: "Yapay zekâda Transformer Self-Attention matrisinin O(N²) karmaşıklığı bağlam penceresi 4 kat arttığında FLOPs maliyetini nasıl etkiler?",
      questionEn: "In AI, how does the O(N²) complexity of Transformer Self-Attention scale when sequence length N increases 4-fold?",
      optionsTr: [
        "FLOPs maliyeti 4 kat artar.",
        "FLOPs maliyeti 4² = 16 kat artar; kuadratik büyüme uzun bağlamlarda GPU belleğini tüketir.",
        "Maliyet değişmez.",
        "FLOPs maliyeti yarıya düşer.",
      ],
      optionsEn: [
        "FLOPs cost increases by 4x.",
        "FLOPs cost increases by 4² = 16x; quadratic growth rapidly exhausts GPU VRAM on long contexts.",
        "Cost remains invariant.",
        "FLOPs cost drops by half.",
      ],
      correctIndex: 1,
      explanationTr: "f(N) = N² kuadratik bir fonksiyondur. N değeri 4 katına (4N) çıktığında (4N)² = 16N² olur ve hesaplama maliyeti 16 katına fırlar.",
      explanationEn: "For quadratic complexity f(N) = N², quadrupling the context length yields (4N)² = 16N², multiplying computational demand sixteen-fold.",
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
    <section className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8" aria-labelledby="growth-lesson-title">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block mb-1">
            {isTr ? '15 KATMANLI PEDAGOJİK DERS & ÖĞRENCİ TUZAKLARI' : '15-LAYER PEDAGOGICAL LESSON & STUDENT TRAPS'}
          </span>
          <h2 id="growth-lesson-title" className="text-xl font-bold text-slate-100">
            {isTr
              ? 'Thomas 7.4: Bağıl Büyüme Oranları, Büyük-O ve Algoritmik Karmaşıklık'
              : 'Thomas 7.4: Relative Rates of Growth, Big-O & Algorithmic Complexity'}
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
                ? 'bg-rose-700 text-white shadow'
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
        <div className="space-y-6 text-sm text-slate-300 leading-relaxed">
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <h3 className="text-base font-bold text-indigo-300 mb-2">1. Sonsuza Giderken Bağıl Büyüme Oranlarının Tanımı</h3>
            <p>
              {isTr
                ? "Kalkülüste iki pozitif fonksiyonun sonsuza (x → ∞) giderken hangisinin daha baskın olduğunu anlamak için f(x) / g(x) limit oranı incelenir:"
                : "In calculus, the relative dominance of two positive functions as x → ∞ is determined by evaluating the limit ratio f(x) / g(x):"}
            </p>
            <div className="bg-slate-900/80 p-3 rounded-lg font-mono text-xs my-2 border border-slate-800 text-indigo-200">
              {"\\lim_{x \\to \\infty} \\frac{f(x)}{g(x)} = \\infty \\implies f \\text{ daha hızlı büyür (g = o(f))}"}
              <br />
              {"\\lim_{x \\to \\infty} \\frac{f(x)}{g(x)} = L \\in (0, \\infty) \\implies f \\text{ ve } g \\text{ aynı hızda büyür (f = O(g))}"}
              <br />
              {"\\lim_{x \\to \\infty} \\frac{f(x)}{g(x)} = 0 \\implies f \\text{ daha yavaş büyür (f = o(g))}"}
            </div>
          </div>

          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <h3 className="text-base font-bold text-indigo-300 mb-2">2. Üstel Fonksiyonların Polinomlara Karşı Mutlak Baskınlığı</h3>
            <p>
              {isTr
                ? "Derecesi ne kadar büyük olursa olsun (örneğin k = 1000), üstel fonksiyon eˣ herhangi bir polinomdan xᵏ daima daha hızlı büyür. Bu durum L'Hôpital kuralı k kez türetilerek kanıtlanır: payda k! sabitine inerken payda eˣ sonsuza uzanır."
                : "Regardless of polynomial degree (even k = 1000), exponential eˣ strictly dominates xᵏ as x → ∞. Applying L'Hôpital k times leaves eˣ in the numerator while denominator terminates at constant k!."}
            </p>
          </div>

          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <h3 className="text-base font-bold text-indigo-300 mb-2">3. Logaritmanın Büyüme Hiyerarşisindeki Yavaşlığı</h3>
            <p>
              {isTr
                ? "Doğal logaritma ln(x), x sonsuza giderken sınırsızdır (unbounded) ancak herhangi bir pozitif kuvvetten (x^{0.001} gibi) bile daha yavaş büyür: lim_{x→∞} ln(x) / xᵃ = 0 (a > 0)."
                : "Natural log ln(x) grows without bound, yet grows slower than any positive power xᵃ (even x^{0.001}): lim_{x→∞} ln(x) / xᵃ = 0 (a > 0)."}
            </p>
          </div>

          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <h3 className="text-base font-bold text-indigo-300 mb-2">4. Büyük-O ve Küçük-o Notasyonları</h3>
            <p>
              {isTr
                ? "f = O(g) ifadesi, yeterince büyük x değerleri için |f(x)| ≤ M |g(x)| olacak bir M > 0 sabitinin var olduğunu belirtir. f = o(g) ise f'in g karşısında ihmal edilebilir kaldığını (lim f/g = 0) ifade eder."
                : "f = O(g) signifies that |f(x)| ≤ M |g(x)| for some M > 0 for all sufficiently large x. f = o(g) denotes that f is asymptotically negligible compared to g (lim f/g = 0)."}
            </p>
          </div>

          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <h3 className="text-base font-bold text-indigo-300 mb-2">5. Yapay Zekâda Transformer Self-Attention Kuadratik Patlaması</h3>
            <p>
              {isTr
                ? "Modern büyük dil modellerinde (LLM) tam dikkat mekanizması dizi uzunluğunun karesiyle O(N²) büyür. Kalkülüsün bağıl büyüme teoremi uyarınca lim N²/N = ∞ olduğundan, 32k veya 128k gibi uzun bağlamlarda O(N²) bellek ihtiyacı donanım sınırlarını zorlar; bu nedenle FlashAttention ve doğrusal dikkat mimarileri geliştirilmiştir."
                : "Full Self-Attention in modern LLMs scales quadratically as O(N²). Because lim N²/N = ∞, long context windows (32k, 128k) trigger severe GPU memory bottlenecks, motivating FlashAttention and linear attention algorithms."}
            </p>
          </div>
        </div>
      )}

      {/* Tab 2: Traps */}
      {activeTab === 'traps' && (
        <div className="space-y-4">
          <div className="bg-rose-950/40 border border-rose-800/60 rounded-xl p-4">
            <h3 className="text-sm font-bold text-rose-300 mb-1 flex items-center gap-2">
              <span>⚠️ Tuzak 1:</span> {isTr ? 'Sabit Çarpanın Büyüme Hızını Değiştirdiğini Sanmak' : 'Assuming Constant Multipliers Alter Growth Rate'}
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              {isTr
                ? "5x³ fonksiyonu x³ fonksiyonundan 5 kat büyük değerler üretir, fakat ikisi de AYNI HIZDA büyür; çünkü lim_{x→∞} 5x³ / x³ = 5 sonlu ve pozitif bir L değeridir. Sabit katsayılar asimptotik büyüme hızını değiştirmez."
                : "5x³ produces values 5 times larger than x³, yet both grow at the EXACT SAME asymptotic rate because lim_{x→∞} 5x³ / x³ = 5 (a finite positive limit)."}
            </p>
          </div>

          <div className="bg-rose-950/40 border border-rose-800/60 rounded-xl p-4">
            <h3 className="text-sm font-bold text-rose-300 mb-1 flex items-center gap-2">
              <span>⚠️ Tuzak 2:</span> {isTr ? 'lim f/g = 1 Durumunun f - g = 0 Anlamına Geldiğini Sanmak' : 'Confusing lim f/g = 1 with lim (f - g) = 0'}
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              {isTr
                ? "f(x) = x + 100 ve g(x) = x fonksiyonları için lim (x+100)/x = 1'dir; ancak f(x) - g(x) = 100 kalır, sıfıra gitmez. İki fonksiyonun aynı oranda büyümesi aralarındaki mutlak farkın sıfırlandığı anlamına gelmez."
                : "For f(x) = x + 100 and g(x) = x, lim (x+100)/x = 1, yet f(x) - g(x) = 100 (not zero). Equal growth rate does not imply zero absolute difference."}
            </p>
          </div>

          <div className="bg-rose-950/40 border border-rose-800/60 rounded-xl p-4">
            <h3 className="text-sm font-bold text-rose-300 mb-1 flex items-center gap-2">
              <span>⚠️ Tuzak 3:</span> {isTr ? 'Logaritmanın Çok Yavaş Olduğu İçin Sınırlı Olduğunu Sanmak' : 'Assuming Logarithmic Slowness Means Boundedness'}
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              {isTr
                ? "ln(x) evrensel olarak herhangi bir xᵃ kuvvetinden daha yavaş büyür; fakat yatay asimptotu yoktur ve üstten sınırlı değildir: lim_{x→∞} ln(x) = ∞."
                : "ln(x) grows slower than any positive power xᵃ; however, it has no horizontal asymptote and is strictly unbounded: lim_{x→∞} ln(x) = ∞."}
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
        <span>{isTr ? 'Geliştirici:' : 'Developer:'} <strong className="text-slate-400">Kenan AY</strong> | Thomas’ Calculus 13e Bölüm 7.4 (s. 449–455)</span>
      </div>
    </section>
  );
}
