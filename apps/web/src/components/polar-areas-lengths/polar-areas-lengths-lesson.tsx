'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

function MathFormula({ latex }: { readonly latex: string }) {
  return <code className="font-mono text-xs text-slate-900 dark:text-slate-100">{latex}</code>;
}

const LAYER_KEYS = [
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

const TRAP_KEYS = ['trap1', 'trap2', 'trap3'] as const;
const QUIZ_KEYS = ['q1', 'q2', 'q3'] as const;
const CORRECT_ANSWERS: Record<(typeof QUIZ_KEYS)[number], string> = {
  q1: 'b',
  q2: 'a',
  q3: 'c'
};

export function PolarAreasLengthsLesson() {
  const t = useTranslations('PolarAreasLengthsLab.lesson');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});

  return (
    <div className="space-y-8">
      {/* 15 Pedagogical Layers */}
      <section
        aria-labelledby="polar-areas-lengths-layers-title"
        className="rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/95"
      >
        <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200">
          {t('layersBadge')}
        </span>
        <h2
          id="polar-areas-lengths-layers-title"
          className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
        >
          {t('layersTitle')}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t('layersSubtitle')}</p>

        <div className="mt-4 overflow-x-auto rounded-2xl border border-indigo-200/70 bg-indigo-50/60 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/30">
          <MathFormula latex="A = \int_{\alpha}^{\beta} \frac{1}{2} r^2\,d\theta = \int_{\alpha}^{\beta} \frac{1}{2}\left(r_2^2 - r_1^2\right)d\theta, \qquad L = \int_{\alpha}^{\beta} \sqrt{r^2 + \left(\frac{dr}{d\theta}\right)^2}\,d\theta" />
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {LAYER_KEYS.map((key, idx) => (
            <article
              key={key}
              data-testid={`lesson-layer-${key}`}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="flex items-center justify-between text-xs font-bold text-indigo-700 dark:text-indigo-300">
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

      {/* Student Traps */}
      <section
        aria-labelledby="polar-areas-lengths-traps-title"
        className="rounded-3xl border border-rose-200/80 bg-rose-50/50 p-6 shadow-sm dark:border-rose-900/50 dark:bg-rose-950/20"
      >
        <span className="inline-flex items-center rounded-full bg-rose-200/80 px-3 py-1 text-xs font-semibold text-rose-950 dark:bg-rose-900/80 dark:text-rose-100">
          {t('trapsBadge')}
        </span>
        <h2
          id="polar-areas-lengths-traps-title"
          className="mt-2 text-xl font-bold text-slate-900 dark:text-slate-100"
        >
          {t('trapsTitle')}
        </h2>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {TRAP_KEYS.map((trapKey) => (
            <div
              key={trapKey}
              data-testid={`polar-areas-lengths-${trapKey}`}
              className="rounded-2xl border border-rose-200 bg-white p-4 dark:border-rose-900/60 dark:bg-slate-900"
            >
              <h3 className="text-sm font-bold text-rose-900 dark:text-rose-200">
                {t(`trapsList.${trapKey}.title`)}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                <strong className="text-rose-700 dark:text-rose-300">
                  {t('trapWrongLabel')}:
                </strong>{' '}
                {t(`trapsList.${trapKey}.wrong`)}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                <strong className="text-emerald-700 dark:text-emerald-300">
                  {t('trapRightLabel')}:
                </strong>{' '}
                {t(`trapsList.${trapKey}.right`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Conceptual Quiz */}
      <section
        aria-labelledby="polar-areas-lengths-quiz-title"
        className="rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/95"
      >
        <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
          {t('quizBadge')}
        </span>
        <h2
          id="polar-areas-lengths-quiz-title"
          className="mt-2 text-xl font-bold text-slate-900 dark:text-slate-100"
        >
          {t('quizTitle')}
        </h2>

        <div className="mt-4 space-y-4">
          {QUIZ_KEYS.map((qKey) => {
            const chosen = selectedAnswers[qKey];
            const isCorrect = chosen === CORRECT_ANSWERS[qKey];

            return (
              <div
                key={qKey}
                data-testid={`quiz-card-${qKey}`}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {t(`quiz.${qKey}.prompt`)}
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {(['a', 'b', 'c'] as const).map((opt) => {
                    const isPicked = chosen === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        data-testid={`quiz-${qKey}-opt-${opt}`}
                        onClick={() =>
                          setSelectedAnswers((prev) => ({ ...prev, [qKey]: opt }))
                        }
                        className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                          isPicked
                            ? isCorrect
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-950/70 dark:text-emerald-100'
                              : 'border-rose-600 bg-rose-50 text-rose-950 dark:border-rose-400 dark:bg-rose-950/70 dark:text-rose-100'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        {t(`quiz.${qKey}.options.${opt}`)}
                      </button>
                    );
                  })}
                </div>
                {chosen && (
                  <p
                    data-testid={`quiz-${qKey}-feedback`}
                    className={`mt-2 text-xs font-semibold ${
                      isCorrect
                        ? 'text-emerald-800 dark:text-emerald-300'
                        : 'text-rose-800 dark:text-rose-300'
                    }`}
                  >
                    {isCorrect ? t('quizCorrect') : t('quizIncorrect')} —{' '}
                    {t(`quiz.${qKey}.explanation`)}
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

