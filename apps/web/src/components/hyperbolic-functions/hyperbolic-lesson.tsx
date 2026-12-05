'use client';

import React, { useState } from 'react';

interface HyperbolicLessonProps {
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

export function HyperbolicLesson({ locale }: HyperbolicLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'theory' | 'traps' | 'quiz'>('theory');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const quizQuestions: readonly QuizQuestion[] = [
    {
      id: 1,
      questionTr: 'cosh²(t) - sinh²(t) = 1 özdeşliğinin geometrik ve cebirsel kaynağı nedir?',
      questionEn: 'What is the geometric and algebraic origin of the identity cosh²(t) - sinh²(t) = 1?',
      optionsTr: [
        'Katsayılar toplamı her zaman 1 olduğu için rastlantısaldır.',
        'cosh(t) = (eᵗ + e⁻ᵗ)/2 ve sinh(t) = (eᵗ - e⁻ᵗ)/2 kareleri alındığında çapraz 2eᵗe⁻ᵗ = 2 terimleri (1/4)[(e²ᵗ + 2 + e⁻²ᵗ) - (e²ᵗ - 2 + e⁻²ᵗ)] = 4/4 = 1 verir; bu da x² - y² = 1 birim hiperbolünü parametreler.',
        'Sadece t = 0 için geçerlidir.',
        'Trigonometrik çemberin döndürülmüş halidir.',
      ],
      optionsEn: [
        'It is accidental because coefficients sum to 1.',
        'Squaring cosh(t) = (eᵗ + e⁻ᵗ)/2 and sinh(t) = (eᵗ - e⁻ᵗ)/2 yields (1/4)[(e²ᵗ + 2 + e⁻²ᵗ) - (e²ᵗ - 2 + e⁻²ᵗ)] = 4/4 = 1, parametrizing the unit hyperbola x² - y² = 1.',
        'It only holds at t = 0.',
        'It is merely a rotated trigonometric circle.',
      ],
      correctIndex: 1,
      explanationTr: 'Üstel tanımların kareleri farkı (e²ᵗ + 2 + e⁻²ᵗ)/4 - (e²ᵗ - 2 + e⁻²ᵗ)/4 doğrudan 4/4 = 1 sonucunu verir ve (cosh t, sinh t) noktalarının x² - y² = 1 hiperbolünün sağ dalında yer aldığını kanıtlar.',
      explanationEn: 'The difference of squared exponential definitions directly simplifies to 4/4 = 1, rigorously placing (cosh t, sinh t) on the right branch of the unit hyperbola x² - y² = 1.',
    },
    {
      id: 2,
      questionTr: 'd/dx cosh(x) türevi neden trigonometrideki gibi -sin(x) değil de pozitif +sinh(x) çıkar?',
      questionEn: 'Why is d/dx cosh(x) equal to +sinh(x), unlike trigonometry where d/dx cos(x) = -sin(x)?',
      optionsTr: [
        'cosh(x) = (eˣ + e⁻ˣ)/2 türevi alındığında (eˣ - e⁻ˣ)/2 = sinh(x) doğrudan elde edilir; zincir kuralındaki eksi işareti formülün kendi eksisiyle eşleşerek sinh(x) yapar.',
        'Kalkülüste hiperbolik türevlerin hepsine keyfi olarak artı işareti konmuştur.',
        'Çünkü sinh(x) daima pozitif bir fonksiyondur.',
        'Eksi işareti sadece ikinci türevde ortaya çıkar.',
      ],
      optionsEn: [
        'Differentiating cosh(x) = (eˣ + e⁻ˣ)/2 directly yields (eˣ - e⁻ˣ)/2 = sinh(x); the negative sign from the chain rule on e⁻ˣ creates the exact subtraction defining sinh(x).',
        'Calculus arbitrarily dropped minus signs for hyperbolic functions.',
        'Because sinh(x) is strictly positive.',
        'The minus sign only appears in the second derivative.',
      ],
      correctIndex: 0,
      explanationTr: 'd/dx (eˣ + e⁻ˣ)/2 = (eˣ - e⁻ˣ)/2 = sinh(x). Trigonometrideki i sanal biriminden kaynaklanan işaret değişimi hiperbolik kalkülüste yoktur.',
      explanationEn: 'd/dx (eˣ + e⁻ˣ)/2 = (eˣ - e⁻ˣ)/2 = sinh(x). Unlike circular functions involving imaginary rotation, real exponential differentiation naturally yields +sinh(x).',
    },
    {
      id: 3,
      questionTr: 'Derin öğrenmede Tanh aktivasyonunun türevi tanh\'(z) neden geriye yayılımda (backprop) son derece verimlidir?',
      questionEn: 'Why is the derivative of Tanh activation tanh\'(z) exceptionally efficient in backpropagation?',
      optionsTr: [
        'Türev hiçbir zaman hesaplanmadığı için.',
        'İleri beslemede aktivasyon çıktısı a = tanh(z) zaten hesaplandığı için türev tanh\'(z) = 1 - a² formülüyle sıfır ek üs alma (exp) maliyetiyle tek bir çarpma-çıkarma ile elde edilir.',
        'Tanh fonksiyonu yalnızca doğrusal katmanlarda kullanılabildiği için.',
        'Türevi sabit 1 olduğu için.',
      ],
      optionsEn: [
        'Because derivatives are never computed.',
        'Since forward activation a = tanh(z) is already computed, the derivative tanh\'(z) = 1 - a² is calculated with zero extra exponential calls, requiring only one subtraction and square.',
        'Because Tanh is restricted to linear layers.',
        'Because its derivative is constant 1.',
      ],
      correctIndex: 1,
      explanationTr: 'a = tanh(z) çıktısı bilindiğinde tanh\'(z) = 1 - a² formülü CPU/GPU üzerinde pahalı eˣ hesaplamasını tamamen ortadan kaldırır.',
      explanationEn: 'When activation output a = tanh(z) is cached in forward pass, tanh\'(z) = 1 - a² eliminates expensive transcendentals during backpropagation.',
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
    <section className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8" aria-labelledby="hyp-lesson-title">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block mb-1">
            {isTr ? '15 KATMANLI PEDAGOJİK DERS & ÖĞRENCİ TUZAKLARI' : '15-LAYER PEDAGOGICAL LESSON & STUDENT TRAPS'}
          </span>
          <h2 id="hyp-lesson-title" className="text-xl font-bold text-slate-100">
            {isTr
              ? 'Thomas 7.3: Hiperbolik Fonksiyonlar, Katenar Eğrileri ve Tanh Dinamiği'
              : 'Thomas 7.3: Hyperbolic Functions, Catenary Curves & Tanh Dynamics'}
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
        <div className="prose prose-invert max-w-none text-xs text-slate-300 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
              <h3 className="text-sm font-bold text-indigo-400 mb-2">
                {isTr ? '1. Hiperbolik Fonksiyonların Tanımı' : '1. Definition of Hyperbolic Functions'}
              </h3>
              <p>
                {isTr
                  ? 'Üstel fonksiyonlar eˣ ve e⁻ˣ doğrusal kombinasyonlarıyla birim hiperbolün (x² - y² = 1) parametrik bileşenlerini oluşturur:'
                  : 'Linear combinations of eˣ and e⁻ˣ parametrize the unit hyperbola x² - y² = 1:'}
              </p>
              <div className="p-2 bg-slate-900 rounded font-mono text-center text-amber-300 my-2">
                {'sinh(x) = (eˣ - e⁻ˣ) / 2,   cosh(x) = (eˣ + e⁻ˣ) / 2,   tanh(x) = sinh(x) / cosh(x)'}
              </div>
              <ul className="list-disc pl-4 space-y-1 text-slate-300">
                <li><strong>cosh(x):</strong> {isTr ? 'Çift fonksiyondur: cosh(-x) = cosh(x), daima cosh(x) ≥ 1' : 'Even function: cosh(-x) = cosh(x), always cosh(x) ≥ 1'}</li>
                <li><strong>sinh(x):</strong> {isTr ? 'Tek fonksiyondur: sinh(-x) = -sinh(x), tüm gerçel sayılarda birebir ve örtendir' : 'Odd function: sinh(-x) = -sinh(x), bijective on ℝ'}</li>
                <li><strong>tanh(x):</strong> {isTr ? 'Asimptotları y = ±1 olan tek fonksiyon, (-1, 1) sınırlı aralık' : 'Odd bounded function with asymptotes y = ±1, range (-1, 1)'}</li>
              </ul>
            </div>

            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
              <h3 className="text-sm font-bold text-emerald-400 mb-2">
                {isTr ? '2. Temel Hiperbolik Özdeşlikler & Altın Durum' : '2. Fundamental Identities & Golden Case'}
              </h3>
              <p>
                {isTr
                  ? 'Trigonometrideki cos² + sin² = 1 özdeşliğinin hiperbolik karşılığı eksi işaretlidir:'
                  : 'Unlike circular cos² + sin² = 1, hyperbolic trigonometry features a minus sign:'}
              </p>
              <div className="p-2 bg-slate-900 rounded font-mono text-center text-emerald-300 my-2">
                {'cosh²(t) - sinh²(t) = 1,   1 - tanh²(t) = sech²(t)'}
              </div>
              <p>
                {isTr
                  ? 'Thomas 7.3 Altın Noktası t = ln(2): cosh(ln 2) = 1.25, sinh(ln 2) = 0.75, tanh(ln 2) = 0.60. Buradan 1.25² - 0.75² = 1.5625 - 0.5625 = 1.0000 kesin olarak doğrulanır.'
                  : 'Thomas 7.3 Golden Case at t = ln(2): cosh(ln 2) = 1.25, sinh(ln 2) = 0.75, tanh(ln 2) = 0.60. Yielding 1.25² - 0.75² = 1.5625 - 0.5625 = 1.0000 exactly.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
              <h3 className="text-sm font-bold text-cyan-400 mb-2">
                {isTr ? '3. Katenar Eğrisi (Asılı Kablo Mekaniği)' : '3. The Catenary (Hanging Cable Mechanics)'}
              </h3>
              <p>
                {isTr
                  ? 'İki kule arasına yalnızca kendi yerçekimi ağırlığı altında asılan homojen bir kablonun oluşturduğu eğri katenardır:'
                  : 'A uniform flexible cable hanging between two supports under its own gravity forms a catenary:'}
              </p>
              <div className="p-2 bg-slate-900 rounded font-mono text-center text-cyan-300 my-2">
                {'y(x) = a · cosh(x / a),   a = T₀ / w (Yatay gerilme / birim ağırlık)'}
              </div>
              <p>
                {isTr
                  ? 'Yay uzunluğu diferansiyeli ds = √(1 + (y\')²) dx = cosh(x/a) dx olur. Toplam kablo uzunluğu S = 2a sinh(L/a) integraliyle kesin hesaplanır.'
                  : 'Arc length differential ds = √(1 + (y\')²) dx = cosh(x/a) dx. Total cable length evaluates directly as S = 2a sinh(L/a).'}
              </p>
            </div>

            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
              <h3 className="text-sm font-bold text-amber-400 mb-2">
                {isTr ? '4. Ters Hiperbolik Fonksiyonlar ve Logaritmik Çözümler' : '4. Inverse Hyperbolics & Logarithmic Inverses'}
              </h3>
              <p>
                {isTr
                  ? 'y = sinh⁻¹(x) veya y = tanh⁻¹(x) denklemleri kuadratik formüle dönüştürülerek doğal logaritmayla ifade edilir:'
                  : 'Solving y = sinh⁻¹(x) or y = tanh⁻¹(x) via quadratic substitution expresses inverses via natural logarithms:'}
              </p>
              <div className="p-2 bg-slate-900 rounded font-mono text-center text-amber-300 my-2">
                {'sinh⁻¹(x) = ln(x + √(x² + 1)),   tanh⁻¹(x) = ½ ln((1 + x) / (1 - x)) (|x| < 1)'}
              </div>
              <p>
                {isTr
                  ? 'Türevleri cebirsel kök fonksiyonlarıdır: d/dx sinh⁻¹(x) = 1 / √(1 + x²).'
                  : 'Their derivatives are algebraic functions: d/dx sinh⁻¹(x) = 1 / √(1 + x²).'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Traps */}
      {activeTab === 'traps' && (
        <div className="space-y-4">
          <div className="bg-rose-950/40 border border-rose-800/60 rounded-xl p-4">
            <h3 className="text-sm font-bold text-rose-300 mb-1 flex items-center gap-2">
              <span>⚠️ Tuzak 1:</span> {isTr ? 'cosh² - sinh² Eksi İşaretini Trigonometriyle Karıştırmak' : 'Confusing cosh² - sinh² with Circular cos² + sin²'}
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              {isTr
                ? 'Trigonometride cos²(t) + sin²(t) = 1 iken, hiperbolik fonksiyonda cosh²(t) - sinh²(t) = 1 dir. Benzer şekilde (cosh x)\' türevi trigonometrideki gibi eksi almaz; daima +sinh(x)\'tir!'
                : 'While circular trigonometry states cos²(t) + sin²(t) = 1, hyperbolic trigonometry requires cosh²(t) - sinh²(t) = 1. Furthermore, d/dx cosh(x) = +sinh(x), with no negative sign!'}
            </p>
          </div>

          <div className="bg-rose-950/40 border border-rose-800/60 rounded-xl p-4">
            <h3 className="text-sm font-bold text-rose-300 mb-1 flex items-center gap-2">
              <span>⚠️ Tuzak 2:</span> {isTr ? 'Ters Hiperbolik Fonksiyonların Tanım Kümesi Kısıtlamaları' : 'Domain Restrictions in Inverse Hyperbolic Functions'}
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              {isTr
                ? 'tanh⁻¹(x) yalnızca -1 < x < 1 açık aralığında tanımlıdır; x = ±1 noktalarında düşey asimptot vardır. cosh⁻¹(x) ise yalnızca x ≥ 1 için reel değerlidir (cosh(x) hiçbir zaman 1\'den küçük olamaz).'
                : 'tanh⁻¹(x) is strictly restricted to -1 < x < 1 with vertical asymptotes at ±1. cosh⁻¹(x) requires x ≥ 1 since cosh(x) is never less than 1.'}
            </p>
          </div>

          <div className="bg-rose-950/40 border border-rose-800/60 rounded-xl p-4">
            <h3 className="text-sm font-bold text-rose-300 mb-1 flex items-center gap-2">
              <span>⚠️ Tuzak 3:</span> {isTr ? 'Asılı Kablonun Parabol Olduğunu Varsaymak' : 'Assuming a Hanging Cable is a Parabola'}
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              {isTr
                ? 'Asma köprülerde yatay yol tabliyesi eşit aralıklarla kabloyu aşağı çektiğinde yük yatayda homojenleşerek kabloyu parabol yapar. Fakat kendi ağırlığı altında serbest asılı bir kablo daima katenardır (y = a cosh(x/a)).'
                : 'Suspension bridge cables carrying uniform horizontal deck loads approach parabolas. However, any cable hanging freely under its own weight is strictly a catenary (y = a cosh(x/a)).'}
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
        <span>{isTr ? 'Geliştirici:' : 'Developer:'} <strong className="text-slate-400">Kenan AY</strong> | Thomas’ Calculus 13e Bölüm 7.3 (s. 439–448)</span>
      </div>
    </section>
  );
}
