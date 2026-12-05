'use client';

import React, { useState } from 'react';

interface LessonProps {
  locale: 'tr' | 'en';
}

interface QuizQuestion {
  id: number;
  questionTr: string;
  questionEn: string;
  optionsTr: readonly string[];
  optionsEn: readonly string[];
  correctIndex: number;
  explanationTr: string;
  explanationEn: string;
}

const QUIZ_QUESTIONS: readonly QuizQuestion[] = [
  {
    id: 1,
    questionTr:
      "Euler yönteminde her tek adımda yerel kesme hatası O(h²) iken, son noktadaki küresel birikimli hata neden O(h) mertebesindedir?",
    questionEn:
      "In Euler's method, if local truncation error is O(h²) per step, why is the accumulated global truncation error O(h)?",
    optionsTr: [
      "Çünkü toplam adım sayısı N = (b - a)/h kadardır ve N · O(h²) = O(h) olur.",
      "Çünkü türevler işaret değiştirip birbirini sıfırlar.",
      "Çünkü yuvarlama hataları yerel hatayı yutar.",
      "Çünkü analitik çözüm diferansiyel denklemi sağlamaz."
    ],
    optionsEn: [
      "Because the total number of steps is N = (b - a)/h, leading to N · O(h²) = O(h).",
      "Because derivatives oscillate and cancel each other out.",
      "Because floating-point rounding errors dominate the local error.",
      "Because the analytic solution does not satisfy the ODE."
    ],
    correctIndex: 0,
    explanationTr:
      "Doğru! Sabit bir [a, b] aralığında adım sayısı N = (b - a)/h'dir. N adet adım boyunca O(h²) yerel hatalar toplandığında ((b - a)/h) · O(h²) = O(h) elde edilir; bu nedenle Euler birinci dereceden bir yöntemdir.",
    explanationEn:
      "Correct! On a fixed interval [a, b], the number of steps is N = (b - a)/h. Summing N local errors yields ((b - a)/h) · O(h²) = O(h); hence Euler is a first-order method."
  },
  {
    id: 2,
    questionTr:
      "dy/dx = y ve y(0) = 1 için h = 0.2 adımıyla 1. adımda Euler yaklaşımı y₁ neye eşittir?",
    questionEn:
      "For dy/dx = y with y(0) = 1, using step size h = 0.2, what is the Euler approximation y₁ at the first step?",
    optionsTr: [
      "y₁ = 1.00",
      "y₁ = 1.20",
      "y₁ = 1.44",
      "y₁ = 2.718"
    ],
    optionsEn: [
      "y₁ = 1.00",
      "y₁ = 1.20",
      "y₁ = 1.44",
      "y₁ = 2.718"
    ],
    correctIndex: 1,
    explanationTr:
      "Doğru! y₁ = y₀ + h · f(x₀, y₀) = 1.0 + 0.2 · 1.0 = 1.20.",
    explanationEn:
      "Correct! y₁ = y₀ + h · f(x₀, y₀) = 1.0 + 0.2 · 1.0 = 1.20."
  },
  {
    id: 3,
    questionTr:
      "Derin Residual Networks (ResNet) katman atlama bağlantısı h_{t+1} = h_t + f(h_t, θ_t) ile Euler yöntemi arasındaki ilişki nedir?",
    questionEn:
      "What is the mathematical correspondence between ResNet residual connections h_{t+1} = h_t + f(h_t, θ_t) and Euler's method?",
    optionsTr: [
      "ResNet denklemi, adım boyutu Δt = 1 olan bir açık Euler integrasyonudur; sonsuz katman limitinde Neural ODE'ye dönüşür.",
      "Aralarında hiçbir matematiksel ilişki yoktur, tamamen rastlantısaldır.",
      "ResNet sadece matris tersi alır, türev kullanmaz.",
      "ResNet Runge-Kutta 4. mertebe integrasyonudur."
    ],
    optionsEn: [
      "The ResNet equation is an explicit Euler integration step with Δt = 1; its infinite-depth limit is a Neural ODE.",
      "There is no connection; it is purely accidental.",
      "ResNet only computes matrix inversions without calculus.",
      "ResNet represents fourth-order Runge-Kutta integration."
    ],
    correctIndex: 0,
    explanationTr:
      "Doğru! Chen vd. (2018) makalesinde gösterildiği üzere ResNet, sürekli zamanlı bir diferansiyel denklemin (Neural ODE) Δt = 1 Euler ayrıklaştırmasıdır.",
    explanationEn:
      "Correct! As shown in Chen et al. (2018), ResNet is an explicit Euler discretization of a continuous-time Neural ODE with Δt = 1."
  }
];

