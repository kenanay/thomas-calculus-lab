'use client';

import React, { useState } from 'react';

interface LessonProps {
  locale: 'tr' | 'en';
}

export function PhasePlanesLesson({ locale }: LessonProps) {
  const isTr = locale === 'tr';

  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState<Record<number, boolean>>({});

  const handleSelect = (questionId: number, optionIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
    setShowResults((prev) => ({ ...prev, [questionId]: true }));
  };

  const quizQuestions = [
    {
      id: 1,
      questionTr:
        'Lotka–Volterra av-avcı sisteminde dx/dt = (1.0 - 0.1y)x ve dy/dt = (-1.5 + 0.075x)y için her iki türün sıfırdan farklı birlikte yaşadığı iç denge noktası (x*, y*) nedir?',
      questionEn:
        'For the Lotka–Volterra predator-prey system dx/dt = (1.0 - 0.1y)x and dy/dt = (-1.5 + 0.075x)y, what is the interior coexistence equilibrium point (x*, y*)?',
      optionsTr: [
        '(x*, y*) = (10, 20), çünkü a/b = 10 ve c/d = 20 değerleri yer değiştirir.',
        '(x*, y*) = (20, 10), çünkü dx/dt = 0 için y* = a/b = 10 ve dy/dt = 0 için x* = c/d = 20 olur.',
        '(x*, y*) = (15, 10), çünkü c = 1.5 ve a = 1.0 doğrudan10 ile çarpılır.',
        'İç denge noktası yoktur; yalnızca (0, 0) noktasında denge vardır.',
      ],
      optionsEn: [
        '(x*, y*) = (10, 20), because x* = a/b and y* = c/d.',
        '(x*, y*) = (20, 10), because dx/dt = 0 yields y* = a/b = 10 and dy/dt = 0 yields x* = c/d = 20.',
        '(x*, y*) = (15, 10), scaling c = 1.5 and a = 1.0 by 10.',
        'There is no interior equilibrium; only (0, 0) is an equilibrium.',
      ],
      correct: 1,
      explanationTr:
        'Doğru: x > 0 ve y > 0 iken dx/dt = 0 denklemi 1.0 - 0.1y = 0 ⟹ y* = 10 (tilki dengesi) verir; dy/dt = 0 denklemi ise -1.5 + 0.075x = 0 ⟹ x* = 20 (tavşan dengesi) verir.',
      explanationEn:
        'Correct: For x > 0 and y > 0, setting dx/dt = 0 gives 1.0 - 0.1y = 0 ⟹ y* = 10, while setting dy/dt = 0 gives -1.5 + 0.075x = 0 ⟹ x* = 20.',
    },
    {
      id: 2,
      questionTr:
        'Faz düzleminde bir yörünge x-sıfır eğrisini (dx/dt = 0, ancak dy/dt ≠ 0) keserken teğet vektörünün geometrik yönü nasıldır?',
      questionEn:
        'In the phase plane, when a trajectory crosses an x-nullcline (where dx/dt = 0 but dy/dt ≠ 0), what is the geometric direction of its tangent vector?',
      optionsTr: [
        'Yataydır (x eksenine paralel), çünkü dx/dt = 0 yatay eğim demektir.',
        'Dikeydir (y eksenine paralel), çünkü yatay hız bileşeni dx/dt = 0 iken dikey hız dy/dt ≠ 0 olur.',
        '45 derecelik köşegen açı yapar.',
        'Yörünge sıfır eğrisini asla kesemez.',
      ],
      optionsEn: [
        'Horizontal (parallel to x-axis), because dx/dt = 0 means zero slope.',
        'Vertical (parallel to y-axis), because horizontal velocity dx/dt = 0 while vertical velocity dy/dt ≠ 0.',
        'Diagonal at a 45-degree angle.',
        'A trajectory can never cross a nullcline.',
      ],
      correct: 1,
      explanationTr:
        'Doğru: Faz düzlemindeki eğim dy/dx = (dy/dt) / (dx/dt) formülüyle verilir. dx/dt = 0 ve dy/dt ≠ 0 olduğunda yatay hareket anlık olarak durur, hareket tamamen dikeydir (dikey teğet).',
      explanationEn:
        'Correct: The phase slope is dy/dx = (dy/dt) / (dx/dt). When dx/dt = 0 and dy/dt ≠ 0, horizontal motion vanishes momentarily and the trajectory crosses vertically.',
    },
    {
      id: 3,
      questionTr:
        'İkinci mertebeden sönümlü sarkaç denklemi d²θ/dt² + γ dθ/dt + ω² sin(θ) = 0, x = θ ve y = dθ/dt dönüşümüyle 2B sisteme çevrildiğinde γ > 0 için (0, 0) alt denge noktasının türü nedir?',
      questionEn:
        'When the 2nd-order damped pendulum ODE d²θ/dt² + γ dθ/dt + ω² sin(θ) = 0 is converted to a 2D system via x = θ and y = dθ/dt with damping γ > 0, what type of equilibrium is (0, 0)?',
      optionsTr: [
        'Kararsız Eyer Noktası (Saddle Point)',
        'Sönümsüz Nötr Merkez (Neutral Center)',
        'Asimptotik Kararlı Sarmal Çekici / Düğüm (Spiral Sink)',
        'Kararsız Kaynak (Unstable Repeller)',
      ],
      optionsEn: [
        'Unstable Saddle Point',
        'Undamped Neutral Center',
        'Asymptotically Stable Spiral Sink / Node',
        'Unstable Source / Repeller',
      ],
      correct: 2,
      explanationTr:
        'Doğru: Sürtünme katsayısı γ > 0 mekanik enerjiyi dE/dt = -γy² ≤ 0 hızıyla sönümler. Jacobian izi tr(J) = -γ < 0 ve det(J) = ω² > 0 olduğundan (0, 0) asimptotik kararlı bir sarmal çekicidir (spiral sink).',
      explanationEn:
        'Correct: Positive damping γ > 0 dissipates energy (dE/dt = -γy² ≤ 0). Since tr(J) = -γ < 0 and det(J) = ω² > 0, the origin (0, 0) is an asymptotically stable spiral sink.',
    },
  ];

  return (
    <article
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8 text-slate-200"
      aria-labelledby="phase-lesson-heading"
    >
      <div className="border-b border-slate-800 pb-4 mb-6">
        <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
          {isTr ? '15 KATMANLI PEDAGOJİK DERS PLANI' : '15-LAYER PEDAGOJICAL LESSON PLAN'}
        </span>
        <h2 id="phase-lesson-heading" className="text-2xl font-bold text-slate-100">
          {isTr
            ? 'Denklem Sistemleri ve Faz Düzlemleri: Sıfır Eğrileri, Denge ve Av–Avcı Dinamikleri'
            : 'Systems of Equations and Phase Planes: Nullclines, Equilibria & Predator-Prey Dynamics'}
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Thomas’ Calculus 13e, Chapter 9.5, s. 563–570 · {isTr ? 'Geliştirici:' : 'Developer:'} Kenan AY
        </p>
      </div>

      <div className="space-y-6 text-sm leading-relaxed text-slate-300">
        <div>
          <h3 className="text-base font-bold text-emerald-300 mb-2">
            1. {isTr ? 'Birinci Derece Otonom Sistemler ve Faz Düzlemi' : 'First-Order Autonomous Systems & The Phase Plane'}
          </h3>
          <p>
            {isTr
              ? 'Gerçek dünyada ekolojik türler, mekanik sarkaçlar ve çok ajanlı yapay zekâ algoritmaları tek bir izole değişkenden ibaret değildir. İki durum değişkeni x(t) ve y(t) birbirinin değişim hızını etkilediğinde iki boyutlu otonom bir diferansiyel denklem sistemi oluşur:'
              : 'In nature and engineering, interacting populations, mechanical oscillators, and multi-agent AI algorithms involve coupled state variables. When two state variables x(t) and y(t) govern each other’s rate of change, they form a 2D autonomous system:'}
          </p>
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-cyan-300 text-center my-2 text-sm font-bold">
            {'\\frac{dx}{dt} = F(x, y), \\qquad \\frac{dy}{dt} = G(x, y), \\qquad \\frac{dy}{dx} = \\frac{G(x, y)}{F(x, y)}'}
          </div>
          <p>
            {isTr
              ? 'Zaman parametresi t eksenini gizleyip çözümleri doğrudan xy-düzleminde parametrik eğriler (x(t), y(t)) olarak çizdiğimizde bu düzleme Faz Düzlemi (Phase Plane), oluşan yönlü eğrilere ise Yörünge (Trajectory / Orbit) ve tüm yörüngelerin oluşturduğu haritaya Faz Portresi (Phase Portrait) denir.'
              : 'Suppressing the explicit time axis t and plotting solutions as parametric curves (x(t), y(t)) in the xy-plane defines the Phase Plane. The directed solution paths are called Trajectories (Orbits), and the complete family of orbits forms the Phase Portrait.'}
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold text-emerald-300 mb-2">
            2. {isTr ? 'Sıfır Eğrileri (Nullclines) ve Denge Noktaları' : 'Nullclines and Equilibrium (Rest) Points'}
          </h3>
          <p>
            {isTr
              ? 'Faz düzlemini nitel olarak analiz etmenin en güçlü aracı Sıfır Eğrilerini (Nullclines) çizmektir:'
              : 'The most powerful qualitative tool for mapping a phase plane is sketching its Nullclines:'}
          </p>
          <div className="space-y-2 my-2 text-xs md:text-sm">
            <div className="bg-slate-950 p-2.5 rounded border border-cyan-800/60 font-mono text-cyan-300">
              {isTr
                ? 'x-Sıfır Eğrisi (F(x, y) = 0 ⟹ dx/dt = 0): Yatay hız sıfırdır; yörüngeler bu eğriyi DİKEY teğetlerle keser.'
                : 'x-Nullcline (F(x, y) = 0 ⟹ dx/dt = 0): Horizontal velocity is zero; trajectories cross with VERTICAL tangents.'}
            </div>
            <div className="bg-slate-950 p-2.5 rounded border border-amber-800/60 font-mono text-amber-300">
              {isTr
                ? 'y-Sıfır Eğrisi (G(x, y) = 0 ⟹ dy/dt = 0): Dikey hız sıfırdır; yörüngeler bu eğriyi YATAY teğetlerle keser.'
                : 'y-Nullcline (G(x, y) = 0 ⟹ dy/dt = 0): Vertical velocity is zero; trajectories cross with HORIZONTAL tangents.'}
            </div>
            <div className="bg-slate-950 p-2.5 rounded border border-emerald-800/60 font-mono text-emerald-300">
              {isTr
                ? 'Denge Noktası (F(x*, y*) = 0 ve G(x*, y*) = 0): İki sıfır eğrisinin kesişim noktasıdır; sistem sonsuza dek hareketsiz kalır.'
                : 'Equilibrium Point (F(x*, y*) = 0 and G(x*, y*) = 0): Intersection of x- and y-nullclines where both rates vanish.'}
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-base font-bold text-emerald-300 mb-2">
            3. {isTr ? 'Lotka–Volterra Av–Avcı ve Rekabetçi Türler Modelleri' : 'Lotka–Volterra Predator-Prey vs. Competitive Species'}
          </h3>
          <p>
            {isTr
              ? 'Thomas Bölüm 9.5 iki temel ekolojik etkileşimi karşılaştırır: (1) Av–Avcı (Tavşan x, Tilki y) modelinde dx/dt = (a - by)x ve dy/dt = (-c + dx)y denklemleri (c/d, a/b) iç denge noktası etrafında saat yönünün tersine kapalı periyodik döngüler üretir. (2) Rekabetçi Türler modelinde ise aynı besini tüketen iki tür birbirini frenler: dx/dt = x(a₁ - b₁x - c₁y), dy/dt = y(a₂ - c₂x - b₂y). Tür içi rekabet türler arası rekabetten büyükse (b₁b₂ > c₁c₂) iki tür kararlı bir iç çekicide birlikte yaşar.'
              : 'Thomas Section 9.5 contrasts two classic ecological systems: (1) In the Lotka–Volterra Predator-Prey system dx/dt = (a - by)x, dy/dt = (-c + dx)y, populations oscillate in closed counterclockwise periodic cycles around (c/d, a/b). (2) In the Competitive Species system, both species inhibit each other: when intraspecific self-limitation outweighs interspecific competition, trajectories converge to a stable coexistence sink.'}
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold text-emerald-300 mb-2">
            4. {isTr ? 'İkinci Mertebe Denklemlerin 2B Sisteme İndirgenmesi (Sarkaç)' : 'Reducing 2nd-Order ODEs to 1st-Order Phase Systems'}
          </h3>
          <p>
            {isTr
              ? 'Newton mekaniğindeki F = ma veya sarkaç denklemi d²θ/dt² + γ dθ/dt + ω² sin(θ) = 0 ikinci mertebedendir. Konum x = θ ve hız y = dθ/dt tanımlanarak denklem doğrudan 2B birinci mertebe faz düzlemi sistemine dönüştürülür: dx/dt = y ve dy/dt = -ω² sin(x) - γy. Sürtünmesiz durumda (γ = 0) toplam mekanik enerji korunur ve yörüngeler kapalı eğriler oluşturur; sürtünmeli durumda (γ > 0) yörüngeler (0, 0) kararlı sarmal çekicisine (spiral sink) çöker.'
              : 'Any 2nd-order mechanical equation such as the nonlinear pendulum d²θ/dt² + γ dθ/dt + ω² sin(θ) = 0 converts into a first-order phase system by setting position x = θ and velocity y = dθ/dt: dx/dt = y, dy/dt = -ω² sin(x) - γy. Without friction (γ = 0), orbits are closed energy contours; with friction (γ > 0), orbits spiral into the stable rest sink (0, 0).'}
          </p>
        </div>

        {/* 3 Student Traps */}
        <div className="bg-slate-950/80 p-5 rounded-xl border border-amber-500/30">
          <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-2">
            <span>⚠️</span>
            <span>{isTr ? 'En Sık Yapılan 3 Öğrenci Tuzağı' : 'Top 3 Common Student Traps'}</span>
          </h3>
          <div className="space-y-3 text-xs md:text-sm">
            <div className="border-l-2 border-red-500 pl-3">
              <span className="font-bold text-red-400">
                {isTr
                  ? 'Tuzak 1: Faz Düzlemindeki Yatay Ekseni Zaman (t) Sanmak'
                  : 'Trap 1: Mistaking the Horizontal x-Axis for Time t'}
              </span>
              <p className="text-slate-400 mt-0.5">
                {isTr
                  ? 'Faz düzleminde yatay eksen zaman t değil, birinci durum değişkeni x(t) (ör. tavşan nüfusu veya sarkaç açısı) eksenidir! Zaman t yörünge boyunca akan gizli parametredir; bu yüzden faz yörüngeleri sola doğru (dx/dt < 0) geri dönebilir ve kapalı halkalar çizebilir.'
                  : 'In a phase plane, the horizontal axis is state x(t), NOT time t! Time t is an implicit parameter along the curve, which is why trajectories in the phase plane can move leftward (dx/dt < 0) and form closed loops.'}
              </p>
            </div>
            <div className="border-l-2 border-amber-500 pl-3">
              <span className="font-bold text-amber-400">
                {isTr
                  ? 'Tuzak 2: Av–Avcı Denge Noktasında Kimin Kimi Sıfırladığını Karıştırmak'
                  : 'Trap 2: Swapping x* and y* in Lotka–Volterra Equilibrium'}
              </span>
              <p className="text-slate-400 mt-0.5">
                {isTr
                  ? 'dx/dt = (a - by)x = 0 denklemi x* değerini değil, avı sabit tutan AVCI sayısını (y* = a/b) belirler! Benzer şekilde dy/dt = (-c + dx)y = 0 denklemi avcıyı sabit tutan AV sayısını (x* = c/d) verir.'
                  : 'Setting prey rate dx/dt = (a - by)x = 0 determines the equilibrium PREDATOR population y* = a/b, whereas setting predator rate dy/dt = (-c + dx)y = 0 determines the equilibrium PREY population x* = c/d!'}
              </p>
            </div>
            <div className="border-l-2 border-cyan-500 pl-3">
              <span className="font-bold text-cyan-400">
                {isTr
                  ? 'Tuzak 3: Tek Bir Sıfır Eğrisi Üzerindeki Her Noktayı Denge Sanmak'
                  : 'Trap 3: Assuming Every Point on a Nullcline is an Equilibrium'}
              </span>
              <p className="text-slate-400 mt-0.5">
                {isTr
                  ? 'x-sıfır eğrisi üzerinde yalnızca dx/dt = 0 olur; dy/dt ≠ 0 olduğu sürece nokta durmaz, dikey hareket eder. Gerçek denge noktası yalnızca hem x- hem y-sıfır eğrilerinin KESİŞİM noktasıdır.'
                  : 'On an x-nullcline only dx/dt vanishes; as long as dy/dt ≠ 0, the state continues moving vertically. True equilibrium requires the simultaneous intersection of BOTH x- and y-nullclines.'}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Concept Quiz */}
        <div className="mt-8 border-t border-slate-800 pt-6">
          <h3 className="text-base font-bold text-slate-100 mb-4 flex items-center gap-2">
            <span>📝</span>
            <span>{isTr ? 'Kavram Doğrulama Testi (Anında Geri Bildirim)' : 'Concept Check Quiz (Instant Feedback)'}</span>
          </h3>

          <div className="space-y-6">
            {quizQuestions.map((q) => {
              const isAnswered = showResults[q.id];
              const selectedOpt = selectedAnswers[q.id];
              const isCorrect = selectedOpt === q.correct;

              return (
                <div
                  key={q.id}
                  className="bg-slate-950/60 p-4 rounded-xl border border-slate-800"
                >
                  <div className="font-semibold text-slate-200 text-sm mb-3">
                    {q.id}. {isTr ? q.questionTr : q.questionEn}
                  </div>

                  <div className="grid grid-cols-1 gap-2 mb-3">
                    {(isTr ? q.optionsTr : q.optionsEn).map((opt, optIdx) => {
                      let btnStyle =
                        'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800 hover:border-slate-700';

                      if (isAnswered) {
                        if (optIdx === q.correct) {
                          btnStyle =
                            'bg-emerald-950/60 border-emerald-500 text-emerald-200 ring-1 ring-emerald-500/50';
                        } else if (optIdx === selectedOpt) {
                          btnStyle =
                            'bg-rose-950/60 border-rose-500 text-rose-200 ring-1 ring-rose-500/50';
                        } else {
                          btnStyle = 'bg-slate-900/40 border-slate-800/60 text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handleSelect(q.id, optIdx)}
                          className={`text-left p-3 rounded-lg text-xs md:text-sm border transition-all ${btnStyle}`}
                        >
                          <span className="font-mono font-bold mr-2">
                            {String.fromCharCode(65 + optIdx)})
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`p-3 rounded-lg text-xs md:text-sm border ${
                        isCorrect
                          ? 'bg-emerald-950/40 border-emerald-800/60 text-emerald-300'
                          : 'bg-rose-950/40 border-rose-800/60 text-rose-300'
                      }`}
                    >
                      <span className="font-bold mr-1">
                        {isCorrect
                          ? isTr
                            ? '✓ Doğru!'
                            : '✓ Correct!'
                          : isTr
                            ? '✗ Yanlış.'
                            : '✗ Incorrect.'}
                      </span>
                      <span>{isTr ? q.explanationTr : q.explanationEn}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}

