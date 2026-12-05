'use client';

import React, { useState } from 'react';

interface ByPartsLessonProps {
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

export function ByPartsLesson({ locale }: ByPartsLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'theory' | 'traps' | 'quiz'>('theory');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const quizQuestions: readonly QuizQuestion[] = [
    {
      id: 1,
      questionTr: "∫ x² eˣ dx integralinde LIATE kuralı gereğince u terimi olarak ne seçilmelidir ve neden?",
      questionEn: "In the integral ∫ x² eˣ dx, what should be chosen as u according to the LIATE rule and why?",
      optionsTr: [
        "u = eˣ seçilmelidir; çünkü üstel fonksiyonlar kolay türevlenir.",
        "u = x² seçilmelidir; çünkü LIATE kuralında Cebirsel (A) terimler Üstel (E) terimlerden önce gelir ve x² ardışık türevle 2x → 2 → 0 olarak yok olur.",
        "u = x seçilmelidir; kuvvet 1'e düşürülür.",
        "Kısmi integrasyon uygulanamaz, yalnızca değişken değiştirme yapılmalıdır.",
      ],
      optionsEn: [
        "u = eˣ should be chosen because exponential functions differentiate easily.",
        "u = x² should be chosen because in LIATE Algebraic (A) precedes Exponential (E), and repeated differentiation terminates x² to 0.",
        "u = x should be chosen, reducing the power to 1.",
        "Integration by parts cannot be applied, only substitution works.",
      ],
      correctIndex: 1,
      explanationTr: "LIATE öncelik sıralamasında Cebirsel (A) terim Üstel (E) terimden önce gelir. u = x² seçildiğinde türevler 2x → 2 → 0 şeklinde sonlanır ve integral çözülür.",
      explanationEn: "In LIATE, Algebraic (A) takes precedence over Exponential (E). Choosing u = x² terminates repeated derivatives 2x → 2 → 0, yielding a closed-form solution.",
    },
    {
      id: 2,
      questionTr: "∫ ln x dx integralinde doğrudan çarpım görünmediği halde kısmi integrasyon nasıl uygulanır?",
      questionEn: "How is integration by parts applied to ∫ ln x dx when no explicit product is visible?",
      optionsTr: [
        "İntegrand ln x / 1 şeklinde kesre dönüştürülür.",
        "Gizli çarpan yöntemi: dv = dx (yani 1 · dx) seçilir; LIATE gereği u = ln x alınarak du = (1/x) dx ve v = x olur; böylece v du = x · (1/x) dx = dx integrallenir.",
        "ln x seriye açılarak çözülür.",
        "Ters fonksiyon türevi alınarak sıfıra eşitlenir.",
      ],
      optionsEn: [
        "The integrand is rewritten as a fraction ln x / 1.",
        "Hidden factor technique: choose dv = dx (1 · dx); by LIATE u = ln x, giving du = (1/x) dx and v = x, making v du = x · (1/x) dx = dx easily integrable.",
        "By expanding ln x into a Taylor series.",
        "By setting the derivative to zero.",
      ],
      correctIndex: 1,
      explanationTr: "Tek başına duran aşkın fonksiyonlar (ln x, arctan x, vb.) için en etkili teknik gizli çarpan dv = dx seçimidir. Böylece ∫ v du = ∫ x(1/x) dx = x basit integrali kalır.",
      explanationEn: "For isolated transcendental functions (ln x, arctan x), the hidden factor dv = dx is the standard strategy, leaving trivial integral ∫ v du = ∫ dx = x.",
    },
    {
      id: 3,
      questionTr: "∫ eˣ cos x dx döngüsel integralinde iki kez kısmi integrasyon yapıldığında orijinal integral nasıl çözülür?",
      questionEn: "In the looping integral ∫ eˣ cos x dx, how is the original integral resolved after two integration by parts steps?",
      optionsTr: [
        "Sonsuz bir seriye dönüşür ve limit alınır.",
        "İki kez kısmi integrasyon uygulandığında I = eˣ(sin x + cos x) - I denklemi doğar; -I karşıya atılarak 2I = eˣ(sin x + cos x) cebirsel eşitliğinden I = (eˣ/2)(sin x + cos x) bulunur.",
        "İntegral tanımsız hale gelir.",
        "İkinci adımda cos x sıfırlandığı için terim düşer.",
      ],
      optionsEn: [
        "It becomes an infinite series and a limit is evaluated.",
        "Two by-parts steps produce the algebraic equation I = eˣ(sin x + cos x) - I; moving -I to the left yields 2I = eˣ(sin x + cos x) => I = (eˣ/2)(sin x + cos x).",
        "The integral becomes mathematically undefined.",
        "The term vanishes because cos x becomes zero.",
      ],
      correctIndex: 1,
      explanationTr: "Döngüsel integrallerde orijinal integral I iki adım sonra karşıt işaretle (-I) tekrar ortaya çıkar. Bu durum sonsuz döngü değil, cebirsel bir 2I denklemi oluşturur.",
      explanationEn: "In looping integrals, the original integral I reappears with opposite sign (-I). Rather than looping infinitely, we treat it as an algebraic equation 2I = ... and divide by 2.",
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
      aria-labelledby="by-parts-lesson-title"
    >
      {/* Header */}
      <div className="border-b border-slate-800 pb-4 mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 block mb-1">
          {isTr ? "THOMAS' CALCULUS 13E • BÖLÜM 8.2 ÖĞRETİCİSİ" : "THOMAS' CALCULUS 13E • SECTION 8.2 PEDAGOGICAL LESSON"}
        </span>
        <h2 id="by-parts-lesson-title" className="text-2xl font-black text-white">
          {isTr
            ? 'Kısmi İntegrasyon, Tablo Yöntemi ve LIATE Kuralı'
            : 'Integration by Parts, Tabular Method & LIATE Rule'}
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          {isTr
            ? "Thomas' Calculus 13. Baskı s. 461–468 temel alınarak hazırlanmıştır. Geliştirici: Kenan AY."
            : "Based on Thomas' Calculus 13th Edition pp. 461–468. Developer: Kenan AY."}
        </p>
      </div>

      {/* Tabs */}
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
              {isTr ? '1. Çarpım Kuralından Kısmi İntegrasyona' : '1. From Product Rule to Integration by Parts'}
            </h3>
            <p>
              {isTr
                ? "Türevdeki çarpım kuralı d(uv) = u dv + v du her iki tarafın integrali alınarak düzenlendiğinde kalkülüsün en güçlü tekniklerinden biri ortaya çıkar: ∫ u dv = uv - ∫ v du. Kısmi integrasyonun temel hedefi; mevcut zor integrali (∫ u dv) türev ve integral takası yaparak çok daha kolay integrallenebilir yeni bir integrale (∫ v du) dönüştürmektir."
                : "Integrating both sides of the product rule d(uv) = u dv + v du yields integration by parts: ∫ u dv = uv - ∫ v du. The operational objective is exchanging an intractable integral (∫ u dv) for a simpler, elementary integral (∫ v du)."}
            </p>
          </section>

          <section className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <h3 className="text-base font-bold text-white mb-2">
              {isTr ? '2. LIATE Stratejisi ve Doğru u Seçimi' : '2. LIATE Strategy & Optimal u Selection'}
            </h3>
            <p className="mb-3">
              {isTr
                ? "u terimi seçilirken türevi alındığında basitleşen fonksiyonlara öncelik verilir. Standart LIATE öncelik hiyerarşisi şöyledir:"
                : "When choosing u, priority is given to functions whose derivative simplifies dramatically. The canonical LIATE hierarchy is:"}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-xs">
              <div className="bg-slate-900/80 p-2.5 rounded-lg border border-cyan-800/40 text-center">
                <span className="font-bold text-cyan-300 block text-sm">L</span>
                <span className="text-[11px] text-slate-300 font-semibold">{isTr ? 'Logaritmik' : 'Logarithmic'}</span>
                <span className="text-[10px] text-slate-400 block mt-1">ln x, log x</span>
              </div>
              <div className="bg-slate-900/80 p-2.5 rounded-lg border border-cyan-800/40 text-center">
                <span className="font-bold text-cyan-300 block text-sm">I</span>
                <span className="text-[11px] text-slate-300 font-semibold">{isTr ? 'Ters Trig' : 'Inverse Trig'}</span>
                <span className="text-[10px] text-slate-400 block mt-1">arctan x, arcsin x</span>
              </div>
              <div className="bg-slate-900/80 p-2.5 rounded-lg border border-cyan-800/40 text-center">
                <span className="font-bold text-cyan-300 block text-sm">A</span>
                <span className="text-[11px] text-slate-300 font-semibold">{isTr ? 'Cebirsel' : 'Algebraic'}</span>
                <span className="text-[10px] text-slate-400 block mt-1">x, x², √x</span>
              </div>
              <div className="bg-slate-900/80 p-2.5 rounded-lg border border-cyan-800/40 text-center">
                <span className="font-bold text-cyan-300 block text-sm">T</span>
                <span className="text-[11px] text-slate-300 font-semibold">{isTr ? 'Trigonometrik' : 'Trigonometric'}</span>
                <span className="text-[10px] text-slate-400 block mt-1">sin x, cos x</span>
              </div>
              <div className="bg-slate-900/80 p-2.5 rounded-lg border border-cyan-800/40 text-center">
                <span className="font-bold text-cyan-300 block text-sm">E</span>
                <span className="text-[11px] text-slate-300 font-semibold">{isTr ? 'Üstel' : 'Exponential'}</span>
                <span className="text-[10px] text-slate-400 block mt-1">eˣ, 2ˣ</span>
              </div>
            </div>
          </section>

          <section className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <h3 className="text-base font-bold text-white mb-2">
              {isTr ? '3. Tablo Yöntemi ve Döngüsel İntegraller' : '3. Tabular Integration & Looping Integrals'}
            </h3>
            <p>
              {isTr
                ? "Polinom × Üstel veya Polinom × Trigonometrik integrallerde art arda kısmi integrasyon yapmak yerine, türev sütununun sıfıra gittiği Tablo Yöntemi (Tabular Integration) uygulanır. Döngüsel integrallerde ise (∫ eˣ cos x dx), iki adım sonra orijinal integral karşıt işaretle (-I) tekrar doğar ve cebirsel olarak çözülür."
                : "When integrating polynomial-exponential or polynomial-trig products, the Tabular Method streamlines repeated differentiation to zero. For looping integrals like ∫ eˣ cos x dx, two steps regenerate the original integral as -I, resolved via algebraic balancing 2I = ..."}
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
                  ? 'LIATE Sırasını Ters Seçerek Polinom Derecesini Büyütmek'
                  : 'Inverting LIATE and Inflating Polynomial Degree'}
              </span>
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? "∫ x eˣ dx integralinde u = eˣ ve dv = x dx seçilirse, v = x²/2 olur ve yeni integral ∫ (x²/2) eˣ dx halini alır! İntegral basitleşeceğine derecesi büyür. LIATE kuralı gereğince polinom terim daima u olarak seçilmeli ve türevle derecesi düşürülmelidir."
                : "In ∫ x eˣ dx, setting u = eˣ and dv = x dx yields v = x²/2, leading to ∫ (x²/2) eˣ dx! The problem worsens rather than simplifies. Always assign the polynomial to u so differentiation reduces its degree."}
            </p>
          </div>

          <div className="bg-amber-950/20 border border-amber-900/50 p-4 rounded-xl">
            <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2 mb-1">
              <span>⚠️ Tuzak 2:</span>
              <span>
                {isTr
                  ? 'Belirli İntegralde [uv] Sınırlarını Koymayı Unutmak'
                  : 'Forgetting Evaluation Limits on the uv Term'}
              </span>
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? "Kısmi integrasyon belirli integrale uygulandığında ∫_a^b u dv = [u v]_a^b - ∫_a^b v du formülü geçerlidir. Öğrenciler sıkça sınırları sadece kalan integrale koyup baştaki uv çarpımına koymayı unuturlar."
                : "In definite integrals, ∫_a^b u dv = [uv]_a^b - ∫_a^b v du. Students frequently forget to apply the [a, b] limits to the first uv product term, corrupting the final answer."}
            </p>
          </div>

