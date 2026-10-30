'use client';

import {multiplyMatrices, transformPoint2D, type MathIssue, type Matrix, type MatrixProductResult, type Point2D} from '@calculus/math-core';
import {parseLocalizedNumber} from '@calculus/localization';
import {useTranslations} from 'next-intl';
import Link from 'next/link';
import {useEffect, useMemo, useState, useSyncExternalStore, type ChangeEvent, type KeyboardEvent} from 'react';

import {topicPath} from '@/content/topics';
import type {Locale} from '@/i18n/routing';
import {TopicFooter} from '@/components/common/topic-footer';
import {CodeTabs} from './code-tabs';
import {clampStepIndex, findStepIndex, nextStepIndex, previousStepIndex} from './step-navigation';

function subscribeReducedMotion(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
}

type MatrixDraft = string[][];
type ParsedDraft =
  | {ok: true; value: number[][]}
  | {ok: false; matrixName: string; row: number; column: number};

const DEFAULT_LEFT: MatrixDraft = [['1', '2'], ['3', '4']];
const DEFAULT_RIGHT: MatrixDraft = [['2', '0'], ['1', '2']];
const INVALID_LEFT: MatrixDraft = [['1', '2', '3'], ['4', '5', '6']];
const INVALID_RIGHT: MatrixDraft = [['1', '0'], ['0', '1']];
const MATRIX_SIZES = [1, 2, 3, 4] as const;

function cloneDraft(draft: MatrixDraft): MatrixDraft {
  return draft.map((row) => [...row]);
}

function resizeDraft(draft: MatrixDraft, rows: number, columns: number): MatrixDraft {
  return Array.from({length: rows}, (_, row) =>
    Array.from({length: columns}, (_, column) => draft[row]?.[column] ?? '0')
  );
}

function parseDraft(draft: MatrixDraft, locale: Locale, matrixName: string): ParsedDraft {
  const value: number[][] = [];
  for (let row = 0; row < draft.length; row += 1) {
    const parsedRow: number[] = [];
    for (let column = 0; column < (draft[row]?.length ?? 0); column += 1) {
      const parsed = parseLocalizedNumber(draft[row]![column]!, locale);
      if (!parsed.ok) return {ok: false, matrixName, row, column};
      parsedRow.push(parsed.value);
    }
    value.push(parsedRow);
  }
  return {ok: true, value};
}

type MatrixEditorProps = {
  id: string;
  label: string;
  value: MatrixDraft;
  onChange: (value: MatrixDraft) => void;
  highlightedRow?: number;
  highlightedColumn?: number;
};

