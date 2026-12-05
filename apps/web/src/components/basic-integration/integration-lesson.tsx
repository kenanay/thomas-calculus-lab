'use client';

import React, { useState } from 'react';

interface IntegrationLessonProps {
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

export function IntegrationLesson({ locale }: IntegrationLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'theory' | 'traps' | 'quiz'>('theory');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const quizQuestions: readonly QuizQuestion[] = [
    {
      id: 1,
      questionTr: "∫ dx / (a² + x²) ile ∫ dx / √(a² - x²) integrallerinin ilkel fonksiyonlarındaki katsayı farkı nedir?",
      questionEn: "What is the leading coefficient difference between ∫ dx / (a² + x²) and ∫ dx / √(a² - x²)?",
      optionsTr: [
        "İkisinin önünde de 1/a çarpanı yer alır.",
        "Ark-tanjant formülü (1/a) tan⁻¹(x/a) şeklinde 1/a çarpanı içerirken, ark-sinüs formülü sin⁻¹(x/a) şeklindedir ve önünde 1/a ÇARPANI YOKTUR.",
        "Ark-sinüs formülünün önünde a² çarpanı vardır.",
        "Her iki integral de logaritmiktir.",
      ],
      optionsEn: [
        "Both contain a leading 1/a factor.",
        "The arc-tangent formula contains (1/a) arctan(x/a), whereas the arc-sine formula is simply arcsin(x/a) with NO leading 1/a factor.",
        "The arc-sine formula has an a² factor.",
        "Both integrals are purely logarithmic.",
      ],
      correctIndex: 1,
      explanationTr: "d/dx [tan⁻¹(x/a)] = (1/a) / (1 + x²/a²) = a / (a² + x²) olduğundan 1/a çarpanı gereklidir. Oysa d/dx [sin⁻¹(x/a)] = (1/a) / √(1 - x²/a²) = 1 / √(a² - x²) olup a çarpanı sadeleşir.",
      explanationEn: "Differentiating arctan(x/a) yields a / (a² + x²), requiring a 1/a pre-factor. In contrast, differentiating arcsin(x/a) yields 1 / √(a² - x²), automatically canceling the 1/a.",
    },
    {
      id: 2,
      questionTr: "∫ (2x + 5) / (x² + 9) dx integrali hangi temel cebirsel yöntemle çözülmelidir?",
      questionEn: "Which fundamental algebraic procedure solves ∫ (2x + 5) / (x² + 9) dx?",
      optionsTr: [
        "Paydayı parçalama yöntemi: 2x/x² + 5/9.",
        "Payı parçalama yöntemi: ∫ 2x/(x² + 9) dx + 5 ∫ dx/(x² + 9). Birinci terim u = x² + 9 ile ln(x² + 9), ikinci terim ise standart (5/3) tan⁻¹(x/3) verir.",
        "Kısmi kesirlere ayırma yapılamaz çünkü x² + 9 sıfıra eşit olamaz, bu yüzden integral çözülemez.",
        "Sadece sayısal integrasyonla çözülebilir.",
      ],
      optionsEn: [
        "Splitting denominator: 2x/x² + 5/9.",
        "Splitting numerator: ∫ 2x/(x² + 9) dx + 5 ∫ dx/(x² + 9). The first term yields ln(x² + 9) via u = x² + 9, and the second gives (5/3) arctan(x/3).",
        "It cannot be integrated because x² + 9 has no real roots.",
        "It can only be solved using numerical quadrature.",
      ],
      correctIndex: 1,
      explanationTr: "Toplama durumundaki pay parçalanabilir: (A + B)/C = A/C + B/C. Böylece birinci parça logaritmaya, ikinci parça standart ark-tanjanta dönüşür.",
      explanationEn: "Numerators split linearly: (A + B)/C = A/C + B/C. The first component integrates to a logarithm and the second to a standard arctangent.",
    },
    {
      id: 3,
      questionTr: "1 / (1 + cos x) integrali için eşlenikle çarpma yapıldığında hangi trigonometrik özdeşlik kullanılır?",
      questionEn: "When multiplying by the conjugate for 1 / (1 + cos x), which trigonometric identity is utilized?",
      optionsTr: [
        "(1 + cos x)(1 - cos x) = 1 - cos² x = sin² x özdeşliği kullanılarak kesir 1/sin² x - cos x/sin² x = csc² x - csc x cot x şeklinde ayrıştırılır.",
        "cos² x + sin² x = 0 özdeşliği.",
        "tan x = sin x / cos x.",
        "Euler özdeşliği e^{ix} = cos x + i sin x.",
      ],
      optionsEn: [
        "(1 + cos x)(1 - cos x) = 1 - cos² x = sin² x, rewriting the fraction as 1/sin² x - cos x/sin² x = csc² x - csc x cot x.",
        "The false identity cos² x + sin² x = 0.",
        "The ratio tan x = sin x / cos x.",
        "Euler's formula e^{ix} = cos x + i sin x.",
      ],
      correctIndex: 0,
      explanationTr: "Eşlenik (1 - cos x) ile genişletme, paydayı tek bir trigonometrik kuvvete (sin² x) indirgeyerek temel csc² x (-cot x) ve csc x cot x (-csc x) integrallerine ayırır.",
      explanationEn: "Multiplying by conjugate (1 - cos x) turns the two-term denominator into single term sin² x, decomposing into basic csc² x and csc x cot x integrals.",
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
    <article
      className="lesson-card bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8 text-slate-200"
      aria-labelledby="basic-integration-lesson-title"
    >
      {/* Header */}
      <div className="border-b border-slate-800 pb-4 mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 block mb-1">
          {isTr ? "THOMAS' CALCULUS 13E • BÖLÜM 8.1 ÖĞRETİCİSİ" : "THOMAS' CALCULUS 13E • SECTION 8.1 PEDAGOGICAL LESSON"}
        </span>
        <h2 id="basic-integration-lesson-title" className="text-2xl font-black text-white">
          {isTr
            ? 'Temel İntegral Formüllerinin Kullanımı ve Cebirsel Yöntemler'
            : 'Using Basic Integration Formulas & Algebraic Procedures'}
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          {isTr
            ? "Thomas' Calculus 13. Baskı s. 456–460 temel alınarak hazırlanmıştır. Geliştirici: Kenan AY."
            : "Based on Thomas' Calculus 13th Edition pp. 456–460. Developer: Kenan AY."}
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-800 mb-6" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'theory'}
          onClick={() => setActiveTab('theory')}
          className={`px-4 py-2 text-xs font-bold border-b-2 transition ${
            activeTab === 'theory'
              ? 'border-cyan-400 text-cyan-400 bg-slate-800/40'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          {isTr ? '📖 1. Matematiksel Teori & 15 Katmanlı Model' : '📖 1. Theory & 15-Layer Framework'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'traps'}
          onClick={() => setActiveTab('traps')}
          className={`px-4 py-2 text-xs font-bold border-b-2 transition ${
            activeTab === 'traps'
              ? 'border-amber-400 text-amber-400 bg-slate-800/40'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          {isTr ? '⚠️ 2. Kritik Öğrenci Tuzakları' : '⚠️ 2. Common Student Traps'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'quiz'}
          onClick={() => setActiveTab('quiz')}
          className={`px-4 py-2 text-xs font-bold border-b-2 transition ${
            activeTab === 'quiz'
              ? 'border-emerald-400 text-emerald-400 bg-slate-800/40'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          {isTr ? '🎯 3. İnteraktif Kavram Testi' : '🎯 3. Interactive Concept Quiz'}
        </button>
      </div>

      {/* Tab 1: Theory */}
      {activeTab === 'theory' && (
        <div className="space-y-6 text-sm leading-relaxed text-slate-300">
          <section className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <h3 className="text-base font-bold text-white mb-2">
              {isTr ? '1. Temel İntegral Tablosunun Rolü' : '1. Role of the Basic Integral Table'}
            </h3>
            <p>
              {isTr
                ? "Türev alma işlemi (Chain Rule, Product Rule, Quotient Rule) mekanik ve algoritmik bir süreç iken, integrasyon ters bir problemdir (inverse problem). Kalkülüste karşılaşılan fonksiyonların büyük bir kısmı doğrudan bir tablo formülüne uymaz. Thomas' Calculus Bölüm 8.1'in temel amacı; karmaşık rasyonel veya trigonometrik ifadeleri cebirsel manipülasyonlarla temel formüller tablosundaki standart formlara indirgemektir."
                : "While differentiation is algorithmic via the product, quotient, and chain rules, integration is an inverse problem. Most integrands encountered in calculus and engineering do not match standard integral tables directly. Section 8.1 teaches systematic algebraic procedures to manipulate expressions until they conform to basic table templates."}
            </p>
          </section>

          <section className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <h3 className="text-base font-bold text-white mb-2">
              {isTr ? '2. Üç Temel Cebirsel Prosedür' : '2. Three Fundamental Algebraic Procedures'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3 text-xs">
              <div className="bg-slate-900/80 p-3 rounded-lg border border-cyan-800/40">
                <h4 className="font-bold text-cyan-300 mb-1">
                  {isTr ? 'A. Tam Kareye Tamamlama' : 'A. Completing the Square'}
                </h4>
                <p className="text-slate-300">
                  {isTr
                    ? 'Kuadratik terim x² + bx + c = (x + b/2)² + (c - b²/4) formuna sokularak u = x + b/2 dönüşümüyle ∫ du / (u² + a²) ark-tanjant integraline dönüştürülür.'
                    : 'Transforms x² + bx + c into (x + b/2)² + (c - b²/4), enabling substitution u = x + b/2 to reach standard arctan form.'}
                </p>
              </div>

              <div className="bg-slate-900/80 p-3 rounded-lg border border-amber-800/40">
                <h4 className="font-bold text-amber-300 mb-1">
                  {isTr ? 'B. Payı Parçalama' : 'B. Splitting Fractions'}
                </h4>
                <p className="text-slate-300">
                  {isTr
                    ? 'Doğrusal pay (px + q), türev terimi ve sabit terim olarak ikiye ayrılır: px / √(a² - x²) terimi u-dönüşümüyle, q / √(a² - x²) ise ark-sinüsle çözülür.'
                    : 'Splits (px + q) into a substitution term px / √(a² - x²) and a standard table form q / √(a² - x²) integrated via arcsin.'}
                </p>
              </div>

              <div className="bg-slate-900/80 p-3 rounded-lg border border-emerald-800/40">
                <h4 className="font-bold text-emerald-300 mb-1">
                  {isTr ? 'C. Eşlenikle Çarpma' : 'C. Conjugate Expansion'}
                </h4>
                <p className="text-slate-300">
                  {isTr
                    ? '1 / (1 + cos x) ifadesi (1 - cos x) ile çarpılarak payda sin² x yapılır ve csc² x - csc x cot x temel trigonometrik integrallerine ayrılır.'
                    : 'Multiplies 1 / (1 + cos x) by (1 - cos x), transforming denominator into sin² x to yield basic integrals csc² x and csc x cot x.'}
                </p>
              </div>
            </div>
          </section>

          <section className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <h3 className="text-base font-bold text-white mb-2">
              {isTr ? '3. FTC ile Aday İlkel Fonksiyonun Doğrulanması' : '3. Verifying Antiderivatives via FTC'}
            </h3>
            <p>
              {isTr
                ? "Kalkülüsün Temel Teoremi (FTC) gereğince, bulunan bir F(x) ilkel fonksiyonunun doğru olup olmadığını sınamanın en güvenilir yolu d/dx F(x) türevini hesaplamaktır. Eğer türev orijinal integrandı f(x) tam olarak veriyorsa, çözümün doğruluğu matematiksel olarak ispatlanmış olur."
                : "By the Fundamental Theorem of Calculus, differentiating candidate antiderivative F'(x) must strictly recover integrand f(x). In symbolic AI and computational CAS, this automated check guarantees zero hallucinations."}
            </p>
          </section>
        </div>
      )}

      {/* Tab 2: Common Traps */}
      {activeTab === 'traps' && (
        <div className="space-y-4">
          <div className="bg-rose-950/20 border border-rose-900/50 p-4 rounded-xl">
            <h3 className="text-sm font-bold text-rose-300 flex items-center gap-2 mb-1">
              <span>⚠️ Tuzak 1:</span>
              <span>
                {isTr
                  ? 'Ark-tanjant ile Ark-sinüs Formüllerindeki 1/a Katsayısını Karıştırmak'
                  : 'Confusing the 1/a Factor between Arctan and Arcsin'}
              </span>
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? "Öğrencilerin en sık yaptığı hata; ∫ dx / √(a² - x²) integralinin önüne yanlışlıkla 1/a yazmaktır. Unutmayın: ∫ dx / (a² + x²) = (1/a) tan⁻¹(x/a) + C iken, ∫ dx / √(a² - x²) = sin⁻¹(x/a) + C olur ve önünde 1/a YOKTUR."
                : "A classic pitfall is writing 1/a in front of ∫ dx / √(a² - x²). Always remember: ∫ dx / (a² + x²) = (1/a) arctan(x/a) + C requires 1/a, but ∫ dx / √(a² - x²) = arcsin(x/a) + C has NO leading 1/a factor."}
            </p>
          </div>

          <div className="bg-amber-950/20 border border-amber-900/50 p-4 rounded-xl">
            <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2 mb-1">
              <span>⚠️ Tuzak 2:</span>
              <span>
                {isTr
                  ? 'Paydayı Parçalamaya Çalışmak (Cebirsel Hata)'
                  : 'Attempting to Split Denominators (Algebraic Fallacy)'}
              </span>
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? "Kesirlerde pay parçalanabilir: (A + B) / C = A/C + B/C. Ancak PAYDA ASLA parçalanamaz: C / (A + B) ≠ C/A + C/B. Örneğin 1 / (x² + 4) asla 1/x² + 1/4 şeklinde yazılamaz!"
                : "Numerators split linearly: (A + B) / C = A/C + B/C. However, denominators NEVER split: C / (A + B) ≠ C/A + C/B. For example, 1 / (x² + 4) cannot be split into 1/x² + 1/4."}
            </p>
          </div>

          <div className="bg-indigo-950/20 border border-indigo-900/50 p-4 rounded-xl">
            <h3 className="text-sm font-bold text-indigo-300 flex items-center gap-2 mb-1">
              <span>⚠️ Tuzak 3:</span>
              <span>
                {isTr
                  ? 'Trigonometrik Eşlenikte Tanımsızlık Noktalarını Görmezden Gelmek'
                  : 'Ignoring Singularity Points in Trigonometric Conjugates'}
              </span>
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? "1 / (1 + cos x) integrali hesaplanırken x = ±π, ±3π noktalarında cos x = -1 olduğundan payda sıfır olur ve fonksiyon düşey asimptota gider. Bu noktaları içeren aralıklarda integral has olmayan (improper) integralleşir."
                : "When integrating 1 / (1 + cos x), cos x = -1 at x = ±π, ±3π causes vertical asymptotes. Intervals containing these points become improper integrals and require limit analysis."}
            </p>
          </div>
        </div>
      )}

      {/* Tab 3: Quiz */}
      {activeTab === 'quiz' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-slate-800/60 p-3 rounded-lg border border-slate-700">
            <span className="text-xs text-slate-300 font-semibold">
              {isTr
                ? '3 Soruluk Bölüm 8.1 Kavram Değerlendirmesi'
                : '3-Question Section 8.1 Conceptual Evaluation'}
            </span>
            <button
              type="button"
              onClick={() => setShowResults(!showResults)}
              className="px-3 py-1 bg-cyan-600 hover:bg-cyan-500 text-white rounded text-xs font-bold transition"
            >
              {showResults
                ? (isTr ? 'Sonuçları Gizle' : 'Hide Results')
                : (isTr ? 'Sonuçları Göster' : 'Show Results')}
            </button>
          </div>

          {quizQuestions.map((q, qIndex) => {
            const selectedOpt = selectedAnswers[q.id];
            const isCorrect = selectedOpt === q.correctIndex;

            return (
              <div key={q.id} className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
                <p className="font-semibold text-sm text-slate-100 mb-3">
                  <span className="text-cyan-400 font-bold mr-2">Soru {qIndex + 1}:</span>
                  {isTr ? q.questionTr : q.questionEn}
                </p>

                <div className="space-y-2 mb-3">
                  {(isTr ? q.optionsTr : q.optionsEn).map((opt, optIndex) => {
                    const isSelected = selectedOpt === optIndex;
                    let btnStyle = 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700/80';

                    if (isSelected) {
                      btnStyle = 'bg-cyan-900/60 text-cyan-200 border-cyan-500 font-semibold';
                    }

                    if (showResults) {
                      if (optIndex === q.correctIndex) {
                        btnStyle = 'bg-emerald-950/60 text-emerald-200 border-emerald-500 font-bold';
                      } else if (isSelected && !isCorrect) {
                        btnStyle = 'bg-rose-950/60 text-rose-200 border-rose-500';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelectOption(q.id, optIndex)}
                        className={`w-full text-left p-2.5 rounded-lg border text-xs transition ${btnStyle}`}
                      >
                        <span className="font-mono mr-2 font-bold">{String.fromCharCode(65 + optIndex)})</span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {showResults && (
                  <div className={`p-3 rounded-lg text-xs ${isCorrect ? 'bg-emerald-950/30 text-emerald-300 border border-emerald-800/40' : 'bg-rose-950/30 text-rose-300 border border-rose-800/40'}`}>
                    <span className="font-bold block mb-1">
                      {isCorrect ? (isTr ? '✓ Doğru Cevap!' : '✓ Correct!') : (isTr ? '✗ Yanlış.' : '✗ Incorrect.')}
                    </span>
                    <p className="text-slate-300">{isTr ? q.explanationTr : q.explanationEn}</p>
                  </div>
                )}
              </div>
            );
          })}

          {showResults && (
            <div className="bg-slate-800 p-4 rounded-xl text-center border border-slate-700">
              <span className="text-xs text-slate-400 block mb-1">
                {isTr ? 'Kavram Testi Sonucu' : 'Concept Quiz Result'}
              </span>
              <div className="text-2xl font-extrabold text-cyan-400 font-mono">
                {calculateScore()} / {quizQuestions.length}
              </div>
              <p className="text-xs text-slate-300 mt-1">
                {calculateScore() === 3
                  ? (isTr ? 'Harika! Temel integral formüllerine ve cebirsel yöntemlere tam hakimsiniz.' : 'Excellent! Complete mastery of basic integration formulas and algebraic procedures.')
                  : (isTr ? 'Ders notlarını ve tuzakları tekrar gözden geçirerek eksiklerinizi tamamlayabilirsiniz.' : 'Review the pedagogical layers and common traps to consolidate concepts.')}
              </p>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
