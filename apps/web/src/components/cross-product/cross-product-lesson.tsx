'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

const LESSON_LAYER_KEYS = [
  'story',
  'intuition',
  'prerequisites',
  'definitions',
  'theorem',
  'proofIdea',
  'geometric',
  'algebraic',
  'numerical',
  'edgeCases',
  'applications',
  'aiBridge',
  'traps',
  'quizSummary',
  'nextTopic'
] as const;

type QuizQuestionId = 'q1' | 'q2' | 'q3';
type QuizOptionId = 'a' | 'b' | 'c';

const CORRECT_ANSWERS: Record<QuizQuestionId, QuizOptionId> = {
  q1: 'b',
  q2: 'a',
  q3: 'c'
};

export function CrossProductLesson() {
  const t = useTranslations('CrossProductLab.lesson');
  const [answers, setAnswers] = useState<
    Partial<Record<QuizQuestionId, QuizOptionId>>
  >({});

  return (
    <div className="space-y-8">
      {/* 15-Layer Pedagogical Breakdown */}
      <section
        aria-labelledby="cross-product-lesson-title"
        className="rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/90"
      >
        <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-emerald-950 dark:bg-emerald-950/80 dark:text-emerald-200">
          {t('layersBadge')}
        </span>
        <h2
          id="cross-product-lesson-title"
          className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
        >
          {t('layersTitle')}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          {t('layersSubtitle')}
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {LESSON_LAYER_KEYS.map((key, idx) => (
            <article
              key={key}
              data-testid={`lesson-layer-${key}`}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 font-mono text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                    {t(`layers.${key}.tag`)}
                  </span>
                </div>
                <h3 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                  {t(`layers.${key}.title`)}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {t(`layers.${key}.body`)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3 Student Traps */}
      <section
        aria-labelledby="cross-product-traps-title"
        className="rounded-3xl border border-rose-200/80 bg-rose-50/60 p-6 shadow-sm dark:border-rose-900/60 dark:bg-rose-950/25"
      >
        <span className="inline-flex items-center rounded-full bg-rose-200/80 px-3 py-1 text-xs font-bold uppercase tracking-wide text-rose-950 dark:bg-rose-900/80 dark:text-rose-100">
          {t('trapsBadge')}
        </span>
        <h2
          id="cross-product-traps-title"
          className="mt-2 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
        >
          {t('trapsTitle')}
        </h2>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {(['trap1', 'trap2', 'trap3'] as const).map((trapKey) => (
            <div
              key={trapKey}
              data-testid={`cross-product-${trapKey}`}
              className="rounded-2xl border border-rose-200 bg-white/95 p-4 dark:border-rose-900/60 dark:bg-slate-900/90"
            >
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {t(`trapsList.${trapKey}.title`)}
              </h3>
              <p className="mt-2 text-xs text-rose-800 dark:text-rose-300">
                <strong>{t('trapWrongLabel')}:</strong>{' '}
                {t(`trapsList.${trapKey}.wrong`)}
              </p>
              <p className="mt-1.5 text-xs text-emerald-800 dark:text-emerald-300">
                <strong>{t('trapRightLabel')}:</strong>{' '}
                {t(`trapsList.${trapKey}.right`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3-Question Self-Check Quiz */}
      <section
        aria-labelledby="cross-product-quiz-title"
        className="rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/90"
      >
        <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-indigo-900 dark:bg-indigo-950/80 dark:text-indigo-200">
          {t('quizBadge')}
        </span>
        <h2
          id="cross-product-quiz-title"
          className="mt-2 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
        >
          {t('quizTitle')}
        </h2>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {(['q1', 'q2', 'q3'] as const).map((qId) => {
            const selected = answers[qId];
            const isCorrect = selected === CORRECT_ANSWERS[qId];
            return (
              <div
                key={qId}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    {t(`quiz.${qId}.prompt`)}
                  </p>
                  <div className="mt-3 space-y-2">
                    {(['a', 'b', 'c'] as const).map((optId) => {
                      const active = selected === optId;
                      return (
                        <button
                          key={optId}
                          type="button"
                          data-testid={`quiz-${qId}-opt-${optId}`}
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [qId]: optId }))
                          }
                          className={`w-full rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                            active
                              ? 'border-indigo-600 bg-indigo-50 text-indigo-950 dark:border-indigo-400 dark:bg-indigo-950/70 dark:text-indigo-100'
                              : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                          }`}
                        >
                          {t(`quiz.${qId}.options.${optId}`)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {selected ? (
                  <p
                    data-testid={`quiz-${qId}-feedback`}
                    className={`mt-3 rounded-xl p-2.5 text-xs font-medium ${
                      isCorrect
                        ? 'bg-emerald-100/90 text-emerald-950 dark:bg-emerald-950/70 dark:text-emerald-200'
                        : 'bg-amber-100/90 text-amber-950 dark:bg-amber-950/70 dark:text-amber-200'
                    }`}
                  >
                    <strong>
                      {isCorrect ? t('quizCorrect') : t('quizIncorrect')}:
                    </strong>{' '}
                    {t(`quiz.${qId}.explanation`)}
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