function MatrixEditor({id, label, value, onChange, highlightedRow, highlightedColumn}: MatrixEditorProps) {
  const t = useTranslations('MatrixLab');
  const rows = value.length;
  const columns = value[0]?.length ?? 0;

  function updateCell(row: number, column: number, event: ChangeEvent<HTMLInputElement>) {
    const next = cloneDraft(value);
    next[row]![column] = event.target.value;
    onChange(next);
  }

  function moveBetweenCells(row: number, column: number, event: KeyboardEvent<HTMLInputElement>) {
    const movement: Partial<Record<string, readonly [number, number]>> = {
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1]
    };
    const delta = movement[event.key];
    if (!delta) return;
    const targetRow = row + delta[0];
    const targetColumn = column + delta[1];
    const target = document.getElementById(`${id}-${targetRow}-${targetColumn}`);
    if (target instanceof HTMLInputElement) {
      event.preventDefault();
      target.focus();
      target.select();
    }
  }

  return (
    <fieldset className="matrix-editor">
      <legend>{label}</legend>
      <div className="matrix-size-controls">
        <label>
          <span>{t('rows')}</span>
          <select
            aria-label={t('rowCount', {matrix: label})}
            value={rows}
            onChange={(event) => onChange(resizeDraft(value, Number(event.target.value), columns))}
          >
            {MATRIX_SIZES.map((size) => <option key={size} value={size}>{size}</option>)}
          </select>
        </label>
        <span aria-hidden="true">×</span>
        <label>
          <span>{t('columns')}</span>
          <select
            aria-label={t('columnCount', {matrix: label})}
            value={columns}
            onChange={(event) => onChange(resizeDraft(value, rows, Number(event.target.value)))}
          >
            {MATRIX_SIZES.map((size) => <option key={size} value={size}>{size}</option>)}
          </select>
        </label>
      </div>
      {highlightedRow !== undefined && (
        <div id={`${id}-active-row-badge`} className="matrix-highlight-badge badge-row" role="status">
          {t('activeRowBadge', {row: highlightedRow + 1})}
        </div>
      )}
      {highlightedColumn !== undefined && (
        <div id={`${id}-active-col-badge`} className="matrix-highlight-badge badge-column" role="status">
          {t('activeColumnBadge', {column: highlightedColumn + 1})}
        </div>
      )}
      <div className="matrix-bracket" style={{gridTemplateColumns: `repeat(${columns}, minmax(48px, 1fr))`}}>
        {value.flatMap((rowValues, row) =>
          rowValues.map((cell, column) => {
            const isRowHighlighted = highlightedRow === row;
            const isColHighlighted = highlightedColumn === column;
            const cellClass = isRowHighlighted
              ? 'cell-highlight-row'
              : isColHighlighted
                ? 'cell-highlight-column'
                : '';
            const describedBy = isRowHighlighted
              ? `${id}-active-row-badge`
              : isColHighlighted
                ? `${id}-active-col-badge`
                : undefined;

            return (
              <input
                id={`${id}-${row}-${column}`}
                key={`${row}-${column}`}
                className={cellClass}
                aria-label={t('cellLabel', {matrix: label, row: row + 1, column: column + 1})}
                aria-describedby={describedBy}
                inputMode="decimal"
                value={cell}
                onChange={(event) => updateCell(row, column, event)}
                onKeyDown={(event) => moveBetweenCells(row, column, event)}
              />
            );
          })
        )}
      </div>
    </fieldset>
  );
}

function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === 'tr' ? 'tr-TR' : 'en-US', {
    maximumFractionDigits: 6
  }).format(value);
}

