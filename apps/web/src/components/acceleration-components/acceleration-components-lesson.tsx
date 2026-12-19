'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';

function MathBlock({
  tex,
  ariaLabel
}: {
  readonly tex: string;
  readonly ariaLabel: string;
}) {
  return (
    <code
      aria-label={ariaLabel}
      className="block overflow-x-auto font-mono text-xs text-slate-900 dark:text-slate-100"
    >
      {tex}
    </code>
  );
}

const LAYER_KEYS = [
  'story',
  'intuition',
  'prerequisite',
  'definition',
  'geometric',
  'algebraic',
  'numerical',
  'theorem',
  'proof',
  'counterexample',
  'algorithmic',
  'engineering',
  'aibridge',
  'traps',
  'summary'
] as const;

const TRAP_KEYS = ['t1', 't2', 't3'] as const;
const QUIZ_KEYS = ['q1', 'q2', 'q3'] as const;
const CORRECT_ANSWERS: Record<(typeof QUIZ_KEYS)[number], string> = {
  q1: 'a',
  q2: 'b',
  q3: 'c'
};

export function AccelerationComponentsLesson() {
  const t = useTranslations('AccelerationComponentsLab.lesson');
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, string>
  >({});

  return (
    <div className="space-y-8">
      <section
        aria-labelledby="acceleration-components-lesson-heading"
        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            {t('badge')}
          </span>
          <h2
            id="acceleration-components-lesson-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t('title')}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {t('subtitle')}
          </p>
        </div>

        <div className="mt-5 grid gap-3 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
            <MathBlock
              tex="\mathbf{a} = a_T\mathbf{T} + a_N\mathbf{N}, \qquad a_T = \frac{d^2s}{dt^2} = \frac{\mathbf{v}\cdot\mathbf{a}}{|\mathbf{v}|}, \qquad a_N = \kappa|\mathbf{v}|^2 = \frac{|\mathbf{v}\times\mathbf{a}|}{|\mathbf{v}|}"
              ariaLabel="Tangential and normal decomposition of acceleration vector"
            />
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
            <MathBlock
              tex="\mathbf{B} = \mathbf{T} \times \mathbf{N}, \qquad \frac{d\mathbf{B}}{ds} = -\tau\mathbf{N}, \qquad \tau = \frac{(\mathbf{v}\times\mathbf{a})\cdot\mathbf{r}'''}{|\mathbf{v}\times\mathbf{a}|^2}"
              ariaLabel="Binormal vector and torsion triple-product formula"
            />
          </div>
        </div>

        {/* 15 Pedagogical Layers */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {LAYER_KEYS.map((key, idx) => (
            <article
              key={key}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/40"
            >
              <div className="flex items-center justify-between text-xs font-bold text-emerald-700 dark:text-emerald-300">
                <span>#{idx + 1}</span>
                <span>{t(`layers.${key}.tag`)}</span>
              </div>
              <h3 className="mt-1.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                {t(`layers.${key}.title`)}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {t(`layers.${key}.body`)}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Common Student Traps */}
      <section
        aria-labelledby="acceleration-components-traps-heading"
        className="rounded-3xl border border-rose-200/80 bg-rose-50/40 p-6 shadow-sm dark:border-rose-900/50 dark:bg-rose-950/20"
      >
        <h3
          id="acceleration-components-traps-heading"
          className="text-xl font-bold text-slate-900 dark:text-slate-100"
        >
          {t('trapsTitle')}
        </h3>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {TRAP_KEYS.map((tk) => (
            <div
              key={tk}
              className="rounded-2xl border border-rose-200 bg-white p-4 dark:border-rose-900/50 dark:bg-slate-900"
            >
              <h4 className="text-sm font-bold text-rose-700 dark:text-rose-300">
                {t(`trapsList.${tk}.title`)}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {t(`trapsList.${tk}.body`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3-Question Concept Check Quiz */}
      <section
        aria-labelledby="acceleration-components-quiz-heading"
        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <h3
          id="acceleration-components-quiz-heading"
          className="text-xl font-bold text-slate-900 dark:text-slate-100"
        >
          {t('quizTitle')}
        </h3>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {QUIZ_KEYS.map((qk) => {
            const chosen = selectedAnswers[qk];
            const isCorrect = chosen === CORRECT_ANSWERS[qk];
            return (
              <div
                key={qk}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {t(`quiz.${qk}.prompt`)}
                </p>
                <div className="mt-3 space-y-2">
                  {(['a', 'b', 'c'] as const).map((opt) => {
                    const active = chosen === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setSelectedAnswers((prev) => ({
                            ...prev,
                            [qk]: opt
                          }))
                        }
                        aria-pressed={active}
                        className={`w-full rounded-xl border px-3 py-2 text-left text-xs transition ${
                          active
                            ? isCorrect
                              ? 'border-emerald-600 bg-emerald-50 font-semibold text-emerald-950 dark:border-emerald-400 dark:bg-emerald-950/50 dark:text-emerald-200'
                              : 'border-rose-600 bg-rose-50 font-semibold text-rose-950 dark:border-rose-400 dark:bg-rose-950/50 dark:text-rose-200'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                        }`}
                      >
                        {t(`quiz.${qk}.options.${opt}`)}
                      </button>
                    );
                  })}
                </div>
                {chosen ? (
                  <p
                    className={`mt-3 text-xs font-medium ${
                      isCorrect
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {isCorrect ? t(`quiz.${qk}.correct`) : t(`quiz.${qk}.wrong`)}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
