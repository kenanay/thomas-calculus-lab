'use client';

import React, { useState } from 'react';

interface SurfaceAreaLessonProps {
  readonly locale: 'tr' | 'en';
}

export function SurfaceAreaLesson({ locale }: SurfaceAreaLessonProps) {
  const isTr = locale === 'tr';

  const [activeTab, setActiveTab] = useState<'theory' | 'traps' | 'quiz'>('theory');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const quizQuestions = [
    {
      id: 1,
      questionTr: 'y = f(x) eğrisi x-ekseni etrafında döndürüldüğünde diferansiyel yüzey alanı elemanı (dS) hangisidir?',
      questionEn: 'When revolving y = f(x) about the x-axis, what is the differential surface area element (dS)?',
      optionsTr: [
        'dS = 2π f(x) dx',
        'dS = 2π f(x) √(1 + [f\'(x)]²) dx',
        'dS = π [f(x)]² dx',
        'dS = 2π x √(1 + [f\'(x)]²) dx',
      ],
      optionsEn: [
        'dS = 2π f(x) dx',
        'dS = 2π f(x) √(1 + [f\'(x)]²) dx',
        'dS = π [f(x)]² dx',
        'dS = 2π x √(1 + [f\'(x)]²) dx',
      ],
      correctIndex: 1,
      explanationTr: 'x-eksenine olan dik uzaklık r = y = f(x) dir. Diferansiyel yay elemanı dL = √(1 + [f\'(x)]²) dx olduğundan dS = 2π r dL = 2π f(x) √(1 + [f\'(x)]²) dx olur.',
      explanationEn: 'The perpendicular distance to the x-axis is r = y = f(x). Since slant element dL = √(1 + [f\'(x)]²) dx, dS = 2π r dL = 2π f(x) √(1 + [f\'(x)]²) dx.',
    },
    {
      id: 2,
      questionTr: 'y = f(x) eğrisi y-ekseni etrafında döndürülürken x değişkenine göre integral alınırsa yarıçap r(x) ne olur?',
      questionEn: 'When revolving y = f(x) about the y-axis while integrating with respect to x, what is the radius r(x)?',
      optionsTr: [
        'r = f(x)',
        'r = x',
        'r = √(1 + [f\'(x)]²)',
        'r = [f(x)]²',
      ],
      optionsEn: [
        'r = f(x)',
        'r = x',
        'r = √(1 + [f\'(x)]²)',
        'r = [f(x)]²',
      ],
      correctIndex: 1,
      explanationTr: 'Dönme eksenine olan dik mesafe daima yarıçaptır. Nokta (x, f(x)) olduğunda, y-eksenine olan dik mesafe tam olarak x\'tir (r = x).',
      explanationEn: 'Radius is strictly the perpendicular distance to the revolution axis. For point (x, f(x)), distance to the y-axis is x (r = x).',
    },
    {
      id: 3,
      questionTr: 'Silindirik yaklaşım (2π y dx) yerine neden kesik koni (2π r* dL) yaklaşımı zorunludur?',
      questionEn: 'Why is a conical frustum band (2π r* dL) mandatory instead of a cylindrical band (2π y dx)?',
      optionsTr: [
        'Silindir formülü daha zor hesaplandığı için.',
        'Silindir bandı eğrinin eğimini (dL) sıfır kabul eder ve eğik kavisli alanda ciddi eksik hata üretir; kesik koni ise Pisagor eğimini tam yakalar.',
        'Silindir bandı yalnızca çift fonksiyonlar için geçerlidir.',
        'Kalkülüs kuralları silindirlere izin vermez.',
      ],
      optionsEn: [
        'Because cylinders are computationally harder to evaluate.',
        'Cylindrical bands assume zero slope (dx instead of dL), systematically underestimating curved surface area; frustums capture the true slant hypotenuse.',
        'Cylindrical bands are only defined for even functions.',
        'Calculus conventions prohibit cylindrical approximation.',
      ],
      correctIndex: 1,
      explanationTr: 'Eğrinin teğet eğimi arttıkça dL = √(dx² + dy²) ile dx arasındaki fark büyür. Silindir dx alarak eğikliği tamamen yok sayar; kesik koni ise dL yanal boyunu kullanarak doğru Riemann toplamını oluşturur.',
      explanationEn: 'As curve slope increases, the discrepancy between dx and hypotenuse dL grows. Cylinders ignore this tilt completely, whereas frustums correctly integrate slant height dL.',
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
          onClick={() => setActiveTab('traps')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            activeTab === 'traps'
              ? 'bg-rose-600 text-white shadow'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          {isTr ? '⚠️ 3 Kritik Öğrenci Tuzağı' : '⚠️ 3 Critical Traps'}
        </button>
        <button
          onClick={() => setActiveTab('quiz')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            activeTab === 'quiz'
              ? 'bg-amber-600 text-white shadow'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          {isTr ? '🎯 Kavrama Quizi' : '🎯 Mastery Quiz'}
        </button>
      </div>

      {/* Tab 1: Theory */}
      {activeTab === 'theory' && (
        <div className="space-y-6 text-xs text-slate-300 leading-relaxed">
          {/* Layer 1: Context & Motivation */}
          <section className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <h3 className="text-sm font-bold text-slate-100 mb-2">
              {isTr
                ? '1. Eğrilerden Yüzeylere: Dönel Cisimlerin Dış Kabuğu'
                : '1. From Curves to Surfaces: The Shell of Revolution'}
            </h3>
            <p>
              {isTr
                ? 'Bölüm 6.1 ve 6.2\'de bir bölgeyi eksen etrafında döndürerek üç boyutlu katıların hacmini hesapladık (Disk ve Kabuk yöntemleri). Şimdi ise cismin içini değil, onu çevreleyen iki boyutlu kavisli yüzeyin alanını (örneğin bir roket burnunun, ampulün veya borunun dış kabuğunu) hesaplıyoruz. Bu alan, yay uzunluğu diferansiyeli dL ile çember çevresi 2πr formülünün kusursuz birleşimidir.'
                : 'In Sections 6.1 and 6.2, revolving regions produced 3D volumes (Disks and Cylindrical Shells). Now, instead of solid volume, we quantify the 2D curved boundary surface area—the outer shell of a nose cone, dome, or bulb. This integrates the circular circumference 2πr over the differential slant arc length dL.'}
            </p>
          </section>

          {/* Layer 2: Conical Frustum Derivation */}
          <section className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <h3 className="text-sm font-bold text-slate-100 mb-2">
              {isTr
                ? '2. Geometrik Yapı Taşı: Kesik Koni (Frustum) Yanal Alanı'
                : '2. The Geometric Building Block: Conical Frustum Lateral Area'}
            </h3>
            <p className="mb-2">
              {isTr
                ? 'Taban yarıçapları r₁ ve r₂ olan, yanal eğik boyu L olan bir kesik koninin yanal alanı, büyük koni ile küçük koninin yanal alanları farkından elde edilir:'
                : 'The lateral surface area of a conical frustum with base radii r₁ and r₂ and slant height L is obtained from the difference between two full cones:'}
            </p>
            <div className="bg-slate-900 p-2.5 rounded font-mono text-center text-emerald-400 mb-2">
              {'Alan = π r₂ (L₁ + L) - π r₁ L₁ = 2π · ((r₁ + r₂) / 2) · L = 2π r* L'}
            </div>
            <p>
              {isTr
                ? 'Burada r* = (r₁ + r₂)/2 kesik koninin ortalama yarıçapıdır. Yani bir kesik koninin yanal alanı, tam ortasındaki çemberin çevresi (2π r*) ile eğik boyunun (L) çarpımına tam olarak eşittir!'
                : 'Here r* = (r₁ + r₂)/2 represents the average radius. A conical frustum\'s lateral area equals the circumference of its mid-cross-section (2π r*) multiplied by its slant height L!'}
            </p>
          </section>

          {/* Layer 3: Infinitesimal Differential Transition */}
          <section className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <h3 className="text-sm font-bold text-slate-100 mb-2">
              {isTr
                ? '3. Diferansiyel Şerit ve Thomas 6.4 Temel Formülü'
                : '3. Infinitesimal Band and Thomas 6.4 Fundamental Formula'}
            </h3>
            <p className="mb-2">
              {isTr
                ? 'Eğrinin sonsuz küçük dL = √(dx² + dy²) yay parçasını döndürdüğümüzde, eğik yüksekliği dL olan bir diferansiyel kesik koni şeridi elde ederiz:'
                : 'Revolving an infinitesimal arc segment dL = √(dx² + dy²) produces an infinitesimal conical frustum band:'}
            </p>
            <div className="bg-slate-900 p-2.5 rounded font-mono text-center text-cyan-400 mb-3">
              {'dS = 2π r · dL = 2π r √(1 + [f\'(x)]²) dx'}
            </div>
            <p>
              {isTr
                ? 'Burada r, dönen noktanın dönme eksenine olan dik uzaklığıdır:'
                : 'Here r denotes the perpendicular distance from the curve to the axis of rotation:'}
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-400 font-mono text-[11px] mt-2">
              <li>
                {isTr
                  ? 'x-ekseni etrafında dönme: r = y = f(x) ⇒ S = ∫_a^b 2π f(x) √(1 + [f\'(x)]²) dx'
                  : 'About x-axis: r = y = f(x) ⇒ S = ∫_a^b 2π f(x) √(1 + [f\'(x)]²) dx'}
              </li>
              <li>
                {isTr
                  ? 'y-ekseni etrafında dönme (x ile integral): r = x ⇒ S = ∫_a^b 2π x √(1 + [f\'(x)]²) dx'
                  : 'About y-axis (dx integration): r = x ⇒ S = ∫_a^b 2π x √(1 + [f\'(x)]²) dx'}
              </li>
            </ul>
          </section>

          {/* Layer 4: Golden Case Deep Dive */}
          <section className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <h3 className="text-sm font-bold text-slate-100 mb-2">
              {isTr
                ? '4. Thomas 6.4 Örnek 1 Altın Durum Çözümü: S ≈ 19.835809'
                : '4. Thomas 6.4 Example 1 Golden Case: S ≈ 19.835809'}
            </h3>
            <p className="mb-2">
              {isTr
                ? 'Eğri: y = 2√x üzerinde [1, 2], x-ekseni etrafında dönme.'
                : 'Curve: y = 2√x on [1, 2] revolved about the x-axis.'}
            </p>
            <ol className="list-decimal pl-5 space-y-1 text-slate-400 font-mono text-[11px]">
              <li>{'y\' = 1 / √x'}</li>
              <li>{'1 + [y\']² = 1 + 1/x = (x + 1) / x'}</li>
              <li>{'dL = √((x + 1)/x) dx = (√(x + 1) / √x) dx'}</li>
              <li>{'r = y = 2√x'}</li>
              <li>{'dS = 2π (2√x) · (√(x + 1) / √x) dx = 4π √(x + 1) dx'}</li>
              <li>{'S = ∫_1^2 4π √(x + 1) dx = 4π · [ (2/3) (x + 1)^(3/2) ]_1^2'}</li>
              <li>{'S = (8π/3) · [ 3^(3/2) - 2^(3/2) ] = (8π/3) · (3√3 - 2√2) ≈ 19.83580907'}</li>
            </ol>
          </section>

          {/* Layer 5: Gabriel's Horn Paradox */}
          <section className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <h3 className="text-sm font-bold text-slate-100 mb-2">
              {isTr
                ? '5. Cebrail\'in Borusu / Torricelli Trompeti Paradoksu'
                : '5. Gabriel\'s Horn / Torricelli\'s Trumpet Paradox'}
            </h3>
            <p>
              {isTr
                ? 'y = 1/x eğrisi [1, ∞) aralığında x-ekseni etrafında döndürüldüğünde, oluşan cismin hacmi sonludur: V = ∫_1^∞ π (1/x²) dx = π. Ancak yüzey alanı integrali S = ∫_1^∞ 2π (1/x) √(1 + 1/x⁴) dx > 2π ∫_1^∞ (1/x) dx = 2π [ln x]_1^∞ = ∞ sonsuza ıraksar! Matematikçilerin ünlü deyişiyle: "Bu borunun içini boyayla doldurabilirsiniz (çünkü sonlu hacmi vardır: π birim küp), fakat dış kabuğunu asla boyayamazsınız (çünkü sonsuz yüzey alanına sahiptir)!"'
                : 'Revolving y = 1/x on [1, ∞) yields finite volume V = π, yet divergent surface area S > 2π ∫_1^∞ (1/x) dx = ∞! As the famous paradox states: you can fill the trumpet with a finite can of paint, but you can never paint its entire surface area!'}
            </p>
          </section>
        </div>
      )}

      {/* Tab 2: Traps */}
      {activeTab === 'traps' && (
        <div className="space-y-4 text-xs">
          <div className="bg-rose-950/40 border border-rose-800/80 p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-rose-400 font-bold text-sm">⚠️ TUZAK 1:</span>
              <span className="font-semibold text-rose-200">
                {isTr ? 'Silindir Yanılgısı (dL Yerine dx Kullanmak)' : 'The Cylinder Trap (Using dx instead of dL)'}
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed mb-2">
              {isTr
                ? 'Öğrenciler hacimdeki kabuk yöntemine özenerek yüzey alanını 2π y dx olarak yazmaya çalışırlar. Silindirik şerit eğrinin eğimini sıfır varsayar; oysa eğri kavisli olduğu için hipotenüs dL = √(dx² + dy²) mutlaka hesaba katılmalıdır!'
                : 'Students mistakenly copy cylindrical shell formulas and write 2π y dx. A cylinder assumes zero slope; curved geometry requires the hypotenuse slant height dL = √(dx² + dy²).'}
            </p>
            <div className="bg-slate-950 p-2 rounded font-mono text-[11px] text-rose-300">
              {'❌ YANLIŞ: S = ∫ 2π y dx (Eğikliği yok sayar, sonucu küçültür)'}
              <br />
              {'✓ DOĞRU: S = ∫ 2π y √(1 + [f\'(x)]²) dx (Kesik koni hipotenüsü dL)'}
            </div>
          </div>

          <div className="bg-rose-950/40 border border-rose-800/80 p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-rose-400 font-bold text-sm">⚠️ TUZAK 2:</span>
              <span className="font-semibold text-rose-200">
                {isTr ? 'Yanlış Dönme Yarıçapı Seçimi (r = y yerine r = x)' : 'The Wrong Radius Trap (r = y vs r = x)'}
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed mb-2">
              {isTr
                ? 'Eğri y-ekseni etrafında döndürülürken integral x\'e göre alınıyorsa yarıçap f(x) değil, x\'tir! Çünkü noktanın y-eksenine olan dik uzaklığı x koordinatıdır.'
                : 'When revolving about the y-axis while integrating with respect to x, the radius is x, NOT f(x)! Radius is the perpendicular distance to the rotation axis.'}
            </p>
            <div className="bg-slate-950 p-2 rounded font-mono text-[11px] text-rose-300">
              {'x-ekseni etrafında dönme: r = y = f(x)'}
              <br />
              {'y-ekseni etrafında dönme: r = x'}
            </div>
          </div>

          <div className="bg-rose-950/40 border border-rose-800/80 p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-rose-400 font-bold text-sm">⚠️ TUZAK 3:</span>
              <span className="font-semibold text-rose-200">
                {isTr ? '2π Çevre Katsayısını ya da Karekökü Unutmak' : 'Forgetting 2π or the Square Root Radical'}
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed mb-2">
              {isTr
                ? 'Dönel yüzey alanı, dönen noktanın çizdiği çemberin çevresi (2πr) ile eğik boyunun (dL) integralidir. Hacim formülü olan π r² ile karıştırılmamalı, katsayı asla unutulmamalıdır.'
                : 'Surface of revolution integrates circular circumference (2πr) over slant element (dL). Do not confuse it with volume π r².'}
            </p>
            <div className="bg-slate-950 p-2 rounded font-mono text-[11px] text-rose-300">
              {'Hacim: V = ∫ π r² dx  |  Yüzey Alanı: S = ∫ 2π r dL'}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Interactive Quiz */}
      {activeTab === 'quiz' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-slate-950 p-4 rounded-xl border border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-slate-100">
                {isTr ? 'Thomas 6.4 Dönel Yüzey Alanı Değerlendirmesi' : 'Thomas 6.4 Surface Area Assessment'}
              </h3>
              <p className="text-xs text-slate-400">
                {isTr ? 'Soruları yanıtlayıp sonucunuzu kontrol edin.' : 'Answer the questions and check your mastery.'}
              </p>
            </div>
            {showResults && (
              <div className="text-right">
                <span className="text-xs text-slate-400 block">{isTr ? 'Başarı:' : 'Score:'}</span>
                <span className="text-base font-bold font-mono text-emerald-400">
                  {score} / {quizQuestions.length}
                </span>
              </div>
            )}
          </div>

          <div className="space-y-4">
            {quizQuestions.map((q, qIdx) => {
              const selectedOpt = selectedAnswers[q.id];
              const isAnswered = selectedOpt !== undefined;

              return (
                <div key={q.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
                  <div className="font-semibold text-slate-200 mb-3">
                    {qIdx + 1}. {isTr ? q.questionTr : q.questionEn}
                  </div>

                  <div className="space-y-2 mb-3">
                    {(isTr ? q.optionsTr : q.optionsEn).map((opt, optIdx) => {
                      const isChosen = selectedOpt === optIdx;
                      let btnStyle = 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700';

                      if (showResults) {
                        if (optIdx === q.correctIndex) {
                          btnStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-semibold';
                        } else if (isChosen) {
                          btnStyle = 'bg-rose-950/80 border-rose-500 text-rose-200 font-semibold';
                        }
                      } else if (isChosen) {
                        btnStyle = 'bg-blue-950 border-blue-500 text-blue-200 font-semibold';
                      }

                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleSelectOption(q.id, optIdx)}
                          className={`w-full text-left p-2.5 rounded-lg border text-xs transition-colors flex items-center justify-between ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {showResults && optIdx === q.correctIndex && (
                            <span className="text-emerald-400 font-bold ml-2">✓</span>
                          )}
                          {showResults && isChosen && optIdx !== q.correctIndex && (
                            <span className="text-rose-400 font-bold ml-2">✗</span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {showResults && isAnswered && (
                    <div className="bg-slate-900 p-2.5 rounded text-[11px] text-slate-300 border-l-2 border-emerald-500">
                      <strong>{isTr ? 'Açıklama: ' : 'Explanation: '}</strong>
                      {isTr ? q.explanationTr : q.explanationEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex justify-between items-center pt-2">
            <button
              onClick={() => setShowResults(!showResults)}
              className="px-4 py-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors shadow"
            >
              {showResults
                ? isTr ? 'Yanıtları Yeniden İncele' : 'Review Again'
                : isTr ? 'Testi Tamamla ve Puanla' : 'Submit & Check Answers'}
            </button>
          </div>
        </div>
      )}

      {/* Developer attribution footer */}
      <div className="mt-8 pt-3 border-t border-slate-800 flex justify-between items-center text-[11px] text-slate-300">
        <div>
          <span>{isTr ? 'Müfredat: ' : 'Curriculum: '}</span>
          <span className="font-semibold text-slate-200">Thomas&apos; Calculus 13e Bölüm 6.4</span>
        </div>
        <div>
          <span>{isTr ? 'Geliştirici: ' : 'Developer: '}</span>
          <span className="font-semibold text-slate-200">Kenan AY</span>
        </div>
      </div>
    </article>
  );
}
