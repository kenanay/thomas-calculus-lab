'use client';

import React, { useState } from 'react';

type AntiderivativesLessonProps = Readonly<{
  locale: string;
}>;

export function AntiderivativesLesson({ locale }: AntiderivativesLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'basics-and-theorem8' | 'ivp-and-slopefield' | 'ai-and-traps'>(
    'basics-and-theorem8'
  );

  return (
    <section className="lesson-panel" aria-labelledby="antiderivatives-lesson-heading">
      <div className="section-header">
        <h2 id="antiderivatives-lesson-heading" className="section-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Ters Türevler (Antiderivatives)'
            : '📚 15-Layer Pedagogy: Antiderivatives'}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §4.8 (s. 281–294)"}</span>
      </div>

      {/* Tab Navigation */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-antideriv-basics"
          aria-selected={activeTab === 'basics-and-theorem8'}
          aria-controls="panel-antideriv-basics"
          className={`tab-btn ${activeTab === 'basics-and-theorem8' ? 'active' : ''}`}
          onClick={() => setActiveTab('basics-and-theorem8')}
        >
          {isTr ? '1. Temeller & Teorem 8 (+C)' : '1. Foundations & Theorem 8 (+C)'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-antideriv-ivp"
          aria-selected={activeTab === 'ivp-and-slopefield'}
          aria-controls="panel-antideriv-ivp"
          className={`tab-btn ${activeTab === 'ivp-and-slopefield' ? 'active' : ''}`}
          onClick={() => setActiveTab('ivp-and-slopefield')}
        >
          {isTr ? '2. Başlangıç Değeri (IVP) & Eğim Alanı' : '2. IVP & Slope Fields'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-antideriv-ai-traps"
          aria-selected={activeTab === 'ai-and-traps'}
          aria-controls="panel-antideriv-ai-traps"
          className={`tab-btn ${activeTab === 'ai-and-traps' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-and-traps')}
        >
          {isTr ? '3. Yapay Zekâ & Tuzaklar' : '3. AI Bridge & Misconceptions'}
        </button>
      </div>

      {/* Tab 1: Foundations and Theorem 8 */}
      {activeTab === 'basics-and-theorem8' && (
        <div
          id="panel-antideriv-basics"
          role="tabpanel"
          aria-labelledby="tab-antideriv-basics"
          className="space-y-6 text-sm text-slate-300 leading-relaxed"
        >
          {/* Layer 1: Intuitive Hook */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 1 · SEZGİSEL KANCA' : 'LAYER 1 · INTUITIVE HOOK'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr
                ? 'İzi Sürerek Geçmişi Kurtarmak: Hızdan Konuma Geri Dönüş'
                : 'Tracing Back the Past: Reconstructing Position from Velocity'}
            </h3>
            <p>
              {isTr
                ? 'Bir aracın hız göstergesini saniye saniye kaydeden bir kara kutunuz var, ancak aracın yolculuğa tam olarak hangi şehirden başladığını bilmiyorsunuz. Hız f(t) türevdir; türevden hareketle katedilen mesafeyi bulabilirsiniz, fakat aracın başlangıç koordinatını (C sabitini) bilmeden dünya haritasında nerede olduğunu kesin olarak işaretleyemezsiniz. Ters türev alma (antidifferentiation), türev işlemini geriye sararak fonksiyonun geçmişini yeniden inşa etme sanatıdır.'
                : 'Imagine an aircraft black box recording instantaneous velocity v(t) second by second, but the takeoff airport coordinates are unlogged. Velocity is the derivative of position s\'(t) = v(t). You can reconstruct every turn and acceleration, but without knowing the initial coordinate s(0) = C, the flight path is only known up to a rigid translation on the world map. Antidifferentiation is the reverse operation of differentiation.'}
            </p>
          </div>

          {/* Layer 2: Mathematical Definition */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 2 · MATEMATİKSEL TANIM' : 'LAYER 2 · FORMAL DEFINITION'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? "Ters Türev (Antiderivative) Tanımı" : 'Definition of an Antiderivative'}
            </h3>
            <div className="rounded-lg bg-slate-950/70 p-3.5 border border-slate-800 font-mono text-xs text-amber-200">
              {"F'(x) = f(x),  ∀x ∈ I"}
            </div>
            <p className="mt-2 text-xs">
              {isTr
                ? 'Bir I aralığındaki her x için F\'(x) = f(x) ise, F fonksiyonuna f\'nin I üzerindeki bir ters türevi (antiderivative) denir.'
                : 'A function F is called an antiderivative of f on an interval I if F\'(x) = f(x) for all x in I.'}
            </p>
          </div>

          {/* Layer 3: Theorem 8 and Proof */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 3 · TEOREM 8 & İSPAT' : 'LAYER 3 · THEOREM 8 & RIGOROUS PROOF'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr
                ? 'Teorem 8: En Genel Ters Türev ve +C Entegrasyon Sabiti'
                : 'Theorem 8: The Most General Antiderivative and the +C Constant'}
            </h3>
            <div className="rounded-lg bg-slate-950/70 p-3.5 border border-slate-800 text-xs space-y-2">
              <p className="font-semibold text-slate-200">
                {isTr
                  ? 'F(x), bir I aralığında f(x)\'in bir ters türevi ise, f\'nin I üzerindeki en genel ters türevi F(x) + C biçimindedir (C keyfi bir sabittir).'
                  : 'If F is an antiderivative of f on an interval I, then the most general antiderivative of f on I is F(x) + C, where C is an arbitrary constant.'}
              </p>
              <div className="border-t border-slate-800 pt-2 text-slate-300">
                <strong>{isTr ? 'İspat (Ortalama Değer Teoremi Sonucu):' : 'Proof (Corollary of the Mean Value Theorem):'}</strong>
                <p className="mt-1">
                  {isTr
                    ? 'G(x), f(x)\'in başka herhangi bir ters türevi olsun. O halde G\'(x) = f(x) ve F\'(x) = f(x)\'tir. H(x) = G(x) - F(x) fark fonksiyonunu tanımlayalım. Türevi: H\'(x) = G\'(x) - F\'(x) = f(x) - f(x) = 0. Ortalama Değer Teoremi\'nin 2. Sonucuna (Corollary 2) göre, bir aralıkta türevi özdeş olarak sıfır olan tek fonksiyon ailesi sabit fonksiyonlardır: H(x) = C. Dolayısıyla G(x) = F(x) + C olmak zorundadır. ■'
                    : 'Let G(x) be any other antiderivative of f on I. Then G\'(x) = f(x) and F\'(x) = f(x). Define the difference function H(x) = G(x) - F(x). Its derivative is H\'(x) = G\'(x) - F\'(x) = f(x) - f(x) = 0 for all x in I. By Corollary 2 of the Mean Value Theorem, any function whose derivative is zero on an interval must be constant: H(x) = C. Therefore, G(x) = F(x) + C identically. ■'}
                </p>
              </div>
            </div>
          </div>

          {/* Layer 4: Geometric Interpretation */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 4 · GEOMETRİK YORUM' : 'LAYER 4 · GEOMETRIC INTERPRETATION'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Paralel Eğri Ailesi ve Dikey Öteleme' : 'Vertical Translation of Family Curves'}
            </h3>
            <p>
              {isTr
                ? 'y = F(x) + C eğri ailesi, birbirinin tam olarak dikey ötelemesidir. Herhangi sabit bir x apsisinde, bu aileye ait tüm eğrilerin teğet doğruları aynı f(x) eğimine sahiptir; yani teğetler birbirine paraleldir. Sabit C, grafiği y-ekseni boyunca yukarı veya aşağı kaydırır ancak yerel teğet yönünü asla bozmaz.'
                : 'The family of curves y = F(x) + C consists of vertical rigid translations of each other. At any chosen abscissa x, the tangent lines to all curves in the family share the exact same slope f(x), making them parallel. The constant C shifts the curve up or down without altering its local differential orientation.'}
            </p>
          </div>

          {/* Layer 5: Algebraic Power Rule */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 5 · CEBİRSEL KUVVET KURALI' : 'LAYER 5 · THE POWER REVERSAL RULE'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Ters Türev Kuvvet Kuralı (n ≠ -1)' : 'Power Rule for Antiderivatives (n ≠ -1)'}
            </h3>
            <div className="rounded-lg bg-slate-950/70 p-3.5 border border-slate-800 font-mono text-xs text-sky-200">
              {"f(x) = xⁿ  ⟹  F(x) = [x^(n+1)] / (n+1) + C,   (n ≠ -1)"}
            </div>
            <p className="mt-2 text-xs">
              {isTr
                ? 'Doğrulama: d/dx [x^(n+1) / (n+1)] = (n+1) xⁿ / (n+1) = xⁿ. n = -1 durumu x⁻¹ = 1/x olup ileride ln|x| + C olarak ele alınacaktır.'
                : 'Verification: d/dx [x^(n+1) / (n+1)] = (n+1) xⁿ / (n+1) = xⁿ. The exception n = -1 corresponds to 1/x, which integrates to ln|x| + C in Chapter 7.'}
            </p>
          </div>
        </div>
      )}

      {/* Tab 2: IVP and Slope Fields */}
      {activeTab === 'ivp-and-slopefield' && (
        <div
          id="panel-antideriv-ivp"
          role="tabpanel"
          aria-labelledby="tab-antideriv-ivp"
          className="space-y-6 text-sm text-slate-300 leading-relaxed"
        >
          {/* Layer 6: Initial Value Problem */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 6 · BAŞLANGIÇ DEĞER PROBLEMİ (IVP)' : 'LAYER 6 · INITIAL VALUE PROBLEM (IVP)'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Sonsuz Eğriden Tek Çözüme: C Sabitinin Tespiti' : 'From Infinite Family to Unique Path: Pinning C'}
            </h3>
            <p>
              {isTr
                ? "Bir diferansiyel denklem dy/dx = f(x) sonsuz sayıda eğri tanımlar. Eğrinin belirli bir (x₀, y₀) noktasından geçmesi istendiğinde bu bir Başlangıç Değer Problemi (Initial Value Problem - IVP) haline gelir. y(x₀) = F(x₀) + C = y₀ eşitliği çözülerek integral sabiti tekil olarak bulunur:"
                : "A differential equation dy/dx = f(x) describes an infinite family of curves. Requiring the curve to pass through a specific initial point (x₀, y₀) constitutes an Initial Value Problem (IVP). Solving y(x₀) = F(x₀) + C = y₀ uniquely fixes the constant:"}
            </p>
            <div className="mt-2 rounded-lg bg-slate-950/70 p-3 border border-slate-800 font-mono text-xs text-amber-300">
              {"C = y₀ - F(x₀)"}
            </div>
          </div>

          {/* Layer 7: Trig and Exponential Rules */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 7 · TRİGONOMETRİK VE ÜSTEL KURALLAR' : 'LAYER 7 · TRIGONOMETRIC & EXPONENTIAL RULES'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Temel Tablo Formülleri' : 'Canonical Antiderivative Table'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
              <div className="rounded-lg bg-slate-950/70 p-2.5 border border-slate-800 text-sky-200">
                cos(kx) ⟹ (1/k) sin(kx) + C
              </div>
              <div className="rounded-lg bg-slate-950/70 p-2.5 border border-slate-800 text-sky-200">
                sin(kx) ⟹ -(1/k) cos(kx) + C
              </div>
              <div className="rounded-lg bg-slate-950/70 p-2.5 border border-slate-800 text-sky-200">
                sec²(x) ⟹ tan(x) + C
              </div>
              <div className="rounded-lg bg-slate-950/70 p-2.5 border border-slate-800 text-sky-200">
                e^(kx) ⟹ (1/k) e^(kx) + C
              </div>
            </div>
          </div>

          {/* Layer 8: Slope Field / Direction Field */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 8 · EĞİM ALANI (DIRECTION FIELD)' : 'LAYER 8 · SLOPE FIELD (DIRECTION FIELD)'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Türevin Vektör/Doğrultu Alanı Olarak Görselleştirilmesi' : 'Visualizing the Derivative as a Flow Field'}
            </h3>
            <p>
              {isTr
                ? 'Düzlemdeki her (x, y) ızgara noktasına, eğimi dy/dx = f(x) olan kısa bir doğru parçası çizilirse oluşan örüntüye Eğim Alanı (Slope Field) denir. Çözüm eğrileri bu alandaki parçacıkların akış çizgileri (streamlines) gibidir: eğriler her noktada yerel eğim çubuğuna teğet olacak şekilde akarlar.'
                : 'Drawing small tangent segments of slope dy/dx = f(x) at every coordinate grid point (x, y) generates a Slope Field (or Direction Field). Solution curves act like streamlines: any solution curve must flow smoothly through the field, remaining everywhere parallel to the local slope vectors.'}
            </p>
          </div>

          {/* Layer 9: Free Fall Kinematics */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 9 · KİNEMATİK: İKİ AŞAMALI TERS TÜREV' : 'LAYER 9 · KINEMATICS: TWO-STAGE ANTIDERIVATIVE'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'İvmeden Hıza, Hızdan Konuma: a(t) ⟹ v(t) ⟹ s(t)' : 'From Acceleration to Position: a(t) ⟹ v(t) ⟹ s(t)'}
            </h3>
            <p>
              {isTr
                ? "Yerçekimi ivmesi a(t) = -g sabit olduğunda, ilk ters türev hızı verir: v(t) = -gt + v₀. Hızın ikinci ters türevi konumu verir: s(t) = -½gt² + v₀t + s₀. Burada iki ardışık IVP çözülerek iki bağımsız fiziksel sabit (başlangıç hızı v₀ ve başlangıç yüksekliği s₀) belirlenir."
                : "Under constant gravitational acceleration a(t) = -g, the first antiderivative yields velocity v(t) = -gt + v₀. A second antiderivative recovers altitude s(t) = -½gt² + v₀t + s₀. Solving two successive IVPs uncovers two independent physical constants: initial velocity v₀ and initial altitude s₀."}
            </p>
          </div>
        </div>
      )}

      {/* Tab 3: AI and Traps */}
      {activeTab === 'ai-and-traps' && (
        <div
          id="panel-antideriv-ai-traps"
          role="tabpanel"
          aria-labelledby="tab-antideriv-ai-traps"
          className="space-y-6 text-sm text-slate-300 leading-relaxed"
        >
          {/* Layer 10: AI Bridge */}
          <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400 block mb-1">
              {isTr ? 'KATMAN 10 · YAPAY ZEKÂ KÖPRÜSÜ' : 'LAYER 10 · ARTIFICIAL INTELLIGENCE BRIDGE'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr
                ? 'Gradyan Akümülasyonu, Neural ODE ve Sürekli Derinlik'
                : 'Gradient Accumulation, Neural ODEs and Continuous Depth'}
            </h3>
            <p>
              {isTr
                ? 'Modern yapay zekâda parametre güncellemeleri w(T) = w(0) + ∫₀ᵀ ∇L dt diferansiyel akışının sayısal integrali olarak kavranabilir. Neural Ordinary Differential Equations (Neural ODE - Chen vd., 2018) mimarisinde, derin yapay sinir ağlarının katmanları ayrık indisler yerine sürekli zaman parametresi t olarak modellenir. Model durumunu hesaplamak, diferansiyel denklemin sayısal ters türevini (Runge-Kutta / Euler) çözmektir.'
                : 'In modern AI, parameter progression can be viewed as the continuous accumulation w(T) = w(0) + ∫₀ᵀ ∇L dt. Neural Ordinary Differential Equations (Chen et al., 2018) replace discrete layer stacks with continuous dynamics dh/dt = f(h(t), t, θ). Forward inference evaluates an antiderivative trajectory, and backpropagation uses Pontryagin adjoint sensitivity with O(1) memory footprint.'}
            </p>
          </div>

          {/* Layer 11: Common Misconceptions */}
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 11 · TUZAKLAR & YANILGILAR' : 'LAYER 11 · CRITICAL MISCONCEPTIONS'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Öğrencilerin En Çok Düştüğü 3 Kritik Hata' : '3 Critical Student Misconceptions'}
            </h3>
            <div className="space-y-3 text-xs">
              <div>
                <strong className="text-amber-300">
                  {isTr ? 'Tuzak 1: "+C Sabitini Unutmak."' : 'Trap 1: "Forgetting the +C Constant."'}
                </strong>
                <p>
                  {isTr
                    ? 'Ters türev tek bir fonksiyon değil, sonsuz bir fonksiyon ailesidir. "+C" yazılmadığında çözüm ailesi tek bir eğriye indirgenmiş olur ve IVP başlangıç koşulunu sağlama yeteneği tamamen kaybolur.'
                    : 'An antiderivative is an infinite family of functions, not a single curve. Omitting "+C" collapses the family to a single path and destroys the ability to satisfy initial value problems.'}
                </p>
              </div>
              <div>
                <strong className="text-amber-300">{'Tuzak 2: "Çarpımların Ters Türevini Ayrı Ayrı Almak."'}</strong>
                <p>Ters türev çarpma işlemine dağılmaz: ∫ f(x)g(x) dx ≠ F(x)G(x) + C. Örneğin f(x) = 2x · x² = 2x³ için doğru ters türev ½x⁴ + C iken, çarpım sandığında (x²)(⅓x³) = ⅓x⁵ bulunur ki bu tamamen yanlıştır.</p>
              </div>
              <div>
                <strong className="text-amber-300">{'Tuzak 3: "Aralık Bütünlüğünü (Interval Connectedness) Göz Ardı Etmek."'}</strong>
                <p>Teorem 8 yalnızca bağlantılı bir I aralığında geçerlidir. f(x) = 1/x² fonksiyonunun tanım kümesi (-∞, 0) ∪ (0, ∞) iki ayrık parçadan oluştuğu için, x &gt; 0 ve x &lt; 0 bölgelerinde bağımsız iki farklı sabit C₁ ve C₂ seçilebilir.</p>
              </div>
            </div>
          </div>

          {/* Layer 12: Concept Quiz */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 12 · KAVRAM DENETİMİ (QUIZ)' : 'LAYER 12 · CONCEPT QUIZ'}
            </span>
            <div className="space-y-4 text-xs">
              <div>
                <p className="font-semibold text-slate-200">
                  {isTr
                    ? "Soru 1: f(x) = 3x² - 4x + 1 türevi ve y(1) = 3 başlangıç koşulu veriliyor. y(2) değeri kaçtır?"
                    : "Question 1: Given f(x) = 3x² - 4x + 1 and initial condition y(1) = 3, what is y(2)?"}
                </p>
                <p className="text-slate-400 mt-1">
                  {isTr
                    ? 'Cevap: F(x) = x³ - 2x² + x. x = 1 için F(1) = 1 - 2 + 1 = 0. Buradan C = 3 - 0 = 3 bulunur. Çözüm eğrisi y(x) = x³ - 2x² + x + 3 olur. x = 2 konulduğunda y(2) = 8 - 8 + 2 + 3 = 5.0 elde edilir.'
                    : 'Answer: Base antiderivative F(x) = x³ - 2x² + x. At x = 1, F(1) = 0, so C = 3 - 0 = 3. The unique solution is y(x) = x³ - 2x² + x + 3. At x = 2, y(2) = 8 - 8 + 2 + 3 = 5.0.'}
                </p>
              </div>

              <div>
                <p className="font-semibold text-slate-200">
                  {isTr
                    ? "Soru 2: f(x) fonksiyonunun eğim alanında aynı dikey doğru üzerindeki (aynı x değerine sahip) tüm eğim parçacıkları neden paraleldir?"
                    : "Question 2: In the slope field of f(x), why are all segments on any vertical line identical in slope?"}
                </p>
                <p className="text-slate-400 mt-1">
                  {isTr
                    ? "Cevap: Diferansiyel denklem dy/dx = f(x) yalnızca x'e bağlıdır, y'den bağımsızdır. Bu nedenle y ne olursa olsun, belirli bir x apsisindeki teğet eğimi f(x) sabittir."
                    : "Answer: The derivative dy/dx = f(x) depends solely on the independent variable x and is invariant to y. Thus every segment sharing the same x coordinate carries identical slope f(x)."}
                </p>
              </div>
            </div>
          </div>

          {/* Layer 13: Summary and Attribution */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 13, 14 & 15 · ÖZET, MÜFREDAT KÖPRÜSÜ & ATIF' : 'LAYERS 13-15 · SUMMARY & CITATION'}
            </span>
            <p className="mb-2">
              {isTr
                ? 'Ters türev alma, kalkülüsün iki ana direği olan Diferansiyel ve İntegral hesapları birbirine bağlayan köprüdür (Kalkülüsün Temel Teoremi). Thomas 4.8, Bölüm 5’teki Belirli İntegral ve Riemann Toplamlarına zemin hazırlar.'
                : 'Antidifferentiation forms the mathematical bridge connecting differential and integral calculus, anticipating the Fundamental Theorem of Calculus in Chapter 5.'}
            </p>
            <div className="text-xs text-slate-400 space-y-1">
              <p><strong>Kaynak Kitap:</strong> George B. Thomas Jr., Maurice D. Weir, Joel Hass. Thomas’ Calculus, 13th Edition, Chapter 4.8 “Antiderivatives”, pp. 281–294.</p>
              <p><strong>Geliştirici & Mimari:</strong> Kenan AY — Thomas’ Calculus Lab (2026).</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
