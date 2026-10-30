'use client';

import {useState} from 'react';
import type {CompositionOrder, CompositionStepResult, FunctionId} from '@calculus/math-core';

type CompositionPipelineProps = Readonly<{
  fId: FunctionId;
  gId: FunctionId;
  order: CompositionOrder;
  inputX: number;
  result: CompositionStepResult;
  onToggleOrder: () => void;
  onChangeX: (val: number) => void;
  locale: string;
}>;

export function CompositionPipeline({
  fId,
  gId,
  order,
  inputX,
  result,
  onToggleOrder,
  onChangeX,
  locale
}: CompositionPipelineProps) {
  const isTr = locale === 'tr';
  const [textVal, setTextVal] = useState(inputX.toString());

  const innerName = order === 'f_after_g' ? 'g' : 'f';
  const outerName = order === 'f_after_g' ? 'f' : 'g';
  const innerFn = order === 'f_after_g' ? gId : fId;
  const outerFn = order === 'f_after_g' ? fId : gId;

  function handleInput(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value;
    setTextVal(raw);
    const parsed = parseFloat(raw.replace(',', '.').trim());
    if (!Number.isNaN(parsed) && parsed >= -10 && parsed <= 10) {
      onChangeX(parsed);
    }
  }

  return (
    <div className="composition-pipeline-panel" role="region" aria-label={isTr ? 'Bileşke Boru Hattı' : 'Composition Pipeline'}>
      <div className="pipeline-header">
        <h2 className="pipeline-title">
          {isTr ? '⛓️ İki Aşamalı Fonksiyon Bileşkesi (Function Composition)' : '⛓️ Two-Stage Function Composition'}
        </h2>
        <div className="order-toggle-container">
          <span className="order-badge">
            {order === 'f_after_g' ? '(f ∘ g)(x) = f(g(x))' : '(g ∘ f)(x) = g(f(x))'}
          </span>
          <button
            type="button"
            className="toggle-order-btn"
            onClick={onToggleOrder}
            aria-label={isTr ? 'Sırayı Değiştir' : 'Swap Order'}
          >
            ⇄ {isTr ? 'Sırayı Değiştir' : 'Swap Order'}
          </button>
        </div>
      </div>

      <div className="pipeline-flow">
        {/* Stage 1: Input x */}
        <div className="flow-card">
          <span className="flow-step-num">1</span>
          <div className="flow-content">
            <label htmlFor="comp-input-x" className="flow-label">
              {isTr ? 'Başlangıç Girdisi (x)' : 'Initial Input (x)'}
            </label>
            <div className="input-with-prefix">
              <span className="prefix">x =</span>
              <input
                id="comp-input-x"
                type="text"
                className="comp-number-input"
                value={textVal}
                onChange={handleInput}
              />
            </div>
            <input
              type="range"
              min="-6"
              max="6"
              step="0.5"
              value={inputX}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                onChangeX(val);
                setTextVal(val.toString());
              }}
              className="comp-slider"
            />
          </div>
        </div>

        <div className="flow-arrow" aria-hidden="true">→</div>

        {/* Stage 2: Inner Function */}
        <div className="flow-card stage-inner">
          <span className="flow-step-num">2</span>
          <div className="flow-content">
            <span className="flow-label">
              {isTr ? `İç Fonksiyon: ${innerName}(x)` : `Inner Function: ${innerName}(x)`}
            </span>
            <div className="flow-fn-name">{innerFn}</div>
            <div className="flow-eval-result">
              <span>u =</span>
              <strong>
                {result.intermediateInsideDomain && result.intermediateValue !== null
                  ? result.intermediateValue.toFixed(2)
                  : (isTr ? 'Tanımsız' : 'Undefined')}
              </strong>
            </div>
          </div>
        </div>

        <div className="flow-arrow" aria-hidden="true">→</div>

        {/* Stage 3: Outer Function */}
        <div className="flow-card stage-outer">
          <span className="flow-step-num">3</span>
          <div className="flow-content">
            <span className="flow-label">
              {isTr ? `Dış Fonksiyon: ${outerName}(u)` : `Outer Function: ${outerName}(u)`}
            </span>
            <div className="flow-fn-name">{outerFn}</div>
            <div className="flow-eval-result final-result">
              <span>y =</span>
              <strong className={result.outputInsideDomain ? 'val-success' : 'val-error'}>
                {result.outputInsideDomain && result.outputValue !== null
                  ? result.outputValue.toFixed(2)
                  : (isTr ? 'Tanımsız (Tanım Dışı)' : 'Undefined (Domain Error)')}
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
