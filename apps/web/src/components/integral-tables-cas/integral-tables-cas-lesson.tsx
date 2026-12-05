'use client';

import React, { useState } from 'react';

type IntegralTablesCasLessonProps = Readonly<{
  locale: 'tr' | 'en';
}>;

export function IntegralTablesCasLesson({ locale }: IntegralTablesCasLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'theory' | 'traps' | 'quiz'>('theory');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const quizQuestions = [
    {
      id: 1,
      questionTr: 'İntegral tablolarındaki indirgeme bağıntıları (reduction formulas) hangi matematiksel teknikten türetilir?',
      questionEn: 'From which mathematical technique are table reduction formulas derived?',
      optionsTr: [
        'Kısmi integrasyonun (integration by parts) ardışık uygulanmasından',
        'Yalnızca L\'Hôpital kuralından',
        'Matris determinantlarının çarpımından',
        'Grafiksel alan yaklaşımlarından'
      ],
      optionsEn: [
        'Successive application of integration by parts',
        'Solely from L\'Hôpital\'s rule',
        'Multiplication of matrix determinants',
        'Graphical area approximations'
      ],
      correctIndex: 0,
      explanationTr: 'İndirgeme bağıntıları, integral kuvvetini adım adım düşürmek için kısmi integrasyon formülü ∫ u dv = uv - ∫ v du kullanılarak türetilir.',
      explanationEn: 'Reduction formulas are established via integration by parts to systematically lower polynomial or trigonometric powers.'
    },
    {
      id: 2,
      questionTr: 'İki farklı CAS motoru aynı integral için F₁(x) ve F₂(x) şeklinde farklı görünen ifadeler verdiğinde ne yapılmalıdır?',
      questionEn: 'When two CAS engines output seemingly different expressions F₁(x) and F₂(x), what must be verified?',
      optionsTr: [
        'Her ikisinin de yanlış olduğunu varsayıp sayısal hesaplamayı bırakmak',
        'F₁(x) - F₂(x) = C (sabit) olduğunu veya her ikisinin de türevinin integrande F\'(x) = f(x) eşit olduğunu kontrol etmek',
        'Her zaman alfabetik olarak ilk gelen programın sonucunu seçmek',
        'Yalnızca x = 0 noktasındaki değerleri eşitlemeye çalışmak'
      ],
      optionsEn: [
        'Assume both are wrong and abandon computation',
        'Verify that F₁(x) - F₂(x) = C (constant) or confirm both satisfy F\'(x) = f(x)',
        'Always pick the program that comes first alphabetically',
        'Only compare values at x = 0'
      ],
      correctIndex: 1,
      explanationTr: 'Ters türevler keyfi bir sabit farkıyla özdeştir. Cebirsel veya trigonometrik özdeşlikler kullanıldığında türevlerin f(x)\'e eşitliği veya farkın sabitliği doğrulanır.',
      explanationEn: 'Antiderivatives are unique up to an arbitrary constant. Equality of derivatives F\'(x) = f(x) or constancy of difference proves equivalence.'
    },
    {
      id: 3,
      questionTr: 'AlphaProof ve Lean 4 gibi nöro-sembolik yapay zekâ mimarilerinde sembolik halüsinasyonlar nasıl elenir?',
      questionEn: 'How are symbolic hallucinations eliminated in neuro-symbolic AI engines like AlphaProof and Lean 4?',
      optionsTr: [
        'Modelin parametrelerini rasgele sıfırlayarak',
        'Önerilen sembolik ters türevin biçimsel diferansiyel denetimi ve yüksek duyarlıklı sayısal kuadratür doğrulaması ile',
        'Yalnızca eğitim verisini iki katına çıkararak',
        'Matematiksel ispatları tamamen kaldırarak'
      ],
      optionsEn: [
        'By randomly zeroing model weights',
        'Through formal symbolic differentiation check and high-precision numerical quadrature validation',
        'Solely by doubling the pre-training dataset',
        'By completely removing mathematical proofs'
      ],
      correctIndex: 1,
      explanationTr: 'Sinir ağının önerdiği aday formüller, çekirdek diferansiyel motoru F̂\'(x) ≡ f(x) ve kuadratür |ΔI| < 10⁻⁴ testlerinden başarıyla geçerse doğrulanmış kabul edilir.',
      explanationEn: 'Neural candidate formulas are certified only if they pass formal symbolic differentiation F̂\'(x) ≡ f(x) and numerical quadrature error bounds.'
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
            ? 'İntegral Tabloları ve Bilgisayarlı Cebir Sistemleri (CAS)'
            : 'Integral Tables and Computer Algebra Systems (CAS)'}
        </h2>
        <p className="text-xs text-slate-400 mt-1 max-w-3xl">
          {isTr
            ? 'Thomas’ Calculus 13e Bölüm 8.6 standartlarına tam uyumlu 15 katmanlı teori, 3 kritik öğrenci tuzağı ve kavram testi.'
            : 'Fully aligned 15-layer pedagogical theory, 3 critical student traps, and concept quiz conforming to Thomas’ Calculus 13e Chapter 8.6.'}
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
          {/* Layer 1: Context & Historical Shift */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                1
              </span>
              {isTr ? 'Tarihsel ve Teknolojik Bağlam' : 'Historical & Technological Context'}
            </h3>
            <p>
              {isTr
                ? '19. ve 20. yüzyıllarda mühendisler ve matematikçiler, yüzlerce sayfalık el kitaplarında (CRC Standard Mathematical Tables, Gradshteyn-Ryzhik) kataloglanmış integral tablolarına güveniyordu. 20. yüzyılın sonlarında bu tablolar, sembolik algoritmalar (Risch algoritması) çalıştıran Bilgisayarlı Cebir Sistemlerine (CAS: SymPy, Mathematica, Maple, Maxima) evrildi.'
                : 'For centuries, engineers and scientists relied on massive printed handbooks of integral tables. In modern computational science, these cataloged formulas are augmented and automated by Computer Algebra Systems (CAS) implementing formal symbolic integration algorithms.'}
            </p>
          </section>

          {/* Layer 2: Table Architecture */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                2
              </span>
              {isTr ? 'İntegral Tablolarının Şablon Mimarisi' : 'Integral Table Architecture'}
            </h3>
            <p>
              {isTr
                ? 'İntegral tabloları cebirsel formlarına göre bölümlere ayrılır: (a + bu) içeren formlar, √(a² - u²) içeren köklü formlar, trigonometrik çarpımlar, üstel/logaritmik bileşimler ve yüksek kuvvetleri indirgeyen rekürsif bağıntılar.'
                : 'Table catalogs organize antiderivatives by functional forms: linear denominators (a + bu), radicals √(a² ± u²), trigonometric powers, and recurrence relations.'}
            </p>
          </section>

          {/* Layer 3: Reduction Formulas */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                3
              </span>
              {isTr ? 'İndirgeme Bağıntıları (Reduction Formulas)' : 'Reduction Formulas'}
            </h3>
            <p>
              {isTr
                ? 'İndirgeme bağıntıları, bir integrali aynı türden fakat daha düşük dereceli veya daha düşük kuvvetli bir integrale bağlayan yinelemeli formüllerdir: ∫ xⁿ e^(ax) dx = (xⁿ e^(ax))/a - (n/a) ∫ xⁿ⁻¹ e^(ax) dx. Kısmi integrasyonun ardışık adımlarını tek bir formülde paketler.'
                : 'Reduction formulas connect an integral with high powers to an integral of the same form with lower power: ∫ xⁿ e^(ax) dx = (xⁿ e^(ax))/a - (n/a) ∫ xⁿ⁻¹ e^(ax) dx.'}
            </p>
          </section>

          {/* Layer 4: Golden Case 1 */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                4
              </span>
              {isTr ? 'Altın Örnek 1: ∫₀¹ x² e^(2x) dx = (e² - 1)/4 ≈ 1.597264' : 'Golden Case 1: ∫₀¹ x² e^(2x) dx = (e² - 1)/4 ≈ 1.597264'}
            </h3>
            <p>
              {isTr
                ? 'n = 2, a = 2 için iki kademeli indirgeme formülü uygulandığında: F(x) = e^(2x) [x²/2 - x/2 + 1/4]. [0, 1] sınırlarında: F(1) - F(0) = e²(1/4) - 1(1/4) = (e² - 1)/4 ≈ 1.597264.'
                : 'Applying the two-step reduction formula yields F(x) = e^(2x) [x²/2 - x/2 + 1/4]. On [0, 1], evaluation gives (e² - 1)/4 ≈ 1.597264.'}
            </p>
          </section>

          {/* Layer 5: Substitution into Tables */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                5
              </span>
              {isTr ? 'Değişken Değiştirme ile Tablo Eşleme' : 'Substitution into Table Templates'}
            </h3>
            <p>
              {isTr
                ? 'İntegrand ilk bakışta tabloda yer almayabilir. Uygun bir u = g(x) dönüşümü yapılarak diferansiyel du = g\'(x) dx ile birlikte ifade standart bir tablo şablonuna dönüştürülür.'
                : 'Many integrands match table templates only after an algebraic substitution u = g(x) and differential conversion du = g\'(x) dx.'}
            </p>
          </section>

          {/* Layer 6: Golden Case 2 */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                6
              </span>
              {isTr ? 'Altın Örnek 2: ∫₀² x / √(4 + x⁴) dx = 0.5 ln(2 + √5) ≈ 0.721818' : 'Golden Case 2: ∫₀² x / √(4 + x⁴) dx = 0.5 ln(2 + √5) ≈ 0.721818'}
            </h3>
            <p>
              {isTr
                ? 'u = x², du = 2x dx yapılarak Tablo Formülü 26\'ya (∫ du/√(a² + u²)) dönüştürülür: F(x) = 0.5 ln(x² + √(4 + x⁴)). [0, 2] aralığında sonuç 0.5 ln(2 + √5) ≈ 0.721818.'
                : 'With u = x², matches Table Formula 26. Evaluating on [0, 2] yields 0.5 ln(2 + √5) ≈ 0.721818.'}
            </p>
          </section>

          {/* Layer 7: CAS Internal Architecture */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                7
              </span>
              {isTr ? 'CAS Motorlarının Çalışma Prensibi' : 'Internal Architecture of CAS Engines'}
            </h3>
            <p>
              {isTr
                ? 'Modern CAS sistemleri (SymPy, Maxima, Mathematica) Risch algoritmasını ve örüntü eşleme kurallarını çalıştırır. Diferansiyel cebir kuralları uyarınca bir fonksiyonun ters türevinin elemanter fonksiyonlar cinsinden ifade edilip edilemeyeceğini kesin olarak belirler.'
                : 'Modern CAS engines execute the Risch algorithm and pattern-matching heuristics, systematically deciding whether an elementary antiderivative exists in closed form.'}
            </p>
          </section>

          {/* Layer 8: Nonequivalent-Looking Forms */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                8
              </span>
              {isTr ? 'Görünüşte Farklı Ancak Eşdeğer CAS Çıktıları' : 'Seemingly Different but Equivalent CAS Forms'}
            </h3>
            <p>
              {isTr
                ? 'Farklı CAS programları aynı integral için tamamen farklı görünen sembolik ifadeler üretebilir. Bu formlar logaritmik, trigonometrik veya hiperbolik özdeşliklerle birbirine dönüştürülebilir ve sabit bir fark (F₁ - F₂ = C) içerir.'
                : 'Different CAS software frequently return non-identical expressions for the same integrand. These forms differ only by constant shifts or algebraic/hyperbolic identities.'}
            </p>
          </section>

          {/* Layer 9: Golden Case 3 */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                9
              </span>
              {isTr ? 'Altın Örnek 3: ∫₀⁰·⁶ 1 / (1 - x²) dx = ln 2 ≈ 0.693147' : 'Golden Case 3: ∫₀⁰·⁶ 1 / (1 - x²) dx = ln 2 ≈ 0.693147'}
            </h3>
            <p>
              {isTr
                ? 'Maple F(x) = 0.5 ln((1+x)/(1-x)) verirken SymPy F(x) = artanh(x) verir. İkisi de (-1, 1) aralığında özdeştir. [0, 0.6] aralığında integral değeri ln 2 ≈ 0.693147.'
                : 'Maple produces the logarithmic quotient form while SymPy returns artanh(x). Both are identical on (-1, 1), yielding ln 2 ≈ 0.693147 on [0, 0.6].'}
            </p>
          </section>

          {/* Layer 10: Spurious Discontinuities */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                10
              </span>
              {isTr ? 'CAS Sahte Tekillikleri (Spurious Discontinuities)' : 'CAS Spurious Discontinuities & Branch Cuts'}
            </h3>
            <p>
              {isTr
                ? 'CAS sistemlerinin en tehlikeli hatası: İntegrandın her yerde sürekli ve pozitif olduğu durumlarda, yarım-açı tanjant veya arktanjant dönüşümünün dal kesimleri (branch cuts) sebebiyle sahte süreksizlik atlamaları üretmesidir.'
                : 'A critical pitfall of naive CAS is the generation of spurious step discontinuities when applying half-angle tangent transformations across branch cuts.'}
            </p>
          </section>

          {/* Layer 11: Golden Case 4 */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                11
              </span>
              {isTr ? 'Altın Örnek 4: ∫₀^π 1 / (2 + cos x) dx = π / √3 ≈ 1.813799' : 'Golden Case 4: ∫₀^π 1 / (2 + cos x) dx = π / √3 ≈ 1.813799'}
            </h3>
            <p>
              {isTr
                ? 'Naive CAS x = π noktasında süreksiz bir atlama yaparak [0, 2π] aralığında hatalı 0 sonucunu verir. Düzeltilmiş sürekli F(x) ise [0, π] için π/√3 ≈ 1.813799 ve [0, 2π] için 2π/√3 ≈ 3.627599 sonucunu tam doğrular.'
                : 'Naive CAS jumps discontinuously at x = π. Continuous branch correction properly yields π/√3 ≈ 1.813799 on [0, π] and 2π/√3 ≈ 3.627599 on [0, 2π].'}
            </p>
          </section>

          {/* Layer 12: Numerical Quadrature Validation */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                12
              </span>
              {isTr ? 'Sayısal Kuadratür ile Çapraz Doğrulama' : 'Numerical Quadrature Cross-Validation'}
            </h3>
            <p>
              {isTr
                ? 'Sembolik bir CAS sonucu asla tek başına mutlak kabul edilmemelidir. Bağımsız bir sayısal kuadratür (Simpson veya Gauss-Kronrod) ile F(b) - F(a) farkı test edilerek |ΔI| < 10⁻⁴ şartı aranmalıdır.'
                : 'A symbolic CAS output must always be corroborated by independent numerical quadrature (composite Simpson or Gauss-Kronrod), confirming |(F(b)-F(a)) - I_num| < 10⁻⁴.'}
            </p>
          </section>

          {/* Layer 13: FTC Derivative Check */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                13
              </span>
              {isTr ? 'FTC Türev Testi: F\'(x) ≡ f(x)' : 'FTC Derivative Verification: F\'(x) ≡ f(x)'}
            </h3>
            <p>
              {isTr
                ? 'Kalkülüsün Temel Teoremi uyarınca bir ters türevin sağlaması, türevinin integrande özdeş olduğunu kanıtlamaktır. Sayısal türev kalıntısı Δ < 10⁻⁴ kontrolü bu doğrulamayı otomatikleştirir.'
                : 'By the Fundamental Theorem of Calculus, any antiderivative must satisfy F\'(x) ≡ f(x). Numerical differentiation verifies consistency.'}
            </p>
          </section>

          {/* Layer 14: Neuro-Symbolic AI & Lean 4 */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                14
              </span>
              {isTr ? 'Nöro-Sembolik Yapay Zekâ ve Otomatik Teorem Kanıtlama' : 'Neuro-Symbolic AI & Automated Theorem Proving'}
            </h3>
            <p>
              {isTr
                ? 'Google DeepMind AlphaProof ve Lean 4 sistemleri, sinir ağlarının sezgisel matematiksel adımlarını biçimsel cebir ve teorem çekirdekleri ile doğrular. Bu hibrit mimari, halüsinasyon riskini sıfırlar.'
                : 'Modern AI reasoning architectures (AlphaProof, Lean 4) couple generative neural intuitions with rigorous symbolic algebra kernels to achieve zero-hallucination mathematical verification.'}
            </p>
          </section>

          {/* Layer 15: Synthesis & Decision Protocol */}
          <section className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                15
              </span>
              {isTr ? 'Mühendislik Sentezi ve Karar Protokolü' : 'Engineering Synthesis & Decision Protocol'}
            </h3>
            <p>
              {isTr
                ? 'Karmaşık integrasyonlarda altın kural: (1) Önce analitik tablo veya CAS şablonunu belirle, (2) Süreksizlik ve tanım kümesini kontrol et, (3) Türev alarak ve sayısal kuadratürle sonucu doğrula.'
                : 'The unified protocol: (1) Match candidate analytical formula, (2) Audit domain continuity and branch cuts, (3) Verify via formal differentiation and numerical quadrature.'}
            </p>
          </section>
        </div>
      )}

      {/* TAB 2: TRAPS */}
      {activeTab === 'traps' && (
        <div className="space-y-4">
          <div className="bg-rose-950/30 border border-rose-800/40 p-4 rounded-xl">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wide block mb-1">
              {isTr ? 'TUZAK 1: FARKLI GÖRÜNEN CAS ÇIKTILARINI HATALI ZANNETMEK' : 'TRAP 1: CONFUSING ALTERNATIVE CAS FORMS FOR ERRORS'}
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? 'Farklı yazılımların verdiği logaritmik veya hiperbolik formları (örneğin 0.5 ln((1+x)/(1-x)) ile artanh(x)) birbiriyle çelişiyor sanmak yaygın bir hatadır. İntegrasyon sabitini (+ C) veya cebirsel özdeşlikleri kontrol edin.'
                : 'Believing alternative symbolic expressions are incorrect when they actually differ only by an integration constant or identity.'}
            </p>
          </div>

          <div className="bg-amber-950/30 border border-amber-800/40 p-4 rounded-xl">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wide block mb-1">
              {isTr ? 'TUZAK 2: CAS SAHTE SÜREKSİZLİKLERİNİ FARK ETMEMEK' : 'TRAP 2: BLINDLY TRUSTING DISCONTINUOUS CAS ANTIDERIVATIVES'}
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? 'Weierstrass tanjant dönüşümünde olduğu gibi x = π noktasında sıçrama yapan naive CAS formülleri, her yerde pozitif bir fonksiyonun integralini hatalı biçimde 0 verebilir. Aralık sürekliliği mutlaka denetlenmelidir.'
                : 'Failing to detect branch cut jump discontinuities across poles (such as at x = π in Weierstrass substitutions), resulting in nonsensical zero or negative integrals for positive functions.'}
            </p>
          </div>

          <div className="bg-purple-950/30 border border-purple-800/40 p-4 rounded-xl">
            <span className="text-xs font-bold text-purple-400 uppercase tracking-wide block mb-1">
              {isTr ? 'TUZAK 3: SAYISAL SAĞLAMA VE TÜREV TESTİ YAPMADAN KABUL ETMEK' : 'TRAP 3: ACCEPTING SYMBOLIC RESULTS WITHOUT QUADRATURE AUDIT'}
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? 'Yapay zekâ veya karmaşık CAS çıktısını bağımsız bir sayısal kuadratür (Simpson/Trapez) ve F\'(x) = f(x) türev testiyle doğrulamamak, üretim ortamlarında kritik hesaplama facialarına yol açabilir.'
                : 'Accepting neural or CAS predictions without independent numerical quadrature and derivative checks.'}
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
                className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold rounded-lg transition-all cursor-pointer"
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
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition-all cursor-pointer"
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
