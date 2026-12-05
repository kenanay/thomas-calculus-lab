'use client';

import React, { useState } from 'react';

type DefiniteIntegralLessonProps = Readonly<{
  locale: string;
}>;

export function DefiniteIntegralLesson({ locale }: DefiniteIntegralLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'riemann-definition-rules' | 'signed-area-algebra' | 'ai-traps-quiz'>(
    'riemann-definition-rules'
  );

  // Quiz state
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  return (
    <section className="lesson-panel" aria-labelledby="integral-lesson-heading">
      <div className="section-header">
        <h2 id="integral-lesson-heading" className="section-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Belirli İntegral ve Riemann Toplamları'
            : '📚 15-Layer Pedagogy: The Definite Integral & Riemann Sums'}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §5.3 (s. 316–328)"}</span>
      </div>

      {/* Tab Navigation */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-integral-riemann-def"
          aria-selected={activeTab === 'riemann-definition-rules'}
          aria-controls="panel-integral-riemann-def"
          className={`tab-btn ${activeTab === 'riemann-definition-rules' ? 'active' : ''}`}
          onClick={() => setActiveTab('riemann-definition-rules')}
        >
          {isTr ? '1. Riemann Tanımı & Norm ||P||' : '1. Riemann Definition & Norm ||P||'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-integral-signed-area"
          aria-selected={activeTab === 'signed-area-algebra'}
          aria-controls="panel-integral-signed-area"
          className={`tab-btn ${activeTab === 'signed-area-algebra' ? 'active' : ''}`}
          onClick={() => setActiveTab('signed-area-algebra')}
        >
          {isTr ? '2. İşaretli Alan, Kurallar & Ortalama' : '2. Signed Area, Rules & Mean'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-integral-ai-traps"
          aria-selected={activeTab === 'ai-traps-quiz'}
          aria-controls="panel-integral-ai-traps"
          className={`tab-btn ${activeTab === 'ai-traps-quiz' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-traps-quiz')}
        >
          {isTr ? '3. AI Köprüsü, Tuzaklar & Quiz' : '3. AI Bridge, Traps & Quiz'}
        </button>
      </div>

      {/* TAB 1: Riemann Definition & Mesh Norm */}
      {activeTab === 'riemann-definition-rules' && (
        <div
          id="panel-integral-riemann-def"
          role="tabpanel"
          aria-labelledby="tab-integral-riemann-def"
          className="space-y-6 pt-4"
        >
          {/* Layer 1: Historical Hook */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-sky-400 mb-2">
              {isTr ? '1. Tarihsel Kanca: Sonlu Parçalanıştan Sonsuz Küçükler Bütünlüğüne' : '1. Historical Hook: From Finite Partitions to Infinitesimal Wholeness'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr ? (
                <>
                  17. yüzyılın sonunda Gottfried Wilhelm Leibniz, eğrilerin altındaki alanı toplamak için Latincedeki <em>Summa</em> (Toplam) kelimesinin ilk harfi olan uzun <strong>∫</strong> (uzatılmış S) sembolünü türetti. Yaklaşık iki yüzyıl sonra 1854&apos;te Alman matematikçi Bernhard Riemann, alt aralıkların eşit genişlikte olması zorunluluğunu kaldırarak kalkülüsün en genel entegrasyon teorisini inşa etti: <strong>Keyfi Bölüntü (Arbitrary Partition)</strong> ve <strong>Bölüntü Normu (Mesh Norm)</strong>.
                </>
              ) : (
                <>
                  In the late 17th century, Gottfried Wilhelm Leibniz introduced the elongated <strong>∫</strong> (extended S for <em>Summa</em>) to represent the continuous summation of infinitesimal strips. In 1854, Bernhard Riemann generalized the process by removing the equal-width restriction, establishing the rigorous theory of <strong>Arbitrary Partitions</strong> and the <strong>Mesh Norm</strong>.
                </>
              )}
            </p>
          </div>

          {/* Layer 2: Intuitive & Formal Definition */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-emerald-400 mb-2">
              {isTr ? '2. Belirli İntegralin Kesin Matematiksel Tanımı' : '2. Rigorous Definition of the Definite Integral'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed mb-3">
              {isTr ? (
                <>
                  [a, b] kapalı aralığını a = x_0 &lt; x_1 &lt; x_2 &lt; ... &lt; x_n = b şeklinde keyfi n alt aralığa bölen P bölüntüsünü ele alalım. Alt aralık genişlikleri Δx_k = x_k - x_(k-1) ve bölüntünün en geniş aralığı <strong>bölüntü normu</strong> ||P|| = max_k Δx_k olsun.
                </>
              ) : (
                <>
                  Let P be a partition of [a, b] defined by a = x_0 &lt; x_1 &lt; ... &lt; x_n = b. The width of each subinterval is Δx_k = x_k - x_(k-1) and the <strong>norm of the partition</strong> is ||P|| = max_k Δx_k.
                </>
              )}
            </p>

            <div className="rounded-lg bg-slate-950 p-3 font-mono text-xs text-emerald-300 border border-emerald-900/40">
              <div className="text-center font-bold text-sm">
                lim_(||P|| → 0) ∑_(k=1)^n f(c_k) Δx_k = ∫_a^b f(x) dx = I
              </div>
            </div>

            <p className="text-xs text-slate-400 mt-3">
              {isTr
                ? 'Eğer her alt aralık içinden seçilen c_k ∈ [x_(k-1), x_k] örnekleme noktalarının seçilişinden bağımsız olarak bu limit tek bir I reel sayısına yakınsıyorsa, f fonksiyonuna [a, b] üzerinde integrallenebilir (integrable) denir.'
                : 'If this limit exists and is equal to a single real number I regardless of the choice of sample points c_k in [x_(k-1), x_k], f is said to be integrable on [a, b].'}
            </p>
          </div>

          {/* Layer 3: Anatomy of Leibniz Notation */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-amber-400 mb-2">
              {isTr ? '3. Leibniz İntegral Notasyonunun Anatomisi' : '3. Anatomy of Leibniz Integral Notation'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-2 text-xs">
              <div className="rounded-lg bg-slate-800 p-2.5">
                <span className="font-mono font-bold text-amber-400">∫</span>
                <div className="font-semibold text-slate-200 mt-1">{isTr ? 'İntegral İşareti' : 'Integral Sign'}</div>
                <div className="text-[10px] text-slate-400">{isTr ? 'Sürekli toplam operatörü' : 'Continuous summation'}</div>
              </div>

              <div className="rounded-lg bg-slate-800 p-2.5">
                <span className="font-mono font-bold text-sky-400">a, b</span>
                <div className="font-semibold text-slate-200 mt-1">{isTr ? 'Alt & Üst Sınır' : 'Lower & Upper Limits'}</div>
                <div className="text-[10px] text-slate-400">{isTr ? 'İntegrasyon aralığı [a, b]' : 'Domain of integration'}</div>
              </div>

              <div className="rounded-lg bg-slate-800 p-2.5">
                <span className="font-mono font-bold text-emerald-400">f(x)</span>
                <div className="font-semibold text-slate-200 mt-1">{isTr ? 'Integrand' : 'Integrand'}</div>
                <div className="text-[10px] text-slate-400">{isTr ? 'Entegre edilen fonksiyon' : 'Integrated function'}</div>
              </div>

              <div className="rounded-lg bg-slate-800 p-2.5">
                <span className="font-mono font-bold text-purple-400">dx</span>
                <div className="font-semibold text-slate-200 mt-1">{isTr ? 'Diferansiyel' : 'Differential'}</div>
                <div className="text-[10px] text-slate-400">{isTr ? 'Sonsuz küçük taban genişliği' : 'Infinitesimal slice width'}</div>
              </div>

              <div className="rounded-lg bg-slate-800 p-2.5">
                <span className="font-mono font-bold text-rose-400">x</span>
                <div className="font-semibold text-slate-200 mt-1">{isTr ? 'Kukla Değişken' : 'Dummy Variable'}</div>
                <div className="text-[10px] text-slate-400">{isTr ? '∫ f(x)dx = ∫ f(t)dt' : 'Arbitrary index label'}</div>
              </div>
            </div>
          </div>

          {/* Layer 4: Theorem 1 Integrability */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-purple-400 mb-2">
              {isTr ? '4. Teorem 1: Sürekli Fonksiyonların İntegrallenebilirliği' : '4. Theorem 1: Integrability of Continuous Functions'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr ? (
                <>
                  <strong>Teorem:</strong> Eğer bir $f$ fonksiyonu $[a, b]$ kapalı aralığında <strong>sürekli</strong> ise veya aralık boyunca yalnızca <strong>sonlu sayıda sıçrama süreksizliğine (jump discontinuity)</strong> sahipse, $f$ fonksiyonu $[a, b]$ üzerinde integrallenebilirdir (yani $\int_a^b f(x)\,dx$ belirli integrali mevcuttur).
                </>
              ) : (
                <>
                  <strong>Theorem:</strong> If a function $f$ is <strong>continuous</strong> on $[a, b]$, or has only a <strong>finite number of jump discontinuities</strong>, then $f$ is integrable on $[a, b]$ (i.e. the definite integral exists).
                </>
              )}
            </p>
          </div>
        </div>
      )}

      {/* TAB 2: Signed Area, Rules & Mean */}
      {activeTab === 'signed-area-algebra' && (
        <div
          id="panel-integral-signed-area"
          role="tabpanel"
          aria-labelledby="tab-integral-signed-area"
          className="space-y-6 pt-4"
        >
          {/* Layer 5: Net Signed Area vs Total Area */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-sky-400 mb-2">
              {isTr ? '5. Net İşaretli Alan (Net Signed Area) vs Toplam Alan' : '5. Net Signed Area vs Total Geometric Area'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed mb-3">
              {isTr ? (
                <>
                  Riemann toplamında $f(c_k) &lt; 0$ olduğunda dilim alanı negatif işaret alır ($f(c_k)\Delta x &lt; 0$). Dolayısıyla belirli integral salt geometrik bir alan değil, $x$-ekseninin üstündeki pozitif alanlar ile altındaki negatif alanların cebirsel farkıdır:
                </>
              ) : (
                <>
                  When $f(c_k) &lt; 0$, the corresponding Riemann product is negative ($f(c_k)\Delta x &lt; 0$). Hence, the definite integral is the algebraic difference between upper and lower regions:
                </>
              )}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-lg bg-slate-950 p-3 border border-sky-900/40">
                <div className="text-xs font-bold text-sky-400 mb-1">
                  {isTr ? 'Net İşaretli İntegral' : 'Net Signed Integral'}
                </div>
                <div className="font-mono text-sm text-slate-200">
                  ∫_a^b f(x) dx = A_poz - A_neg
                </div>
                <p className="text-[10px] text-slate-400 mt-1">
                  {isTr ? 'Fizikte yer değiştirme (displacement) ve kümülatif net sinyal.' : 'Displacement in kinematics and net accumulated signal.'}
                </p>
              </div>

              <div className="rounded-lg bg-slate-950 p-3 border border-emerald-900/40">
                <div className="text-xs font-bold text-emerald-400 mb-1">
                  {isTr ? 'Toplam Geometrik Alan' : 'Total Geometric Area'}
                </div>
                <div className="font-mono text-sm text-slate-200">
                  Alan = ∫_a^b |f(x)| dx = A_poz + A_neg
                </div>
                <p className="text-[10px] text-slate-400 mt-1">
                  {isTr ? 'Fizikte katedilen toplam mesafe (total distance) ve boyanacak toplam yüzey.' : 'Total distance traveled and physical surface area to coat.'}
                </p>
              </div>
            </div>
          </div>

          {/* Layer 6: 7 Algebraic Rules */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-emerald-400 mb-2">
              {isTr ? '6. Belirli İntegralin 7 Temel Cebirsel Kuralı' : '6. Seven Fundamental Algebraic Rules of Definite Integrals'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg bg-slate-800/80 p-2.5 border border-slate-700">
                <span className="font-bold text-emerald-400">1. Sıfır Genişlik:</span>
                <span className="font-mono text-slate-200 ml-1">∫_a^a f(x)dx = 0</span>
              </div>

              <div className="rounded-lg bg-slate-800/80 p-2.5 border border-slate-700">
                <span className="font-bold text-emerald-400">2. Yön Değişimi:</span>
                <span className="font-mono text-slate-200 ml-1">∫_b^a f(x)dx = -∫_a^b f(x)dx</span>
              </div>

              <div className="rounded-lg bg-slate-800/80 p-2.5 border border-slate-700">
                <span className="font-bold text-emerald-400">3. Sabit Çarpan:</span>
                <span className="font-mono text-slate-200 ml-1">∫_a^b c·f(x)dx = c·∫_a^b f(x)dx</span>
              </div>

              <div className="rounded-lg bg-slate-800/80 p-2.5 border border-slate-700">
                <span className="font-bold text-emerald-400">4. Toplam & Fark:</span>
                <span className="font-mono text-slate-200 ml-1">∫_a^b [f ± g] = ∫ f ± ∫ g</span>
              </div>

              <div className="rounded-lg bg-slate-800/80 p-2.5 border border-slate-700">
                <span className="font-bold text-emerald-400">5. Aralık Ekleme:</span>
                <span className="font-mono text-slate-200 ml-1">∫_a^c + ∫_c^b = ∫_a^b</span>
              </div>

              <div className="rounded-lg bg-slate-800/80 p-2.5 border border-slate-700">
                <span className="font-bold text-emerald-400">6. Maks-Min Sınırı:</span>
                <span className="font-mono text-slate-200 ml-1">min(f)·(b-a) ≤ ∫ ≤ max(f)·(b-a)</span>
              </div>

              <div className="rounded-lg bg-slate-800/80 p-2.5 border border-slate-700 md:col-span-2">
                <span className="font-bold text-emerald-400">7. Baskınlık (Monotonluk):</span>
                <span className="font-mono text-slate-200 ml-1">Her x için f(x) ≥ g(x) ⇒ ∫_a^b f(x)dx ≥ ∫_a^b g(x)dx</span>
              </div>
            </div>
          </div>

          {/* Layer 7: Average Value Theorem */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-purple-400 mb-2">
              {isTr ? '7. Bir Fonksiyonun Ortalama Değeri (Average Value)' : '7. Average / Mean Value of a Function'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed mb-3">
              {isTr ? (
                <>
                  Sonsuz sayıda noktadan oluşan sürekli bir fonksiyonun ortalaması, integralin aralık genişliğine bölünmesiyle tanımlanır. Bu tanım, tabanı (b - a) ve yüksekliği av(f) olan bir dikdörtgenin net alana tam eşit olmasını garanti eder.
                </>
              ) : (
                <>
                  The average of an uncountably infinite continuum of points is defined by dividing the definite integral by the interval length:
                </>
              )}
            </p>

            <div className="rounded-lg bg-slate-950 p-3 font-mono text-xs text-purple-300 border border-purple-900/40 text-center font-bold">
              av(f) = 1 / (b - a) ∫_a^b f(x) dx
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: AI Bridge, Student Traps & Quiz */}
      {activeTab === 'ai-traps-quiz' && (
        <div
          id="panel-integral-ai-traps"
          role="tabpanel"
          aria-labelledby="tab-integral-ai-traps"
          className="space-y-6 pt-4"
        >
          {/* Layer 8: AI & CS Connection */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-sky-400 mb-2">
              {isTr ? '8. Yapay Zekâ ve Bilgisayar Bilimleri Bağlantısı: Sürekli Beklenti & Monte Carlo' : '8. AI & CS Bridge: Continuous Expectation & Monte Carlo'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr ? (
                <>
                  Modern yapay zekâda difüzyon modelleri (Stable Diffusion, Sora) ve derin pekiştirmeli öğrenme (RL), integral çözümlerini deterministik analitik yollarla değil, <strong>Monte Carlo integrasyonu</strong> ile çözer. E[g(X)] = ∫ g(x)p(x)dx integrali analitik olarak hesaplanamayacak kadar çok boyutlu olduğunda, GPU binlerce rassal X_i ~ p çekerek (1/N) ∑ g(X_i) ortalamasını alır. Bu işlem doğrudan Riemann toplamının olasılıksal ikizidir.
                </>
              ) : (
                <>
                  In modern generative AI (Diffusion Models) and Reinforcement Learning (Policy Gradients), high-dimensional continuous expectations E[g(X)] = ∫ g(x)p(x)dx cannot be computed analytically. Instead, GPUs sample thousands of stochastic points X_i ~ p and compute (1/N) ∑ g(X_i) via <strong>Monte Carlo Integration</strong>.
                </>
              )}
            </p>
          </div>

          {/* Layer 9: 3 Student Traps */}
          <div className="rounded-xl border border-rose-900/40 bg-rose-950/20 p-4">
            <h3 className="text-sm font-bold text-rose-400 mb-3">
              {isTr ? '9. Üç Kritik Öğrenci Tuzağı & Kavram Yanılgısı' : '9. Three Critical Student Traps & Misconceptions'}
            </h3>
            <div className="space-y-3 text-xs">
              <div className="rounded-lg bg-slate-900/80 p-3 border border-rose-900/50">
                <span className="font-bold text-rose-300">
                  {isTr ? 'Tuzak 1: "İntegral Daima Geometrik Alandır" Yanılgısı' : 'Trap 1: Assuming Integrals Always Equal Geometric Area'}
                </span>
                <p className="text-slate-300 mt-1">
                  {isTr
                    ? 'f(x) negatif olduğunda Riemann dikdörtgeninin yüksekliği f(c_k) negatiftir. Dolayısıyla integral alanları toplamaz, x-ekseninin altındakileri çıkarır! f(x) = sin(x) için [0, 2π] integrali 0 iken geometrik toplam alan 4\'tür.'
                    : 'When f(x) is negative, rectangle heights are negative. The integral computes net signed area (A_pos - A_neg), not physical area! For sin(x) on [0, 2π], the integral is 0 while total area is 4.'}
                </p>
              </div>

              <div className="rounded-lg bg-slate-900/80 p-3 border border-rose-900/50">
                <span className="font-bold text-rose-300">
                  {isTr ? 'Tuzak 2: Sınırların Yönünü Görmezden Gelmek' : 'Trap 2: Ignoring Integration Direction'}
                </span>
                <p className="text-slate-300 mt-1">
                  {isTr
                    ? 'İntegrasyon soldan sağa değil sağdan sola yapıldığında dx negatifleşir: ∫_b^a f(x)dx = -∫_a^b f(x)dx. Sınırların yer değiştirmesi sonucun işaretini doğrudan tersine çevirir.'
                    : 'Integrating from right to left inverts the differential: ∫_b^a f(x)dx = -∫_a^b f(x)dx. Swapping limits directly flips the algebraic sign.'}
                </p>
              </div>

              <div className="rounded-lg bg-slate-900/80 p-3 border border-rose-900/50">
                <span className="font-bold text-rose-300">
                  {isTr ? 'Tuzak 3: Süreksizlik Noktalarında Teoremi Kontrolsüz Uygulamak' : 'Trap 3: Unbounded Discontinuities'}
                </span>
                <p className="text-slate-300 mt-1">
                  {isTr
                    ? 'Teorem 1 yalnızca sınırlı sıçrama süreksizliklerini kapsar. f(x) = 1/x gibi asimptotik sonsuz süreksizlik içeren fonksiyonlarda standart Riemann integrali tanımsızdır (genelleştirilmiş integral gerektirir).'
                    : 'Theorem 1 requires bounded jump discontinuities. Asymptotic unbounded discontinuities like f(x) = 1/x on [-1, 1] break standard Riemann integrability.'}
                </p>
              </div>
            </div>
          </div>

          {/* Layer 10: Interactive Quiz */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-4">
            <h3 className="text-sm font-bold text-amber-400 mb-2">
              {isTr ? '10. İnteraktif Kavram Quizi' : '10. Interactive Concept Quiz'}
            </h3>
            <p className="text-xs text-slate-300 mb-3">
              {isTr
                ? 'Soru: f(x) = x³ tek fonksiyonu için [-2, 2] aralığındaki belirli integral ve toplam geometrik alan sırasıyla nedir?'
                : 'Question: For the odd function f(x) = x³, what are the definite integral and total geometric area on [-2, 2]?'}
            </p>

            <div className="space-y-2">
              {[
                {
                  id: 0,
                  tr: 'A) Belirli İntegral = 0, Toplam Alan = 8',
                  en: 'A) Definite Integral = 0, Total Area = 8',
                  correct: true,
                  explanationTr: 'Doğru! x³ tek fonksiyondur; [-2, 0] aralığında negatif alan (-4), [0, 2] aralığında pozitif alan (+4) birbirini sıfırlar. Net integral = 0, toplam alan = |-4| + 4 = 8.',
                  explanationEn: 'Correct! x³ is an odd function; negative area on [-2, 0] (-4) cancels positive area on [0, 2] (+4). Net integral = 0, total area = 8.',
                },
                {
                  id: 1,
                  tr: 'B) Belirli İntegral = 8, Toplam Alan = 8',
                  en: 'B) Definite Integral = 8, Total Area = 8',
                  correct: false,
                  explanationTr: 'Yanlış. [-2, 0] aralığında f(x) < 0 olduğundan integral bu kısmı negatif işaretle toplar.',
                  explanationEn: 'Incorrect. For x < 0, f(x) < 0 so the integral accumulates negative signed area.',
                },
                {
                  id: 2,
                  tr: 'C) Belirli İntegral = 0, Toplam Alan = 0',
                  en: 'C) Definite Integral = 0, Total Area = 0',
                  correct: false,
                  explanationTr: 'Yanlış. Geometrik alan fiziksel büyüklüktür ve daima pozitif ya da sıfırdır, asla negatifle sıfırlanmaz.',
                  explanationEn: 'Incorrect. Physical geometric area is always non-negative and never cancels out.',
                },
              ].map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => {
                    setSelectedQuizAnswer(option.id);
                    setQuizSubmitted(true);
                  }}
                  className={`w-full text-left rounded-lg p-2.5 text-xs font-medium transition-colors border ${
                    selectedQuizAnswer === option.id
                      ? option.correct
                        ? 'border-emerald-500 bg-emerald-950/40 text-emerald-200'
                        : 'border-rose-500 bg-rose-950/40 text-rose-200'
                      : 'border-slate-700 bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {isTr ? option.tr : option.en}
                </button>
              ))}
            </div>

            {quizSubmitted && selectedQuizAnswer !== null && (
              <div
                className={`mt-3 rounded-lg p-3 text-xs ${
                  selectedQuizAnswer === 0
                    ? 'bg-emerald-950/60 border border-emerald-600/50 text-emerald-300'
                    : 'bg-rose-950/60 border border-rose-600/50 text-rose-300'
                }`}
              >
                {selectedQuizAnswer === 0
                  ? isTr
                    ? '🎉 Tebrikler! Doğru cevap. Tek fonksiyonların simetrik [-a, a] aralığındaki net integrali daima sıfırdır, ancak toplam geometrik alanı iki katına çıkar.'
                    : '🎉 Correct! Odd functions on symmetric intervals [-a, a] have net integral 0, while physical geometric area doubles.'
                  : isTr
                  ? 'Tekrar deneyin. İşaretli alan (net signed area) ile mutlak toplam alan (|f|) arasındaki farkı göz önünde bulundurun.'
                  : 'Try again. Remember the distinction between net signed area and absolute total area (|f|).'}
              </div>
            )}
          </div>

          {/* Layer 11: Developer Attribution */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-center text-[11px] text-slate-400">
            {isTr ? 'Geliştirici:' : 'Developer:'}{' '}
            <strong className="text-slate-200">Kenan AY</strong> | Thomas’ Calculus 13e Bölüm 5.3 Laboratuvarı
          </div>
        </div>
      )}
    </section>
  );
}
