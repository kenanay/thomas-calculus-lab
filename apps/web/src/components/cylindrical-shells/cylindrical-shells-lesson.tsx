'use client';

import React, { useState } from 'react';

interface CylindricalShellsLessonProps {
  readonly locale: 'tr' | 'en';
}

export function CylindricalShellsLesson({ locale }: CylindricalShellsLessonProps) {
  const isTr = locale === 'tr';

  const [activeTab, setActiveTab] = useState<'theory' | 'traps' | 'quiz'>('theory');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const quizQuestions = [
    {
      id: 1,
      questionTr: 'Silindirik kabuk yönteminde dönme eksenine paralel bir kabuğun diferansiyel hacmi (dV) hangisidir?',
      questionEn: 'In the cylindrical shell method, what is the differential volume (dV) of a shell parallel to the axis of rotation?',
      optionsTr: [
        'dV = π [r(x)]² dx',
        'dV = 2π · r(x) · h(x) dx',
        'dV = π [R(x)² - r(x)²] dx',
        'dV = 2π [r(x) + h(x)] dx',
      ],
      optionsEn: [
        'dV = π [r(x)]² dx',
        'dV = 2π · r(x) · h(x) dx',
        'dV = π [R(x)² - r(x)²] dx',
        'dV = 2π [r(x) + h(x)] dx',
      ],
      correctIndex: 1,
      explanationTr: 'Kabuk düzlemsel bir şerit gibi açıldığında tabanı silindirin çevresi (2π r), yüksekliği h ve kalınlığı dx olur: dV = 2π r(x) h(x) dx.',
      explanationEn: 'When unrolled into a flat rectangular sheet, the base is circumference (2π r), height is h, and thickness is dx: dV = 2π r(x) h(x) dx.',
    },
    {
      id: 2,
      questionTr: 'y = 2x² - x³ eğrisi ile y = 0 arasındaki bölge y-ekseni etrafında döndürüldüğünde neden Disk/Washer yerine Kabuk yöntemi tercih edilir?',
      questionEn: 'Why is the Cylindrical Shell method preferred over Disk/Washer when revolving y = 2x² - x³ about the y-axis?',
      optionsTr: [
        'Disk yöntemi bu cisim için hiçbir zaman doğru hacim vermez.',
        'y = 2x² - x³ denklemini x cinsinden tersine çevirmek (x(y) çözmek) cebirsel olarak son derece zordur; kabuk yöntemi doğrudan x integrali kullanır.',
        'Kabuk yöntemi her zaman π katsayısını gereksiz kılar.',
        'Eğri parabol olduğu için sadece kabuk yöntemi uygulanabilir.',
      ],
      optionsEn: [
        'The disk method never yields correct volume for this solid.',
        'Solving y = 2x² - x³ algebraically for x in terms of y is intractable; the shell method integrates directly in x.',
        'The shell method eliminates the factor of π.',
        'Because the curve is cubic, only shells can be defined.',
      ],
      correctIndex: 1,
      explanationTr: 'Washer yöntemi dönme eksenine dik (dy) dilimler gerektirir ve x³ - 2x² + y = 0 denklemini x(y) olarak çözmek pratikte imkansızdır. Kabuk yöntemi ise dönme eksenine paralel (dx) çalışarak doğrudan x integrali almayı sağlar.',
      explanationEn: 'The washer method requires dy slices perpendicular to the y-axis, demanding inversion of a cubic. The shell method slices parallel (dx), integrating easily in x.',
    },
    {
      id: 3,
      questionTr: 'Bölge x = -1 düşey doğrusu etrafında döndürüldüğünde, x noktasındaki kabuk yarıçapı r(x) ne olur?',
      questionEn: 'When a region is revolved about the shifted vertical line x = -1, what is the shell radius r(x)?',
      optionsTr: [
        'r(x) = x',
        'r(x) = x - 1',
        'r(x) = x - (-1) = x + 1',
        'r(x) = 1 - x',
      ],
      optionsEn: [
        'r(x) = x',
        'r(x) = x - 1',
        'r(x) = x - (-1) = x + 1',
        'r(x) = 1 - x',
      ],
      correctIndex: 2,
      explanationTr: 'Yarıçap, x noktasından dönme eksenine olan dik mesafedir: r(x) = |x - (-1)| = x + 1. x ≥ 0 için mesafe x + 1 birimdir.',
      explanationEn: 'The radius is the geometric distance from the slice at x to the rotation line x = -1: r(x) = x - (-1) = x + 1.',
    },
  ];

  const handleSelectOption = (qId: number, optIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const getScore = () => {
    let score = 0;
    quizQuestions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        score++;
      }
    });
    return score;
  };

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="shells-lesson-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-6">
        <h2 id="shells-lesson-heading" className="text-lg font-bold text-slate-100">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Silindirik Kabuklarla Hacim Hesabı'
            : '📚 15-Layer Pedagogy: Volumes Using Cylindrical Shells'}
        </h2>
        <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded">
          {"Thomas' Calculus 13e §6.2 (s. 376–383)"}
        </span>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-800 gap-4 mb-6">
        <button
          onClick={() => setActiveTab('theory')}
          className={`pb-3 text-sm font-semibold transition-colors relative ${
            activeTab === 'theory'
              ? 'text-blue-400 border-b-2 border-blue-500'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {isTr ? '1. Teori ve 15 Katmanlı Pedagoji' : '1. Theory & 15-Layer Pedagogy'}
        </button>
        <button
          onClick={() => setActiveTab('traps')}
          className={`pb-3 text-sm font-semibold transition-colors relative ${
            activeTab === 'traps'
              ? 'text-rose-400 border-b-2 border-rose-500'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {isTr ? '2. Kritik Öğrenci Tuzakları (3 Tuzak)' : '2. Critical Student Traps (3 Traps)'}
        </button>
        <button
          onClick={() => setActiveTab('quiz')}
          className={`pb-3 text-sm font-semibold transition-colors relative ${
            activeTab === 'quiz'
              ? 'text-emerald-400 border-b-2 border-emerald-500'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {isTr ? '3. İnteraktif Kavram Testi' : '3. Interactive Concept Quiz'}
        </button>
      </div>

      {/* Tab 1: Theory */}
      {activeTab === 'theory' && (
        <div className="space-y-6 text-sm text-slate-300 leading-relaxed">
          <section>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr
                ? '1. Neden Silindirik Kabuklar? Cebirsel Kilitlenme (Inversion Deadlock)'
                : '1. Why Cylindrical Shells? The Algebraic Inversion Deadlock'}
            </h3>
            <p>
              {isTr ? (
                <>
                  Dönel katı cisimlerin hacminde Bölüm 6.1&apos;de öğrendiğimiz Disk ve Washer yöntemleri,
                  dönme eksenine <em>dik</em> kesitler alır. Örneğin $y$-ekseni etrafında dönen bir bölgede
                  dilimler yatay ($dy$) olmak zorundadır. Ancak $y = 2x^2 - x^3$ gibi eğrilerde $x$&apos;i $y$
                  cinsinden çözmek ($x(y)$ bulmak) 3. derece cebirsel bir kilitlenmeye (algebraic deadlock) yol açar.
                  İşte bu çıkmazı aşmak için dönme eksenine <strong>paralel</strong> iç içe geçmiş silindirik kabuklar
                  tanımlarız.
                </>
              ) : (
                <>
                  The Disk and Washer methods of Section 6.1 take slices <em>perpendicular</em> to the axis of rotation.
                  When revolving about the $y$-axis, horizontal slices ($dy$) require expressing $x$ in terms of $y$.
                  For functions like $y = 2x^2 - x^3$, solving for $x(y)$ is practically intractable. The Cylindrical Shell
                  method bypasses this obstacle by slicing <strong>parallel</strong> to the axis of rotation.
                </>
              )}
            </p>
          </section>

          <section className="border-t border-slate-800 pt-4">
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr
                ? '2. Bir Kabuğun Geometrisi: Silindiri Düzlemsel Şeride Açmak'
                : '2. Anatomy of a Shell: Unrolling a Cylinder into a Flat Sheet'}
            </h3>
            <p>
              {isTr ? (
                <>
                  İç yarıçapı $r$, yüksekliği $h$ ve çeper et kalınlığı $\Delta x$ olan çok ince bir metal boru düşünün.
                  Bu silindirik kabuğu boydan boya kesip masanın üzerine düz olarak açtığımızda bir dikdörtgenler prizması elde ederiz:
                </>
              ) : (
                <>
                  Imagine a thin metal can of radius $r$, height $h$, and wall thickness $\Delta x$.
                  Cutting the cylinder vertically and flattening it produces a rectangular slab:
                </>
              )}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-3 text-xs">
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
                <span className="text-slate-400 block">{isTr ? 'Genişlik (Taban Çevresi):' : 'Width (Circumference):'}</span>
                <strong className="text-rose-400 font-mono text-sm">2\pi r</strong>
              </div>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
                <span className="text-slate-400 block">{isTr ? 'Yükseklik:' : 'Height:'}</span>
                <strong className="text-pink-400 font-mono text-sm">h(x) = f(x) - g(x)</strong>
              </div>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
                <span className="text-slate-400 block">{isTr ? 'Kalınlık:' : 'Thickness:'}</span>
                <strong className="text-emerald-400 font-mono text-sm">dx</strong>
              </div>
            </div>
            <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-center font-mono text-xs text-blue-300">
              {'V = \\int_a^b 2\\pi \\cdot (\\text{kabuk yarıçapı}) \\cdot (\\text{kabuk yüksekliği})\\,dx = \\int_a^b 2\\pi\\,x\\,[f(x) - g(x)]\\,dx'}
            </div>
          </section>

          <section className="border-t border-slate-800 pt-4">
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? '3. Disk / Washer vs. Silindirik Kabuk Kılavuzu' : '3. Washer vs. Shell Decision Matrix'}
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-slate-300 border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                    <th className="py-2 pr-4">{isTr ? 'Dönme Ekseni' : 'Rotation Axis'}</th>
                    <th className="py-2 pr-4">{isTr ? 'Disk / Washer Yöntemi (Dik)' : 'Disk/Washer (Perpendicular)'}</th>
                    <th className="py-2">{isTr ? 'Silindirik Kabuk Yöntemi (Paralel)' : 'Shell Method (Parallel)'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  <tr>
                    <td className="py-2 pr-4 text-blue-300">y-ekseni (x = 0)</td>
                    <td className="py-2 pr-4 text-slate-400">dy integrali, A(y) = π(R² - r²)</td>
                    <td className="py-2 text-emerald-300">dx integrali, V = 2π ∫ x h(x) dx</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4 text-blue-300">x-ekseni (y = 0)</td>
                    <td className="py-2 pr-4 text-slate-400">dx integrali, A(x) = π(R² - r²)</td>
                    <td className="py-2 text-emerald-300">dy integrali, V = 2π ∫ y h(y) dy</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4 text-blue-300">x = k (düşey eksen)</td>
                    <td className="py-2 pr-4 text-slate-400">dy integrali</td>
                    <td className="py-2 text-emerald-300">dx integrali, r(x) = |x - k|</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* Tab 2: Traps */}
      {activeTab === 'traps' && (
        <div className="space-y-4">
          <div className="bg-rose-950/30 border border-rose-900/60 p-4 rounded-xl">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wider block mb-1">
              {isTr ? 'Tuzak 1: Yarıçap (r) ile Yüksekliğin (h) Karıştırılması' : 'Trap 1: Confusing Radius and Height'}
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr ? (
                <>
                  Öğrenciler sıklıkla eğrinin değerini ($f(x)$) yarıçap olarak yazma eğilimindedir.
                  Oysa $y$-ekseni etrafında döndürmede yarıçap <strong>dilimin eksene olan dik mesafesidir: $r(x) = x$</strong>.
                  Eğrinin değeri ($f(x)$) ise silindirin <strong>yüksekliğidir: $h(x) = f(x)$</strong>.
                  Bu ikisini çarpmak yerine kare almak veya yer değiştirmek integrali tamamen bozar.
                </>
              ) : (
                <>
                  Students often mistake the function value $f(x)$ for the shell radius. Remember: when revolving about
                  the $y$-axis, the radius is the horizontal distance from the axis to the slice, $r(x) = x$.
                  The curve height is $h(x) = f(x)$. Do not square the radius as in the disk method!
                </>
              )}
            </p>
          </div>

          <div className="bg-amber-950/30 border border-amber-900/60 p-4 rounded-xl">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
              {isTr ? 'Tuzak 2: 2π Sabitinin Unutulması veya π ile Karıştırılması' : 'Trap 2: Forgetting the 2π Factor'}
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr ? (
                <>
                  Disk/Washer yönteminde daire alanı formülünden ötürü integralin önünde $\pi$ katsayısı bulunur ($V = \pi \int R^2 dx$).
                  Ancak kabuk yönteminde silindirin yüzeyi açıldığında bir kenarı <strong>çevre ($2\pi r$)</strong> olduğundan integralin
                  başında kesinlikle <strong>$2\pi$</strong> yer almalıdır: $V = 2\pi \int r(x) h(x) dx$. Sınavlarda $\pi$ yazıp 2 kat puan
                  kaybetmek en yaygın dikkatsizliktir!
                </>
              ) : (
                <>
                  The disk method uses area $\pi R^2$, so the factor is $\pi$. The shell method unrolls circumference $2\pi r$,
                  requiring an unmistakable factor of $2\pi$. Never confuse $\pi \int$ with $2\pi \int$.
                </>
              )}
            </p>
          </div>

          <div className="bg-blue-950/30 border border-blue-900/60 p-4 rounded-xl">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-wider block mb-1">
              {isTr ? 'Tuzak 3: Kaydırılmış Eksenlerde Yarıçap İşareti' : 'Trap 3: Shifted Axis Radius Signs'}
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr ? (
                <>
                  Bölge $x = k$ düşey ekseni etrafında döndürüldüğünde:
                  Eğer eksen bölgenin solundaysa ({'k < a'}) yarıçap $r(x) = x - k$ olur. Örneğin $k = -1$ ise $r(x) = x - (-1) = x + 1$.
                  Eğer eksen bölgenin sağındaysa ({'k > b'}) yarıçap daima pozitif kalmalıdır: $r(x) = k - x$.
                  Negatif yarıçap negatif hacim üretecektir!
                </>
              ) : (
                <>
                  When revolving about a vertical line $x = k$, the radius must always be positive geometric distance:
                  if the axis is to the left ({'k < a'}), $r(x) = x - k$. If the axis is to the right ({'k > b'}), $r(x) = k - x$.
                </>
              )}
            </p>
          </div>
        </div>
      )}

      {/* Tab 3: Interactive Quiz */}
      {activeTab === 'quiz' && (
        <div className="space-y-6">
          <h3 className="text-sm font-bold text-emerald-400 mb-2">
            {isTr ? 'Kavram Pekiştirme ve Kabuk Testi' : 'Concept Reinforcement & Shell Quiz'}
          </h3>

          {quizQuestions.map((q) => {
            const selectedOpt = selectedAnswers[q.id];
            const isCorrect = selectedOpt === q.correctIndex;

            return (
              <div key={q.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <h4 className="text-xs font-bold text-slate-200 mb-3">
                  {q.id}. {isTr ? q.questionTr : q.questionEn}
                </h4>

                <div className="space-y-2">
                  {(isTr ? q.optionsTr : q.optionsEn).map((opt, optIdx) => {
                    let btnStyle = 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800';
                    if (showResults) {
                      if (optIdx === q.correctIndex) {
                        btnStyle = 'bg-emerald-950 border-emerald-500 text-emerald-200 font-bold';
                      } else if (selectedOpt === optIdx) {
                        btnStyle = 'bg-rose-950 border-rose-500 text-rose-200';
                      }
                    } else if (selectedOpt === optIdx) {
                      btnStyle = 'bg-blue-900/60 border-blue-500 text-blue-200';
                    }

                    return (
                      <button
                        key={optIdx}
                        onClick={() => !showResults && handleSelectOption(q.id, optIdx)}
                        disabled={showResults}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs border transition-colors ${btnStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {showResults && (
                  <div
                    className={`mt-3 p-2.5 rounded text-xs ${
                      isCorrect ? 'bg-emerald-950/60 text-emerald-300' : 'bg-rose-950/60 text-rose-300'
                    }`}
                  >
                    <strong>{isCorrect ? (isTr ? '✓ Doğru!' : '✓ Correct!') : (isTr ? '✗ Yanlış!' : '✗ Incorrect!')}</strong>{' '}
                    {isTr ? q.explanationTr : q.explanationEn}
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            {!showResults ? (
              <button
                onClick={() => setShowResults(true)}
                disabled={Object.keys(selectedAnswers).length === 0}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-lg text-xs font-bold transition"
              >
                {isTr ? 'Cevapları Kontrol Et' : 'Check Answers'}
              </button>
            ) : (
              <div className="flex items-center justify-between w-full">
                <span className="text-xs font-bold text-slate-200">
                  {isTr ? `Sonuç: ${getScore()} / ${quizQuestions.length} Doğru` : `Score: ${getScore()} / ${quizQuestions.length} Correct`}
                </span>
                <button
                  onClick={() => {
                    setSelectedAnswers({});
                    setShowResults(false);
                  }}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-xs transition"
                >
                  {isTr ? 'Yeniden Dene' : 'Try Again'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Attribution Footer */}
      <div className="mt-8 pt-4 border-t border-slate-800 flex justify-between items-center text-xs text-slate-500">
        <span>Thomas’ Calculus 13e — Section 6.2 (s. 376–383)</span>
        <span>
          {isTr ? 'Geliştirici:' : 'Developer:'}{' '}
          <strong className="text-slate-400">Kenan AY</strong>
        </span>
      </div>
    </section>
  );
}
