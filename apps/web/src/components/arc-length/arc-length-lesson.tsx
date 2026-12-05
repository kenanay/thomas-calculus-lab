'use client';

import React, { useState } from 'react';

interface ArcLengthLessonProps {
  readonly locale: 'tr' | 'en';
}

export function ArcLengthLesson({ locale }: ArcLengthLessonProps) {
  const isTr = locale === 'tr';

  const [activeTab, setActiveTab] = useState<'theory' | 'traps' | 'quiz'>('theory');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const quizQuestions = [
    {
      id: 1,
      questionTr: 'y = f(x) eğrisinin [a, b] aralığındaki diferansiyel yay uzunluğu elemanı (dL) hangisidir?',
      questionEn: 'What is the differential arc length element (dL) for y = f(x) on [a, b]?',
      optionsTr: [
        'dL = [1 + f\'(x)] dx',
        'dL = √(1 + [f\'(x)]²) dx',
        'dL = √([f(x)]² + [f\'(x)]²) dx',
        'dL = 2π f(x) dx',
      ],
      optionsEn: [
        'dL = [1 + f\'(x)] dx',
        'dL = √(1 + [f\'(x)]²) dx',
        'dL = √([f(x)]² + [f\'(x)]²) dx',
        'dL = 2π f(x) dx',
      ],
      correctIndex: 1,
      explanationTr: 'Pisagor teoreminden dL = √(dx² + dy²) = √(dx² + [f\'(x) dx]²) = √(1 + [f\'(x)]²) dx elde edilir.',
      explanationEn: 'From the Pythagorean theorem, dL = √(dx² + dy²) = √(dx² + [f\'(x) dx]²) = √(1 + [f\'(x)]²) dx.',
    },
    {
      id: 2,
      questionTr: 'Eğri x = 0 noktasında düşey bir teğete sahipse (dy/dx → ∞), yay uzunluğu nasıl hesaplanmalıdır?',
      questionEn: 'If a curve has a vertical tangent at x = 0 (dy/dx → ∞), how should arc length be computed?',
      optionsTr: [
        'Yay uzunluğu sonsuz çıkar, hesaplanamaz.',
        'x = g(y) olarak tersine çevrilerek y\'ye göre integral alınır: L = ∫ √(1 + [g\'(y)]²) dy.',
        'f\'(x) yerine 0 yazılarak integral devam ettirilir.',
        'Sadece Disk yöntemi uygulanabilir.',
      ],
      optionsEn: [
        'Arc length becomes infinite and cannot be computed.',
        'Invert as x = g(y) and integrate with respect to y: L = ∫ √(1 + [g\'(y)]²) dy.',
        'Replace f\'(x) with 0 and proceed.',
        'Only the Disk method can be applied.',
      ],
      correctIndex: 1,
      explanationTr: 'dy/dx sonsuza giderken dx/dy = 0 olur ve süreklidir; bu nedenle integral değişkenini y\'ye dönüştürmek tekilliği ortadan kaldırır.',
      explanationEn: 'When dy/dx → ∞, dx/dy = 0 and is continuous; transforming the variable to y completely resolves the singularity.',
    },
    {
      id: 3,
      questionTr: 'Düzgün bir eğri üzerine çizilen N parçalı kiriş çokgeninin uzunluğu S_N ile gerçek yay uzunluğu L arasındaki ilişki nasıldır?',
      questionEn: 'What is the relationship between the inscribed N-segment chord length S_N and the true arc length L?',
      optionsTr: [
        'S_N daima L\'den büyüktür (S_N > L).',
        'Üçgen eşitsizliği gereği S_N ≤ L dir ve N → ∞ iken S_N → L olur.',
        'S_N ve L her zaman birbirine tam eşittir.',
        'S_N sadece N tek sayı olduğunda L\'ye yaklaşır.',
      ],
      optionsEn: [
        'S_N is always strictly greater than L (S_N > L).',
        'By the triangle inequality, S_N ≤ L always holds, and as N → ∞, S_N → L.',
        'S_N and L are identically equal for all N.',
        'S_N converges only when N is odd.',
      ],
      correctIndex: 1,
      explanationTr: 'İki nokta arasındaki en kısa yol doğru parçası olduğundan her kiriş yay parçasından kısa veya eşittir (üçgen eşitsizliği). Bu nedenle S_N ≤ L her zaman geçerlidir.',
      explanationEn: 'Because a straight line is the shortest distance between two points, each chord is shorter than or equal to the arc segment (triangle inequality), ensuring S_N ≤ L.',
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
                ? '1. Eğrilerin Uzunluğunu Ölçmek: Arşimet\'ten Kalkülüse'
                : '1. Measuring Curve Length: From Archimedes to Calculus'}
            </h3>
            <p>
              {isTr
                ? 'Doğrusal çizgilerin uzunluğunu bir cetvel veya Pisagor bağıntısı d = √(Δx² + Δy²) ile kolayca ölçeriz. Ancak bükülen bir eğrinin (örneğin bir yayın veya çemberin) uzunluğu doğrudan ölçülemez. M.Ö. 250\'de Arşimet, çemberin içine ve dışına çokgenler çizerek π sayısını ve çevre uzunluğunu yaklaştırmıştı. Kalkülüs, bu çokgen kiriş yaklaşımını sonsuz küçük limit ile kesin bir integrale dönüştürür.'
                : 'Measuring the length of straight line segments is trivial via the Pythagorean distance formula d = √(Δx² + Δy²). But curved paths cannot be laid against a ruler. In 250 BC, Archimedes approximated circle circumferences via inscribed polygons. Calculus refines this polygonal chords approach through an infinitesimal limit into an exact definite integral.'}
            </p>
          </section>

          {/* Layer 2 & 3: Mean Value Theorem & Chord Deduction */}
          <section className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <h3 className="text-sm font-bold text-slate-100 mb-2">
              {isTr
                ? '2. Ortalama Değer Teoremi (MVT) ile Kirişten Türeve Geçiş'
                : '2. From Chords to Derivatives via the Mean Value Theorem'}
            </h3>
            <p className="mb-2">
              {isTr
                ? '[a, b] aralığını n eşit alt aralığa bölelim: a = x₀ < x₁ < ... < xₙ = b. P_{k-1}(x_{k-1}, y_{k-1}) ile P_k(x_k, y_k) noktalarını birleştiren kirişin uzunluğu:'
                : 'Partition [a, b] into n subintervals: a = x₀ < x₁ < ... < xₙ = b. The chord segment joining P_{k-1} and P_k is:'}
            </p>
            <div className="bg-slate-900 p-2.5 rounded font-mono text-center text-emerald-400 mb-2">
              {'ΔL_k = √((Δx_k)² + (Δy_k)²) = √(1 + (Δy_k / Δx_k)²) · Δx_k'}
            </div>
            <p>
              {isTr
                ? 'f fonksiyonu [x_{k-1}, x_k] üzerinde sürekli ve türevlenebilir olduğundan, Ortalama Değer Teoremi gereği bu aralıkta öyle bir c_k noktası vardır ki: (Δy_k / Δx_k) = f\'(c_k) olur. Bu muazzam teorem sayesinde eğimli kiriş parçasını doğrudan teğet eğimiyle ifade ederiz:'
                : 'By the Mean Value Theorem, there exists some c_k in each subinterval such that (Δy_k / Δx_k) = f\'(c_k). This connects chord geometry directly to derivative slopes:'}
            </p>
            <div className="bg-slate-900 p-2.5 rounded font-mono text-center text-cyan-400 mt-2">
              {'ΔL_k = √(1 + [f\'(c_k)]²) · Δx_k'}
            </div>
          </section>

          {/* Layer 4 & 5: Exact Formula & Differential Form */}
          <section className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <h3 className="text-sm font-bold text-slate-100 mb-2">
              {isTr
                ? '3. Thomas 6.3 Yay Uzunluğu Temel Formülü & Diferansiyel Gösterim'
                : '3. Thomas 6.3 Fundamental Arc Length Formula & Differential Form'}
            </h3>
            <p className="mb-2">
              {isTr
                ? 'Alt aralık sayısı n → ∞ (ve Δx → 0) limitinde kiriş uzunlukları toplamı kesin Riemann integraline dönüşür:'
                : 'Taking the limit as n → ∞ (and Δx → 0), the Riemann sum converges to the definite integral:'}
            </p>
            <div className="bg-slate-900 p-3 rounded font-mono text-center text-emerald-300 text-sm mb-3">
              {'L = ∫_a^b √(1 + [f\'(x)]²) dx'}
            </div>
            <p>
              {isTr
                ? 'Diferansiyel üçgen formunda dL = √(dx² + dy²) yazılır. dx parantezine alınırsa x-integrali, dy parantezine alınırsa y-integrali elde edilir:'
                : 'In differential form, dL = √(dx² + dy²). Factoring out dx produces the x-integral, while factoring out dy yields the y-integral:'}
            </p>
            <div className="bg-slate-900 p-2.5 rounded font-mono text-center text-amber-300 mt-2">
              {'L = ∫_c^d √(1 + [g\'(y)]²) dy \quad (x = g(y) için)'}
            </div>
          </section>

          {/* Layer 6: Golden Case Deep Dive */}
          <section className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <h3 className="text-sm font-bold text-slate-100 mb-2">
              {isTr
                ? '4. Thomas 6.3 Örnek 1 Altın Durum Çözümü: L = 13/6'
                : '4. Thomas 6.3 Example 1 Golden Case: L = 13/6'}
            </h3>
            <p className="mb-2">
              {isTr
                ? 'Eğri: y = (4√2 / 3) x^(3/2) - 1, aralık: [0, 1].'
                : 'Curve: y = (4√2 / 3) x^(3/2) - 1 on interval [0, 1].'}
            </p>
            <ol className="list-decimal pl-5 space-y-1 text-slate-400 font-mono text-[11px]">
              <li>{'y\' = (4√2 / 3) · (3/2) x^(1/2) = 2√2 x^(1/2)'}</li>
              <li>{'[y\']² = (2√2 √x)² = 8x'}</li>
              <li>{'1 + [y\']² = 1 + 8x'}</li>
              <li>{'L = ∫_0^1 √(1 + 8x) dx'}</li>
              <li>{'u = 1 + 8x, du = 8 dx ⇒ L = (1/8) ∫_1^9 u^(1/2) du'}</li>
              <li>{'L = (1/8) · [ (2/3) u^(3/2) ]_1^9 = (1/12) · (27 - 1) = 26/12 = 13/6 ≈ 2.166667'}</li>
            </ol>
          </section>

          {/* Layer 7: Sub-additive property S_N <= L */}
          <section className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <h3 className="text-sm font-bold text-slate-100 mb-2">
              {isTr
                ? '5. Çokgen Kiriş Yakınsaması & Alt Sınır İlkesi (S_N ≤ L)'
                : '5. Polygonal Chord Inequality & Monotone Convergence (S_N ≤ L)'}
            </h3>
            <p>
              {isTr
                ? 'İki nokta arasındaki en kısa mesafe her zaman düz bir doğrudur (üçgen eşitsizliği). Bu nedenle bükülen bir eğri üzerindeki kirişin uzunluğu daima o parçanın yay uzunluğundan küçük veya ona eşittir (Δs_k ≤ L_k). Parça sayısı N arttıkça kirişler eğriye yapışır ve S_N alttan L\'ye monoton olarak yakınsar.'
                : 'A straight line is strictly the shortest path between any two points (triangle inequality). Hence, every chord segment is less than or equal to the corresponding curve arc (Δs_k ≤ L_k). As partition density N increases, inscribed chords hug the curve tighter, converging monotonically from below to L.'}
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
                {isTr ? 'Karekökü Terim Terim Dışarı Çıkarma Hatası' : 'Distributing Square Root Over Sum'}
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed mb-2">
              {isTr
                ? 'Öğrenciler sıklıkla √(1 + [f\'(x)]²) ifadesini 1 + f\'(x) olarak dışarı çıkarmaya çalışır! Bu cebirsel bir felakettir: √(a + b) ≠ √a + √b. Örneğin √(1 + 8) = √9 = 3 iken √1 + √8 ≈ 3.82 dir.'
                : 'Students frequently attempt to simplify √(1 + [f\'(x)]²) as 1 + f\'(x). This is mathematically invalid: √(a + b) ≠ √a + √b. For instance, √(1 + 8) = 3, whereas √1 + √8 ≈ 3.82.'}
            </p>
            <div className="bg-slate-950 p-2 rounded font-mono text-[11px] text-rose-300">
              {'❌ YANLIŞ: ∫ √(1 + [f\']²) dx = ∫ (1 + f\') dx = x + f(x)'}
              <br />
              {'✓ DOĞRU: İfade tam kareye çevrilmeli veya u-dönüşümü / sayısal integral kullanılmalıdır.'}
            </div>
          </div>

          <div className="bg-rose-950/40 border border-rose-800/80 p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-rose-400 font-bold text-sm">⚠️ TUZAK 2:</span>
              <span className="font-semibold text-rose-200">
                {isTr ? 'Düşey Teğet Tekilliğini Fark Etmemek (dy/dx → ∞)' : 'Ignoring Vertical Tangent Singularities (dy/dx → ∞)'}
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed mb-2">
              {isTr
                ? 'Örneğin y = x^(1/3) eğrisinin [-1, 1] aralığındaki yay uzunluğu hesaplanırken x = 0 noktasında dy/dx = (1/3) x^(-2/3) tanımsız olur (sonsuza gider). Bu durumda integrali zorlamak yerine x = y³ yazılarak dx/dy = 3y² alınmalı ve y-integrali ile kolayca çözülmelidir.'
                : 'For curves like y = x^(1/3) on [-1, 1], the derivative dy/dx = (1/3) x^(-2/3) blows up to infinity at x = 0. Attempting standard dx integration fails. Inverting to x = y³ gives dx/dy = 3y², which is completely smooth and continuous everywhere.'}
            </p>
            <div className="bg-slate-950 p-2 rounded font-mono text-[11px] text-rose-300">
              {'✓ DÜZELTME: dy/dx tanımsızsa ⇒ x = g(y) tersini al ve L = ∫ √(1 + [g\'(y)]²) dy çöz!'}
            </div>
          </div>

          <div className="bg-rose-950/40 border border-rose-800/80 p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-rose-400 font-bold text-sm">⚠️ TUZAK 3:</span>
              <span className="font-semibold text-rose-200">
                {isTr ? 'f(x) ile f\'(x) İfadelerini Karıştırmak' : 'Confusing Curve Height f(x) with Derivative f\'(x)'}
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed mb-2">
              {isTr
                ? 'Yay uzunluğu integrali eğrinin yüksekliğine (f(x)) değil, eğrinin bükülme hızına ve eğimine (f\'(x)) bağlıdır. Formülde karekökün içine asla f(x) yazılmaz; mutlaka türev f\'(x) yazılmalıdır.'
                : 'Arc length depends strictly on the rate of change and slope f\'(x), not the curve altitude f(x). The integrand always features the derivative [f\'(x)]², never the original function.'}
            </p>
            <div className="bg-slate-950 p-2 rounded font-mono text-[11px] text-rose-300">
              {'❌ YANLIŞ: L = ∫ √(1 + [f(x)]²) dx'}
              <br />
              {'✓ DOĞRU: L = ∫ √(1 + [f\'(x)]²) dx'}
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
                {isTr ? 'Thomas 6.3 Yay Uzunluğu Kavrama Değerlendirmesi' : 'Thomas 6.3 Arc Length Assessment'}
              </h3>
              <p className="text-xs text-slate-400">
                {isTr ? 'Tüm soruları yanıtlayıp sonucunuzu kontrol edin.' : 'Answer all questions and evaluate your mastery.'}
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
          <span className="font-semibold text-slate-200">Thomas&apos; Calculus 13e Bölüm 6.3</span>
        </div>
        <div>
          <span>{isTr ? 'Geliştirici: ' : 'Developer: '}</span>
          <span className="font-semibold text-slate-200">Kenan AY</span>
        </div>
      </div>
    </article>
  );
}
