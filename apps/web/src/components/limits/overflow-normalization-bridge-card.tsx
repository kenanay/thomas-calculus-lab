'use client';

import {useMemo, useState} from 'react';
import {evaluateStableNormalization} from '@calculus/math-core';

type OverflowNormalizationBridgeCardProps = Readonly<{locale: string}>;

export function OverflowNormalizationBridgeCard({locale}: OverflowNormalizationBridgeCardProps) {
  const isTr = locale === 'tr';
  const [baseLogit, setBaseLogit] = useState(1000);
  const result = useMemo(
    () => evaluateStableNormalization([baseLogit, baseLogit - 1, baseLogit - 2]),
    [baseLogit]
  );

  return (
    <section className="lesson-panel" aria-labelledby="overflow-bridge-heading">
      <div className="panel-header">
        <div>
          <span className="source-tag bridge-tag">{isTr ? 'KÖPRÜ · AI / NUMERICAL STABILITY' : 'BRIDGE · AI / NUMERICAL STABILITY'}</span>
          <h2 id="overflow-bridge-heading" className="panel-title">
            {isTr ? 'Sonsuz Büyüme Bilgisayarda Overflow’a Dönüştüğünde' : 'When Unbounded Growth Becomes Computer Overflow'}
          </h2>
        </div>
      </div>
      <p>
        {isTr
          ? 'Softmax içindeki exp(z), matematiksel olarak sonlu bir z için sonludur; fakat IEEE-754 sayıları exp(1000) değerini taşıyamaz. Tüm logitlerden en büyüğünü çıkarmak olasılık oranlarını değiştirmez ve üstel girdileri sıfırın altına taşır.'
          : 'Inside Softmax, exp(z) is mathematically finite for finite z, but IEEE-754 cannot represent exp(1000). Subtracting the largest logit preserves probability ratios while moving every exponential input to zero or below.'}
      </p>
      <div role="group" aria-label={isTr ? 'Logit ölçeği' : 'Logit scale'} style={{display: 'flex', gap: 8, flexWrap: 'wrap'}}>
        {[10, 1000].map((value) => (
          <button
            id={`btn-logit-${value}`}
            key={value}
            type="button"
            className={`quick-step-btn ${baseLogit === value ? 'active' : ''}`}
            onClick={() => setBaseLogit(value)}
          >
            [{value}, {value - 1}, {value - 2}]
          </button>
        ))}
      </div>
      <p id="normalization-status-badge" className="theorem-explanation-badge">
        {result.naiveCalculationIsFinite
          ? (isTr ? 'Doğrudan exp hesabı bu ölçekte sonlu.' : 'Direct exponential calculation is finite at this scale.')
          : (isTr ? 'Doğrudan exp hesabı taştı; max-shift sonucu sonlu.' : 'Direct exponential calculation overflowed; max-shift remains finite.')}
      </p>
      <div style={{overflowX: 'auto'}}>
        <table className="compact-table">
          <thead><tr><th>z</th><th>z − max(z)</th><th>Softmax(z)</th></tr></thead>
          <tbody>
            {result.logits.map((logit, index) => (
              <tr key={logit}>
                <td>{logit}</td>
                <td>{result.shiftedLogits[index]}</td>
                <td>{result.probabilities[index]!.toFixed(8)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="visual-note">Σpᵢ = {result.probabilitySum.toFixed(12)}</p>
    </section>
  );
}
