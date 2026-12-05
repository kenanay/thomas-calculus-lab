'use client';

import React, { useState } from 'react';

interface LessonProps {
  locale: 'tr' | 'en';
}

export function FirstOrderLinearLesson({ locale }: LessonProps) {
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
        "x · (dy/dx) + 2y = 4x² denklemi verildiğinde, integral çarpanı v(x)'i hesaplamadan önce ilk yapılması gereken adım nedir?",
      questionEn:
        'Given x · (dy/dx) + 2y = 4x², what is the critical first step before computing the integrating factor v(x)?',
      optionsTr: [
        'Hemen P(x) = 2 alıp v(x) = e^(2x) hesaplamak.',
        'Denklemi x ile bölerek dy/dx + (2/x)y = 4x standart formuna getirmek.',
        'Her iki tarafın doğrudan x\'e göre integralini almak.',
        'y yerine x² koyarak denemek.',
      ],
      optionsEn: [
        'Immediately pick P(x) = 2 and compute v(x) = exp(2x).',
        'Divide through by x to reach standard form dy/dx + (2/x)y = 4x.',
        'Directly integrate both sides with respect to x.',
        'Substitute y = x² into the equation.',
      ],
      correct: 1,
      explanationTr:
        'Tuzak 1: İntegral çarpanı kuralı yalnız dy/dx katsayısı 1 olan Standart Form için geçerlidir! x ile bölmeden P(x) seçilirse tüm integral çarpanı yanlış çıkar.',
      explanationEn:
        'Trap 1: The integrating factor derivation strictly assumes standard form with unit coefficient for dy/dx. Dividing by x gives P(x) = 2/x, leading to v(x) = x².',
    },
    {
      id: 2,
      questionTr:
        'İntegrasyon sabiti + C, genel çözüm formülünün neresine eklenmelidir?',
      questionEn:
        'Where must the arbitrary constant of integration + C be introduced?',
      optionsTr: [
        'En son bölme yapıldıktan sonra: y(x) = [∫ v Q dx / v(x)] + C',
        'v(x) hesaplanırken üstel fonksiyonun içine: v(x) = e^(∫ P dx + C)',
        '∫ v(x)Q(x)dx integrali alınır alınmaz, v(x)\'e bölmeden önce: v(x)y = ∫ v Q dx + C',
        'Başlangıç koşulu y(0) her zaman doğrudan C değerine eşittir, integrale gerek yoktur.',
      ],
      optionsEn: [
        'At the very end after dividing: y(x) = [∫ v Q dx / v(x)] + C',
        'Inside the integrating factor exponent: v(x) = exp(∫ P dx + C)',
        'Right when evaluating ∫ v(x)Q(x)dx, before dividing by v(x): v(x)y = ∫ v Q dx + C',
        'Initial condition y(0) is always equal to C without integration.',
      ],
      correct: 2,
      explanationTr:
        'Tuzak 2: v(x)y = ∫ v(x)Q(x)dx + C eşitliğinden y(x) çekilirken tüm sağ taraf v(x)\'e bölünür; dolayısıyla sabit C / v(x) haline gelerek geçici (transient) çözümü oluşturur!',
      explanationEn:
        'Trap 2: When solving for y, the entire right side is divided by v(x): y(x) = (∫ v Q dx + C) / v(x). Thus C becomes C/v(x), creating the transient term.',
    },
    {
      id: 3,
      questionTr:
        "v(x) = exp(∫ P(x)dx) ile çarpmak sol tarafa ne kazandırır?",
      questionEn:
        'What algebraic miracle does multiplying by v(x) = exp(∫ P(x)dx) accomplish on the left side?',
      optionsTr: [
        'Sol tarafı sıfıra eşitler.',
        "Sol taraftaki iki terimi d/dx [v(x) · y] tekil çarpım türevi olarak birleştirir.",
        'Tüm terimleri ikinci dereceden diferansiyele yükseltir.',
        'Denklemi lineer olmayan bir sisteme dönüştürür.',
      ],
      optionsEn: [
        'Equates the left side to zero.',
        'Collapses the two terms into the single product derivative d/dx [v(x) · y].',
        'Promotes the equation to a second-order differential.',
        'Converts the equation into a nonlinear system.',
      ],
      correct: 1,
      explanationTr:
        'Çarpım türevi kuralı (v · y)\' = v · y\' + v\' · y gereği, v\' = v · P seçildiği için sol taraf kusursuz bir toplam türev haline gelir.',
      explanationEn:
        'By product rule (v · y)\' = v · y\' + v\' · y, choosing v\' = v · P turns the left side into an exact total derivative ready for integration.',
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
            ? 'Birinci Derece Lineer Diferansiyel Denklemler ve İntegral Çarpanı'
            : 'First-Order Linear Differential Equations and the Integrating Factor'}
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Thomas’ Calculus 13e, Chapter 9.2, s. 544–550 · {isTr ? 'Geliştirici:' : 'Developer:'} Kenan AY
        </p>
      </div>

      {/* Narrative Section */}
      <div className="space-y-6 text-sm leading-relaxed text-slate-300">
        <div>
          <h3 className="text-base font-bold text-cyan-300 mb-2">
            1. {isTr ? 'Gerçek Dünya Problemi ve Sezgisel Motivasyon' : 'Real-World Context & Intuition'}
          </h3>
          <p>
            {isTr
              ? "Doğada ve mühendislikte birçok sistem birinci derece diferansiyel denklemlerle modellenir: bir tanka sabit debiyle giren ve çıkan tuzlu su karışımı, bir direnç ve bobinden oluşan seri RL devresindeki akım veya soğuyan bir nesnenin sıcaklığı. Bu problemlerin ortak noktası, bağımlı değişken y ve onun türevi y'nin denkleme yalnızca 1. dereceden (kuvvetsiz ve çarpımsız) girmesidir."
              : "In science and engineering, systems frequently obey first-order differential equations: brine mixing in continuous-flow tanks, current transients in series RL circuits, or thermal cooling. What unites these diverse systems is linearity: the dependent variable y and its derivative y' appear only to the first power without mutual cross-products."}
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold text-cyan-300 mb-2">
            2. {isTr ? 'Standart Form ve İntegral Çarpanının Doğuşu' : 'Standard Form and the Integrating Factor'}
          </h3>
          <p>
            {isTr
              ? "Birinci derece lineer diferansiyel denklemin Standart Formu:"
              : "The Standard Form of a first-order linear differential equation is:"}
          </p>
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-cyan-300 text-center my-2">
            {"\\frac{dy}{dx} + P(x)y = Q(x)"}
          </div>
          <p>
            {isTr
              ? "Sol taraftaki iki terimi tek bir türevin içine hapsetmek için denklemi pozitif bir v(x) fonksiyonuyla çarparız:"
              : "To combine the two terms on the left into a single derivative, multiply the entire equation by a positive function v(x):"}
          </p>
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-amber-300 text-center my-2">
            {"v(x)\\frac{dy}{dx} + v(x)P(x)y = v(x)Q(x)"}
          </div>
          <p>
            {isTr
              ? "Çarpım kuralına göre d/dx [v(x) · y] = v(x) · y' + v'(x) · y olduğundan, eşitliğin sağlanması için v'(x) = v(x) · P(x) olmalıdır. Değişkenleri ayırarak integre ettiğimizde ünlü İntegral Çarpanı formülünü elde ederiz:"
              : "By product rule, d/dx [v(x) · y] = v(x) · y' + v'(x) · y. Equating coefficients requires v'(x) = v(x) · P(x). Separating variables yields the celebrated Integrating Factor:"}
          </p>
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-emerald-300 text-center my-2 text-base font-bold">
            {"v(x) = e^{\\int P(x)dx}"}
          </div>
        </div>

        <div>
          <h3 className="text-base font-bold text-cyan-300 mb-2">
            3. {isTr ? 'Genel Çözüm ve Geçici/Kararlı Ayrışımı' : 'General Solution & Transient Decomposition'}
          </h3>
          <p>
            {isTr
              ? "İki taraf integre edildiğinde v(x) · y = ∫ v(x)Q(x)dx + C olur. Her iki taraf v(x)'e bölündüğünde genel çözüm elde edilir:"
              : "Integrating both sides yields v(x) · y = ∫ v(x)Q(x)dx + C. Dividing by v(x) produces the general solution:"}
          </p>
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-indigo-300 text-center my-2 text-base font-bold">
            {"y(x) = \\frac{1}{v(x)}\\left( \\int v(x)Q(x)dx + C \\right) = y_{\\text{steady}}(x) + \\frac{C}{v(x)}"}
          </div>
          <p>
            {isTr
              ? "Buradaki C / v(x) terimi geçici (transient) çözümdür; sistem ilerledikçe v(x) sonsuza gider ve sistem başlangıç koşulunu tamamen 'unutur'. Geriye kalan y_p(x) terimi ise dış giriş Q(x) tarafından yönlendirilen kararlı durum (steady-state) tepkisidir."
              : "Here, C / v(x) is the transient solution; as x advances and v(x) grows, the system 'forgets' its initial condition. The remaining term y_p(x) is the steady-state response forced by the external input Q(x)."}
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
                {isTr ? 'Tuzak 1: Standart Forma Getirmeden P(x) Seçmek' : 'Trap 1: Selecting P(x) Before Standard Form'}
              </span>
              <p className="text-slate-400 mt-0.5">
                {isTr
                  ? "x · y' - 3y = x² denkleminde doğrudan P(x) = -3 almak ölümcül bir hatadır. Önce denklem x ile bölünmeli, P(x) = -3/x olarak belirlenmelidir."
                  : "In x · y' - 3y = x², taking P(x) = -3 immediately is invalid. You must first divide by x to get P(x) = -3/x."}
              </p>
            </div>
            <div className="border-l-2 border-amber-500 pl-3">
              <span className="font-bold text-amber-400">
                {isTr ? 'Tuzak 2: Sağ Tarafı v(x) ile Çarpmayı Unutmak' : 'Trap 2: Forgetting to Multiply Q(x) by v(x)'}
              </span>
              <p className="text-slate-400 mt-0.5">
                {isTr
                  ? "İntegral alırken sağ tarafta yalnızca ∫ Q(x)dx almak yapılan en yaygın hatadır. Mutlaka ∫ v(x)Q(x)dx hesaplanmalıdır."
                  : "Integrating only ∫ Q(x)dx instead of ∫ v(x)Q(x)dx on the right side invalidates the exact solution."}
              </p>
            </div>
            <div className="border-l-2 border-cyan-500 pl-3">
              <span className="font-bold text-cyan-400">
                {isTr ? 'Tuzak 3: Sabit + C\'yi En Sona Eklemek' : 'Trap 3: Appending + C Outside the Fraction'}
              </span>
              <p className="text-slate-400 mt-0.5">
                {isTr
                  ? "y(x) = [∫ v Q dx / v(x)] + C yazmak yanlıştır! Sabit C parantezin içinde olmalı ve v(x)'e bölünerek C/v(x) formuna girmelidir."
                  : "Writing y(x) = [∫ v Q dx / v(x)] + C is incorrect. The constant belongs inside the parentheses, becoming C/v(x)."}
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
