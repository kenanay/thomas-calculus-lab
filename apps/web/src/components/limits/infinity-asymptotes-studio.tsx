'use client';

import type {
  InfinityAsymptoteEvaluation,
  InfinityAsymptoteModelId,
  VerticalAsymptoteEvaluation
} from '@calculus/math-core';
import {INFINITY_ASYMPTOTE_CATALOG} from '@calculus/math-core';

type InfinityAsymptotesStudioProps = Readonly<{
  locale: string;
  selectedModel: InfinityAsymptoteModelId;
  onSelectModel: (model: InfinityAsymptoteModelId) => void;
  magnitude: number;
  onChangeMagnitude: (value: number) => void;
  verticalDistance: number;
  onChangeVerticalDistance: (value: number) => void;
  evaluation: InfinityAsymptoteEvaluation;
  verticalEvaluation: VerticalAsymptoteEvaluation | null;
  onReset: () => void;
}>;

function format(value: number): string {
  return Math.abs(value) >= 100 ? value.toFixed(2) : value.toFixed(5);
}

export function InfinityAsymptotesStudio({
  locale,
  selectedModel,
  onSelectModel,
  magnitude,
  onChangeMagnitude,
  verticalDistance,
  onChangeVerticalDistance,
  evaluation,
  verticalEvaluation,
  onReset
}: InfinityAsymptotesStudioProps) {
  const isTr = locale === 'tr';
  const endLabel = evaluation.endAsymptote.kind === 'horizontal'
    ? `y = ${evaluation.endAsymptote.value}`
    : `y = ${evaluation.endAsymptote.slope}x + ${evaluation.endAsymptote.intercept}`;

  return (
    <div className="limit-studio-panel">
      <div className="studio-card">
        <label className="card-label">
          {isTr ? '1. Rasyonel model seçin' : '1. Select a rational model'}
        </label>
        <div className="model-selector-grid" role="group" aria-label={isTr ? 'Asimptot modelleri' : 'Asymptote models'}>
          {(Object.keys(INFINITY_ASYMPTOTE_CATALOG) as InfinityAsymptoteModelId[]).map((id) => {
            const model = INFINITY_ASYMPTOTE_CATALOG[id];
            return (
              <button
                id={`btn-infinity-model-${id}`}
                key={id}
                type="button"
                className={`model-pill-btn ${id === selectedModel ? 'active' : ''}`}
                onClick={() => onSelectModel(id)}
              >
                <span className="pill-title">{isTr ? model.nameTr : model.nameEn}</span>
                <span className="pill-formula">{model.formulaLatex}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="studio-card">
        <div style={{display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center'}}>
          <label className="card-label" htmlFor="infinity-magnitude-slider">
            {isTr ? '2. Uzaklık büyüklüğü M = |x|' : '2. Distance magnitude M = |x|'}
          </label>
          <button id="btn-infinity-reset" type="button" className="action-btn-secondary" onClick={onReset}>
            {isTr ? 'Sıfırla' : 'Reset'}
          </button>
        </div>
        <input
          id="infinity-magnitude-slider"
          type="range"
          min={4}
          max={100}
          step={1}
          value={magnitude}
          onChange={(event) => onChangeMagnitude(Number(event.target.value))}
          className="styled-slider"
        />
        <label htmlFor="infinity-magnitude-number" style={{display: 'block', marginTop: 8}}>
          {isTr ? 'Sayısal M alternatifi' : 'Numeric M alternative'}
        </label>
        <input
          id="infinity-magnitude-number"
          type="number"
          min={4}
          max={100}
          step={1}
          value={magnitude}
          onChange={(event) => onChangeMagnitude(Math.max(4, Math.min(100, Number(event.target.value) || 4)))}
          style={{width: '100%'}}
        />

        {verticalEvaluation !== null && (
          <>
            <label htmlFor="vertical-distance-slider" style={{display: 'block', marginTop: 16}}>
              {isTr ? 'Dikey asimptota uzaklık h' : 'Distance h to vertical asymptote'}: {verticalDistance.toFixed(2)}
            </label>
            <input
              id="vertical-distance-slider"
              type="range"
              min={0.05}
              max={1}
              step={0.05}
              value={verticalDistance}
              onChange={(event) => onChangeVerticalDistance(Number(event.target.value))}
              className="styled-slider"
            />
          </>
        )}
      </div>

      <div className="studio-card result-summary-card" id="infinity-result-card">
        <h3 className="card-label">{isTr ? 'Son davranış tablosu' : 'End behavior table'}</h3>
        <p id="end-asymptote-badge" className="theorem-explanation-badge">
          {isTr ? 'Asimptot' : 'Asymptote'}: <strong>{endLabel}</strong>
        </p>
        <div style={{overflowX: 'auto'}}>
          <table className="compact-table">
            <thead>
              <tr>
                <th>x</th>
                <th>f(x)</th>
                <th>{isTr ? 'Asimptot değeri' : 'Asymptote value'}</th>
                <th>{isTr ? 'Mutlak hata' : 'Absolute error'}</th>
              </tr>
            </thead>
            <tbody>
              {[evaluation.negative, evaluation.positive].map((sample) => (
                <tr key={sample.x}>
                  <td>{sample.x}</td>
                  <td>{format(sample.functionValue)}</td>
                  <td>{format(sample.asymptoteValue)}</td>
                  <td>{format(sample.absoluteError)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {verticalEvaluation !== null && (
          <p id="vertical-asymptote-badge" className="visual-note">
            x={verticalEvaluation.asymptoteX}: {isTr ? 'soldan' : 'from left'} f({format(verticalEvaluation.leftX)})={format(verticalEvaluation.leftValue)} → −∞;{' '}
            {isTr ? 'sağdan' : 'from right'} f({format(verticalEvaluation.rightX)})={format(verticalEvaluation.rightValue)} → +∞.
          </p>
        )}
      </div>
    </div>
  );
}
