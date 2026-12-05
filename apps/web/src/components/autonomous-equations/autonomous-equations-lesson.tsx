'use client';

import React, { useState } from 'react';

interface LessonProps {
  locale: 'tr' | 'en';
}

export function AutonomousEquationsLesson({ locale }: LessonProps) {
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
        "Lojistik denklem dy/dt = r y (1 - y/K) için y = K denge noktasının kararlılık türü ve matematiksel gerekçesi nedir?",
      questionEn:
        'For the logistic equation dy/dt = r y (1 - y/K), what is the stability classification of equilibrium y = K and its mathematical proof?',
      optionsTr: [
        'Kararsızdır (Source), çünkü y = K tavan noktasıdır ve popülasyon buradan kaçar.',
        "Asimptotik Kararlıdır (Sink), çünkü f'(K) = -r < 0 olup komşu tüm yörüngeleri kendine çeker.",
        'Yarı-kararlıdır, çünkü aşağıdan büyürken yukarıdan sabittir.',
        'f(K) sıfır olmadığı için y = K bir denge noktası değildir.',
      ],
      optionsEn: [
        'Unstable (Source), because y = K is an upper bound that expels solutions.',
        "Asymptotically Stable (Sink), because f'(K) = -r < 0, attracting all nearby trajectories.",
        'Semi-stable, because solutions approach from below but stay constant above.',
        'y = K is not an equilibrium because f(K) is nonzero.',
      ],
      correct: 1,
      explanationTr:
        "Doğru: f'(y) = r(1 - 2y/K) türevi y = K noktasında f'(K) = -r < 0 değerini alır. Negatif türev, y > K için dy/dt < 0 (aşağı iniş) ve y < K için dy/dt > 0 (yukarı çıkış) anlamına gelir; yani K bir çekicidir (sink).",
      explanationEn:
        "Correct: Evaluating f'(y) = r(1 - 2y/K) at y = K yields f'(K) = -r < 0. A negative derivative means restoring motion: dy/dt < 0 when y > K and dy/dt > 0 when y < K, making y = K an attractor (sink).",
    },
    {
      id: 2,
      questionTr:
        'Otonom bir denklemde dy/dt = f(y) verildiğinde, eğrinin büküm ve ivme davranışını belirleyen d²y/dt² ikinci türevi zincir kuralıyla nasıl ifade edilir?',
      questionEn:
        'Given an autonomous ODE dy/dt = f(y), how is the second derivative d²y/dt² (governing curvature and acceleration) expressed via chain rule?',
      optionsTr: [
        'd²y/dt² = f\'\'(y)',
        'd²y/dt² = f\'(y) · f(y)',
        'd²y/dt² = f\'(y) + f(y)',
        'd²y/dt² = (f(y))²',
      ],
      optionsEn: [
        'd²y/dt² = f\'\'(y)',
        'd²y/dt² = f\'(y) · f(y)',
        'd²y/dt² = f\'(y) + f(y)',
        'd²y/dt² = (f(y))²',
      ],
      correct: 1,
      explanationTr:
        "Doğru: d²y/dt² = d/dt [f(y)] = (df/dy) · (dy/dt) = f'(y) · f(y). Bu nedenle çözüm eğrisi f'(y) = 0 seviyelerinde büküm noktası yapar (örneğin lojistikte y = K/2).",
      explanationEn:
        "Correct: By chain rule, d²y/dt² = d/dt [f(y)] = (df/dy) · (dy/dt) = f'(y) · f(y). Thus inflection points occur where f'(y) = 0 (e.g. y = K/2 in logistic growth).",
    },
    {
      id: 3,
      questionTr:
        'dy/dt = (y - 2)² (4 - y) diferansiyel denkleminde y = 2 noktasının kararlılık türü nedir?',
      questionEn:
        'In the differential equation dy/dt = (y - 2)² (4 - y), what is the stability type of the equilibrium point y = 2?',
      optionsTr: [
        'Asimptotik Kararlı (Sink)',
        'Kararsız (Source)',
        'Yarı-Kararlı (Semi-Stable Node)',
        'Nötr Salınımlı Merkez (Center)',
      ],
      optionsEn: [
        'Asymptotically Stable (Sink)',
        'Unstable (Source)',
        'Semi-Stable (Node)',
        'Oscillatory Center',
      ],
      correct: 2,
      explanationTr:
        'Doğru: (y - 2)² terimi çift katlı kök olduğundan işaret değiştirmez. y < 2 için dy/dt > 0 (2ye doğru yükselir), ancak 2 < y < 4 için de dy/dt > 0 (2den uzaklaşarak 4e yükselir). Bir taraftan yaklaşıp diğer taraftan kaçtığı için yarı-kararlıdır (semi-stable node).',
      explanationEn:
        'Correct: The factor (y - 2)² does not change sign across y = 2. For y < 2, dy/dt > 0 (approaches 2 from below); for 2 < y < 4, dy/dt > 0 (moves away from 2 toward 4). Since it attracts from one side and repels from the other, it is a semi-stable node.',
    },
  ];

  return (
    <article
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8 text-slate-200"
      aria-labelledby="lesson-heading"
    >
      <div className="border-b border-slate-800 pb-4 mb-6">
        <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
          {isTr ? '15 KATMANLI PEDAGOJİK DERS PLANI' : '15-LAYER PEDAGOGICAL LESSON PLAN'}
        </span>
        <h2 id="lesson-heading" className="text-2xl font-bold text-slate-100">
          {isTr
            ? 'Otonom Diferansiyel Denklemler: Faz Doğrusu, Kararlılık ve Nitel Analiz'
            : 'Autonomous Differential Equations: Phase Lines, Stability & Qualitative Analysis'}
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Thomas’ Calculus 13e, Chapter 9.4, s. 556–562 · {isTr ? 'Geliştirici:' : 'Developer:'} Kenan AY
        </p>
      </div>

      {/* Narrative Section */}
      <div className="space-y-6 text-sm leading-relaxed text-slate-300">
        <div>
          <h3 className="text-base font-bold text-emerald-300 mb-2">
            1. {isTr ? 'Otonom Denklemler ve Nitel Çözüm Felsefesi' : 'Autonomous ODEs & Qualitative Philosophy'}
          </h3>
          <p>
            {isTr
              ? "Sağ tarafında bağımsız t değişkeni açıkça yer almayan diferansiyel denklemlere Otonom Denklemler denir: dy/dt = f(y). Birçok fiziksel ve biyolojik sistemde doğa yasaları zamana göre değişmez; değişim kuralı yalnızca sistemin o anki iç durumuna y bağlıdır. Bir denklemi integre etmek analitik olarak imkansız olsa bile, f(y)'nin kökleri ve işaretleri yörüngelerin tüm geleceğini haritalamamızı sağlar."
              : "Differential equations where the independent variable t does not appear explicitly are called Autonomous Equations: dy/dt = f(y). In physical systems, laws of nature are often time-invariant: rate of change depends only on current state y. Even when symbolic antidifferentiation is impossible, analyzing the zeros and sign of f(y) allows complete qualitative prediction of all future trajectories."}
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold text-emerald-300 mb-2">
            2. {isTr ? 'Denge Noktaları ve Dikey Faz Doğrusu' : 'Equilibrium Points and the Phase Line'}
          </h3>
          <p>
            {isTr
              ? "f(y*) = 0 denklemini sağlayan y* değerlerine Denge (Kritik) Noktaları denir. Eğer bir sistem tam y(0) = y* durumunda başlarsa, dy/dt = 0 olduğundan sistem sonsuza kadar sabit kalır: y(t) ≡ y*. Dikey y ekseni üzerine bu kritik noktaları işaretleyip aralıklardaki dy/dt işaretine göre yön okları yerleştirdiğimizde Faz Doğrusu (Phase Line) elde edilir:"
              : "Values y* where f(y*) = 0 are called Equilibrium (Critical) Points. If a system starts at y(0) = y*, then dy/dt = 0 and the state remains static for all time: y(t) ≡ y*. Plotting these points on a vertical 1D y-axis with arrows indicating the sign of dy/dt produces the Phase Line:"}
          </p>
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-cyan-300 text-center my-2 text-sm font-bold">
            {"f(y) > 0 \\implies \\frac{dy}{dt} > 0 \\quad (\\uparrow \\text{ Artan}), \\qquad f(y) < 0 \\implies \\frac{dy}{dt} < 0 \\quad (\\downarrow \\text{ Azalan})"}
          </div>
        </div>

        <div>
          <h3 className="text-base font-bold text-emerald-300 mb-2">
            3. {isTr ? 'Kararlılık Türleri: Çekiciler, İticiler ve Düğümler' : 'Stability Taxonomy: Sinks, Sources, and Nodes'}
          </h3>
          <p>
            {isTr
              ? "Bir denge noktasının kararlılığı, birinci türev f'(y*) testiyle belirlenir:"
              : "The stability of an isolated equilibrium is governed by the derivative f'(y*):"}
          </p>
          <div className="space-y-2 my-2 text-xs md:text-sm">
            <div className="bg-slate-950 p-2.5 rounded border border-emerald-800/60 font-mono text-emerald-300">
              {isTr
                ? "f'(y*) < 0 ⟹ Asimptotik Kararlı (Çekici / Sink / Attractor): Komşu oklar dengeye yönelir."
                : "f'(y*) < 0 ⟹ Asymptotically Stable (Sink / Attractor): Nearby trajectories converge to y*."}
            </div>
            <div className="bg-slate-950 p-2.5 rounded border border-rose-800/60 font-mono text-rose-300">
              {isTr
                ? "f'(y*) > 0 ⟹ Kararsız (İtici / Source / Repeller): Komşu oklar dengeden uzaklaşır."
                : "f'(y*) > 0 ⟹ Unstable (Source / Repeller): Perturbations diverge away from y*."}
            </div>
            <div className="bg-slate-950 p-2.5 rounded border border-amber-800/60 font-mono text-amber-300">
              {isTr
                ? "f'(y*) = 0 (Çift Katlı Kök) ⟹ Yarı-Kararlı (Node): Bir taraftan yaklaşırken diğer taraftan kaçar."
                : "f'(y*) = 0 (Repeated Root) ⟹ Semi-Stable (Node): Attracts from one side, repels from the other."}
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-base font-bold text-emerald-300 mb-2">
            4. {isTr ? 'İkinci Türev, İvme ve Büküm Noktaları' : 'Second Derivative, Curvature & Inflection Points'}
          </h3>
          <p>
            {isTr
              ? "Çözüm eğrisinin bükeyliğini (concavity) bulmak için zincir kuralı uygulanır:"
              : "To determine concavity of the integral curves in the t-y plane, apply the chain rule:"}
          </p>
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-purple-300 text-center my-2 text-sm font-bold">
            {"\\frac{d^2y}{dt^2} = \\frac{d}{dt}[f(y)] = \\frac{df}{dy}\\frac{dy}{dt} = f'(y) \\cdot f(y)"}
          </div>
          <p>
            {isTr
              ? "Eğer f'(y)f(y) > 0 ise çözüm yukarı bükey (ivmeli artış), f'(y)f(y) < 0 ise aşağı bükeydir (yavaşlayan artış). f'(y) = 0 olan seviyeler büküm noktalarıdır (inflection points); örneğin lojistik büyümede y = K/2 seviyesinde büyüme hızı maksimuma ulaşır."
              : "When f'(y)f(y) > 0, the curve is concave up (accelerating); when f'(y)f(y) < 0, it is concave down (decelerating). Levels where f'(y) = 0 form inflection lines where the rate of change reaches its global peak (such as y = K/2 in logistic population models)."}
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
                {isTr ? 'Tuzak 1: Faz Doğrusundaki Okları Zaman Yönü Sanmak' : 'Trap 1: Confusing Phase Arrows with Time Direction'}
              </span>
              <p className="text-slate-400 mt-0.5">
                {isTr
                  ? "Faz doğrusundaki dikey oklar zamanı değil, y durumunun büyüme veya küçülme yönünü gösterir. Zaman t daima sağa doğru ve ileriye akar."
                  : "Arrows on the vertical phase line represent the direction of state change dy/dt, not the flow of time. Time t always moves monotonically forward."}
              </p>
            </div>
            <div className="border-l-2 border-amber-500 pl-3">
              <span className="font-bold text-amber-400">
                {isTr ? 'Tuzak 2: f\'(y*) < 0 Olduğunda Noktayı Kararsız Sanmak' : 'Trap 2: Mistaking f\'(y*) < 0 for Instability'}
              </span>
              <p className="text-slate-400 mt-0.5">
                {isTr
                  ? "Türev eksi çıktığında 'azalıyor o halde kararsız' demek büyük bir yanılgıdır! Negatif eğim, sapan sistemi dengeye geri çeken negatif geri bildirimdir (sink)."
                  : "Thinking a negative derivative implies decay away from equilibrium is a fatal error. Negative slope f'(y*) < 0 is a restoring force pulling perturbed states back to y* (stable sink)."}
              </p>
            </div>
            <div className="border-l-2 border-cyan-500 pl-3">
              <span className="font-bold text-cyan-400">
                {isTr ? 'Tuzak 3: Büküm Noktasını (f\'(y)=0) Denge Noktası Sanmak' : 'Trap 3: Confusing Inflection Points (f\'(y)=0) with Equilibria'}
              </span>
              <p className="text-slate-400 mt-0.5">
                {isTr
                  ? "Lojistik modelde y = K/2 noktasında f'(y) = 0'dır fakat f(y) = rK/4 ≠ 0'dır! Bu nokta denge değil, sistemin en hızlı aktığı büküm noktasıdır."
                  : "In logistic growth, f'(K/2) = 0, but f(K/2) = rK/4 is maximal, not zero! y = K/2 is an inflection point with peak velocity, not an equilibrium state."}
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
                          ? (isTr ? '✓ Doğru!' : '✓ Correct!')
                          : (isTr ? '✗ Yanlış.' : '✗ Incorrect.')}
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