          <div className="bg-indigo-950/20 border border-indigo-900/50 p-4 rounded-xl">
            <h3 className="text-sm font-bold text-indigo-300 flex items-center gap-2 mb-1">
              <span>⚠️ Tuzak 3:</span>
              <span>
                {isTr
                  ? 'Tablo Yönteminde Değişen İşaretleri (+, -, +, -) Atlamak'
                  : 'Skipping Alternating Signs in Tabular Integration'}
              </span>
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? "Tablo yönteminde çapraz terimler sırasıyla +, -, +, - işaretleriyle toplanır. Formüldeki her - ∫ v du adımı bir sonraki terimin işaretini tersine çevirir. Tüm terimleri pozitif toplamak kritik bir hatadır."
                : "Tabular cross-terms strictly alternate signs (+, -, +, -) due to nested - ∫ v du subtractions. Summing all terms with uniform positive signs is a common fatal error."}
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
                ? '3 Soruluk Bölüm 8.2 Kavram Değerlendirmesi'
                : '3-Question Section 8.2 Conceptual Evaluation'}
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
                  ? (isTr ? 'Mükemmel! Kısmi integrasyon ve LIATE kurallarına tam hakimsiniz.' : 'Perfect! Complete mastery of integration by parts and LIATE precedence.')
                  : (isTr ? 'Ders notlarını ve LIATE önceliklerini tekrar gözden geçirebilirsiniz.' : 'Review pedagogical notes and LIATE rules to consolidate understanding.')}
              </p>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
