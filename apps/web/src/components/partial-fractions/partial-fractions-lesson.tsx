'use client';

import React, { useState } from 'react';

type PartialFractionsLessonProps = Readonly<{
  locale: 'tr' | 'en';
}>;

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

export function PartialFractionsLesson({ locale }: PartialFractionsLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'theory' | 'traps' | 'quiz'>('theory');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const quizQuestions: readonly QuizQuestion[] = [
    {
      id: 1,
      questionTr: '∫ (x³ + 2) / (x² - 1) dx integralinde ilk olarak hangi matematiksel işlem zorunludur?',
      questionEn: 'In the integral ∫ (x³ + 2) / (x² - 1) dx, what is the mathematically mandatory first step?',
      optionsTr: [
        'Paydayı çarpanlarına ayırıp hemen A / (x - 1) + B / (x + 1) yazmak',
        'Önce polinom bölmesi yapmak (çünkü payın derecesi 3, paydanın derecesi 2 olup rasyonel fonksiyon bileşiktir)',
        'x = sec(θ) trigonometrik dönüşümü uygulamak',
        'Doğrudan u = x² - 1 değişken değiştirmesi yapmak'
      ],
      optionsEn: [
        'Immediately factor the denominator and write A / (x - 1) + B / (x + 1)',
        'Perform polynomial long division first (because deg(P)=3 ≥ deg(Q)=2, making it an improper fraction)',
        'Apply secant trigonometric substitution x = sec(θ)',
        'Directly substitute u = x² - 1'
      ],
      correctIndex: 1,
      explanationTr: 'Basit kesirler ayrışımı yalnız payın derecesi paydadan kesinlikle küçük olduğunda (deg P < deg Q) geçerlidir. deg(P) ≥ deg(Q) durumunda ilk adım her zaman polinom bölmesidir.',
      explanationEn: 'Partial fraction decomposition only applies when the numerator degree is strictly less than the denominator degree. If deg(P) ≥ deg(Q), polynomial long division is strictly required first.'
    },
    {
      id: 2,
      questionTr: '(3x - 1) / (x - 2)² rasyonel ifadesinin doğru basit kesirler ayrışım şablonu nedir?',
      questionEn: 'What is the correct partial fraction decomposition form for (3x - 1) / (x - 2)²?',
      optionsTr: [
        'A / (x - 2)²',
        'A / (x - 2) + B / (x - 2)²',
        'A / (x - 2) + B / (x + 2)',
        '(Ax + B) / (x - 2)²'
      ],
      optionsEn: [
        'A / (x - 2)²',
        'A / (x - 2) + B / (x - 2)²',
        'A / (x - 2) + B / (x + 2)',
        '(Ax + B) / (x - 2)²'
      ],
      correctIndex: 1,
      explanationTr: 'Tekrarlayan doğrusal çarpanlar (x - r)ᵐ için her bir kuvvet (1\'den m\'e kadar) ayrı bir basit kesir terimi olarak yazılmalıdır: A / (x - 2) + B / (x - 2)².',
      explanationEn: 'For repeated linear factors (x - r)ᵐ, every power from 1 to m must have its own partial fraction term: A / (x - 2) + B / (x - 2)².'
    },
    {
      id: 3,
      questionTr: 'State-Space AI modellerinde (S4, Mamba) rasyonel transfer fonksiyonlarının basit kesirler ayrışımı ne tür bir hesaplama avantajı sağlar?',
      questionEn: 'In State-Space AI models (S4, Mamba), what computational advantage does partial fraction decomposition provide?',
      optionsTr: [
        'Modelin parametre sayısını sıfıra indirir.',
        'Rasyonel transfer fonksiyonunu bağımsız birinci derece kutuplara ayrıştırarak durum güncellemelerini O(N) doğrusal karmaşıklıkla paralel konvolüsyona dönüştürür.',
        'Aktivasyon fonksiyonlarına olan ihtiyacı tamamen ortadan kaldırır.',
        'Yalnızca disk belleği tasarrufu sağlar.'
      ],
      optionsEn: [
        'Reduces the model parameter count to zero.',
        'Decomposes high-order rational transfer functions into independent 1st-order poles, enabling fast O(N) parallel convolution for state updates.',
        'Completely removes the need for activation functions.',
        'Only saves hard disk space.'
      ],
      correctIndex: 1,
      explanationTr: 'Transfer fonksiyonu H(s) = ∑ R_k / (s - p_k) basit kesirlerine açıldığında, durum matrisi köşegenleştirilmiş olur ve ardışık durum güncellemeleri FFT ile O(N) sürede hesaplanır.',
      explanationEn: 'Decomposing H(s) = ∑ R_k / (s - p_k) into partial fraction poles diagonalizes the state transition matrix, allowing sequential updates to be computed in O(N) time via FFT.'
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
            ? 'Basit Kesirler Yöntemi ile Rasyonel Fonksiyonların İntegrasyonu'
            : 'Integration of Rational Functions by Partial Fractions'}
        </h2>
        <p className="text-xs text-slate-400 mt-1 max-w-3xl">
          {isTr
            ? 'Thomas’ Calculus 13e Bölüm 8.5 standartlarına tam uyumlu 15 katmanlı pedagojik teori, 3 kritik öğrenci tuzağı ve kavram testi.'
            : 'Fully aligned 15-layer pedagogical theory, 3 critical student traps, and concept quiz conforming to Thomas’ Calculus 13e Chapter 8.5.'}
        </p>

        {/* Tab Navigation */}
        <div
          className="flex gap-2 mt-4"
          role="tablist"
          aria-label={isTr ? 'Ders içeriği sekmeleri' : 'Lesson content tabs'}
        >
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'theory'}
            onClick={() => setActiveTab('theory')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              activeTab === 'theory'
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            {isTr ? '📖 15 Katmanlı Pedagojik Teori' : '📖 15-Layer Theory'}
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'traps'}
            onClick={() => setActiveTab('traps')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              activeTab === 'traps'
                ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            {isTr ? '⚠️ 3 Kritik Öğrenci Tuzağı' : '⚠️ 3 Critical Traps'}
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'quiz'}
            onClick={() => setActiveTab('quiz')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              activeTab === 'quiz'
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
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
          {/* Layer 1: Context & Algebraic Principle */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                1
              </span>
              {isTr ? 'Tarihsel ve Cebirsel Bağlam' : 'Historical & Algebraic Context'}
            </h3>
            <p>
              {isTr
                ? '17. yüzyılın sonlarında Gottfried Wilhelm Leibniz ve Johann Bernoulli, rasyonel fonksiyonların integrasyonunu sistematikleştirmek için temel bir cebirsel gerçek keşfetti: Her rasyonel fonksiyon P(x)/Q(x), paydası doğrusal (x - r) ve indirgenemeyen ikinci dereceden (x² + px + q) çarpanlara ayrılabildiğinde, analitik olarak integrali alınabilen "basit kesirlerin" toplamına dönüştürülebilir.'
                : 'In the late 17th century, Gottfried Wilhelm Leibniz and Johann Bernoulli established that any rational function P(x)/Q(x) can be integrated analytically by decomposing it into elementary partial fractions whose denominators are linear (x - r) or irreducible quadratic (x² + px + q) factors.'}
            </p>
          </section>

          {/* Layer 2: Preliminary Long Division */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                2
              </span>
              {isTr ? 'Ön Adım: Polinom Uzun Bölmesi' : 'Preliminary Step: Polynomial Long Division'}
            </h3>
            <p>
              {isTr
                ? 'Basit kesirler ayrışımı yalnız "öz rasyonel" (proper rational) fonksiyonlarda geçerlidir; yani deg(P) < deg(Q) olmalıdır. Eğer deg(P) ≥ deg(Q) ise, önce polinom bölmesi uygulanarak P(x)/Q(x) = S(x) + R(x)/Q(x) biçiminde bir polinom bölüm S(x) ve öz rasyonel kalan R(x)/Q(x) elde edilir.'
                : 'Partial fraction decomposition strictly applies only to proper rational functions where deg(P) < deg(Q). When deg(P) ≥ deg(Q), polynomial long division must precede decomposition, producing a polynomial quotient S(x) and a proper rational remainder R(x)/Q(x).'}
            </p>
          </section>

          {/* Layer 3: Case 1 Distinct Linear */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                3
              </span>
              {isTr ? 'Durum 1: Farklı Doğrusal Çarpanlar ve Heaviside Örtme Yöntemi' : 'Case 1: Distinct Linear Factors & Heaviside Cover-Up'}
            </h3>
            <p>
              {isTr
                ? 'Payda Q(x) = (x - r₁)(x - r₂)⋯(x - rₖ) şeklinde farklı doğrusal çarpanlara ayrıldığında, ayrışım A₁/(x - r₁) + A₂/(x - r₂) + ⋯ + Aₖ/(x - rₖ) biçimindedir. Oliver Heaviside\'ın geliştirdiği "Örtme Yöntemi" (Cover-Up Method) ile, bir kök x = rᵢ için o çarpan parmakla kapatılır ve kalan ifadede x yerine rᵢ konularak Aᵢ katsayısı anında bulunur.'
                : 'When Q(x) factors into distinct linear roots, decomposition takes the form ∑ A_i / (x - r_i). Oliver Heaviside\'s Cover-Up Method computes each coefficient A_i instantly by covering the factor (x - r_i) in P(x)/Q(x) and evaluating the remaining expression at x = r_i.'}
            </p>
          </section>

          {/* Layer 4: Golden Case 1 */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                4
              </span>
              {isTr ? 'Altın Örnek 1: ∫₂³ (x + 5)/(x² + x - 2) dx = ln(3.2)' : 'Golden Case 1: ∫₂³ (x + 5)/(x² + x - 2) dx = ln(3.2)'}
            </h3>
            <p>
              {isTr
                ? 'x² + x - 2 = (x - 1)(x + 2). Heaviside örtme yöntemiyle: A = (1 + 5)/(1 + 2) = 6/3 = 2; B = (-2 + 5)/(-2 - 1) = 3/(-3) = -1. Böylece ∫ [2/(x - 1) - 1/(x + 2)] dx = 2 ln|x - 1| - ln|x + 2|. [2, 3] sınırlarında sonuç ln(16/5) = ln(3.2) ≈ 1.163151.'
                : 'x² + x - 2 = (x - 1)(x + 2). Cover-up gives A = 2, B = -1. Antiderivative is 2 ln|x - 1| - ln|x + 2|. Evaluating on [2, 3] yields ln(16/5) = ln(3.2) ≈ 1.163151.'}
            </p>
          </section>

          {/* Layer 5: Case 2 Repeated Linear */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                5
              </span>
              {isTr ? 'Durum 2: Tekrarlayan Doğrusal Çarpanlar' : 'Case 2: Repeated Linear Factors'}
            </h3>
            <p>
              {isTr
                ? 'Paydada (x - r)ᵐ kuvveti varsa, ayrışım 1. kuvvetten m. kuvvete kadar tüm terimleri içermelidir: A₁/(x - r) + A₂/(x - r)² + ⋯ + Aₘ/(x - r)ᵐ. Bu terimlerin integrali kuvvet kuralı ile ∫ (x - r)⁻ᵏ dx = -(k - 1)⁻¹(x - r)⁻⁽ᵏ⁻¹⁾ biçiminde cebirsel rasyonel fonksiyonlar üretir.'
                : 'For repeated factors (x - r)ᵐ, terms must include all powers up to m: ∑ A_k / (x - r)ᵏ. Their integrals produce algebraic negative powers via the power rule, alongside the primary logarithm.'}
            </p>
          </section>

          {/* Layer 6: Golden Case 2 */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                6
              </span>
              {isTr ? 'Altın Örnek 2: ∫₀¹ (x + 2)/(x + 1)² dx = ln(2) + 0.5' : 'Golden Case 2: ∫₀¹ (x + 2)/(x + 1)² dx = ln(2) + 0.5'}
            </h3>
            <p>
              {isTr
                ? '(x + 2)/(x + 1)² = 1/(x + 1) + 1/(x + 1)². Ters türev F(x) = ln|x + 1| - 1/(x + 1). [0, 1] sınırlarında F(1) - F(0) = [ln 2 - 1/2] - [ln 1 - 1] = ln 2 + 0.5 ≈ 1.193147.'
                : '(x + 2)/(x + 1)² = 1/(x + 1) + 1/(x + 1)². Antiderivative F(x) = ln|x + 1| - 1/(x + 1). On [0, 1], result is ln(2) + 0.5 ≈ 1.193147.'}
            </p>
          </section>

          {/* Layer 7: Case 3 Irreducible Quadratic */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                7
              </span>
              {isTr ? 'Durum 3: İndirgenemeyen İkinci Derece Çarpanlar' : 'Case 3: Irreducible Quadratic Factors'}
            </h3>
            <p>
              {isTr
                ? 'Δ = b² - 4ac < 0 olan karesel çarpanlar reel köke sahip değildir ve çarpanlarına ayrılamaz. Bu terimlerin payına mutlaka birinci dereceden bir polinom (Ax + B) atanır: (Ax + B)/(x² + px + q). İntegrasyon sonucunda logaritma ln(x² + px + q) ve arktanjant arctan((x + p/2)/k) terimleri doğar.'
                : 'Quadratic factors with negative discriminant cannot factor over the reals. Their numerators must be linear polynomials (Ax + B). Integration decomposes them into logarithmic and arctangent components.'}
            </p>
          </section>

          {/* Layer 8: Golden Case 3 */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                8
              </span>
              {isTr ? 'Altın Örnek 3: ∫₀¹ (4x² - 3x + 2)/((x + 1)(x² + 1)) dx' : 'Golden Case 3: ∫₀¹ (4x² - 3x + 2)/((x + 1)(x² + 1)) dx'}
            </h3>
            <p>
              {isTr
                ? 'Ayrışım: 4.5/(x + 1) - (0.5x + 2.5)/(x² + 1). F(x) = 4.5 ln|x + 1| - 0.25 ln(x² + 1) - 2.5 arctan(x). [0, 1] aralığında F(1) = 4.25 ln 2 - 2.5(π/4) = 4.25 ln 2 - 5π/8 ≈ 0.982381.'
                : 'Decomposition: 4.5/(x + 1) - (0.5x + 2.5)/(x² + 1). F(x) = 4.5 ln|x + 1| - 0.25 ln(x² + 1) - 2.5 arctan(x). Definite integral on [0, 1] is (17/4)ln(2) - (5π/8) ≈ 0.982381.'}
            </p>
          </section>

          {/* Layer 9: Case 4 Improper Division */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                9
              </span>
              {isTr ? 'Durum 4: Polinom Bölmesi Gerektiren Bileşik Rasyonel' : 'Case 4: Improper Rational Function with Long Division'}
            </h3>
            <p>
              {isTr
                ? 'deg(P) ≥ deg(Q) olduğunda bölme zorunludur: (x³ + x² + 1)/(x² + 1) = x + 1 - x/(x² + 1). Polinom kısmı doğrudan x²/2 + x olarak, kalan rasyonel kısım ise u = x² + 1 dönüşümüyle -0.5 ln(x² + 1) olarak entegre edilir.'
                : 'When deg(P) ≥ deg(Q), long division yields (x³ + x² + 1)/(x² + 1) = x + 1 - x/(x² + 1). The polynomial part integrates to x²/2 + x, and the remainder integrates to -0.5 ln(x² + 1).'}
            </p>
          </section>

          {/* Layer 10: Golden Case 4 */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                10
              </span>
              {isTr ? 'Altın Örnek 4: ∫₀¹ (x³ + x² + 1)/(x² + 1) dx = 1.5 - 0.5 ln(2)' : 'Golden Case 4: ∫₀¹ (x³ + x² + 1)/(x² + 1) dx = 1.5 - 0.5 ln(2)'}
            </h3>
            <p>
              {isTr
                ? 'Ters türev F(x) = x²/2 + x - 0.5 ln(x² + 1). [0, 1] aralığında F(1) = 0.5 + 1 - 0.5 ln 2 = 1.5 - 0.5 ln 2 ≈ 1.153426.'
                : 'Antiderivative F(x) = x²/2 + x - 0.5 ln(x² + 1). Evaluating on [0, 1] gives 1.5 - 0.5 ln(2) ≈ 1.153426.'}
            </p>
          </section>

          {/* Layer 11: FTC Derivative Proof */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                11
              </span>
              {isTr ? 'Kalkülüsün Temel Teoremi (FTC) ve Türev İspatı' : 'Fundamental Theorem of Calculus (FTC) Proof'}
            </h3>
            <p>
              {isTr
                ? 'Bulunan analitik ters türevin d/dx [F(x)] türevi alındığında, ortak payda eşitlenerek orijinal P(x)/Q(x) ifadesine kesinlikle eşit olduğu cebirsel ve sayısal (Δ < 10⁻⁴) olarak ispatlanır.'
                : 'Differentiating the analytical antiderivative F\'(x) and recombining over a common denominator proves algebraically and numerically (Δ < 10⁻⁴) that it recovers the exact original integrand.'}
            </p>
          </section>

          {/* Layer 12: Denominator Factorization */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                12
              </span>
              {isTr ? 'Paydanın Çarpanlara Ayrılması ve Diskriminant Testi' : 'Denominator Factorization & Discriminant Test'}
            </h3>
            <p>
              {isTr
                ? 'İkinci derece terimler ax² + bx + c için diskriminant Δ = b² - 4ac incelenir. Δ > 0 ise iki farklı reel kök (Durum 1), Δ = 0 ise çift katlı reel kök (Durum 2), Δ < 0 ise indirgenemeyen karesel çarpan (Durum 3) geçerlidir.'
                : 'For quadratic denominators ax² + bx + c, the discriminant Δ = b² - 4ac determines whether roots are distinct real (Case 1, Δ > 0), repeated real (Case 2, Δ = 0), or irreducible complex conjugate pairs (Case 3, Δ < 0).'}
            </p>
          </section>

          {/* Layer 13: AI State-Space Models */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                13
              </span>
              {isTr ? 'Yapay Zekâ Köprüsü: State-Space Modelleri (S4, Mamba) ve Kutup Ayrışımı' : 'AI Bridge: State-Space Models (S4, Mamba) & Pole Decomposition'}
            </h3>
            <p>
              {isTr
                ? 'Modern derin öğrenme State-Space Modellerinde (SSM, S4, Mamba), girdi dizileri sürekli diferansiyel sistemlerle h\'(t) = Ah(t) + Bx(t) modellenir. Transfer fonksiyonu H(s) = C(sI - A)⁻¹B + D rasyonel bir fonksiyon olup, basit kesirler ayrışımı ile H(s) = ∑ Rₖ/(s - pₖ) biçimine getirilir. Her kutup (pole) zamanda bağımsız bir üstel sönüm modunu e^{pₖ t} temsil eder ve O(N) sürede hesaplama imkânı tanır.'
                : 'Modern State-Space Models (SSMs, S4, Mamba) parameterize sequence dynamics via h\'(t) = Ah(t) + Bx(t). The transfer function H(s) is decomposed via partial fractions into decoupled modal poles ∑ R_k / (s - p_k), allowing linear-time O(N) parallel convolution.'}
            </p>
          </section>

          {/* Layer 14: Polyglot Equivalence */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                14
              </span>
              {isTr ? 'Çoklu Dil Algoritmik Eşdeğerliği' : 'Polyglot Algorithmic Equivalence'}
            </h3>
            <p>
              {isTr
                ? 'Python, TypeScript, C++17 ve Rust dillerinde yazılmış kod ikizleri, aynı rasyonel modeller için makine duyarlılığında birebir özdeş çıktılar (1.163151, 1.193147, 0.982381, 1.153426) üretir.'
                : 'Identical computational logic across Python, TypeScript, C++17, and Rust yields bitwise-consistent golden values across all 4 rational models.'}
            </p>
          </section>

          {/* Layer 15: Epistemological Synthesis */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                15
              </span>
              {isTr ? 'Epistemolojik Sonuç' : 'Epistemological Conclusion'}
            </h3>
            <p>
              {isTr
                ? 'Basit kesirler yöntemi, karmaşık bir bütünün parçalanabilirliğinin (modularity) kalkülüsteki zaferidir. Karmaşık bir rasyonel oran, cebirsel ayrışım sayesinde en yalın yapı taşlarına (logaritma, rasyonel kuvvetler ve arktanjant) ayrılarak çözülür.'
                : 'The method of partial fractions epitomizes the power of modular algebraic decomposition in calculus: intractable rational systems collapse into elementary building blocks of logarithms, algebraic powers, and arctangents.'}
            </p>
          </section>
        </div>
      )}

      {/* TAB 2: TRAPS */}
      {activeTab === 'traps' && (
        <div className="space-y-4">
          <div className="bg-rose-950/30 border border-rose-800/40 p-4 rounded-xl">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wide block mb-1">
              {isTr ? 'TUZAK 1: POLİNOM BÖLMESİ YAPMADAN PARÇALAMAYA BAŞLAMAK' : 'TRAP 1: ATTEMPTING DECOMPOSITION WITHOUT POLYNOMIAL DIVISION'}
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? 'En yaygın öğrenci hatası: Payın derecesi paydadan büyük veya eşitken (deg P ≥ deg Q) doğrudan A/(x - r) + B/(x - s) şablonu kurmaktır. Bu durumda bilinmeyen katsayılar için çelişkili veya eksik denklemler doğar. Önce mutlaka polinom bölmesi yapılmalıdır.'
                : 'Attempting partial fractions when deg(P) ≥ deg(Q) yields inconsistent linear systems. Polynomial long division must always be executed first.'}
            </p>
          </div>

          <div className="bg-amber-950/30 border border-amber-800/40 p-4 rounded-xl">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wide block mb-1">
              {isTr ? 'TUZAK 2: TEKRARLAYAN ÇARPANLARDA TÜM KUVVETLERİ YAZMAMAK' : 'TRAP 2: OMITTING INTERMEDIATE POWERS OF REPEATED FACTORS'}
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? 'Paydada (x - r)² varken yalnızca A/(x - r)² terimi yazılıp A₁/(x - r) birinci derece terimi unutulursa, serbestlik derecesi eksik kalır ve katsayılar bulunamaz. Her kuvvet için 1\'den m\'e kadar ayrı bir kesir yazılmalıdır.'
                : 'For (x - r)², writing only A/(x - r)² without the linear term B/(x - r) lacks the required degree of freedom, preventing solution.'}
            </p>
          </div>

          <div className="bg-purple-950/30 border border-purple-800/40 p-4 rounded-xl">
            <span className="text-xs font-bold text-purple-400 uppercase tracking-wide block mb-1">
              {isTr ? 'TUZAK 3: İNDİRGENEMEYEN KARESEL PAYDAYA SABİT PAY YAZMAK' : 'TRAP 3: USING CONSTANT NUMERATOR ON IRREDUCIBLE QUADRATICS'}
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? 'x² + 1 veya x² + 4 gibi ikinci dereceden indirgenemeyen bir çarpanın payına yalnızca sabit A yazmak büyük bir hatadır. Doğru form (Ax + B)/(x² + 1) olup x terimi logaritmaya, sabit terim ise arktanjanta entegre olur.'
                : 'Assigning a constant numerator A instead of the linear form (Ax + B) over irreducible quadratics (x² + 1) fails to capture the logarithmic derivative term.'}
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
