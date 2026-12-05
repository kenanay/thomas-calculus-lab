'use client';

import React, { useState } from 'react';

interface TrigIntegralsLessonProps {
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

export function TrigIntegralsLesson({ locale }: TrigIntegralsLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'theory' | 'traps' | 'quiz'>('theory');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const quizQuestions: readonly QuizQuestion[] = [
    {
      id: 1,
      questionTr: '∫ sin³(x) cos²(x) dx integralinde doğru entegrasyon stratejisi ve değişken dönüşümü nedir?',
      questionEn: 'In ∫ sin³(x) cos²(x) dx, what is the correct integration strategy and substitution?',
      optionsTr: [
        'Kosinüsün karesi açılır ve u = sin(x) dönüşümü yapılır.',
        'Sinüsün kuvveti tek (m=3) olduğundan bir adet sin(x) dx ayrılır, kalan sin²(x) yerine 1 - cos²(x) yazılarak u = cos(x) dönüşümü yapılır.',
        'Doğrudan kısmi integrasyon ile u = sin³(x) seçilir.',
        'Tanjanta çevrilerek sekant integrali alınır.'
      ],
      optionsEn: [
        'Expand cos²(x) and substitute u = sin(x).',
        'Since the power of sine is odd (m=3), factor out sin(x) dx, replace remaining sin²(x) with 1 - cos²(x), and substitute u = cos(x).',
        'Direct integration by parts choosing u = sin³(x).',
        'Convert to tangent and integrate secant.'
      ],
      correctIndex: 1,
      explanationTr: 'Tek kuvvete sahip çarpan (sin³ x), bir tanesi diferansiyel için ayrılınca geriye çift kuvvet (sin² x) bırakır. Pisagor özdeşliği ile diğer fonksiyona (cos x) çevrilerek polinom integrasyonuna indirgenir.',
      explanationEn: 'An odd power leaves an even power when one factor is reserved for du. Pythagorean identity converts the rest to the other function, turning the integral into a simple polynomial in u.'
    },
    {
      id: 2,
      questionTr: '∫ sin²(x) cos²(x) dx integralinde her iki kuvvet de çift olduğunda standart u-dönüşümü neden doğrudan çalışmaz ve hangi özdeşlik zorunludur?',
      questionEn: 'In ∫ sin²(x) cos²(x) dx, why does standard u-substitution fail directly, and which identities are required?',
      optionsTr: [
        'İntegrand süreksiz olduğu için integral hesaplanamaz.',
        'Tek kuvvet bulunmadığından du diferansiyeli için çarpan ayrılamaz; bu yüzden yarım açı özdeşlikleri (sin² x = (1-cos 2x)/2, vb.) uygulanarak kuvvet 1\'e düşürülür.',
        'Sadece L\'Hôpital kuralı uygulanabilir.',
        'İki kez kısmi integrasyon yapılması zorunludur.'
      ],
      optionsEn: [
        'The integrand is discontinuous so the integral does not exist.',
        'With no odd factor available to form du, standard substitution fails; half-angle identities (sin² x = (1-cos 2x)/2, etc.) must be applied to reduce powers.',
        'Only L\'Hôpital\'s rule can be used.',
        'Integration by parts must be applied twice.'
      ],
      correctIndex: 1,
      explanationTr: 'Her iki kuvvet çift olduğunda tek çarpan ayrılamaz (ayrılırsa köklü ifadeler doğar). Çözüm yarım açı özdeşlikleri ile çift açılı kosinüs dalgalarına indirgemektir.',
      explanationEn: 'When both exponents are even, peeling off a single factor introduces square roots. Half-angle power reduction identities are mathematically necessary.'
    },
    {
      id: 3,
      questionTr: '∫_{-π}^π sin(mx) cos(nx) dx integrali Fourier serilerinde ve harmonik analizde neden her zaman 0 değerini verir?',
      questionEn: 'Why does the integral ∫_{-π}^π sin(mx) cos(nx) dx always evaluate to 0 in Fourier analysis?',
      optionsTr: [
        'm ve n katsayıları birbirine eşit olduğunda sonsuza gider.',
        'sin(mx) tek fonksiyon, cos(nx) çift fonksiyondur; çarpımları tek bir fonksiyon üretir ve simetrik [-π, π] aralığında tek fonksiyonun integrali daima 0\'dır (Trigonometrik Ortogonallik).',
        'Dalgalar birbirini faz farkı olmadan yok eder.',
        'Yalnızca m = 0 durumunda geçerlidir.'
      ],
      optionsEn: [
        'It diverges to infinity when m equals n.',
        'sin(mx) is an odd function while cos(nx) is even; their product is strictly odd, and the integral of an odd function over symmetric [-π, π] is identically 0 (Trigonometric Orthogonality).',
        'Waves cancel without any phase difference.',
        'It is valid only when m = 0.'
      ],
      correctIndex: 1,
      explanationTr: 'Tek × Çift = Tek fonksiyondur. Simetrik aralıkta [-L, L] tek fonksiyonun integrali daima sıfırdır. Bu özellik Fourier serilerinin mod ayrışımının matematiksel temelidir.',
      explanationEn: 'Odd × Even produces an odd function. Any odd function integrated over a symmetric interval [-L, L] vanishes, which is the foundational basis for Fourier mode decoupling.'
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
            ? 'Thomas 8.3: Trigonometrik İntegraller, Kuvvet İndirgeme ve Ortogonallik'
            : 'Thomas 8.3: Trigonometric Integrals, Power Reduction & Orthogonality'}
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          {isTr
            ? 'Thomas\' Calculus 13e s. 469–475 temel alınarak; Pisagor özdeşlikleri, tek/çift kuvvet stratejileri, yarım açı formülleri, sekant-tanjant dönüşümleri ve Fourier spektral harmonik köprüsü.'
            : 'Based on Thomas\' Calculus 13e pp. 469–475; Pythagorean identities, odd/even power strategies, half-angle formulas, secant-tangent transformations, and Fourier spectral harmonic bridge.'}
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
              {isTr ? 'Tarihsel ve Fiziksel Bağlam' : 'Historical & Physical Context'}
            </h3>
            <p>
              {isTr
                ? 'Trigonometrik fonksiyonların çarpımları ve kuvvetlerinin integrasyonu, dalga teorisi, akustik, kuantum dalga mekaniği ve gök mekaniğinde periyodik hareketleri çözmek için 18. yüzyıldan itibaren Euler, Fourier ve Lagrange tarafından sistemleştirilmiştir. Periyodik bir sinyali enerji bileşenlerine ayrıştırırken karşımıza çıkan integraller, temel trigonometrik özdeşlikler sayesinde cebirsel polinom integrasyonuna indirgenir.'
                : 'The integration of trigonometric products and powers was systematized throughout the 18th century by Euler, Fourier, and Lagrange to solve periodic motions in wave mechanics, celestial mechanics, and acoustics. Integrals arising from decomposing periodic signals into harmonic energies reduce directly to algebraic polynomial integrals via trigonometric identities.'}
            </p>
          </section>

          {/* Layer 2: Mathematical Taxonomy */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                2
              </span>
              {isTr ? 'Matematiksel Taksonomi ve Karar Ağacı' : 'Mathematical Taxonomy & Decision Tree'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-2">
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <span className="text-xs font-bold text-cyan-400 block mb-1">
                  Durum 1: m Tek (Odd m)
                </span>
                <p className="text-xs text-slate-400">
                  sin(x) dx ayrılır, sin²(x) = 1 - cos²(x) yazılır, u = cos(x) dönüşümü yapılır.
                </p>
              </div>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <span className="text-xs font-bold text-amber-400 block mb-1">
                  Durum 2: n Tek (Odd n)
                </span>
                <p className="text-xs text-slate-400">
                  cos(x) dx ayrılır, cos²(x) = 1 - sin²(x) yazılır, u = sin(x) dönüşümü yapılır.
                </p>
              </div>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <span className="text-xs font-bold text-purple-400 block mb-1">
                  Durum 3: m ve n İkisi de Çift
                </span>
                <p className="text-xs text-slate-400">
                  Yarım açı formülleri: sin²(x) = (1 - cos 2x)/2 ve cos²(x) = (1 + cos 2x)/2 uygulanır.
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
              {isTr ? 'Altın Örnek 1: Tek Sinüs Kuvveti (∫₀^{π/2} sin³(x) cos²(x) dx)' : 'Golden Case 1: Odd Sine Power (∫₀^{π/2} sin³(x) cos²(x) dx)'}
            </h3>
            <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 font-mono text-xs text-cyan-300 leading-relaxed">
              ∫ sin³(x) cos²(x) dx = ∫ (1 - cos²(x)) cos²(x) · sin(x) dx<br />
              u = cos(x), du = -sin(x) dx ⟹ -∫ (u² - u⁴) du = -u³/3 + u⁵/5 + C<br />
              [0, π/2] sınırlarında: [-(cos³ x)/3 + (cos⁵ x)/5]₀^{'{π/2}'} = 0 - (-1/3 + 1/5) = 2/15 ≈ 0.133333.
            </div>
          </section>

          {/* Layer 4: Golden Case 2 */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                4
              </span>
              {isTr ? 'Altın Örnek 2: Tek Kosinüs Kuvveti (∫₀^{π/2} cos³(x) dx)' : 'Golden Case 2: Odd Cosine Power (∫₀^{π/2} cos³(x) dx)'}
            </h3>
            <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 font-mono text-xs text-amber-300 leading-relaxed">
              ∫ cos³(x) dx = ∫ (1 - sin²(x)) cos(x) dx<br />
              u = sin(x), du = cos(x) dx ⟹ ∫ (1 - u²) du = u - u³/3 + C = sin(x) - (sin³ x)/3 + C<br />
              [0, π/2] sınırlarında: (1 - 1/3) - 0 = 2/3 ≈ 0.666667.
            </div>
          </section>

          {/* Layer 5: Golden Case 3 */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                5
              </span>
              {isTr ? 'Altın Örnek 3: Çift Kuvvetler ve Yarım Açı (∫₀^{π/2} sin²(x) cos²(x) dx)' : 'Golden Case 3: Both Even & Half-Angle (∫₀^{π/2} sin²(x) cos²(x) dx)'}
            </h3>
            <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 font-mono text-xs text-purple-300 leading-relaxed">
              sin(x) cos(x) = sin(2x)/2 ⟹ sin²(x) cos²(x) = sin²(2x)/4 = (1 - cos(4x))/8<br />
              F(x) = x/8 - sin(4x)/32<br />
              [0, π/2] sınırlarında: (π/16 - sin(2π)/32) - 0 = π/16 ≈ 0.196350.
            </div>
          </section>

          {/* Layer 6: Golden Case 4 & Fourier */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                6
              </span>
              {isTr ? 'Altın Örnek 4: Çarpım-Toplam Özdeşlikleri ve Ortogonallik (∫₀^{π/2} sin(3x) cos(2x) dx)' : 'Golden Case 4: Product-to-Sum & Orthogonality (∫₀^{π/2} sin(3x) cos(2x) dx)'}
            </h3>
            <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 font-mono text-xs text-emerald-300 leading-relaxed">
              sin(Ax) cos(Bx) = 1/2 [sin((A-B)x) + sin((A+B)x)]<br />
              A=3, B=2 ⟹ 1/2 [sin(x) + sin(5x)]<br />
              F(x) = -cos(x)/2 - cos(5x)/10 ⟹ F(π/2) - F(0) = 0 - (-1/2 - 1/10) = 3/5 = 0.600000.<br />
              Simetrik aralıkta [-π, π] üzerinde tek fonksiyon olduğundan integral tam 0.000000 (Fourier ortogonalliği).
            </div>
          </section>

          {/* Layer 7: AI Bridge */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                7
              </span>
              {isTr ? 'Yapay Zekâ ve Bilgisayar Bilimi Köprüsü (Fourier Neural Operators)' : 'AI & Computer Science Bridge (Fourier Neural Operators)'}
            </h3>
            <p>
              {isTr
                ? 'Modern bilimsel yapay zekâ modelleri (SciML), fiziksel sistemleri modellemek için Fourier Neural Operator (FNO) mimarisini kullanır. Bu ağlar, uzaysal konvolüsyon yerine veriyi Fourier frekans domenine taşır ve trigonometrik integral ortogonalliği sayesinde her spektral modu bağımsız karmaşık ağırlıklarla filtreler. Bu sayede model hangi çözünürlükte eğitilirse eğitilsin (sıfır ek parametreyle) sonsuz çözünürlükte tahmin üretebilir (mesh-invariance).'
                : 'Modern Scientific AI (SciML) employs Fourier Neural Operators (FNO) to solve continuous physical systems. Instead of grid-bound spatial convolutions, FNO maps inputs into frequency domain where trigonometric orthogonality decouples each harmonic mode into independent complex learnable weights, enabling resolution-independent zero-shot super-resolution.'}
            </p>
          </section>

          {/* Attribution */}
          <div className="pt-4 border-t border-slate-800 text-xs text-slate-400 flex justify-between items-center">
            <span>Kaynak: <strong>Thomas&apos; Calculus 13e, Bölüm 8.3 (s. 469–475)</strong></span>
            <span>Geliştirici: <strong>Kenan AY</strong></span>
          </div>
        </div>
      )}

      {/* TAB 2: 3 CRITICAL STUDENT TRAPS */}
      {activeTab === 'traps' && (
        <div className="space-y-4">
          <div className="bg-rose-950/30 border border-rose-800/40 p-4 rounded-xl">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wide block mb-1">
              {isTr ? 'TUZAK 1: ÇİFT KUVVETLERDE U-DÖNÜŞÜMÜ ZORLAMAK' : 'TRAP 1: FORCING U-SUB ON EVEN POWERS'}
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? '∫ sin²(x) dx veya ∫ cos²(x) dx integrallerinde öğrenciler sıklıkla u = sin(x) deyip du = cos(x) dx çarpanı aramaya çalışır. İntegrandda tek bir kosinüs çarpanı olmadığı için bu yaklaşım çıkmaza girer. Çözüm: Yarım açı özdeşliği sin²(x) = (1 - cos 2x)/2 kullanılarak integral birinci derece kosinüse dönüştürülmelidir.'
                : 'In ∫ sin²(x) dx or ∫ cos²(x) dx, students often try u = sin(x) hoping to find du = cos(x) dx. Because no isolated cosine factor exists, this leads to an algebraic dead end. Remedy: Apply half-angle power reduction sin²(x) = (1 - cos 2x)/2.'}
            </p>
          </div>

          <div className="bg-amber-950/30 border border-amber-800/40 p-4 rounded-xl">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wide block mb-1">
              {isTr ? 'TUZAK 2: u = cos(x) DÖNÜŞÜMÜNDE EKSİ İŞARETİNİ UNUTMAK' : 'TRAP 2: DROPPING THE MINUS SIGN IN DU = -SIN(X) DX'}
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? 'u = cos(x) dönüşümünde diferansiyel du = -sin(x) dx olur. İntegralin önüne gelmesi gereken (-) işareti sıkça unutulur ve sonuç yanlış işaretle hesaplanır. Örnek: ∫ sin(x) cos²(x) dx = -cos³(x)/3 + C olmalıdır.'
                : 'Setting u = cos(x) yields du = -sin(x) dx. Forgetting the negative sign causes an inverted area calculation. For example, ∫ sin(x) cos²(x) dx must evaluate to -cos³(x)/3 + C.'}
            </p>
          </div>

          <div className="bg-purple-950/30 border border-purple-800/40 p-4 rounded-xl">
            <span className="text-xs font-bold text-purple-400 uppercase tracking-wide block mb-1">
              {isTr ? 'TUZAK 3: SEKANT VE TANJANT KUVVET STRATEJİLERİNİ KARIŞTIRMAK' : 'TRAP 3: MIXING UP SECANT VS TANGENT REDUCTION'}
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? '∫ sec^m(x) tan^n(x) dx integrallerinde: Eğer sekant kuvveti (m) çift ise sec²(x) dx ayrılıp u = tan(x) yapılır. Eğer tanjant kuvveti (n) tek ise sec(x) tan(x) dx ayrılıp u = sec(x) yapılır. Bu iki stratejiyi birbirine karıştırmak kesirli veya köklü integrallere yol açar.'
                : 'For ∫ sec^m(x) tan^n(x) dx: If secant power (m) is even, reserve sec²(x) dx and set u = tan(x). If tangent power (n) is odd, reserve sec(x) tan(x) dx and set u = sec(x). Mixing these two strategies creates unsolvable fractional expressions.'}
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
