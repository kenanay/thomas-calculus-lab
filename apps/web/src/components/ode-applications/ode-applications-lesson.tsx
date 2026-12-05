'use client';

import React, { useState } from 'react';

interface LessonProps {
  locale: 'tr' | 'en';
}

export function OdeApplicationsLesson({ locale }: LessonProps) {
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
        "Karışım tankında giren debi r_in = 6 L/dak, çıkan debi r_out = 4 L/dak ve başlangıç hacmi V₀ = 100 L ise, t anındaki anlık tank hacmi V(t) ne olur?",
      questionEn:
        'In a mixing tank with inflow rate r_in = 6 L/min, outflow rate r_out = 4 L/min, and initial volume V₀ = 100 L, what is the instantaneous tank volume V(t) at time t?',
      optionsTr: [
        'Hacim daima sabittir: V(t) = 100 L',
        'V(t) = 100 + (6 - 4)t = 100 + 2t L',
        'V(t) = 100 - 2t L',
        'V(t) = 100 + (6 + 4)t = 100 + 10t L',
      ],
      optionsEn: [
        'Volume is strictly constant: V(t) = 100 L',
        'V(t) = 100 + (6 - 4)t = 100 + 2t L',
        'V(t) = 100 - 2t L',
        'V(t) = 100 + (6 + 4)t = 100 + 10t L',
      ],
      correct: 1,
      explanationTr:
        'Net hacim artış hızı dV/dt = r_in - r_out = 6 - 4 = +2 L/dak\'dır. İntegrali alındığında V(t) = V₀ + 2t = 100 + 2t L olur.',
      explanationEn:
        'The net rate of volume change is dV/dt = r_in - r_out = 6 - 4 = +2 L/min. Integrating gives V(t) = V₀ + 2t = 100 + 2t L.',
    },
    {
      id: 2,
      questionTr:
        'Newton soğuma modelinde tam bir zaman sabiti t = τ = 1/k geçtiğinde, sıcaklık farkı başlangıçtaki farkın ne kadarına düşmüş olur?',
      questionEn:
        'In Newton’s law of cooling, after exactly one time constant t = τ = 1/k, what fraction of the initial temperature difference remains?',
      optionsTr: [
        'Tam olarak yarısı (%50)',
        'Tam olarak sıfıra iner (%0)',
        'e⁻¹ katına, yani yaklaşık %36.8\'ine düşer (sıcaklık %63.2 oranında soğur)',
        'Başlangıç değerinin 1/3\'üne (%33.3)',
      ],
      optionsEn: [
        'Exactly half (50%)',
        'Reaches zero equilibrium (0%)',
        'Drops to factor e⁻¹, approx 36.8% (system has completed 63.2% of its transition)',
        'One-third of the initial delta (33.3%)',
      ],
      correct: 2,
      explanationTr:
        'Tuzak: Zaman sabiti (τ = 1/k) ile yarı ömür (t_half = ln 2 / k ≈ 0.693τ) karıştırılmamalıdır! t = τ anında kalan fark e⁻¹ ≈ 0.368 (%36.8) olur.',
      explanationEn:
        'Trap: Do not confuse time constant (τ = 1/k) with half-life (t_half = ln 2 / k ≈ 0.693τ). At t = τ, the remaining delta is e⁻¹ ≈ 0.368 (36.8%).',
    },
    {
      id: 3,
      questionTr:
        'Bir seri RL devresinde bobin L = 2 H, direnç R = 10 Ω ve gerilim V₀ = 50 V ise, zaman sabiti τ ve kararlı durum akımı i_∞ nedir?',
      questionEn:
        'In a series RL circuit with inductance L = 2 H, resistance R = 10 Ω, and voltage V₀ = 50 V, what are the time constant τ and steady-state current i_∞?',
      optionsTr: [
        'τ = 5 s, i_∞ = 25 A',
        'τ = L/R = 0.2 s, i_∞ = V₀/R = 5.0 A',
        'τ = 20 s, i_∞ = 100 A',
        'τ = 0.5 s, i_∞ = 2.5 A',
      ],
      optionsEn: [
        'τ = 5 s, i_∞ = 25 A',
        'τ = L/R = 0.2 s, i_∞ = V₀/R = 5.0 A',
        'τ = 20 s, i_∞ = 100 A',
        'τ = 0.5 s, i_∞ = 2.5 A',
      ],
      correct: 1,
      explanationTr:
        'L · (di/dt) + R · i = V₀ denklemi standart forma getirildiğinde di/dt + (R/L)i = V₀/L olur. Buradan zaman sabiti τ = L/R = 2/10 = 0.2 s ve kararlı akım i_∞ = V₀/R = 50/10 = 5.0 A bulunur.',
      explanationEn:
        'Standard form di/dt + (R/L)i = V₀/L gives time constant τ = L/R = 2/10 = 0.2 s and steady-state asymptotic current i_∞ = V₀/R = 50/10 = 5.0 A.',
    },
  ];

  return (
    <article
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8 text-slate-200"
      aria-labelledby="lesson-heading"
    >
      <div className="border-b border-slate-800 pb-4 mb-6">
        <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
          {isTr ? '15 KATMANLI PEDAGOJİK DERS PLANI' : '15-LAYER PEDAGOGICAL LESSON PLAN'}
        </span>
        <h2 id="lesson-heading" className="text-2xl font-bold text-slate-100">
          {isTr
            ? 'Diferansiyel Denklem Uygulamaları: Karışım Tankları, Newton Soğuma ve RL Devreleri'
            : 'Applications of Differential Equations: Mixture Tanks, Newton’s Cooling, and RL Circuits'}
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Thomas’ Calculus 13e, Chapter 9.3, s. 550–555 · {isTr ? 'Geliştirici:' : 'Developer:'} Kenan AY
        </p>
      </div>

      {/* Narrative Section */}
      <div className="space-y-6 text-sm leading-relaxed text-slate-300">
        <div>
          <h3 className="text-base font-bold text-cyan-300 mb-2">
            1. {isTr ? 'Kütle ve Enerji Korunumu Prensibi' : 'Conservation of Mass and Energy Principle'}
          </h3>
          <p>
            {isTr
              ? "Fiziksel dünyada durum değişkenlerinin (kütle, ısı, elektrik yükü) zamana bağlı değişimi evrensel denge ilkesiyle belirlenir:"
              : "In the physical sciences, the rate of change of any conserved state variable (mass, heat, charge) obeys the universal balance law:"}
          </p>
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-cyan-300 text-center my-2 text-sm font-bold">
            {isTr
              ? "\\frac{dy}{dt} = \\text{(Giriş Hızı)} - \\text{(Çıkış Hızı)} + \\text{(Üretim/Tüketim)}"
              : "\\frac{dy}{dt} = \\text{(Rate of Inflow)} - \\text{(Rate of Outflow)} + \\text{(Generation/Decay)}"}
          </div>
          <p>
            {isTr
              ? "Bu basit ilke; kimya mühendisliğindeki karışım tanklarından, adli tıpta ölüm anı tahmininde kullanılan vücut soğuma modellerine ve modern donanımlardaki güç filtrelerine kadar tüm birinci derece dinamik sistemlerin omurgasını oluşturur."
              : "This simple principle underpins everything from industrial chemical reactors and forensic time-of-death cooling models to power distribution RL filters in modern high-performance microchips."}
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold text-cyan-300 mb-2">
            2. {isTr ? 'Karışım Tankı Dinamiği (Sabit ve Değişken Hacim)' : 'Mixture Tank Dynamics (Constant and Variable Volume)'}
          </h3>
          <p>
            {isTr
              ? "Bir tankta çözünmüş tuz miktarı y(t) (kg), tank hacmi V(t) (L) olsun. Sıvı r_in debisi ve c_in konsantrasyonuyla girip, homojen karıştıktan sonra r_out debisiyle çıkıyorsa:"
              : "Let y(t) (kg) be salt dissolved in a tank of volume V(t) (L). If brine enters at rate r_in with concentration c_in and exits well-stirred at rate r_out:"}
          </p>
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-amber-300 text-center my-2">
            {"\\frac{dy}{dt} = r_{\\text{in}} c_{\\text{in}} - r_{\\text{out}} \\left(\\frac{y(t)}{V(t)}\\right)"}
          </div>
          <p>
            {isTr
              ? "Eğer r_in = r_out ise hacim sabittir (V(t) = V) ve denklen dy/dt + (r/V)y = r · c_in şeklinde sabit katsayılı birinci derece lineer denkleme indirgenir. Eğer r_in ≠ r_out ise V(t) = V₀ + (r_in - r_out)t olup değişken katsayılı standart lineer form ortaya çıkar."
              : "If r_in = r_out, volume is constant (V(t) = V) and the ODE reduces to dy/dt + (r/V)y = r · c_in with constant coefficients. If r_in ≠ r_out, volume changes as V(t) = V₀ + (r_in - r_out)t, requiring an integrating factor with variable coefficients."}
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold text-cyan-300 mb-2">
            3. {isTr ? 'Newton’ın Soğuma Yasası ve Zaman Sabiti (τ)' : 'Newton’s Law of Cooling & Time Constant (τ)'}
          </h3>
          <p>
            {isTr
              ? "Bir cismin sıcaklığı T(t), ortam sıcaklığı T_s iken sıcaklık değişim hızı fark ile doğru orantılıdır: dT/dt = -k(T - T_s). Çözüm:"
              : "For a body at temperature T(t) in surroundings at T_s, heat transfer rate is proportional to the difference: dT/dt = -k(T - T_s). The analytical solution is:"}
          </p>
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-emerald-300 text-center my-2 text-sm font-bold">
            {"T(t) = T_s + (T_0 - T_s) e^{-kt} = T_s + (T_0 - T_s) e^{-t/\\tau}"}
          </div>
          <p>
            {isTr
              ? "Burada τ = 1/k sistemin karakteristik zaman sabitidir. t = τ anında sıcaklık farkı tam olarak e⁻¹ ≈ %36.8 değerine iner (yani sistem geçişinin %63.2'si tamamlanmıştır). Yarı ömür ise t_half = ln(2) / k ≈ 0.693τ süresidir."
              : "Here τ = 1/k is the system time constant. At t = τ, the temperature differential drops to e⁻¹ ≈ 36.8% (the transition is 63.2% complete). The half-life is t_half = ln(2) / k ≈ 0.693τ."}
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold text-cyan-300 mb-2">
            4. {isTr ? 'Seri RL Elektrik Devreleri' : 'Series RL Electrical Circuits'}
          </h3>
          <p>
            {isTr
              ? "Kirchhoff Gerilim Yasası'na (KVL) göre indüktördeki karşı gerilim L(di/dt) ile dirençteki gerilim düşümü R·i'nin toplamı uygulanan gerilim kaynağı V(t)'ye eşittir:"
              : "By Kirchhoff’s Voltage Law (KVL), the sum of inductor counter-EMF L(di/dt) and resistor voltage drop R·i balances the source voltage V(t):"}
          </p>
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-indigo-300 text-center my-2 text-sm font-bold">
            {"L \\frac{di}{dt} + R i(t) = V(t) \\implies \\frac{di}{dt} + \\frac{R}{L} i(t) = \\frac{V(t)}{L}"}
          </div>
          <p>
            {isTr
              ? "Bu devrenin zaman sabiti τ = L/R saniyedir. Sabit V₀ gerilimi ve sıfır başlangıç akımı i(0) = 0 altında akım i(t) = (V₀/R)(1 - e^(-t/τ)) eğrisiyle nihai kararlı durum akımı i_∞ = V₀/R değerine asimptotik olarak yaklaşır."
              : "The time constant is τ = L/R seconds. Under constant DC voltage V₀ with zero initial current i(0) = 0, current rises as i(t) = (V₀/R)(1 - e^(-t/τ)), converging asymptotically to steady-state current i_∞ = V₀/R."}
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
                {isTr ? 'Tuzak 1: Konsantrasyon ile Kütle Hızını Karıştırmak' : 'Trap 1: Confusing Concentration with Mass Rate'}
              </span>
              <p className="text-slate-400 mt-0.5">
                {isTr
                  ? "dy/dt denklemine doğrudan c_in (kg/L) yazmak birimsel hatadır! Giriş hızı mutlaka debi ile çarpılmalıdır: r_in · c_in (L/dak × kg/L = kg/dak)."
                  : "Writing c_in directly into dy/dt is a dimension error! Rate of mass inflow must be r_in · c_in (L/min × kg/L = kg/min)."}
              </p>
            </div>
            <div className="border-l-2 border-amber-500 pl-3">
              <span className="font-bold text-amber-400">
                {isTr ? 'Tuzak 2: Zaman Sabiti (τ) ile Yarı Ömrü (t_half) Karıştırmak' : 'Trap 2: Confusing Time Constant (τ) with Half-Life'}
              </span>
              <p className="text-slate-400 mt-0.5">
                {isTr
                  ? "τ = 1/k süresi farkı %50'ye değil, %36.8'e (e⁻¹) indirir. Yarılanma süresi ise t_half = ln(2)/k ≈ 0.693τ olup daha kısadır."
                  : "τ = 1/k reduces the delta to 36.8% (e⁻¹), not 50%. The half-life is t_half = ln(2)/k ≈ 0.693τ, noticeably shorter than τ."}
              </p>
            </div>
            <div className="border-l-2 border-cyan-500 pl-3">
              <span className="font-bold text-cyan-400">
                {isTr ? 'Tuzak 3: Değişen Hacmi Sabit Varsaymak' : 'Trap 3: Treating Variable Volume as Constant'}
              </span>
              <p className="text-slate-400 mt-0.5">
                {isTr
                  ? "r_in ≠ r_out olduğunda tanktaki hacim V(t) = V₀ + (r_in - r_out)t şeklinde değişir. Çıkış teriminde V₀ yazmak çözümü tamamen bozar."
                  : "When r_in ≠ r_out, liquid volume changes as V(t) = V₀ + (r_in - r_out)t. Retaining static V₀ produces an erroneous linear ODE."}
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
