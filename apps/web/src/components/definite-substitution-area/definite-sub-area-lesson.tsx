'use client';

import React, { useState } from 'react';

type LessonProps = Readonly<{
  locale: string;
}>;

export function DefiniteSubAreaLesson({ locale }: LessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'bounds-substitution' | 'curves-and-dy' | 'ai-traps-quiz'>('bounds-substitution');

  // Interactive Quiz state
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  return (
    <section className="lesson-panel" aria-labelledby="area-lesson-heading">
      <div className="section-header">
        <h2 id="area-lesson-heading" className="section-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Belirli İntegralde Değişken Değiştirme ve Eğriler Arasındaki Alan'
            : '📚 15-Layer Pedagogy: Definite Substitutions & Area Between Curves'}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §5.6 (s. 347–356)"}</span>
      </div>

      {/* Tab Navigation */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-area-bounds"
          aria-selected={activeTab === 'bounds-substitution'}
          aria-controls="panel-area-bounds"
          className={`tab-btn ${activeTab === 'bounds-substitution' ? 'active' : ''}`}
          onClick={() => setActiveTab('bounds-substitution')}
        >
          {isTr ? '1. u-İkamesinde Sınır Dönüşümü & Simetri' : '1. Bounds Transformation & Symmetry'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-area-curves"
          aria-selected={activeTab === 'curves-and-dy'}
          aria-controls="panel-area-curves"
          className={`tab-btn ${activeTab === 'curves-and-dy' ? 'active' : ''}`}
          onClick={() => setActiveTab('curves-and-dy')}
        >
          {isTr ? '2. Eğriler Arasındaki Alan & dy Dilimleri' : '2. Area Between Curves & dy Strips'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-area-ai-traps"
          aria-selected={activeTab === 'ai-traps-quiz'}
          aria-controls="panel-area-ai-traps"
          className={`tab-btn ${activeTab === 'ai-traps-quiz' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-traps-quiz')}
        >
          {isTr ? '3. AI Köprüsü, Tuzaklar & Quiz' : '3. AI Bridge, Traps & Quiz'}
        </button>
      </div>

      {/* TAB 1: Bounds Transformation & Function Symmetry */}
      {activeTab === 'bounds-substitution' && (
        <div
          id="panel-area-bounds"
          role="tabpanel"
          aria-labelledby="tab-area-bounds"
          className="space-y-6 pt-4"
        >
          {/* Layer 1: Historical Hook */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-sky-400 mb-2">
              {isTr
                ? '1. Tarihsel Kanca: Belirli İntegralde Geri Dönüşsüz Entegrasyon'
                : '1. Historical Hook: Irreversible Bounds Transformation'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr ? (
                <>
                  Belirsiz integralde <strong>u = g(x)</strong> dönüşümü yapıldıktan sonra bulunan ilkel fonksiyonda mutlaka orijinal <strong>x</strong> değişkenine geri ikame yapılması zorunludur. Ancak Gottfried Wilhelm Leibniz ve Augustin-Louis Cauchy’nin gösterdiği üzere, belirli integralde entegrasyon sınırları da dönüştürüldüğünde (<strong>x = a ⟶ u = g(a)</strong> ve <strong>x = b ⟶ u = g(b)</strong>), probleme bir daha ASLA <strong>x</strong> değişkenine dönmeden doğrudan <strong>u</strong> uzayında nokta konur.
                </>
              ) : (
                <>
                  In indefinite integrals, back-substituting to <strong>x</strong> is unavoidable. However, Leibniz and Cauchy established that converting the limits themselves (<strong>x = a ⟶ u = g(a)</strong> and <strong>x = b ⟶ u = g(b)</strong>) resolves the definite integral entirely in <strong>u</strong>-space, removing any need to return to <strong>x</strong>.
                </>
              )}
            </p>
          </div>

          {/* Layer 2: Intuitive Analogy */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-emerald-400 mb-2">
              {isTr
                ? '2. Sezgisel Analoji: Zaman Dilimi (Saat Dilimi) Değişimi'
                : '2. Intuitive Analogy: Time Zone Conversion for an Entire Journey'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr ? (
                <>
                  İstanbul’dan Tokyo’ya uçan bir yolcu düşünün. Uçuş süresini hesaplamak için varış ve kalkış saatlerini ya kalkış şehrinin saatine geri çevirirsiniz ya da doğrudan hedef şehrin saat dilimine uyarlarsınız. Sınırları bir kez <strong>u = g(x)</strong> ile dönüştürmek, uçağın kalkış ve inişini hedef saat diliminde kaydetmek gibidir; yolculuk bittiğinde eski saat dilimine dönmeye gerek kalmaz!
                </>
              ) : (
                <>
                  Consider flying between time zones. To calculate duration, you can either translate everything back to the origin time or convert departure and arrival into the destination time zone directly. Transforming limits to <strong>u(a)</strong> and <strong>u(b)</strong> sets the problem entirely in the new coordinate frame.
                </>
              )}
            </p>
          </div>

          {/* Layer 3: Rigorous Mathematical Definition */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-amber-400 mb-2">
              {isTr
                ? '3. Teorem 6: Belirli İntegralde Değişken Değiştirme Kuralı'
                : '3. Theorem 6: Substitution in Definite Integrals'}
            </h3>
            <div className="rounded-lg bg-slate-950 p-3 font-mono text-xs text-emerald-400 border border-slate-800 mb-2">
              {"∫_a^b f(g(x)) · g'(x) dx = ∫_{g(a)}^{g(b)} f(u) du = [F(u)]_{g(a)}^{g(b)} = F(g(b)) - F(g(a))"}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? "Burada g' fonksiyonu [a, b] üzerinde sürekli, f fonksiyonu ise g([a, b]) görüntü kümesinde sürekli olmalıdır. Dikkat: g(b) < g(a) olsa dahi integral yönü doğal olarak korunur."
                : "Here g' must be continuous on [a, b] and f continuous on the range of g. Note that even if g(b) < g(a), integral orientation is naturally preserved."}
            </p>
          </div>

          {/* Layer 10: Symmetry shortcuts */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-sky-400 mb-2">
              {isTr ? '4. Çift ve Tek Fonksiyon Simetrileri (Kalkülüs Kısayolları)' : '4. Even and Odd Function Symmetries'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg bg-slate-950 p-2.5 border border-sky-500/20">
                <span className="font-bold text-sky-400 block mb-1">
                  {isTr ? 'Çift Fonksiyon (f(-x) = f(x))' : 'Even Function (f(-x) = f(x))'}
                </span>
                <span className="font-mono text-emerald-400 block mb-1">
                  {"∫_{-a}^a f(x) dx = 2 · ∫_0^a f(x) dx"}
                </span>
                <span className="text-slate-400 text-[11px]">
                  {isTr ? 'y-eksenine göre simetri alanı iki katına çıkarır.' : 'y-axis symmetry doubles the positive half.'}
                </span>
              </div>

              <div className="rounded-lg bg-slate-950 p-2.5 border border-purple-500/20">
                <span className="font-bold text-purple-400 block mb-1">
                  {isTr ? 'Tek Fonksiyon (f(-x) = -f(x))' : 'Odd Function (f(-x) = -f(x))'}
                </span>
                <span className="font-mono text-amber-400 block mb-1">
                  {"∫_{-a}^a f(x) dx = 0"}
                </span>
                <span className="text-slate-400 text-[11px]">
                  {isTr ? 'Orijine göre simetri: pozitif ve negatif alanlar birbirini sıfırlar.' : 'Origin symmetry cancels out signed area to exact 0.'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Area Between Curves & dy Strips */}
      {activeTab === 'curves-and-dy' && (
        <div
          id="panel-area-curves"
          role="tabpanel"
          aria-labelledby="tab-area-curves"
          className="space-y-6 pt-4"
        >
          {/* Layer 4: Upper Curve minus Lower Curve */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-sky-400 mb-2">
              {isTr ? '5. Tanım: İki Eğri Arasındaki Alan (Üst - Alt Kuralı)' : '5. Definition: Area Between Two Curves'}
            </h3>
            <div className="rounded-lg bg-slate-950 p-3 font-mono text-xs text-sky-400 border border-slate-800 mb-2">
              {"A = ∫_a^b [f(x) - g(x)] dx,  burada her x ∈ [a, b] için f(x) ≥ g(x)"}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? "Dikey bir diferansiyel şerit düşünün: Yüksekliği [f(x) - g(x)], genişliği dx'tir. Bu dikdörtgenlerin toplamının limiti, Riemann integrali ile iki eğri arasındaki mutlak alanı verir. Eğrilerin x-ekseninin altında kalması hiçbir şeyi değiştirmez; f(x) - g(x) farkı daima pozitif yükseklik üretir!"
                : "Consider a vertical differential strip: height is [f(x) - g(x)] and width is dx. The Riemann limit gives the exact area between curves, regardless of whether curves lie above or below the x-axis."}
            </p>
          </div>

          {/* Layer 7: Case Study 1 */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-emerald-400 mb-2">
              {isTr ? 'Örnek Olay 1: Parabol ve Doğru Kesişimi (Thomas Örnek 5)' : 'Case Study 1: Parabola and Line (Thomas Example 5)'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed mb-2">
              <strong>y = 2 - x²</strong> ve <strong>y = -x</strong> eğrileri:
            </p>
            <div className="rounded-lg bg-slate-950 p-3 font-mono text-xs text-slate-300 border border-slate-800 space-y-1">
              <div>{"1. Kesişim: 2 - x² = -x  ⟹  x² - x - 2 = 0  ⟹  x₁ = -1, x₂ = 2"}</div>
              <div>{"2. Üst Eğri: [-1, 2] aralığında 2 - x² ≥ -x"}</div>
              <div>{"3. İntegral: A = ∫_{-1}^2 [(2 - x²) - (-x)] dx = ∫_{-1}^2 (2 + x - x²) dx"}</div>
              <div className="text-emerald-400 font-bold">{"4. Sonuç: [2x + x²/2 - x³/3]_{-1}^2 = (10/3) - (-7/6) = 27/6 = 9/2 = 4.5"}</div>
            </div>
          </div>

          {/* Layer 8: Case Study 2 - Cross Over Partition */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-amber-400 mb-2">
              {isTr ? 'Örnek Olay 2: Kesişen Eğrilerde Parçalı Alan (Thomas Örnek 6)' : 'Case Study 2: Intersecting Curves Split (Thomas Example 6)'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed mb-2">
              <strong>y = sin(x)</strong> ve <strong>y = cos(x)</strong>, [0, π/2] aralığında:
            </p>
            <div className="rounded-lg bg-slate-950 p-3 font-mono text-xs text-slate-300 border border-slate-800 space-y-1">
              <div>{"1. Kesişim: sin(x) = cos(x)  ⟹  x = π/4"}</div>
              <div>{"2. [0, π/4]: cos(x) ≥ sin(x)  ⟹  A₁ = [sin x + cos x]_0^{π/4} = √2 - 1"}</div>
              <div>{"3. [π/4, π/2]: sin(x) ≥ cos(x)  ⟹  A₂ = [-cos x - sin x]_{π/4}^{π/2} = √2 - 1"}</div>
              <div className="text-amber-400 font-bold">{"4. Toplam Alan: A = A₁ + A₂ = 2(√2 - 1) ≈ 0.828427"}</div>
            </div>
          </div>

          {/* Layer 9: dy Integration */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h3 className="text-sm font-bold text-sky-400 mb-2">
              {isTr ? 'Örnek Olay 3: y-Eksenine Göre Entegrasyon (Yatay Dilimler)' : 'Case Study 3: Horizontal Strips (dy Integration)'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed mb-2">
              <strong>x = y + 2</strong> ve <strong>x = y²</strong>:
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr
                ? "Dikey dilimler (dx) kullanılırsa x = 1 noktasında parabolün alt ve üst dalları ayrılarak iki ayrı integral gerekir. Oysa yatay dilimler (dy) ile [x_sağ - x_sol] farkı tek bir integralde çözülür: A = ∫_{-1}^2 [(y + 2) - y²] dy = 9/2 = 4.5."
                : "Using vertical strips (dx) requires splitting at x = 1. Integrating horizontal strips (dy) along [x_right - x_left] yields the exact area in one clean integral: A = ∫_{-1}^2 [(y + 2) - y²] dy = 4.5."}
            </p>
          </div>
        </div>
      )}

      {/* TAB 3: AI Bridge, Traps & Quiz */}
      {activeTab === 'ai-traps-quiz' && (
        <div
          id="panel-area-ai-traps"
          role="tabpanel"
          aria-labelledby="tab-area-ai-traps"
          className="space-y-6 pt-4"
        >
          {/* Layer 12: 3 Critical Student Traps */}
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-4">
            <h3 className="text-sm font-bold text-rose-400 mb-3">
              {isTr ? '⚠️ 3 Kritik Öğrenci Tuzağı' : '⚠️ 3 Critical Student Traps'}
            </h3>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex gap-2">
                <span className="text-rose-400 font-bold shrink-0">Tuzak 1:</span>
                <div>
                  <strong>{isTr ? 'Sınırları Dönüştürmeyi Unutmak:' : 'Forgetting to Transform Bounds:'}</strong>{' '}
                  {isTr
                    ? "u = g(x) ikamesi yapıldıktan sonra entegrasyon sınırlarını [a, b] olarak bırakmak ölümcül bir notasyonel ve mantıksal hatadır. Ya sınırlar [g(a), g(b)] olmalı ya da belirsiz integralle x'e dönülmelidir."
                    : 'Leaving integration limits as [a, b] after changing variable to u is mathematically invalid. Limits must be transformed to [g(a), g(b)].'}
                </div>
              </div>

              <div className="flex gap-2">
                <span className="text-rose-400 font-bold shrink-0">Tuzak 2:</span>
                <div>
                  <strong>{isTr ? 'Kesişen Eğrileri Tek Parçada Çıkarmak:' : 'Integrating Crossing Curves Without Splitting:'}</strong>{' '}
                  {isTr
                    ? "Eğriler kesiştiğinde üst ve alt roller yer değiştirir. Kesişim noktasında integrali ikiye bölmeden doğrudan ∫(f - g) almak pozitif ve negatif alanların birbirini sıfırlamasına yol açar."
                    : 'When curves cross, their upper/lower relationship swaps. Failing to split at intersection roots results in signed area cancellation.'}
                </div>
              </div>

              <div className="flex gap-2">
                <span className="text-rose-400 font-bold shrink-0">Tuzak 3:</span>
                <div>
                  <strong>{isTr ? 'dy İntegrasyonunda Sağ/Sol Karışıklığı:' : 'Confusing Right/Left in dy Integration:'}</strong>{' '}
                  {isTr
                    ? "Yatay dilimlerde daima [x_sağ - x_sol] kuralı uygulanır. Sol eğriden sağ eğri çıkarılırsa sonuç negatif çıkar."
                    : 'Horizontal slices always require [x_right - x_left]. Subtracting right from left yields an erroneous negative area.'}
                </div>
              </div>
            </div>
          </div>

          {/* Layer 13: Interactive Quiz */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-4">
            <h3 className="text-sm font-bold text-sky-400 mb-2">
              {isTr ? '🎯 İnteraktif Sınama: Eğriler Arasındaki Alan' : '🎯 Interactive Checkpoint: Area Between Curves'}
            </h3>
            <p className="text-xs text-slate-300 mb-3">
              {isTr
                ? 'Soru: y = x² ve y = x doğruları arasındaki sonlu bölgenin alanı nedir?'
                : 'Question: What is the area of the finite region bounded by y = x² and y = x?'}
            </p>

            <div className="space-y-2 text-xs">
              {[
                { id: 0, text: 'A = 1/2' },
                { id: 1, text: 'A = ∫₀¹ (x - x²) dx = [x²/2 - x³/3]₀¹ = 1/6' },
                { id: 2, text: 'A = ∫₀¹ (x² - x) dx = -1/6' },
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
                    name="area-quiz-answer"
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
                      ? '✓ Tebrikler! [0, 1] aralığında y = x üstte, y = x² alttadır. İntegral: 1/2 - 1/3 = 1/6.'
                      : '✓ Correct! On [0, 1], y = x is above y = x². Integral: 1/2 - 1/3 = 1/6.'
                    : isTr
                    ? '✗ Hatalı. Kesişimler x = 0 ve x = 1 olup [0, 1] üzerinde x ≥ x² dir (Seçenek B).'
                    : '✗ Incorrect. Intersection points are 0 and 1, with x ≥ x² on [0, 1] (Option B).'}
                </div>
              )}
            </div>
          </div>

          {/* Layer 15: Developer Attribution */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-3 text-center text-xs text-slate-500">
            {isTr
              ? "Thomas' Calculus 13e Bölüm 5.6 için Kenan AY tarafından geliştirilmiştir."
              : "Developed by Kenan AY for Thomas' Calculus 13e Section 5.6."}
          </div>
        </div>
      )}
    </section>
  );
}
