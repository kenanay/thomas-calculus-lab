'use client';

import React, { useState } from 'react';

interface MomentsLessonProps {
  readonly locale: 'tr' | 'en';
}

export function MomentsLesson({ locale }: MomentsLessonProps) {
  const isTr = locale === 'tr';

  const [activeTab, setActiveTab] = useState<'theory' | 'traps' | 'quiz'>('theory');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const quizQuestions = [
    {
      id: 1,
      questionTr: 'Dikey bir şeridin x-eksenine göre momenti dM_x hesaplanırken neden ½ [f(x)² - g(x)²] dx terimi ortaya çıkar?',
      questionEn: 'Why does the factor ½ [f(x)² - g(x)²] dx emerge when computing the moment dM_x about the x-axis for a vertical strip?',
      optionsTr: [
        'Şeritler daima üçgen olduğu için.',
        'Dikey şeridin ağırlık merkezi ortalama yükseklik olan (f(x) + g(x))/2 noktasındadır; alan elemanı (f(x) - g(x)) dx ile çarpılınca kareler farkı oluşur.',
        'İki eksen olduğu için ikiye bölünür.',
        'Sadece bir integrasyon sabitidir.',
      ],
      optionsEn: [
        'Because strips are always triangular.',
        'The vertical strip\'s centroid lies at its average height (f(x) + g(x))/2; multiplying by area (f(x) - g(x)) dx yields half the difference of squares.',
        'Divided by two because there are two coordinate axes.',
        'It is merely an integration constant.',
      ],
      correctIndex: 1,
      explanationTr: 'Dikey bir şeritte kütle tek bir noktada değildir. Şeridin x-eksenine olan etkin kol mesafesi, şeridin orta noktası olan ỹ = (f(x) + g(x))/2 dir. dM_x = ỹ dA = [(f + g)/2] · (f - g) dx = ½ (f² - g²) dx olur.',
      explanationEn: 'In a vertical strip, mass is distributed. The effective lever arm to the x-axis is the strip midpoint ỹ = (f(x) + g(x))/2. dM_x = ỹ dA = [(f + g)/2] · (f - g) dx = ½ (f² - g²) dx.',
    },
    {
      id: 2,
      questionTr: 'Simetrik parabolik levha y = 4 - x² [-2, 2] için ağırlık merkezinin x-koordinatı (x̄) neden sıfırdır?',
      questionEn: 'Why is the x-coordinate of the centroid (x̄) exactly zero for the symmetric parabolic lamina y = 4 - x² on [-2, 2]?',
      optionsTr: [
        'Parabol x-eksenini kesmediği için.',
        'y-ekseni simetri eksenidir; f(x) çift fonksiyon olduğundan x · f(x) tek fonksiyondur ve simetrik aralıktaki integrali My = 0 verir.',
        'Alanı sıfır olduğu için.',
        'Ağırlık merkezi daima orijinde olmak zorunda olduğu için.',
      ],
      optionsEn: [
        'Because the parabola does not cross the x-axis.',
        'The y-axis is an axis of symmetry; since f(x) is even, x · f(x) is odd, making the integral My over [-2, 2] identically zero.',
        'Because its area is zero.',
        'Because centroids must always be located at the origin.',
      ],
      correctIndex: 1,
      explanationTr: 'Kalkülüsün Simetri İlkesi uyarınca, bir düzlemsel bölgenin simetri ekseni varsa ağırlık merkezi kesinlikle bu eksen üzerindedir. y-ekseni (x = 0) simetri ekseni olduğundan x̄ = 0 olmak zorundadır.',
      explanationEn: 'By the Symmetry Principle, if a region has a line of symmetry, its centroid must lie on that line. Since the y-axis (x = 0) is an axis of symmetry, x̄ = 0 identically.',
    },
    {
      id: 3,
      questionTr: 'Pappus Hacim Teoremi dönel cisimlerin hacmini nasıl hesaplar?',
      questionEn: 'How does the Theorem of Pappus compute the volume of a solid of revolution?',
      optionsTr: [
        'V = Alan × Taban Çevresi',
        'V = 2π · r̄ · A (Levhanın alanı ile ağırlık merkezinin kat ettiği dairesel yolun çarpımı)',
        'V = 4/3 π r³ formülünü her cisme uygular',
        'V = 2π · Alan²',
      ],
      optionsEn: [
        'V = Area × Base Perimeter',
        'V = 2π · r̄ · A (The product of the planar area and the circular distance traveled by its centroid)',
        'Applies V = 4/3 π r³ to any arbitrary geometry',
        'V = 2π · Area²',
      ],
      correctIndex: 1,
      explanationTr: 'Pappus Teoremi, dönel cismin hacminin V = 2π r̄ A olduğunu belirtir; burada r̄ ağırlık merkezinin dönme eksenine olan mesafesidir. x-ekseni etrafında dönmede V = 2π ȳ A olur.',
      explanationEn: 'The Theorem of Pappus states that revolving a planar lamina of area A about an external line produces volume V = 2π r̄ A, where r̄ is the distance from the centroid to the revolution axis.',
    },
  ];

  const handleSelectOption = (questionId: number, optionIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const score = quizQuestions.reduce((acc, q) => {
    return selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  return (
    <article className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8">
      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-800 pb-3 mb-6 gap-3">
        <button
          type="button"
          onClick={() => setActiveTab('theory')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            activeTab === 'theory'
              ? 'bg-emerald-600 text-white shadow'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          {isTr ? '📖 15 Katmanlı Teori & İspat' : '📖 15-Layer Theory & Proof'}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('traps')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            activeTab === 'traps'
              ? 'bg-amber-600 text-white shadow'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          {isTr ? '⚠️ 3 Kritik Öğrenci Tuzağı' : '⚠️ 3 Critical Traps'}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('quiz')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            activeTab === 'quiz'
              ? 'bg-cyan-600 text-white shadow'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          {isTr ? '🎯 Kavrama Quizi' : '🎯 Mastery Quiz'}
        </button>
      </div>

      {/* Tab 1: Theory */}
      {activeTab === 'theory' && (
        <div className="prose prose-invert max-w-none text-xs text-slate-300 space-y-4">
          <h3 className="text-base font-bold text-slate-100 border-b border-slate-800 pb-2">
            {isTr
              ? 'Thomas 6.6: Momentler, Ağırlık Merkezleri & Pappus Teoremi'
              : 'Thomas 6.6: Moments, Centers of Mass & Pappus Theorem'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
              <h4 className="font-semibold text-emerald-400 mb-2">
                {isTr ? '1. Doğrusal Kütle Sistemi & 1B Çubuk' : '1. Linear Mass System & 1D Rod'}
              </h4>
              <p className="leading-relaxed">
                {isTr
                  ? 'Arşimet’in kaldıraç yasasında bir destek noktası etrafındaki denge torku M = m · x ile verilir. Sürekli yoğunluklu δ(x) çubukta toplam kütle M = ∫ δ(x) dx ve orijin momenti M₀ = ∫ x δ(x) dx olur. Denge noktası x̄ = M₀ / M ağırlık merkezidir.'
                  : 'In Archimedes\' lever law, static equilibrium around a fulcrum requires zero net torque M = m · x. For a continuous rod with density δ(x), total mass is M = ∫ δ(x) dx and moment about origin is M₀ = ∫ x δ(x) dx. The balance point is x̄ = M₀ / M.'}
              </p>
            </div>

            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
              <h4 className="font-semibold text-emerald-400 mb-2">
                {isTr ? '2. Düzlemsel Levha (Homojen Lamina)' : '2. Planar Lamina Centroid'}
              </h4>
              <p className="leading-relaxed">
                {isTr
                  ? 'y = f(x) ve y = g(x) arasındaki levhada dikey şeridin alanı dA = (f - g) dx, orta noktası ỹ = (f + g)/2 dir. y-eksenine göre moment My = ∫ x (f - g) dx ve x-eksenine göre moment Mx = ½ ∫ (f² - g²) dx olur. Kütle merkezi (x̄, ȳ) = (My/A, Mx/A) dir.'
                  : 'Between y = f(x) and y = g(x), a vertical strip has area dA = (f - g) dx and midpoint ỹ = (f + g)/2. Moment about y-axis is My = ∫ x (f - g) dx and moment about x-axis is Mx = ½ ∫ (f² - g²) dx. Centroid is (x̄, ȳ) = (My/A, Mx/A).'}
              </p>
            </div>
          </div>

          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
            <h4 className="font-semibold text-cyan-400 mb-2">
              {isTr ? '3. Pappus Dönel Cisim Teoremi (Theorem of Pappus)' : '3. Theorem of Pappus for Volumes'}
            </h4>
            <p className="leading-relaxed mb-2">
              {isTr
                ? 'Düzlemdeki bir bölge kendisini kesmeyen bir doğru etrafında döndürüldüğünde oluşan dönel cismin hacmi: V = 2π r̄ A dır. Burada A bölgenin alanı, r̄ ise bölgenin kütle merkezinin dönme eksenine olan mesafesidir. Bu teorem karmaşık dönel integralleri basit geometri çarpımına indirger.'
                : 'When a planar region revolves about an axis in its plane that does not cut through its interior, the resulting volume of revolution is V = 2π r̄ A, where A is the lamina area and r̄ is the distance from the centroid to the rotation axis.'}
            </p>
            <div className="font-mono text-emerald-300 text-[11px] bg-slate-900 p-2 rounded">
              {isTr
                ? 'Altın Durum Kanıtı: y = 4 - x² [-2, 2] x-ekseni etrafında döndürüldüğünde V = 2π (8/5) (32/3) = 512π/15 ≈ 107.2330. Disk yöntemi V = π ∫ (4-x²)² dx ile birebir özdeştir.'
                : 'Golden Case Proof: y = 4 - x^2 [-2, 2] revolved about x-axis yields V = 2π (8/5) (32/3) = 512π/15 ≈ 107.2330, matching disk integration V = π ∫ (4 - x^2)^2 dx.'}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Traps */}
      {activeTab === 'traps' && (
        <div className="space-y-4 text-xs">
          <div className="bg-amber-950/40 border border-amber-900/80 rounded-lg p-4 text-amber-200">
            <h4 className="font-bold text-amber-300 mb-1">
              {isTr
                ? '⚠️ TUZAK 1: Moment İsimlerini Eksenlerle Ters Anlamak (Mx vs My)'
                : '⚠️ TRAP 1: Inverting Moment Axis Notation (Mx vs My)'}
            </h4>
            <p className="text-slate-300 leading-relaxed">
              {isTr
                ? 'Mx, x-koordinatı momenti DEĞİLDİR; x-ekseni etrafındaki torktur! Bir noktanın x-eksenine olan mesafesi y olduğundan Mx daima y mesafesiyle orantılıdır (Mx = ½ ∫ (f² - g²) dx ve ȳ = Mx/A). Benzer şekilde My, y-eksenine olan x kol mesafesiyle ilişkilidir (x̄ = My/A).'
                : 'Mx is NOT the moment of the x-coordinate; it is the moment ABOUT the x-axis! Because the lever arm to the x-axis is vertical distance y, Mx integrates with respect to y (Mx = ½ ∫ (f² - g²) dx and ȳ = Mx/A). Similarly, My measures torque about the y-axis (x̄ = My/A).'}
            </p>
          </div>

          <div className="bg-amber-950/40 border border-amber-900/80 rounded-lg p-4 text-amber-200">
            <h4 className="font-bold text-amber-300 mb-1">
              {isTr
                ? '⚠️ TUZAK 2: Şerit Kütle Merkezini Unutup Mx = ∫ y dx Yazmak'
                : '⚠️ TRAP 2: Forgetting the Strip Midpoint in Vertical Slicing'}
            </h4>
            <p className="text-slate-300 leading-relaxed">
              {isTr
                ? 'Dikey bir şerit tabandan tepeye kadar uzanır. Şeridin tamamı üst sınır yüksekliğinde değildir! Şeridin kütle merkezi tam ortada (f(x) + g(x))/2 noktasında olduğundan, dMx = ỹ dA = [(f+g)/2] · (f - g) dx = ½ (f² - g²) dx olmak zorundadır. ½ katsayısını unutmak momenti tam 2 kat fazla çıkarır.'
                : 'A vertical strip spans from bottom to top. The entire strip is not located at the top curve! The strip\'s centroid sits at midpoint ỹ = (f(x) + g(x))/2, meaning dMx = ỹ dA = [(f+g)/2] · (f - g) dx = ½ (f² - g²) dx. Omitting the ½ factor doubles the calculated moment.'}
            </p>
          </div>

          <div className="bg-amber-950/40 border border-amber-900/80 rounded-lg p-4 text-amber-200">
            <h4 className="font-bold text-amber-300 mb-1">
              {isTr
                ? '⚠️ TUZAK 3: Kütle Merkezinin Cisim Dışında Çıkmasını Hata Sanmak'
                : '⚠️ TRAP 3: Assuming the Centroid Must Fall Inside the Physical Material'}
            </h4>
            <p className="text-slate-300 leading-relaxed">
              {isTr
                ? 'Hilal biçimli levhalarda, U profillerinde veya simit (torus) cisimlerinde kütle merkezi cismin etli kısmının tamamen dışında, boşlukta kalabilir. Bir halka veya at nalı parmağın ucunda boşluktaki kütle merkezinden dengelenebilir. Geometri dışına düşen merkez matematiksel bir hata değildir.'
                : 'In crescent shapes, U-channels, or toruses (donuts), the centroid frequently lies in empty space entirely outside the material boundary. A horseshoe can be dynamically balanced on a point located in the air between its prongs. A centroid outside the domain is mathematically correct.'}
            </p>
          </div>
        </div>
      )}

      {/* Tab 3: Quiz */}
      {activeTab === 'quiz' && (
        <div className="space-y-6 text-xs">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <span className="font-bold text-slate-200">
              {isTr ? 'Thomas 6.6 Momentler ve Kütle Merkezleri Değerlendirmesi' : 'Thomas 6.6 Moments & Centroid Assessment'}
            </span>
            <span className="text-cyan-400 font-mono">
              {Object.keys(selectedAnswers).length} / {quizQuestions.length} {isTr ? 'Yanıtlandı' : 'Answered'}
            </span>
          </div>

          {quizQuestions.map((q) => {
            const isAnswered = selectedAnswers[q.id] !== undefined;
            const chosen = selectedAnswers[q.id];
            const isCorrect = chosen === q.correctIndex;

            return (
              <div key={q.id} className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-3">
                <div className="font-semibold text-slate-200 text-sm">
                  {q.id}. {isTr ? q.questionTr : q.questionEn}
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {(isTr ? q.optionsTr : q.optionsEn).map((opt, oIdx) => {
                    const isSelected = chosen === oIdx;
                    return (
                      <button
                        type="button"
                        key={oIdx}
                        onClick={() => handleSelectOption(q.id, oIdx)}
                        className={`p-2.5 rounded-lg text-left text-xs transition-all border ${
                          isSelected
                            ? 'bg-cyan-950/70 border-cyan-500 text-cyan-200'
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {showResults && isAnswered && (
                  <div
                    className={`p-3 rounded-lg text-xs ${
                      isCorrect ? 'bg-emerald-950/50 border border-emerald-800 text-emerald-200' : 'bg-rose-950/50 border border-rose-800 text-rose-200'
                    }`}
                  >
                    <div className="font-bold mb-1">
                      {isCorrect ? (isTr ? '✓ Doğru!' : '✓ Correct!') : (isTr ? '✗ Yanlış' : '✗ Incorrect')}
                    </div>
                    <div>
                      <strong>{isTr ? 'Açıklama:' : 'Explanation:'}</strong>{' '}
                      {isTr ? q.explanationTr : q.explanationEn}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex justify-between items-center pt-2">
            <button
              type="button"
              onClick={() => setShowResults(true)}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-xs transition-colors"
            >
              {isTr ? 'Testi Tamamla ve Puanla' : 'Submit and Score Quiz'}
            </button>

            {showResults && (
              <div className="font-mono text-sm text-cyan-300 font-bold">
                {isTr ? 'Skorunuz:' : 'Your Score:'} {score} / {quizQuestions.length} (
                {Math.round((score / quizQuestions.length) * 100)}%)
              </div>
            )}
          </div>
        </div>
      )}

      <div className="mt-6 pt-4 border-t border-slate-800 flex justify-between text-[11px] text-slate-400 font-mono">
        <span>{isTr ? 'Müfredat: Thomas\' Calculus 13e Bölüm 6.6' : 'Curriculum: Thomas\' Calculus 13e Chapter 6.6'}</span>
        <span>{isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}</span>
      </div>
    </article>
  );
}
