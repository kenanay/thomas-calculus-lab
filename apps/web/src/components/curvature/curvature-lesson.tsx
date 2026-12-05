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

export function CurvatureLesson() {
  const t = useTranslations('CurvatureLab.lesson');
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, string>
  >({});

  return (
    <div className="space-y-8">
      <section
        aria-labelledby="curvature-lesson-heading"
        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            {t('badge')}
          </span>
          <h2
            id="curvature-lesson-heading"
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
              tex="κ(t) = |dT/ds| = |T'(t)|/|v(t)| = |v(t) × a(t)| / |v(t)|³"
              ariaLabel="Curvature formula: magnitude of tangent derivative"
            />
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
            <MathBlock
              tex="N = (dT/ds) / |dT/ds|,  ρ = 1/κ,  Center = r + ρN"
              ariaLabel="Unit normal N, radius of curvature rho, osculating circle center"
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
        aria-labelledby="curvature-traps-heading"
        className="rounded-3xl border border-rose-200/80 bg-rose-50/40 p-6 shadow-sm dark:border-rose-900/50 dark:bg-rose-950/20"
      >
        <h3
          id="curvature-traps-heading"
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
        aria-labelledby="curvature-quiz-heading"
        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <h3
          id="curvature-quiz-heading"
          className="text-xl font-bold text-slate-900 dark:text-slate-100"
        >
          {t('quizTitle')}
        </h3>
        <div className="mt-4 space-y-4">
          {QUIZ_KEYS.map((qk) => {
            const selectedAns = selectedAnswers[qk];
            const correctAns = CORRECT_ANSWERS[qk];
            const hasAnswered = !!selectedAns;
            const isCorrect = hasAnswered && selectedAns === correctAns;

            return (
              <div
                key={qk}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {t(`quizList.${qk}.question`)}
                </h4>
                <fieldset className="mt-2 space-y-2">
                  <legend className="sr-only">{t(`quizList.${qk}.question`)}</legend>
                  {(['a', 'b', 'c', 'd'] as const).map((option) => {
                    const isSelected = selectedAns === option;
                    const showResult = hasAnswered;
                    const isCorrectOption = option === correctAns;

                    return (
                      <label
                        key={option}
                        className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-xs transition ${
                          showResult && isCorrectOption
                            ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40'
                            : showResult && isSelected
                              ? 'border-rose-400 bg-rose-50 dark:bg-rose-950/40'
                              : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800'
                        }`}
                      >
                        <input
                          type="radio"
                          name={qk}
                          value={option}
                          checked={isSelected}
                          onChange={() =>
                            setSelectedAnswers((prev) => ({
                              ...prev,
                              [qk]: option
                            }))
                          }
                          className="text-sky-600 focus:ring-sky-500"
                        />
                        <span className="text-slate-800 dark:text-slate-200">
                          {t(`quizList.${qk}.${option}`)}
                        </span>
                        {showResult && isCorrectOption && (
                          <span
                            className="ml-auto text-emerald-700 dark:text-emerald-300"
                            aria-label="Correct answer"
                          >
                            ✓
                          </span>
                        )}
                        {showResult && isSelected && !isCorrectOption && (
                          <span
                            className="ml-auto text-rose-700 dark:text-rose-300"
                            aria-label="Incorrect answer"
                          >
                            ✗
                          </span>
                        )}
                      </label>
                    );
                  })}
                </fieldset>
                {hasAnswered && (
                  <p
                    className={`mt-2 text-xs ${
                      isCorrect
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {isCorrect ? t('correctFeedback') : t('incorrectFeedback')}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
