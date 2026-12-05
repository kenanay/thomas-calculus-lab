'use client';

import React, { useState } from 'react';

type FTCLessonProps = Readonly<{
  locale: string;
}>;

export function FundamentalTheoremLesson({ locale }: FTCLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'ftc-part-1' | 'ftc-part-2' | 'ai-traps-quiz'>('ftc-part-1');

  // Interactive Quiz state
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  return (
    <section className="lesson-panel" aria-labelledby="ftc-lesson-heading">
      <div className="section-header">
        <h2 id="ftc-lesson-heading" className="section-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Kalkülüsün Temel Teoremi (FTC)'
            : '📚 15-Layer Pedagogy: The Fundamental Theorem of Calculus (FTC)'}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §5.4 (s. 328–339)"}</span>
      </div>

      {/* Tab Navigation */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-ftc-part-1"
          aria-selected={activeTab === 'ftc-part-1'}
          aria-controls="panel-ftc-part-1"
          className={`tab-btn ${activeTab === 'ftc-part-1' ? 'active' : ''}`}
          onClick={() => setActiveTab('ftc-part-1')}
        >
          {isTr ? '1. FTC 1. Kısım & Leibniz Kuralı' : '1. FTC Part 1 & Leibniz Rule'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-ftc-part-2"
          aria-selected={activeTab === 'ftc-part-2'}
          aria-controls="panel-ftc-part-2"
          className={`tab-btn ${activeTab === 'ftc-part-2' ? 'active' : ''}`}
          onClick={() => setActiveTab('ftc-part-2')}
        >
          {isTr ? '2. FTC 2. Kısım & Net Değişim' : '2. FTC Part 2 & Net Change'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-ftc-ai-traps"
          aria-selected={activeTab === 'ai-traps-quiz'}
          aria-controls="panel-ftc-ai-traps"
          className={`tab-btn ${activeTab === 'ai-traps-quiz' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-traps-quiz')}
        >
          {isTr ? '3. AI Köprüsü, Tuzaklar & Quiz' : '3. AI Bridge, Traps & Quiz'}
        </button>
      </div>

      {/* TAB 1: FTC Part 1 & Leibniz Rule */}
      {activeTab === 'ftc-part-1' && (
        <div
          id="panel-ftc-part-1"
          role="tabpanel"
          aria-labelledby="tab-ftc-part-1"
          className="space-y-6 pt-4"
        >
          {/* Layer 1: Historical Hook */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-sky-400 mb-2">
              {isTr
                ? '1. Tarihsel Kanca: Newton ve Leibniz’in Büyük Sentezi'
                : '1. Historical Hook: The Great Synthesis of Newton & Leibniz'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr ? (
                <>
                  17. yüzyılın ortalarına kadar kalkülüs iki ayrı ve bağlantısız disiplin olarak görülüyordu: Antik Yunan’dan (Arşimet) beri süregelen <strong>Alan / Kuadratür Problemi</strong> (İntegral) ve hareketli cisimlerin teğet ve anlık hızlarını inceleyen <strong>Türev Problemi</strong>. Isaac Newton ve Gottfried Wilhelm Leibniz birbirlerinden bağımsız olarak bu iki problemin birbirinin <em>tam tersi</em> olduğunu keşfettiler. Birikimin değişim hızı integrandı verir; bu keşif matematiği ve modern fiziği geri dönülmez şekilde dönüştürdü.
                </>
              ) : (
                <>
                  Until the late 17th century, integration (the geometric area/quadrature problem dating back to Archimedes) and differentiation (the tangent/instantaneous velocity problem) were treated as completely disconnected disciplines. Isaac Newton and Gottfried Wilhelm Leibniz independently discovered that differentiation and integration are inverse operations.
                </>
              )}
            </p>
          </div>

          {/* Layer 2: Intuitive Physical Analogy */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-emerald-400 mb-2">
              {isTr ? '2. Sezgisel Analoji: Su Deposu ve Hız Göstergesi' : '2. Physical Intuition: Water Tank & Speedometer'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed mb-3">
              {isTr ? (
                <>
                  Bir su deposuna f(t) debisiyle (litre/saniye) su akıtıldığını hayal edin. t = a anından t = x anına kadar depoda biriken toplam su hacmi F(x) = ∫_a^x f(t) dt olur. Depodaki su seviyesinin x anındaki anlık yükselme hızı (dF/dx) nedir? Tam olarak musluğun o andaki debisi olan f(x)&apos;tir! Kilometre sayacı (birikim) ile hız göstergesi (türev) arasındaki ilişki de tıpatıp aynıdır.
                </>
              ) : (
                <>
                  Imagine water flowing into a reservoir at rate f(t) liters/sec. The total accumulated volume from time a to x is F(x) = ∫_a^x f(t) dt. What is the instantaneous rate of change of accumulated volume dF/dx? It is precisely the inflow rate at that exact moment f(x).
                </>
              )}
            </p>
          </div>

          {/* Layer 3: Formal Statement of FTC Part 1 */}
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4">
            <h3 className="text-sm font-bold text-emerald-400 mb-2">
              {isTr
                ? '3. Teorem: Kalkülüsün Temel Teoremi 1. Kısım (Thomas 13e Teorem 1)'
                : '3. Theorem: Fundamental Theorem of Calculus Part 1 (Thomas 13e Theorem 1)'}
            </h3>
            <div className="text-xs text-slate-200 font-mono bg-slate-900/80 p-3 rounded-lg border border-slate-700 space-y-1">
              <div>f, [a, b] kapalı aralığında sürekli bir fonksiyon ise;</div>
              <div className="text-emerald-400 font-bold">
                F(x) = ∫_a^x f(t) dt
              </div>
              <div>fonksiyonu [a, b]&apos;de sürekli, (a, b) açık aralığında türevlenebilirdir ve:</div>
              <div className="text-sky-300 font-bold text-sm">
                F&apos;(x) = d/dx [ ∫_a^x f(t) dt ] = f(x)
              </div>
            </div>
          </div>

          {/* Layer 4: Rigorous Step-by-Step Proof of FTC 1 */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-amber-400 mb-2">
              {isTr ? '4. Titiz İspat: Türev Tanımı ve İntegraller İçin Ortalama Değer Teoremi' : '4. Rigorous Proof: Derivative Definition & Mean Value Theorem for Integrals'}
            </h3>
            <div className="text-xs text-slate-300 space-y-2">
              <p>
                {isTr
                  ? 'F(x) fonksiyonunun türev tanımını yazalım:'
                  : 'Write the difference quotient for F(x):'}
              </p>
              <div className="font-mono bg-slate-950 p-2 rounded text-slate-200">
                [F(x + h) - F(x)] / h = (1 / h) [ ∫_a^(x+h) f(t) dt - ∫_a^x f(t) dt ] = (1 / h) ∫_x^(x+h) f(t) dt
              </div>
              <p>
                {isTr
                  ? 'Thomas 13e Bölüm 5.3 Teorem 3 (Belirli İntegraller İçin Ortalama Değer Teoremi) gereğince, f sürekli olduğundan x ile x + h arasında öyle bir c noktası vardır ki:'
                  : 'By the Mean Value Theorem for Definite Integrals, since f is continuous, there exists c between x and x + h such that:'}
              </p>
              <div className="font-mono bg-slate-950 p-2 rounded text-emerald-400">
                (1 / h) ∫_x^(x+h) f(t) dt = f(c)
              </div>
              <p>
                {isTr
                  ? 'Şimdi h ⟶ 0 limitini alalım. h sıfıra yaklaşırken x < c < x + h sıkışır ve c ⟶ x olur. f sürekli olduğundan lim_{c ⟶ x} f(c) = f(x) elde edilir:'
                  : 'Now take the limit as h ⟶ 0. As h ⟶ 0, c is squeezed to x. By continuity of f, lim_{c ⟶ x} f(c) = f(x):'}
              </p>
              <div className="font-mono bg-slate-950 p-2 rounded text-sky-400 font-bold">
                {"F'(x) = lim_(h ⟶ 0) [F(x + h) - F(x)] / h = lim_(c ⟶ x) f(c) = f(x) ■ (Q.E.D.)"}
              </div>
            </div>
          </div>

          {/* Layer 5: Leibniz Generalization (Chain Rule) */}
          <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-4">
            <h3 className="text-sm font-bold text-sky-400 mb-2">
              {isTr ? '5. Leibniz Genellemesi & Zincir Kuralı (Thomas 5.4 Örnek 4)' : '5. Leibniz Generalization & Chain Rule (Thomas 5.4 Example 4)'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed mb-2">
              {isTr
                ? 'İntegralin üst sınırı salt x değil de türevlenebilir bir u(x) fonksiyonu olduğunda, zincir kuralı (Chain Rule) devreye girer:'
                : 'When the upper bound is a differentiable function u(x) rather than x, the Chain Rule applies:'}
            </p>
            <div className="font-mono text-xs bg-slate-900/90 p-3 rounded-lg border border-slate-700 text-amber-300">
              d/dx [ ∫_a^(u(x)) f(t) dt ] = f(u(x)) · u&apos;(x)
            </div>
            <p className="text-xs text-slate-400 mt-2">
              {isTr
                ? 'Hem alt hem üst sınır değişken ise: d/dx [ ∫_(v(x))^(u(x)) f(t) dt ] = f(u(x))·u\'(x) - f(v(x))·v\'(x).'
                : 'If both limits vary: d/dx [ ∫_(v(x))^(u(x)) f(t) dt ] = f(u(x))·u\'(x) - f(v(x))·v\'(x).'}
            </p>
          </div>
        </div>
      )}

      {/* TAB 2: FTC Part 2 & Net Change */}
      {activeTab === 'ftc-part-2' && (
        <div
          id="panel-ftc-part-2"
          role="tabpanel"
          aria-labelledby="tab-ftc-part-2"
          className="space-y-6 pt-4"
        >
          {/* Layer 6: Formal Statement of FTC Part 2 */}
          <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-4">
            <h3 className="text-sm font-bold text-sky-400 mb-2">
              {isTr
                ? '6. Teorem: Kalkülüsün Temel Teoremi 2. Kısım (Değerlendirme Teoremi)'
                : '6. Theorem: Fundamental Theorem of Calculus Part 2 (Evaluation Theorem)'}
            </h3>
            <div className="text-xs text-slate-200 font-mono bg-slate-900/80 p-3 rounded-lg border border-slate-700 space-y-1">
              <div>f, [a, b] üzerinde sürekli ve F, f&apos;in herhangi bir ters türevi (F&apos; = f) ise:</div>
              <div className="text-sky-400 font-bold text-sm">
                ∫_a^b f(x) dx = F(b) - F(a) = [F(x)]_a^b
              </div>
            </div>
            <p className="text-xs text-slate-300 mt-3">
              {isTr
                ? 'Bu muazzam sonuç sayesinde, Riemann toplamı sınırlarını (lim_{n ⟶ ∞} ∑ f(c_k)Δx) tek tek hesaplamaya gerek kalmaz. Sadece f&apos;in ters türevi bulunur ve uç noktalar çıkarılır!'
                : 'This theorem eliminates the need to evaluate tedious limits of Riemann sums. One simply identifies an antiderivative and subtracts end values!'}
            </p>
          </div>

          {/* Layer 7: Rigorous Proof of FTC 2 */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-amber-400 mb-2">
              {isTr ? '7. FTC 2. Kısım İspatı: Teleskopik Toplam ve Türev Ortalama Değer Teoremi' : '7. Proof of FTC Part 2: Telescoping Sum & MVT for Derivatives'}
            </h3>
            <div className="text-xs text-slate-300 space-y-2">
              <p>
                {isTr
                  ? '[a, b] aralığını P: a = x₀ < x₁ < ... < x_n = b olarak bölelim. F(b) - F(a) farkını teleskopik toplam olarak yazalım:'
                  : 'Partition [a, b] as P: a = x₀ < x₁ < ... < x_n = b. Express F(b) - F(a) as a telescoping sum:'}
              </p>
              <div className="font-mono bg-slate-950 p-2 rounded text-slate-200">
                {"F(b) - F(a) = ∑_(k=1)^n [F(x_k) - F(x_(k-1))]"}
              </div>
              <p>
                {isTr
                  ? 'F türevlenebilir olduğundan, her [x_{k-1}, x_k] alt aralığında Türev İçin Ortalama Değer Teoremi (MVT) uygulanabilir. Bir c_k noktası için:'
                  : 'By the Mean Value Theorem for derivatives on each subinterval [x_{k-1}, x_k], there exists c_k such that:'}
              </p>
              <div className="font-mono bg-slate-950 p-2 rounded text-emerald-400">
                {"F(x_k) - F(x_(k-1)) = F'(c_k) · (x_k - x_(k-1)) = f(c_k) · Δx_k"}
              </div>
              <p>
                {isTr
                  ? 'Teleskopik toplama yerleştirdiğimizde ifade f(x)&apos;in bir Riemann toplamına dönüşür:'
                  : 'Substituting back yields a Riemann sum for f(x):'}
              </p>
              <div className="font-mono bg-slate-950 p-2 rounded text-sky-400 font-bold">
                {"F(b) - F(a) = ∑_(k=1)^n f(c_k) Δx_k ⟶ ∫_a^b f(x) dx (||P|| ⟶ 0 iken) ■"}
              </div>
            </div>
          </div>

          {/* Layer 8: Net Change Theorem */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-emerald-400 mb-2">
              {isTr ? '8. Toplam Değişim Teoremi (Net Change Theorem)' : '8. Net Change Theorem'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed mb-3">
              {isTr ? (
                <>
                  Bir büyüklüğün değişim hızının integrali, o büyüklüğün net değişimini verir: <strong>∫_a^b Q&apos;(t) dt = Q(b) - Q(a)</strong>.
                </>
              ) : (
                <>
                  The integral of a rate of change gives the net change: <strong>∫_a^b Q&apos;(t) dt = Q(b) - Q(a)</strong>.
                </>
              )}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <span className="font-bold text-amber-400 block mb-1">
                  {isTr ? 'Net Yer Değiştirme (Displacement)' : 'Net Displacement'}
                </span>
                <span className="font-mono text-slate-200">
                  Δs = ∫_a^b v(t) dt = s(b) - s(a)
                </span>
                <p className="text-slate-400 text-[11px] mt-1">
                  {isTr ? 'Yönü dikkate alır (pozitif ve negatif hızlar birbirini götürür).' : 'Considers direction (signed cancellation).'}
                </p>
              </div>

              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <span className="font-bold text-rose-400 block mb-1">
                  {isTr ? 'Toplam Katedilen Yol (Total Distance)' : 'Total Distance'}
                </span>
                <span className="font-mono text-slate-200">
                  d = ∫_a^b |v(t)| dt
                </span>
                <p className="text-slate-400 text-[11px] mt-1">
                  {isTr ? 'Mutlak hızın integralidir, yön değişim noktalarında aralık bölünür.' : 'Integral of absolute speed |v(t)|; splits at turning points.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: AI Bridge, Traps & Quiz */}
      {activeTab === 'ai-traps-quiz' && (
        <div
          id="panel-ftc-ai-traps"
          role="tabpanel"
          aria-labelledby="tab-ftc-ai-traps"
          className="space-y-6 pt-4"
        >
          {/* Layer 10: 3 Critical Student Traps */}
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-4">
            <h3 className="text-sm font-bold text-rose-400 mb-3">
              {isTr ? '⚠️ 3 Kritik Öğrenci Tuzağı ve Kavram Yanılgısı' : '⚠️ 3 Critical Student Traps & Misconceptions'}
            </h3>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="p-2.5 rounded-lg bg-slate-900/80 border border-rose-900/40">
                <strong className="text-rose-300 block mb-1">
                  {isTr ? 'Tuzak 1: Kukla Değişken (Dummy Variable) ile Üst Sınırı Karıştırmak' : 'Trap 1: Confusing Dummy Variable with Upper Limit'}
                </strong>
                <p>
                  {isTr
                    ? 'd/dx [ ∫_a^x f(t) dt ] türevi f(t) değil, f(x)&apos;tir. t sadece integrasyon aralığını tarayan bir semboldür (kukla değişkendir); türevin sonucu üst sınır olan x&apos;in fonksiyonudur.'
                    : 'The derivative d/dx [ ∫_a^x f(t) dt ] is f(x), never f(t). The dummy variable t exists only inside the integral.'}
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-900/80 border border-rose-900/40">
                <strong className="text-rose-300 block mb-1">
                  {isTr ? 'Tuzak 2: Değişken Üst Sınırda Zincir Kuralını Unutmak' : 'Trap 2: Forgetting Chain Rule with Non-Linear Upper Bound'}
                </strong>
                <p>
                  {isTr
                    ? 'd/dx [ ∫_1^(x²) √(t+3) dt ] ifadesinin türevi sadece √(x²+3) değildir! u(x) = x² olduğundan u\'(x) = 2x ile çarpılmalıdır: 2x√(x²+3).'
                    : 'The derivative of ∫_1^(x²) √(t+3) dt is NOT just √(x²+3). It must be multiplied by u\'(x) = 2x: 2x√(x²+3).'}
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-900/80 border border-rose-900/40">
                <strong className="text-rose-300 block mb-1">
                  {isTr ? 'Tuzak 3: Süreksiz Fonksiyonlarda FTC 2’yi Körü Körüne Uygulamak' : 'Trap 3: Blindly Applying FTC 2 Across Discontinuities'}
                </strong>
                <p>
                  {isTr
                    ? '∫_{-1}^1 (1/x²) dx integralinde ters türev -1/x alınıp [-1 - (1)] = -2 hesaplanamaz! Çünkü f(x) = 1/x² fonksiyonu x = 0 noktasında tanımsız ve süreksizdir; FTC 2 kesin süreklilik şartı arar.'
                    : 'Evaluating ∫_{-1}^1 (1/x²) dx as [-1/x]_{-1}^1 = -2 is catastrophically false. The function has an infinite discontinuity at x = 0, violating FTC 2 continuity.'}
                </p>
              </div>
            </div>
          </div>

          {/* Layer 11: Interactive Concept Quiz */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-sky-400 mb-2">
              {isTr ? '🎯 İnteraktif Kavram Testi' : '🎯 Interactive Concept Quiz'}
            </h3>
            <p className="text-xs text-slate-300 mb-3">
              {isTr
                ? 'Soru: F(x) = ∫_0^(x³) cos(t) dt fonksiyonunun türevi F\'(x) aşağıdakilerden hangisidir?'
                : 'Question: What is the derivative F\'(x) of the function F(x) = ∫_0^(x³) cos(t) dt?'}
            </p>

            <div className="space-y-2 text-xs">
              {[
                { id: 0, text: 'cos(x³)' },
                { id: 1, text: '3x² · cos(x³)' },
                { id: 2, text: '-3x² · sin(x³)' },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`flex items-center gap-3 p-2.5 rounded-lg border cursor-pointer transition-colors ${
                    selectedQuizAnswer === opt.id
                      ? 'border-sky-500 bg-sky-950/40 text-slate-100'
                      : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <input
                    type="radio"
                    name="ftc-quiz-answer"
                    checked={selectedQuizAnswer === opt.id}
                    onChange={() => {
                      setSelectedQuizAnswer(opt.id);
                      setQuizSubmitted(false);
                    }}
                    className="accent-sky-500"
                  />
                  <span className="font-mono">{opt.text}</span>
                </label>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                disabled={selectedQuizAnswer === null}
                onClick={() => setQuizSubmitted(true)}
                className="rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-500 disabled:opacity-50 transition-colors"
              >
                {isTr ? 'Cevabı Doğrula' : 'Verify Answer'}
              </button>

              {quizSubmitted && (
                <div
                  className={`text-xs font-medium ${
                    selectedQuizAnswer === 1 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {selectedQuizAnswer === 1
                    ? isTr
                      ? '✓ Tebrikler! Leibniz Zincir Kuralı gereğince f(u(x)) · u\'(x) = cos(x³) · 3x².'
                      : '✓ Correct! By Leibniz Chain Rule, f(u(x)) · u\'(x) = cos(x³) · 3x².'
                    : isTr
                    ? '✗ Hatalı. Üst sınır x³ olduğundan türevi 3x² ile çarpmayı unutmayın (Tuzak 2).'
                    : '✗ Incorrect. Since the upper bound is x³, do not forget to multiply by 3x² (Trap 2).'}
                </div>
              )}
            </div>
          </div>

          {/* Layer 15: Developer Attribution */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-3 text-center text-xs text-slate-500">
            {isTr
              ? "Thomas' Calculus 13e Bölüm 5.4 için Kenan AY tarafından geliştirilmiştir."
              : "Developed by Kenan AY for Thomas' Calculus 13e Section 5.4."}
          </div>
        </div>
      )}
    </section>
  );
}
