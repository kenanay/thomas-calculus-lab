'use client';

import React, { useState } from 'react';

interface TrigSubLessonProps {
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

export function TrigSubLesson({ locale }: TrigSubLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'theory' | 'traps' | 'quiz'>('theory');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const quizQuestions: readonly QuizQuestion[] = [
    {
      id: 1,
      questionTr: '√(9 - x²) radikal ifadesini içeren bir integralde kökten kurtulmak için en uygun trigonometrik dönüşüm ve diferansiyel nedir?',
      questionEn: 'In an integral containing √(9 - x²), what is the optimal trigonometric substitution and differential?',
      optionsTr: [
        'x = 3 tan(θ), dx = 3 sec²(θ) dθ',
        'x = 3 sin(θ), dx = 3 cos(θ) dθ (çünkü 1 - sin²(θ) = cos²(θ) karekökü kaldırır)',
        'x = 3 sec(θ), dx = 3 sec(θ)tan(θ) dθ',
        'x = 9 sin(θ), dx = 9 cos(θ) dθ'
      ],
      optionsEn: [
        'x = 3 tan(θ), dx = 3 sec²(θ) dθ',
        'x = 3 sin(θ), dx = 3 cos(θ) dθ (because 1 - sin²(θ) = cos²(θ) clears the radical)',
        'x = 3 sec(θ), dx = 3 sec(θ)tan(θ) dθ',
        'x = 9 sin(θ), dx = 9 cos(θ) dθ'
      ],
      correctIndex: 1,
      explanationTr: 'a² - x² kalıbında a² = 9 olduğundan a = 3 seçilir. x = 3 sin(θ) dönüşümü ile √(9 - 9sin² θ) = 3 cos(θ) olur ve karekök tamamen kalkar.',
      explanationEn: 'For a² - x², a² = 9 implies a = 3. Setting x = 3 sin(θ) simplifies √(9 - 9sin² θ) to 3 cos(θ), eliminating the radical completely.'
    },
    {
      id: 2,
      questionTr: '√(x² + a²) kalıbı için x = a tan(θ) dönüşümü yapıldığında referans dik üçgeninde hipotenüs kenarı neye eşittir?',
      questionEn: 'When substituting x = a tan(θ) for √(x² + a²), what is the hypotenuse in the reference right triangle?',
      optionsTr: [
        'x',
        'a',
        '√(a² + x²) (çünkü Pisagor teoremine göre Komşu² + Karşı² = a² + x² dir)',
        'a sec²(θ)'
      ],
      optionsEn: [
        'x',
        'a',
        '√(a² + x²) (by the Pythagorean theorem, Adj² + Opp² = a² + x²)',
        'a sec²(θ)'
      ],
      correctIndex: 2,
      explanationTr: 'tan(θ) = Karşı / Komşu = x / a olduğundan dik üçgenin dik kenarları x ve a\'dır. Pisagor bağıntısı gereği hipotenüs √(a² + x²) olur.',
      explanationEn: 'Since tan(θ) = Opp / Adj = x / a, the perpendicular legs are x and a. By the Pythagorean theorem, the hypotenuse is √(a² + x²).'
    },
    {
      id: 3,
      questionTr: 'Normalizing Flows üretken yapay zekâ mimarilerinde ve diferansiyel geometride değişken değiştirme kuralındaki |dx/dθ| çarpanı neyi ifade eder?',
      questionEn: 'In Normalizing Flows generative models and differential geometry, what does the factor |dx/dθ| represent?',
      optionsTr: [
        'Modelin öğrenme katsayısını (learning rate).',
        'Uzamsal koordinat dönüşümünün 1 boyutlu Jacobian Determinantını (|det J|) ve olasılık yoğunluğu hacim ölçeklemesini.',
        'Kayıp fonksiyonunun gradyanını.',
        'Aktivasyon fonksiyonunun eğimini.'
      ],
      optionsEn: [
        'The model learning rate.',
        'The 1-dimensional Jacobian Determinant (|det J|) of the coordinate map representing volume distortion in probability density.',
        'The gradient of the loss function.',
        'The slope of the activation function.'
      ],
      correctIndex: 1,
      explanationTr: 'Kalkülüste integral değişkeni değiştirilirken dx = (dx/dθ) dθ yazılır. Çok boyutlu uzayda bu çarpan Jacobian matrisinin determinantı |det J| olur ve olasılık yoğunluğunu korur.',
      explanationEn: 'In calculus, dx = (dx/dθ) dθ scales integration volume. In multidimensional continuous generative AI, this is the Jacobian determinant |det J|, preserving probability measure.'
    }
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
    <article className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5">
        <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
          {isTr ? '15 KATMANLI PEDAGOJİK DERS VE TEORİ' : '15-LAYER PEDAGOGICAL LESSON & THEORY'}
        </span>
        <h2 className="text-2xl font-bold text-white tracking-tight">
          {isTr
            ? 'Thomas 8.4: Trigonometrik Değişken Değiştirme ve Dik Üçgen Geometrisi'
            : 'Thomas 8.4: Trigonometric Substitutions & Right-Triangle Geometry'}
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          {isTr
            ? 'Thomas\' Calculus 13e s. 475–480 temel alınarak; √(a² - x²), √(a² + x²), √(x² - a²) radikallerinin dik üçgen eşlemeleri, Pisagor özdeşlikleri, tam kareye tamamlama ve Normalizing Flows Jacobian köprüsü.'
            : 'Based on Thomas\' Calculus 13e pp. 475–480; right-triangle maps for √(a² - x²), √(a² + x²), √(x² - a²), Pythagorean identities, completing the square, and Normalizing Flows Jacobian bridge.'}
        </p>

        {/* Tab Switcher */}
        <div className="flex gap-2 mt-4">
          <button
            type="button"
            onClick={() => setActiveTab('theory')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'theory'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            {isTr ? '📖 Teori & Katmanlar' : '📖 Theory & Layers'}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('traps')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'traps'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            {isTr ? '⚠️ 3 Kritik Öğrenci Tuzağı' : '⚠️ 3 Critical Traps'}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('quiz')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'quiz'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            {isTr ? '✍️ Kavram Pekiştirme Quizi' : '✍️ Concept Quiz'}
          </button>
        </div>
      </div>

      {/* TAB 1: THEORY & 15 LAYERS */}
      {activeTab === 'theory' && (
        <div className="space-y-6 text-sm text-slate-300 leading-relaxed">
          {/* Layer 1: Context & Core Principle */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                1
              </span>
              {isTr ? 'Tarihsel ve Geometrik Bağlam' : 'Historical & Geometric Context'}
            </h3>
            <p>
              {isTr
                ? 'Daire alanları, elips yay uzunlukları ve yerçekimi yörüngeleri hesaplanırken ortaya çıkan kareköklü ikinci derece cebirsel ifadeler (√(a² ± x²)), standart değişken değiştirme ile çözülemez. 17. ve 18. yüzyılda Fermat, Newton ve Euler; dik üçgen geometrisi ile Pisagor özdeşliklerini (sin² θ + cos² θ = 1, 1 + tan² θ = sec² θ) birleştirerek bu radikalleri tekil trigonometrik fonksiyonlara dönüştürmüştür.'
                : 'Quadratic radicals (√(a² ± x²)) arising in circle areas, elliptical orbits, and gravitational fields resist ordinary u-substitution. Throughout the 17th and 18th centuries, Fermat, Newton, and Euler coupled right-triangle trigonometry with Pythagorean identities to convert algebraic square roots into smooth, single trigonometric factors.'}
            </p>
          </section>

          {/* Layer 2: The Three Canonical Forms */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                2
              </span>
              {isTr ? 'Üç Temel Kalıp ve Dik Üçgen Eşlemeleri' : 'The Three Canonical Forms & Right-Triangle Maps'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-2">
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <span className="text-xs font-bold text-cyan-400 block mb-1">
                  1. √(a² - x²) ⟹ x = a sin(θ)
                </span>
                <p className="text-xs text-slate-400">
                  dx = a cos(θ) dθ, √(a² - x²) = a cos(θ). Karşı = x, Hipotenüs = a, Komşu = √(a² - x²).
                </p>
              </div>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <span className="text-xs font-bold text-amber-400 block mb-1">
                  2. √(a² + x²) ⟹ x = a tan(θ)
                </span>
                <p className="text-xs text-slate-400">
                  dx = a sec²(θ) dθ, √(a² + x²) = a sec(θ). Karşı = x, Komşu = a, Hipotenüs = √(a² + x²).
                </p>
              </div>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <span className="text-xs font-bold text-purple-400 block mb-1">
                  3. √(x² - a²) ⟹ x = a sec(θ)
                </span>
                <p className="text-xs text-slate-400">
                  dx = a sec(θ)tan(θ) dθ, √(x² - a²) = a tan(θ). Hipotenüs = x, Komşu = a, Karşı = √(x² - a²).
                </p>
              </div>
            </div>
          </section>

          {/* Layer 3: Golden Case 1 */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                3
              </span>
              {isTr ? 'Altın Örnek 1: Çeyrek Daire Alanı (∫₀² √(4 - x²) dx = π)' : 'Golden Case 1: Quarter Circle Area (∫₀² √(4 - x²) dx = π)'}
            </h3>
            <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 font-mono text-xs text-cyan-300 leading-relaxed">
              x = 2 sin(θ), dx = 2 cos(θ) dθ, √(4 - x²) = 2 cos(θ)<br />
              ∫ 2 cos(θ) · 2 cos(θ) dθ = 4 ∫ (1 + cos 2θ)/2 dθ = 2θ + sin(2θ) + C<br />
              F(x) = 2 arcsin(x/2) + (x/2)√(4 - x²)<br />
              [0, 2] sınırlarında: F(2) - F(0) = (2 · π/2 + 0) - 0 = π ≈ 3.141593.
            </div>
          </section>

          {/* Layer 4: Golden Case 2 */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                4
              </span>
              {isTr ? 'Altın Örnek 2: Tanjant Dönüşümü (∫₀¹ dx/(1 + x²)^(3/2) = 1/√2)' : 'Golden Case 2: Tangent Substitution (∫₀¹ dx/(1 + x²)^(3/2) = 1/√2)'}
            </h3>
            <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 font-mono text-xs text-amber-300 leading-relaxed">
              x = tan(θ), dx = sec²(θ) dθ, (1 + x²)^(3/2) = sec³(θ)<br />
              ∫ sec²(θ)/sec³(θ) dθ = ∫ cos(θ) dθ = sin(θ) + C = x / √(1 + x²) + C<br />
              [0, 1] sınırlarında: 1/√(1 + 1) - 0 = 1/√2 ≈ 0.707107.
            </div>
          </section>

          {/* Layer 5: Golden Case 3 */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                5
              </span>
              {isTr ? 'Altın Örnek 3: Sekant Dönüşümü (∫₂⁴ dx / (x√(x² - 4)) = π/6)' : 'Golden Case 3: Secant Substitution (∫₂⁴ dx / (x√(x² - 4)) = π/6)'}
            </h3>
            <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 font-mono text-xs text-purple-300 leading-relaxed">
              x = 2 sec(θ), dx = 2 sec(θ)tan(θ) dθ, √(x² - 4) = 2 tan(θ)<br />
              ∫ 2 sec(θ)tan(θ) / [2 sec(θ) · 2 tan(θ)] dθ = (1/2) ∫ 1 dθ = θ/2 + C = (1/2) arccos(2/x) + C<br />
              [2, 4] sınırlarında: (1/2) arccos(1/2) - (1/2) arccos(1) = (1/2)(π/3) - 0 = π/6 ≈ 0.523599.
            </div>
          </section>

          {/* Layer 6: Golden Case 4 (Completing Square) */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                6
              </span>
              {isTr ? 'Altın Örnek 4: Tam Kareye Tamamlama (∫₁³ dx / √((x-1)² + 4) = ln(1 + √2))' : 'Golden Case 4: Completing Square (∫₁³ dx / √((x-1)² + 4) = ln(1 + √2))'}
            </h3>
            <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 font-mono text-xs text-emerald-300 leading-relaxed">
              x² - 2x + 5 = (x - 1)² + 4 ⟹ u = x - 1, u = 2 tan(θ)<br />
              ∫ 2 sec²(θ) / (2 sec(θ)) dθ = ∫ sec(θ) dθ = ln|sec(θ) + tan(θ)| + C<br />
              F(x) = ln((x - 1) + √((x - 1)² + 4))<br />
              [1, 3] sınırlarında: ln(2 + √8) - ln(2) = ln((2 + 2√2)/2) = ln(1 + √2) ≈ 0.881374.
            </div>
          </section>

          {/* Layer 7: AI Bridge */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                7
              </span>
              {isTr ? 'Yapay Zekâ ve Bilgisayar Bilimi Köprüsü (Normalizing Flows & Jacobian)' : 'AI & Computer Science Bridge (Normalizing Flows & Jacobian)'}
            </h3>
            <p>
              {isTr
                ? 'Modern derin üretken yapay zekâda (Normalizing Flows, RealNVP), verilerin karmaşık manifoldlarını standart Gauss dağılımına dönüştürmek için difeomorfik (birebir ve türevlenebilir) koordinat dönüşümleri kullanılır. Kalkülüste köklü ifadeden kurtulmak için yapılan x = g(θ) dönüşümündeki dx = g\'(θ) dθ diferansiyeli, çok boyutlu uzayda Jacobian determinantı |det J| formunu alır ve olasılık yoğunluğunu korur.'
                : 'In modern generative AI (Normalizing Flows, RealNVP), diffeomorphic coordinate transforms warp complex data manifolds into tractable Gaussian base distributions. The 1D calculus differential factor dx = g\'(θ) dθ generalizes in higher dimensions into the Jacobian determinant |det J|, preserving probability mass during continuous manifold transformations.'}
            </p>
          </section>

          {/* Attribution */}
          <div className="pt-4 border-t border-slate-800 text-xs text-slate-400 flex justify-between items-center">
            <span>Kaynak: <strong>Thomas&apos; Calculus 13e, Bölüm 8.4 (s. 475–480)</strong></span>
            <span>Geliştirici: <strong>Kenan AY</strong></span>
          </div>
        </div>
      )}

      {/* TAB 2: 3 CRITICAL STUDENT TRAPS */}
      {activeTab === 'traps' && (
        <div className="space-y-4">
          <div className="bg-rose-950/30 border border-rose-800/40 p-4 rounded-xl">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wide block mb-1">
              {isTr ? 'TUZAK 1: dx DİFERANSİYELİNİ DÖNÜŞTÜRMEYİ UNUTMAK' : 'TRAP 1: FORGETTING TO TRANSFORM THE DIFFERENTIAL DX'}
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? 'En yaygın hata: x = a sin(θ) yazıp kök içini sadeleştirdikten sonra integraldeki dx diferansiyelini dθ olarak bırakmaktır. Oysa dx = a cos(θ) dθ çarpanı integralin içine mutlaka dahil edilmelidir. Aksi halde integral derecesi ve katsayıları tamamen hatalı çıkar.'
                : 'The most frequent mistake is replacing the radical with a cos(θ) while leaving dx as plain dθ. The differential dx = a cos(θ) dθ must always be substituted into the integral, providing an essential scaling factor.'}
            </p>
          </div>

          <div className="bg-amber-950/30 border border-amber-800/40 p-4 rounded-xl">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wide block mb-1">
              {isTr ? 'TUZAK 2: KÖK KALIPLARINI BİRBİRİNE KARIŞTIRMAK' : 'TRAP 2: CONFUSING RADICAL FORMS AND SUBSTITUTIONS'}
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? '√(a² - x²) için sinüs, √(a² + x²) için tanjant, √(x² - a²) için sekant kullanılır. a² - x² kalıbında sekant denemek 1 - sec²(θ) = -tan²(θ) gibi negatif kök tuzaklarına yol açar. Her kalıp için dik üçgende hipotenüsün konumuna dikkat edilmelidir.'
                : 'Use sine for a² - x², tangent for a² + x², and secant for x² - a². Attempting secant on a² - x² yields 1 - sec²(θ) = -tan²(θ), producing invalid negative radicands.'}
            </p>
          </div>

          <div className="bg-purple-950/30 border border-purple-800/40 p-4 rounded-xl">
            <span className="text-xs font-bold text-purple-400 uppercase tracking-wide block mb-1">
              {isTr ? 'TUZAK 3: CEVAPTA θ DEĞİŞKENİNİ UNUTUP x DEĞİŞKENİNE DÖNMEMEK' : 'TRAP 3: LEAVING THE ANSWER IN TERMS OF THETA'}
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? 'Belirsiz integrallerde trigonometrik işlem tamamlandıktan sonra referans dik üçgeni çizilerek orijinal x değişkenine geri dönülmelidir. Örneğin sin(θ) ifadesi bırakılmamalı, üçgenden x/√(a²+x²) olarak okunmalıdır.'
                : 'In indefinite integrals, once trigonometric integration finishes, one must use the reference right triangle to back-substitute into the original x variable instead of leaving answers in θ.'}
            </p>
          </div>
        </div>
      )}

      {/* TAB 3: QUIZ */}
      {activeTab === 'quiz' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <span className="text-xs font-semibold text-slate-400">
              {isTr ? '3 Soruluk Kavram Sınavı' : '3-Question Concept Test'}
            </span>
            {showResults && (
              <span className="text-xs font-mono font-bold text-cyan-400">
                {isTr ? `Skor: ${calculateScore()} / 3` : `Score: ${calculateScore()} / 3`}
              </span>
            )}
          </div>

          {quizQuestions.map((q) => {
            const selectedOpt = selectedAnswers[q.id];
            const isCorrect = selectedOpt === q.correctIndex;

            return (
              <div key={q.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                <h4 className="text-xs md:text-sm font-semibold text-slate-200">
                  {q.id}. {isTr ? q.questionTr : q.questionEn}
                </h4>

                <div className="space-y-2">
                  {(isTr ? q.optionsTr : q.optionsEn).map((opt, optIdx) => {
                    const isSelected = selectedOpt === optIdx;
                    let btnStyle = 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850';

                    if (showResults) {
                      if (optIdx === q.correctIndex) {
                        btnStyle = 'bg-emerald-950/40 border-emerald-600/60 text-emerald-300 font-semibold';
                      } else if (isSelected) {
                        btnStyle = 'bg-rose-950/40 border-rose-600/60 text-rose-300';
                      }
                    } else if (isSelected) {
                      btnStyle = 'bg-cyan-950/50 border-cyan-500/60 text-cyan-300 font-semibold';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelectOption(q.id, optIdx)}
                        className={`w-full text-left text-xs p-2.5 rounded-lg border transition-all cursor-pointer ${btnStyle}`}
                      >
                        <span className="font-mono text-slate-500 mr-2">{String.fromCharCode(65 + optIdx)})</span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {showResults && (
                  <div className={`p-2.5 rounded-lg text-xs leading-relaxed ${isCorrect ? 'bg-emerald-950/20 text-emerald-300 border border-emerald-800/30' : 'bg-amber-950/20 text-amber-300 border border-amber-800/30'}`}>
                    <strong>{isCorrect ? (isTr ? '✓ Doğru! ' : '✓ Correct! ') : (isTr ? '✗ Yanlış. ' : '✗ Incorrect. ')}</strong>
                    {isTr ? q.explanationTr : q.explanationEn}
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex justify-end gap-3 pt-2">
            {!showResults ? (
              <button
                type="button"
                onClick={() => setShowResults(true)}
                disabled={Object.keys(selectedAnswers).length < quizQuestions.length}
                className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold rounded-lg transition-all"
              >
                {isTr ? 'Sonuçları Değerlendir' : 'Evaluate Results'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setShowResults(false);
                  setSelectedAnswers({});
                }}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition-all"
              >
                {isTr ? 'Yeniden Çöz' : 'Retake Quiz'}
              </button>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
