'use client';

import React, { useState } from 'react';

interface WorkFluidLessonProps {
  readonly locale: 'tr' | 'en';
}

export function WorkFluidLesson({ locale }: WorkFluidLessonProps) {
  const isTr = locale === 'tr';

  const [activeTab, setActiveTab] = useState<'theory' | 'traps' | 'quiz'>('theory');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const quizQuestions = [
    {
      id: 1,
      questionTr: 'Hooke yasasına uyan bir yay (yay sabiti k) x = a noktasından x = b noktasına gerildiğinde yapılan iş formülü nedir?',
      questionEn: 'What is the work formula to stretch a Hooke\'s law spring (constant k) from x = a to x = b?',
      optionsTr: [
        'W = k · (b - a)',
        'W = ½ k (b² - a²)',
        'W = k · b²',
        'W = 2k (b - a)²',
      ],
      optionsEn: [
        'W = k · (b - a)',
        'W = ½ k (b² - a²)',
        'W = k · b²',
        'W = 2k (b - a)²',
      ],
      correctIndex: 1,
      explanationTr: 'F(x) = kx kuvveti değişkendir. İş integrali W = ∫_a^b kx dx = [ ½ k x² ]_a^b = ½ k (b² - a²) olur.',
      explanationEn: 'Force F(x) = kx varies with stretch. The work integral W = ∫_a^b kx dx = [ ½ k x² ]_a^b = ½ k (b² - a²).',
    },
    {
      id: 2,
      questionTr: 'Yüksekliği H olan bir tanktan y yüksekliğindeki sıvı katmanını tankın tepesine pompalamak için gereken taşınma mesafesi nedir?',
      questionEn: 'When pumping a liquid slice at height y to the top of a tank of total height H, what is the lifting distance?',
      optionsTr: [
        'Mesafe = y',
        'Mesafe = H - y',
        'Mesafe = H + y',
        'Mesafe = √(H² + y²)',
      ],
      optionsEn: [
        'Distance = y',
        'Distance = H - y',
        'Distance = H + y',
        'Distance = √(H² + y²)',
      ],
      correctIndex: 1,
      explanationTr: 'Sıvı katmanı tabandan y yüksekliktedir; tankın üst kenarı H yüksekliğinde olduğundan katmanın yukarı çıkması gereken net mesafe (H - y) dir.',
      explanationEn: 'The slice sits at height y above the bottom; to reach the top rim at H, it must be lifted a distance of (H - y).',
    },
    {
      id: 3,
      questionTr: 'Dikey bir baraj kapağına etkiyen toplam sıvı kuvvetini hesaplarken neden F = P · A basit çarpımı kullanılamaz?',
      questionEn: 'Why can\'t we simply use F = P · A to find the total hydrostatic force on a vertical submerged dam?',
      optionsTr: [
        'Sıvıların kütlesi olmadığı için.',
        'Basınç derinlikle doğrusal artar (P = ρ g y); bu nedenle her derinlik katmanındaki basınç farklıdır ve integral zorunludur.',
        'Baraj kapakları daima üçgen olduğu için.',
        'Arşimet prensibi dikey plakalarda geçersizdir.',
      ],
      optionsEn: [
        'Because liquids lack mass.',
        'Pressure increases linearly with depth (P = ρ g y); therefore pressure is non-uniform across the vertical plate, necessitating integration.',
        'Because dam gates are always triangular.',
        'Archimedes principle is void for vertical walls.',
      ],
      correctIndex: 1,
      explanationTr: 'Yatay yüzeylerde derinlik her yerde aynı olduğu için basınç sabittir. Ancak dikey yüzeylerde derinlik (ve dolayısıyla P = ρ g y) değişkendir; bu yüzden dF = P(y) dA integrali alınmalıdır.',
      explanationEn: 'On horizontal surfaces depth is uniform, so pressure is constant. On vertical walls depth varies continuously, mandating integration dF = P(y) dA.',
    },
  ];

  const handleSelectOption = (questionId: number, optionIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const score = quizQuestions.reduce((acc, q) => {
    return selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  return (
    <article className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8">
      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-800 pb-3 mb-6 gap-3">
        <button
          onClick={() => setActiveTab('theory')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            activeTab === 'theory'
              ? 'bg-emerald-600 text-white shadow'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          {isTr ? '📖 15 Katmanlı Teori & İspat' : '📖 15-Layer Theory & Proof'}
        </button>
        <button
          onClick={() => setActiveTab('traps')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            activeTab === 'traps'
              ? 'bg-rose-600 text-white shadow'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          {isTr ? '⚠️ 3 Kritik Öğrenci Tuzağı' : '⚠️ 3 Critical Traps'}
        </button>
        <button
          onClick={() => setActiveTab('quiz')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            activeTab === 'quiz'
              ? 'bg-amber-600 text-white shadow'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          {isTr ? '🎯 Kavrama Quizi' : '🎯 Mastery Quiz'}
        </button>
      </div>

      {/* Tab 1: Theory */}
      {activeTab === 'theory' && (
        <div className="space-y-6 text-xs text-slate-300 leading-relaxed">
          {/* Layer 1: Motivation */}
          <section className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <h3 className="text-sm font-bold text-slate-100 mb-2">
              {isTr
                ? '1. Sabit Kuvvetten Değişken Kuvvete: Kalkülüsün İş Tanımı'
                : '1. From Constant to Variable Force: The Calculus Definition of Work'}
            </h3>
            <p>
              {isTr
                ? 'Fizikte bir cisim sabit F kuvveti altında d mesafesi boyunca itilirse yapılan mekanik iş W = F · d ile verilir. Ancak gerçek dünyada kuvvet nadiren sabittir: bir yay çekildikçe daha fazla direnir, bir roket yükseldikçe yerçekimi zayıflar veya bir depodan su çekildikçe alt katmanlar daha yükseğe taşınmak zorundadır. Kalkülüs, hareket yolunu sonsuz küçük Δx dilimlerine bölerek değişken kuvvetin yaptığı işi kesin bir belirli integrale dönüştürür.'
                : 'Under a constant force F over distance d, mechanical work is simply W = F · d. But real forces vary with displacement: springs resist harder as they stretch, rockets feel weakening gravity, and water pumped from a tank travels varying heights. Calculus partitions the displacement path into infinitesimal slices Δx, converting variable work into an exact definite integral.'}
            </p>
          </section>

          {/* Layer 2: Hooke's Law Derivation */}
          <section className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <h3 className="text-sm font-bold text-slate-100 mb-2">
              {isTr
                ? '2. Hooke Yasası ve Yay İşinin Geometrik Alan İspatı'
                : '2. Hooke\'s Law and Geometric Work Area Proof'}
            </h3>
            <p className="mb-2">
              {isTr
                ? 'Hooke Yasası\'na göre (esneklik sınırı içinde) bir yayın doğal boyundan x kadar uzatılması için gereken kuvvet F(x) = kx tir (k: yay sabiti, N/m). Bu kuvvetin x=a ile x=b arasında yaptığı iş:'
                : 'Hooke\'s Law states that within elastic limits, the force required to stretch a spring by displacement x is F(x) = kx (k: spring constant, N/m). The work done between x = a and x = b is:'}
            </p>
            <div className="bg-slate-900 p-2.5 rounded font-mono text-center text-emerald-400 mb-2">
              {'W = ∫_a^b kx dx = [ ½ k x² ]_a^b = ½ k (b² - a²)'}
            </div>
            <p>
              {isTr
                ? 'F(x) - x grafiğinde bu iş, eğrinin altındaki yamuğun alanına tam olarak eşittir: Ortalama kuvvet (F(a) + F(b))/2 ile yolun (b - a) çarpımı tam olarak ½ k (b² - a²) sonucunu verir!'
                : 'In the F-x plane, work represents the exact trapezoidal area under F(x) = kx: average force (F(a) + F(b))/2 multiplied by displacement (b - a) yields ½ k (b² - a²)!'}
            </p>
          </section>

          {/* Layer 3: Tank Pumping Integral */}
          <section className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <h3 className="text-sm font-bold text-slate-100 mb-2">
              {isTr
                ? '3. Sıvı Tankı Boşaltma İşi: Yatay Dilimleme İlkesi'
                : '3. Tank Pumping Work: The Horizontal Slicing Principle'}
            </h3>
            <p className="mb-2">
              {isTr
                ? 'Bir depodaki sıvıyı boşaltırken neden yatay dilimler (dy) alırız? Çünkü aynı y yüksekliğindeki tüm sıvı molekülleri tankın üst kenarına (H) taşınırken aynı (H - y) mesafesini kat eder!'
                : 'Why slice liquid horizontally (dy) when emptying a tank? Because all fluid particles at height y travel the identical lifting distance (H - y) to the top rim!'}
            </p>
            <div className="bg-slate-900 p-2.5 rounded font-mono text-center text-cyan-400 mb-2">
              {'dW = [Ağırlık] · [Taşınma Mesafesi] = [ρ g A(y) dy] · (H - y)'}
            </div>
            <p>
              {isTr
                ? 'Tüm sıvı katmanları toplandığında tank boşaltma iş integrali elde edilir: W = ∫_0^h ρ g A(y) (H - y) dy.'
                : 'Summing all infinitesimal layers yields the tank pumping integral: W = ∫_0^h ρ g A(y) (H - y) dy.'}
            </p>
          </section>

          {/* Layer 4: Hydrostatic Force on Vertical Plates */}
          <section className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <h3 className="text-sm font-bold text-slate-100 mb-2">
              {isTr
                ? '4. Dikey Plakalarda Hidrostatik Akışkan Kuvveti'
                : '4. Hydrostatic Fluid Force on Vertical Submerged Plates'}
            </h3>
            <p className="mb-2">
              {isTr
                ? 'Durgun bir sıvıda y derinliğindeki basınç P = ρ g y dir. y derinliğinde genişliği w(y) olan ince yatay bir şeride etkiyen diferansiyel kuvvet:'
                : 'In a static liquid, hydrostatic pressure at depth y is P = ρ g y. On a thin strip of width w(y) at depth y, the differential force is:'}
            </p>
            <div className="bg-slate-900 p-2.5 rounded font-mono text-center text-amber-300 mb-2">
              {'dF = P(y) · dA = [ρ g y] · [w(y) dy] ⇒ F = ∫_c^d ρ g y w(y) dy'}
            </div>
          </section>

          {/* Layer 5: Golden Case Deep Dive */}
          <section className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <h3 className="text-sm font-bold text-slate-100 mb-2">
              {isTr
                ? '5. Thomas 6.5 Örnek 1 Altın Durum Çözümü: W = 1.56 J'
                : '5. Thomas 6.5 Example 1 Golden Case: W = 1.56 J'}
            </h3>
            <p className="mb-2">
              {isTr
                ? 'Yay doğal boyu 10 cm olan yayı 15 cm\'ye uzatmak 40 N gerektiriyor. 15 cm\'den 18 cm\'ye germek için yapılan iş:'
                : 'A spring with natural length 10 cm requires 40 N to hold at 15 cm. Work done stretching from 15 cm to 18 cm:'}
            </p>
            <ol className="list-decimal pl-5 space-y-1 text-slate-400 font-mono text-[11px]">
              <li>{'Uzama x = 15 - 10 = 5 cm = 0.05 m'}</li>
              <li>{'F(0.05) = k · (0.05) = 40 N ⇒ k = 40 / 0.05 = 800 N/m'}</li>
              <li>{'Sınırlar: x₁ = 15 - 10 = 0.05 m, x₂ = 18 - 10 = 0.08 m'}</li>
              <li>{'W = ∫_{0.05}^{0.08} 800x dx = 400 · [ x² ]_{0.05}^{0.08}'}</li>
              <li>{'W = 400 · (0.08² - 0.05²) = 400 · (0.0064 - 0.0025) = 400 · 0.0039 = 1.560000 J'}</li>
            </ol>
          </section>
        </div>
      )}

      {/* Tab 2: Traps */}
      {activeTab === 'traps' && (
        <div className="space-y-4 text-xs">
          <div className="bg-rose-950/40 border border-rose-800/80 p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-rose-400 font-bold text-sm">⚠️ TUZAK 1:</span>
              <span className="font-semibold text-rose-200">
                {isTr ? 'Sabit Kuvvet Yanılgısı (W ≠ F_max · d)' : 'The Constant Force Trap (W ≠ F_max · d)'}
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed mb-2">
              {isTr
                ? 'Yay gerilirken en sondaki maksimum kuvveti alıp mesafeyle çarpmak yapılan işi tam iki kat fazla hesaplar! Çünkü başlangıçta kuvvet çok küçüktür. Ortalama kuvvet integralle ½ k (b² - a²) olarak bulunur.'
                : 'Multiplying the peak end-force by distance overestimates spring work by 100%! Force starts lower and scales linearly; integration computes the exact average force.'}
            </p>
            <div className="bg-slate-950 p-2 rounded font-mono text-[11px] text-rose-300">
              {'❌ YANLIŞ: W = F(b) · (b - a)'}
              <br />
              {'✓ DOĞRU: W = ∫_a^b kx dx = ½ k (b² - a²)'}
            </div>
          </div>

          <div className="bg-rose-950/40 border border-rose-800/80 p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-rose-400 font-bold text-sm">⚠️ TUZAK 2:</span>
              <span className="font-semibold text-rose-200">
                {isTr ? 'Tank Pompalama Taşınma Mesafesini y ile Karıştırmak' : 'Using Height y Instead of Lifting Distance (H - y)'}
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed mb-2">
              {isTr
                ? 'y yüksekliğindeki su katmanını depodan dışarı çıkarmak için katmanın tabana olan mesafesi (y) değil, çıkış kenarına olan mesafesi (H - y) kullanılır! y ile integral almak suyu tabana indiriyormuş gibi hesaplar.'
                : 'Lifting liquid out of a tank requires traveling distance to the top rim (H - y), NOT its distance from the bottom (y)! Integrating y calculates dropping the liquid downwards.'}
            </p>
            <div className="bg-slate-950 p-2 rounded font-mono text-[11px] text-rose-300">
              {'✓ DOĞRU: dW = [Ağırlık] · (H - y)'}
            </div>
          </div>

          <div className="bg-rose-950/40 border border-rose-800/80 p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-rose-400 font-bold text-sm">⚠️ TUZAK 3:</span>
              <span className="font-semibold text-rose-200">
                {isTr ? 'Basınç ile Kuvveti Birbirine Karıştırmak (F ≠ P · A)' : 'Confusing Pressure with Force on Vertical Walls'}
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed mb-2">
              {isTr
                ? 'Dikey duvarlarda basınç derinlikle artar. Plakanın orta veya alt noktasındaki basıncı tüm plaka alanıyla çarpmak hatalıdır; her ince dikey dilimin alanı w(y) dy ile derinlik integrali alınmalıdır.'
                : 'Hydrostatic pressure varies with depth. You cannot multiply peak or average pressure by total plate area unless pressure is strictly uniform. Integration dF = ρ g y w(y) dy is mandatory.'}
            </p>
            <div className="bg-slate-950 p-2 rounded font-mono text-[11px] text-rose-300">
              {'F = ∫ ρ g y w(y) dy (Derinlik kademeli basınç integrasyonu)'}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Interactive Quiz */}
      {activeTab === 'quiz' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-slate-950 p-4 rounded-xl border border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-slate-100">
                {isTr ? 'Thomas 6.5 İş ve Akışkan Kuvvetleri Değerlendirmesi' : 'Thomas 6.5 Work & Fluid Forces Assessment'}
              </h3>
              <p className="text-xs text-slate-400">
                {isTr ? 'Soruları yanıtlayıp sonucunuzu kontrol edin.' : 'Answer the questions and assess your mastery.'}
              </p>
            </div>
            {showResults && (
              <div className="text-right">
                <span className="text-xs text-slate-400 block">{isTr ? 'Başarı:' : 'Score:'}</span>
                <span className="text-base font-bold font-mono text-emerald-400">
                  {score} / {quizQuestions.length}
                </span>
              </div>
            )}
          </div>

          <div className="space-y-4">
            {quizQuestions.map((q, qIdx) => {
              const selectedOpt = selectedAnswers[q.id];
              const isAnswered = selectedOpt !== undefined;

              return (
                <div key={q.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
                  <div className="font-semibold text-slate-200 mb-3">
                    {qIdx + 1}. {isTr ? q.questionTr : q.questionEn}
                  </div>

                  <div className="space-y-2 mb-3">
                    {(isTr ? q.optionsTr : q.optionsEn).map((opt, optIdx) => {
                      const isChosen = selectedOpt === optIdx;
                      let btnStyle = 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700';

                      if (showResults) {
                        if (optIdx === q.correctIndex) {
                          btnStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-semibold';
                        } else if (isChosen) {
                          btnStyle = 'bg-rose-950/80 border-rose-500 text-rose-200 font-semibold';
                        }
                      } else if (isChosen) {
                        btnStyle = 'bg-blue-950 border-blue-500 text-blue-200 font-semibold';
                      }

                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleSelectOption(q.id, optIdx)}
                          className={`w-full text-left p-2.5 rounded-lg border text-xs transition-colors flex items-center justify-between ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {showResults && optIdx === q.correctIndex && (
                            <span className="text-emerald-400 font-bold ml-2">✓</span>
                          )}
                          {showResults && isChosen && optIdx !== q.correctIndex && (
                            <span className="text-rose-400 font-bold ml-2">✗</span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {showResults && isAnswered && (
                    <div className="bg-slate-900 p-2.5 rounded text-[11px] text-slate-300 border-l-2 border-emerald-500">
                      <strong>{isTr ? 'Açıklama: ' : 'Explanation: '}</strong>
                      {isTr ? q.explanationTr : q.explanationEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex justify-between items-center pt-2">
            <button
              onClick={() => setShowResults(!showResults)}
              className="px-4 py-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors shadow"
            >
              {showResults
                ? isTr ? 'Yanıtları Yeniden İncele' : 'Review Again'
                : isTr ? 'Testi Tamamla ve Puanla' : 'Submit & Check Answers'}
            </button>
          </div>
        </div>
      )}

      {/* Developer attribution footer */}
      <div className="mt-8 pt-3 border-t border-slate-800 flex justify-between items-center text-[11px] text-slate-300">
        <div>
          <span>{isTr ? 'Müfredat: ' : 'Curriculum: '}</span>
          <span className="font-semibold text-slate-200">Thomas&apos; Calculus 13e Bölüm 6.5</span>
        </div>
        <div>
          <span>{isTr ? 'Geliştirici: ' : 'Developer: '}</span>
          <span className="font-semibold text-slate-200">Kenan AY</span>
        </div>
      </div>
    </article>
  );
}