function ResultMatrix({
  matrix,
  locale,
  label,
  activeRow,
  activeColumn,
  onSelectCell
}: {
  matrix: Matrix;
  locale: Locale;
  label: string;
  activeRow?: number;
  activeColumn?: number;
  onSelectCell?: (row: number, column: number) => void;
}) {
  const t = useTranslations('MatrixLab');

  return (
    <table className="result-matrix">
      <caption>{label}</caption>
      <tbody>
        {matrix.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map((value, columnIndex) => {
              const isActive = activeRow === rowIndex && activeColumn === columnIndex;
              const formatted = formatNumber(value, locale);
              const ariaLabel = isActive
                ? t('resultCellActiveAria', {row: rowIndex + 1, column: columnIndex + 1, value: formatted})
                : t('resultCellAria', {row: rowIndex + 1, column: columnIndex + 1, value: formatted});

              return (
                <td key={columnIndex}>
                  <button
                    type="button"
                    className={`result-cell-button ${isActive ? 'cell-active-result' : ''}`}
                    aria-current={isActive ? 'step' : undefined}
                    aria-label={ariaLabel}
                    onClick={() => onSelectCell?.(rowIndex, columnIndex)}
                  >
                    {formatted}
                  </button>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function issueMessage(issue: MathIssue, t: ReturnType<typeof useTranslations<'MatrixLab'>>): string {
  if (issue.messageKey === 'matrix.productDimensionMismatch') {
    return t('dimensionError', {
      leftRows: issue.details?.leftRows ?? '?',
      leftColumns: issue.details?.leftColumns ?? '?',
      rightRows: issue.details?.rightRows ?? '?',
      rightColumns: issue.details?.rightColumns ?? '?'
    });
  }
  return t('genericMathError');
}

function TransformationPlot({result}: {result: MatrixProductResult}) {
  const t = useTranslations('MatrixLab');
  if (result.result.length !== 2 || result.result[0]?.length !== 2) {
    return <p className="visual-note">{t('visualUnavailable')}</p>;
  }

  const unitSquare: readonly Point2D[] = [{x: 0, y: 0}, {x: 1, y: 0}, {x: 1, y: 1}, {x: 0, y: 1}];
  const transformed: Point2D[] = [];
  for (const point of unitSquare) {
    const value = transformPoint2D(result.result, point);
    if (!value.ok) return <p className="visual-note">{t('visualUnavailable')}</p>;
    transformed.push(value.value);
  }

  const extent = Math.max(1, ...transformed.flatMap(({x, y}) => [Math.abs(x), Math.abs(y)])) * 1.15;
  const mapX = (x: number) => 160 + (x / extent) * 130;
  const mapY = (y: number) => 160 - (y / extent) * 130;
  const polygon = transformed.map(({x, y}) => `${mapX(x)},${mapY(y)}`).join(' ');
  const basisX = transformed[1]!;
  const basisY = transformed[3]!;

  return (
    <figure className="transform-figure">
      <svg viewBox="0 0 320 320" role="img" aria-labelledby="transform-title transform-description">
        <title id="transform-title">{t('visualTitle')}</title>
        <desc id="transform-description">{t('visualDescription')}</desc>
        <line className="axis" x1="20" x2="300" y1="160" y2="160" />
        <line className="axis" x1="160" x2="160" y1="20" y2="300" />
        <polygon className="unit-square" points={`${mapX(0)},${mapY(0)} ${mapX(1)},${mapY(0)} ${mapX(1)},${mapY(1)} ${mapX(0)},${mapY(1)}`} />
        <polygon className="transformed-square" points={polygon} />
        <line className="basis basis-x" x1="160" y1="160" x2={mapX(basisX.x)} y2={mapY(basisX.y)} />
        <line className="basis basis-y" x1="160" y1="160" x2={mapX(basisY.x)} y2={mapY(basisY.y)} />
        <text x={mapX(basisX.x)} y={mapY(basisX.y)}>{t('basisX')}</text>
        <text x={mapX(basisY.x)} y={mapY(basisY.y)}>{t('basisY')}</text>
      </svg>
      <figcaption>{t('visualCaption')}</figcaption>
    </figure>
  );
}

export function MatrixLab({locale}: {locale: Locale}) {
  const t = useTranslations('MatrixLab');
  const alternateLocale: Locale = locale === 'tr' ? 'en' : 'tr';
  const [leftDraft, setLeftDraft] = useState<MatrixDraft>(() => cloneDraft(DEFAULT_LEFT));
  const [rightDraft, setRightDraft] = useState<MatrixDraft>(() => cloneDraft(DEFAULT_RIGHT));
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const isReducedMotion = usePrefersReducedMotion();

  const calculation = useMemo(() => {
    const left = parseDraft(leftDraft, locale, 'A');
    if (!left.ok) return {kind: 'input-error' as const, error: left};
    const right = parseDraft(rightDraft, locale, 'B');
    if (!right.ok) return {kind: 'input-error' as const, error: right};
    const result = multiplyMatrices(left.value, right.value);
    return result.ok
      ? {kind: 'success' as const, result: result.value}
      : {kind: 'math-error' as const, issue: result.issues[0]};
  }, [leftDraft, locale, rightDraft]);

  const totalSteps = calculation.kind === 'success' ? calculation.result.steps.length : 0;
  const currentStepIndex = clampStepIndex(activeStepIndex, totalSteps);
  const activeStep = calculation.kind === 'success' ? calculation.result.steps[currentStepIndex] : undefined;

  useEffect(() => {
    if (!isPlaying || isReducedMotion || totalSteps <= 1) return;
    const timer = setInterval(() => {
      setActiveStepIndex((prev) => {
        if (prev >= totalSteps - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1400);
    return () => clearInterval(timer);
  }, [isPlaying, isReducedMotion, totalSteps]);

  function reset() {
    setLeftDraft(cloneDraft(DEFAULT_LEFT));
    setRightDraft(cloneDraft(DEFAULT_RIGHT));
    setActiveStepIndex(0);
    setIsPlaying(false);
  }

  function showInvalidDimensions() {
    setLeftDraft(cloneDraft(INVALID_LEFT));
    setRightDraft(cloneDraft(INVALID_RIGHT));
    setActiveStepIndex(0);
    setIsPlaying(false);
  }

  function handlePrevious() {
    setIsPlaying(false);
    setActiveStepIndex((prev) => previousStepIndex(prev, totalSteps));
  }

  function handleNext() {
    setIsPlaying(false);
    setActiveStepIndex((prev) => nextStepIndex(prev, totalSteps));
  }

  function handlePlay() {
    if (isReducedMotion) return;
    if (currentStepIndex >= totalSteps - 1) {
      setActiveStepIndex(0);
    }
    setIsPlaying(true);
  }

  function handlePause() {
    setIsPlaying(false);
  }

  function handleResetStep() {
    setIsPlaying(false);
    setActiveStepIndex(0);
  }

  function handleSelectCell(row: number, column: number) {
    setIsPlaying(false);
    if (calculation.kind === 'success') {
      const idx = findStepIndex(calculation.result.steps, row, column);
      setActiveStepIndex(idx);
    }
  }

  return (
    <main id="main-content" className="matrix-page shell">
      <nav className="topic-nav" aria-label={locale === 'tr' ? 'Konu gezinmesi' : 'Topic navigation'}>
        <Link href={locale === 'tr' ? '/' : '/en'}>← {locale === 'tr' ? 'Ana sayfa' : 'Home'}</Link>
        <Link href={topicPath('la-03-matrix-multiplication', alternateLocale)} hrefLang={alternateLocale}>
          {alternateLocale === 'tr' ? 'Türkçe' : 'English'}
        </Link>
      </nav>
      <header className="matrix-header">
        <p className="source-badge">{t('sourceBadge')}</p>
        <p className="eyebrow">{t('eyebrow')}</p>
        <h1>{t('title')}</h1>
        <p className="matrix-intro">{t('story')}</p>
        <p className="matrix-intro secondary">{t('intro')}</p>
      </header>

      <section className="lab-workspace" aria-labelledby="workspace-title">
        <div className="lab-toolbar">
          <div>
            <p className="section-index">LA-03</p>
            <h2 id="workspace-title">{t('workspaceTitle')}</h2>
          </div>
          <div className="lab-actions">
            <button type="button" onClick={showInvalidDimensions}>{t('invalidPreset')}</button>
            <button type="button" className="button-primary" onClick={reset}>{t('reset')}</button>
          </div>
        </div>

        <div className="matrix-inputs">
          <MatrixEditor
            id="matrix-a"
            label="A"
            value={leftDraft}
            onChange={setLeftDraft}
            highlightedRow={activeStep?.row}
          />
          <span className="multiply-sign" aria-label={t('multiply')}>×</span>
          <MatrixEditor
            id="matrix-b"
            label="B"
            value={rightDraft}
            onChange={setRightDraft}
            highlightedColumn={activeStep?.column}
          />
        </div>

        <p className="rule-note"><strong>{t('ruleTitle')}</strong> {t('ruleBody')}</p>

        {calculation.kind === 'input-error' && (
          <div className="lab-alert" role="alert">
            {t('inputError', {
              matrix: calculation.error.matrixName,
              row: calculation.error.row + 1,
              column: calculation.error.column + 1
            })}
          </div>
        )}
        {calculation.kind === 'math-error' && (
          <div className="lab-alert" role="alert">{issueMessage(calculation.issue, t)}</div>
        )}

        {calculation.kind === 'success' && (
          <div className="lab-output">
            <section className="step-animator" aria-labelledby="animator-title">
              <div className="step-animator-header">
                <div>
                  <p className="section-index">STEP ANIMATOR</p>
                  <h3 id="animator-title" className="step-animator-title">{t('stepAnimatorTitle')}</h3>
                </div>
                <span className="step-badge">
                  {t('stepCounter', {current: currentStepIndex + 1, total: totalSteps})}
                </span>
              </div>
              <div className="animator-controls" role="toolbar" aria-label={t('animatorAria')}>
                <button
                  type="button"
                  className="animator-btn"
                  onClick={handlePrevious}
                  disabled={currentStepIndex <= 0}
                  aria-label={t('stepPrevious')}
                >
                  ← {t('stepPrevious')}
                </button>
                <button
                  type="button"
                  className="animator-btn btn-play"
                  onClick={handlePlay}
                  disabled={isPlaying || isReducedMotion}
                  aria-label={t('stepPlay')}
                >
                  ▶ {t('stepPlay')}
                </button>
                <button
                  type="button"
                  className="animator-btn"
                  onClick={handlePause}
                  disabled={!isPlaying}
                  aria-label={t('stepPause')}
                >
                  ⏸ {t('stepPause')}
                </button>
                <button
                  type="button"
                  className="animator-btn"
                  onClick={handleNext}
                  disabled={currentStepIndex >= totalSteps - 1}
                  aria-label={t('stepNext')}
                >
                  {t('stepNext')} →
                </button>
                <button
                  type="button"
                  className="animator-btn"
                  onClick={handleResetStep}
                  aria-label={t('stepReset')}
                >
                  ↺ {t('stepReset')}
                </button>
              </div>
              {isReducedMotion && (
                <p className="reduced-motion-notice" role="note">
                  {t('reducedMotionNotice')}
                </p>
              )}
              {activeStep && (
                <div className="animator-formula" role="status" aria-live="polite">
                  <span>{t('activeStepFormula', {row: activeStep.row + 1, column: activeStep.column + 1})} = </span>
                  {activeStep.terms.map((term, index) => (
                    <span key={term.innerIndex}>
                      {index > 0 ? ' + ' : ''}{formatNumber(term.left, locale)}×{formatNumber(term.right, locale)}
                    </span>
                  ))}
                  <strong> = {formatNumber(activeStep.sum, locale)}</strong>
                </div>
              )}
            </section>

            <section className="result-panel" aria-labelledby="result-title">
              <p className="section-index">C = A × B</p>
              <h2 id="result-title">{t('resultTitle')}</h2>
              <ResultMatrix
                matrix={calculation.result.result}
                locale={locale}
                label={t('resultCaption')}
                activeRow={activeStep?.row}
                activeColumn={activeStep?.column}
                onSelectCell={handleSelectCell}
              />
              <p>{t('resultDimensions', {
                rows: calculation.result.result.length,
                columns: calculation.result.result[0]?.length ?? 0
              })}</p>
            </section>
            <section className="steps-panel" aria-labelledby="steps-title">
              <h2 id="steps-title">{t('stepsTitle')}</h2>
              <ol>
                {calculation.result.steps.map((step, index) => {
                  const isStepActive = index === currentStepIndex;
                  return (
                    <li key={`${step.row}-${step.column}`}>
                      <button
                        type="button"
                        className={`step-item-button ${isStepActive ? 'step-active' : ''}`}
                        aria-current={isStepActive ? 'step' : undefined}
                        onClick={() => {
                          setIsPlaying(false);
                          setActiveStepIndex(index);
                        }}
                      >
                        <span>
                          {isStepActive ? '▶ ' : ''}
                          <span>C<sub>{step.row + 1}{step.column + 1}</sub> = </span>
                          {step.terms.map((term, tIdx) => (
                            <span key={term.innerIndex}>
                              {tIdx > 0 ? ' + ' : ''}{formatNumber(term.left, locale)}×{formatNumber(term.right, locale)}
                            </span>
                          ))}
                        </span>
                        <strong> = {formatNumber(step.sum, locale)}</strong>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </section>
            <section className="visual-panel" aria-labelledby="visual-panel-title">
              <h2 id="visual-panel-title">{t('visualPanelTitle')}</h2>
              <TransformationPlot result={calculation.result} />
            </section>
          </div>
        )}

        <CodeTabs locale={locale} />
      </section>

      <aside className="stateless-note">
        <strong>{t('privacyTitle')}</strong>
        <p>{t('privacyBody')}</p>
      </aside>

      <TopicFooter locale={locale} />
    </main>
  );
}