export function SlopeFieldsEulerLesson({ locale }: LessonProps) {
  const isTr = locale === 'tr';

  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState<boolean>(false);

  const handleSelectOption = (qId: number, optIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setShowResults(false);
  };

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8 text-slate-300"
      aria-labelledby="euler-lesson-title"
    >
      <div className="border-b border-slate-800 pb-4 mb-6">
        <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
          {isTr ? '15 KATMANLI KALKÜLÜS TEORİSİ' : '15-LAYER CALCULUS PEDAGOGICAL THEORY'}
        </span>
        <h2 id="euler-lesson-title" className="text-2xl font-bold text-slate-100">
          {isTr
            ? 'Çözümler, Eğim Alanları ve Euler Yönteminin Matematiksel Temelleri'
            : 'Mathematical Foundations of Solutions, Slope Fields & Euler’s Method'}
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          {isTr
            ? "Thomas' Calculus 13e Bölüm 9.1 (s. 536–543) müfredatına tam uyumlu pedagojik derinlik."
            : "Fully aligned with Thomas' Calculus 13e Chapter 9.1 (pp. 536–543) curriculum standard."}
        </p>
      </div>

      {/* 15 Layers Content */}
      <div className="space-y-6 text-sm leading-relaxed mb-10">
        <div>
          <h3 className="text-base font-bold text-amber-300 mb-2">
            {isTr ? '1. Birinci Derece Diferansiyel Denklemler ve İntegral Eğrileri Ailesi' : '1. First-Order ODEs and Family of Integral Curves'}
          </h3>
          <p>
            {isTr ? (
              <>
                Birinci derece diferansiyel denklem genel olarak{' '}
                <code className="text-amber-300 font-mono">dy/dx = f(x, y)</code> biçimindedir. Bu denklem,
                kartezyen düzlemdeki her <code className="text-amber-300 font-mono">(x, y)</code> noktasında,
                oradan geçen çözüm eğrisinin anlık teğet eğimini tanımlar. Bu denklemin genel çözümü, keyfi bir{' '}
                <code className="text-amber-300 font-mono">C</code> sabitine bağlı bir integral eğrileri ailesidir.
                Tek bir başlangıç koşulu <code className="text-amber-300 font-mono">y(x₀) = y₀</code> verildiğinde
                (Başlangıç Değer Problemi - IVP), bu sonsuz aileden tek bir özel yörünge seçilmiş olur.
              </>
            ) : (
              <>
                A first-order differential equation has the general form{' '}
                <code className="text-amber-300 font-mono">dy/dx = f(x, y)</code>. It specifies the slope of
                the tangent line to the solution curve passing through every point{' '}
                <code className="text-amber-300 font-mono">(x, y)</code>. Its general solution is a family of
                integral curves depending on an arbitrary constant <code className="text-amber-300 font-mono">C</code>.
                An initial value condition <code className="text-amber-300 font-mono">y(x₀) = y₀</code> singles out
                one unique trajectory from this family.
              </>
            )}
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold text-amber-300 mb-2">
            {isTr ? '2. Eğim Alanları (Yön Alanları) ve Akış Geometrisi' : '2. Slope Fields (Direction Fields) and Flow Geometry'}
          </h3>
          <p>
            {isTr ? (
              <>
                Birçok diferansiyel denklem analitik olarak (temel fonksiyonlar cinsinden) çözülemez. Ancak çözümün
                davranışını geometrik olarak görmek için düzleme düzenli bir kafes yerleştirilir. Her kafes düğümünde
                eğimi <code className="text-amber-300 font-mono">m = f(x, y)</code> olan küçük teğet segmentleri
                çizilir. Bu desen bir <strong>eğim alanı (slope field)</strong> oluşturur. Çözüm eğrileri bu alanda
                asla birbirini kesmez ve her noktada alan çizgilerine teğet akarak sistemin küresel akışını (flow)
                gözler önüne serer.
              </>
            ) : (
              <>
                Many differential equations cannot be solved analytically. However, their geometric behavior can be
                visualized by drawing short line segments with slope{' '}
                <code className="text-amber-300 font-mono">m = f(x, y)</code> at grid points across the plane.
                This forms a <strong>slope field (direction field)</strong>. Solution trajectories flow tangentially
                through these slope ticks without intersecting, illustrating the global phase dynamics.
              </>
            )}
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold text-amber-300 mb-2">
            {isTr ? '3. Euler Sayısal Yöntemi ve Teğet Doğrusu Doğrusallaştırması' : '3. Euler’s Method and Linearization'}
          </h3>
          <p>
            {isTr ? (
              <>
                Leonhard Euler tarafından önerilen yöntem, teğet doğrusu doğrusallaştırmasının (linearization) adım adım
                ardışık uygulanmasıdır. Bilinen başlangıç noktası <code className="text-amber-300 font-mono">(x₀, y₀)</code> noktasından
                başlayarak <code className="text-amber-300 font-mono">h = Δx</code> adımıyla ilerlenir:
                <br />
                <code className="block bg-slate-950 p-2 rounded text-amber-300 font-mono my-2 text-center">
                  x_{'{n+1}'} = x_n + h, \quad y_{'{n+1}'} = y_n + h \cdot f(x_n, y_n)
                </code>
                Eğrinin gerçek yayını takip etmek yerine, her adımda o anki teğet doğrusu boyunca küçük bir doğru parçası
                kat edilir.
              </>
            ) : (
              <>
                Euler’s method applies successive tangent line linearizations. Beginning at the initial condition{' '}
                <code className="text-amber-300 font-mono">(x₀, y₀)</code> and stepping by{' '}
                <code className="text-amber-300 font-mono">h = Δx</code>:
                <br />
                <code className="block bg-slate-950 p-2 rounded text-amber-300 font-mono my-2 text-center">
                  x_{'{n+1}'} = x_n + h, \quad y_{'{n+1}'} = y_n + h \cdot f(x_n, y_n)
                </code>
                Instead of traversing the true curved trajectory, the solver marches along the tangent segment at each node.
              </>
            )}
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold text-amber-300 mb-2">
            {isTr ? '4. Hata Analizi: Yerel O(h²) Kesme Hatası ve Küresel O(h) Yakınsama' : '4. Error Analysis: Local O(h²) Truncation vs Global O(h) Convergence'}
          </h3>
          <p>
            {isTr ? (
              <>
                Taylor serisi açılımından:{' '}
                <code className="text-amber-300 font-mono">
                  {"y(x_n + h) = y(x_n) + h y'(x_n) + \\frac{h^2}{2} y''(\\xi)"}
                </code>
                . Euler yöntemi yalnız ilk iki terimi kullandığından, her tek adımda yapılan <strong>yerel kesme hatası (local truncation error)</strong>{' '}
                <code className="text-amber-300 font-mono">O(h²)</code> mertebesindedir. Ancak <code className="text-amber-300 font-mono">[x₀, x_son]</code>{' '}
                aralığında toplam <code className="text-amber-300 font-mono">N = (x_son - x₀)/h</code> adım atılır.
                Bu adımlar boyunca hatalar biriktiğinde toplam <strong>küresel kesme hatası (global truncation error)</strong>{' '}
                <code className="text-cyan-300 font-mono">N \cdot O(h²) = \frac{'{x_{son} - x_0}'}{'{h}'} \cdot O(h²) = O(h)</code>{' '}
                olur. Yani Euler birinci dereceden bir yöntemdir: <em>Adım boyutu yarıya indirildiğinde hata da yaklaşık yarıya iner.</em>
              </>
            ) : (
              <>
                From Taylor expansion:{' '}
                <code className="text-amber-300 font-mono">
                  {"y(x_n + h) = y(x_n) + h y'(x_n) + \\frac{h^2}{2} y''(\\xi)"}
                </code>
                . Because Euler uses only the first two terms, the <strong>local truncation error</strong> per step is{' '}
                <code className="text-amber-300 font-mono">O(h²)</code>. However, traversing a fixed interval requires{' '}
                <code className="text-amber-300 font-mono">N = (x_{'{end}'} - x_0)/h</code> steps. Summing these errors yields a{' '}
                <strong>global truncation error</strong> of{' '}
                <code className="text-cyan-300 font-mono">N \cdot O(h²) = O(h)</code>. Euler is a first-order method:
                <em>halving the step size halves the global error.</em>
              </>
            )}
          </p>
        </div>
      </div>

      {/* 3 Student Traps */}
      <div className="bg-slate-950/80 border border-amber-900/40 rounded-xl p-5 mb-10">
        <h3 className="text-base font-bold text-amber-400 mb-4 flex items-center gap-2">
          <span>⚠️</span>
          {isTr ? 'Kalkülüs ve Sayısal Analizde 3 Kritik Öğrenci Tuzağı' : '3 Critical Student Pitfalls in ODEs & Numerical Analysis'}
        </h3>
        <div className="space-y-4 text-xs">
          <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800">
            <span className="font-bold text-rose-400 block mb-1">
              {isTr ? 'Tuzak 1: Yerel Hata ile Küresel Hatayı Karıştırma' : 'Pitfall 1: Confusing Local and Global Truncation Error'}
            </span>
            <p>
              {isTr
                ? 'Öğrenciler sıklıkla tek adım hatası O(h²) olduğu için Euler yönteminin ikinci dereceden olduğunu sanır. Oysa [a, b] boyunca N = 1/h adım atıldığından birikimli küresel hata O(h) birinci derecedir.'
                : 'Students often assume Euler is second-order because a single step has O(h²) error. Over a fixed interval, N = 1/h steps accumulate to produce O(h) first-order global error.'}
            </p>
          </div>

          <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800">
            <span className="font-bold text-rose-400 block mb-1">
              {isTr ? 'Tuzak 2: Eğim Alanını Çözümün Kendisi Sanmak' : 'Pitfall 2: Treating Slope Field Ticks as Solution Curves'}
            </span>
            <p>
              {isTr
                ? 'Eğim alanındaki kısa çizgiler çözüm değil, denklemin türevidir. Çözüm, bu alana her noktada teğet kalan kesintisiz bir eğridir.'
                : 'The short line segments in a slope field represent tangent slopes (derivatives), not solutions. The actual solution is a smooth curve that flows tangentially through this vector field.'}
            </p>
          </div>

          <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800">
            <span className="font-bold text-rose-400 block mb-1">
              {isTr ? 'Tuzak 3: Euler Yönteminin Her Adım Boyutunda Çalışacağını Varsaymak (Stiffness Patlaması)' : 'Pitfall 3: Assuming Euler Works for Any Step Size (Stiffness Divergence)'}
            </span>
            <p>
              {isTr
                ? 'Hızlı sönen veya sert (stiff) diferansiyel denklemlerde, adım boyutu h kararlılık bölgesinin dışına çıkarsa (örneğin |1 + hλ| > 1), Euler yöntemi salınımlı olarak sonsuza patlar.'
                : 'In stiff differential equations, if step size h exceeds the linear stability threshold (|1 + hλ| > 1), explicit Euler explodes into wild oscillatory divergence.'}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Concept Quiz */}
      <div className="bg-slate-950 p-6 rounded-xl border border-slate-800">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-5">
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <span>🎯</span>
            {isTr ? 'Kavramsal Pekiştirme Testi' : 'Conceptual Check Quiz'}
          </h3>
          {showResults && (
            <button
              type="button"
              onClick={handleResetQuiz}
              className="text-xs text-amber-400 hover:text-amber-300 font-semibold"
            >
              {isTr ? 'Testi Sıfırla' : 'Reset Quiz'}
            </button>
          )}
        </div>

        <div className="space-y-6">
          {QUIZ_QUESTIONS.map((q) => {
            const selectedOpt = selectedAnswers[q.id];
            const isAnswered = selectedOpt !== undefined;
            const isCorrect = isAnswered && selectedOpt === q.correctIndex;

            return (
              <div key={q.id} className="p-4 bg-slate-900/70 rounded-lg border border-slate-800/80">
                <p className="text-sm font-semibold text-slate-200 mb-3">
                  {q.id}. {isTr ? q.questionTr : q.questionEn}
                </p>

                <div className="space-y-2">
                  {(isTr ? q.optionsTr : q.optionsEn).map((opt, optIdx) => {
                    const isSelected = selectedOpt === optIdx;
                    let optClass = 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800/50';

                    if (showResults) {
                      if (optIdx === q.correctIndex) {
                        optClass = 'bg-emerald-950/80 border-emerald-600 text-emerald-200';
                      } else if (isSelected) {
                        optClass = 'bg-rose-950/80 border-rose-600 text-rose-200';
                      }
                    } else if (isSelected) {
                      optClass = 'bg-amber-500/20 border-amber-500 text-amber-200';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelectOption(q.id, optIdx)}
                        className={`w-full text-left p-2.5 rounded-md border text-xs transition-colors flex items-center justify-between ${optClass}`}
                      >
                        <span>{opt}</span>
                        {showResults && optIdx === q.correctIndex && (
                          <span className="text-emerald-400 font-bold ml-2">✓</span>
                        )}
                        {showResults && isSelected && !isCorrect && (
                          <span className="text-rose-400 font-bold ml-2">✗</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {showResults && (
                  <div className="mt-3 text-xs p-2.5 rounded bg-slate-950 border border-slate-800/80 text-slate-300 leading-relaxed">
                    <span className="font-bold text-amber-400 block mb-0.5">
                      {isCorrect ? (isTr ? '✓ Tebrikler!' : '✓ Correct!') : (isTr ? 'Açıklama:' : 'Explanation:')}
                    </span>
                    {isTr ? q.explanationTr : q.explanationEn}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!showResults && (
          <div className="mt-6 text-right">
            <button
              type="button"
              onClick={() => setShowResults(true)}
              disabled={Object.keys(selectedAnswers).length < QUIZ_QUESTIONS.length}
              className="px-5 py-2 text-xs font-bold rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 transition-colors shadow-md shadow-amber-500/20"
            >
              {isTr ? 'Sonuçları Kontrol Et' : 'Check Answers'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
