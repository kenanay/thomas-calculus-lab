'use client';

import {useState} from 'react';
import type {EvaluationOutput, RelationId} from '@calculus/math-core';
import {FUNCTION_CATALOG} from '@calculus/math-core';

type FunctionMachineProps = Readonly<{
  relationId: RelationId;
  inputX: number;
  evaluation: EvaluationOutput;
  onChangeX: (newX: number) => void;
  locale: string;
}>;

export function FunctionMachine({
  relationId,
  inputX,
  evaluation,
  onChangeX,
  locale
}: FunctionMachineProps) {
  const isTr = locale === 'tr';
  const meta = FUNCTION_CATALOG[relationId];
  const [textValue, setTextValue] = useState<string>(inputX.toString());

  function handleSliderChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = parseFloat(e.target.value);
    if (!Number.isNaN(val)) {
      onChangeX(val);
      setTextValue(val.toString());
    }
  }

  function handleTextInput(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value;
    setTextValue(raw);
    const normalized = raw.replace(',', '.').trim();
    const val = parseFloat(normalized);
    if (!Number.isNaN(val) && val >= -7 && val <= 7) {
      onChangeX(val);
    }
  }

  // Quick test inputs
  const presetInputs = [-3, -2, 0, 1.5, 2, 3];

  return (
    <div className="function-machine-panel" role="region" aria-label={isTr ? 'Fonksiyon Makinesi' : 'The Function Machine'}>
      <div className="machine-header">
        <h2 className="machine-title">
          {isTr ? '⚙️ Fonksiyon Makinesi (The Function Machine)' : '⚙️ The Function Machine'}
        </h2>
        <p className="machine-subtitle">
          {isTr
            ? 'Bir fonksiyon; tanım kümesindeki her bir x girdisine, tam olarak bir y çıktısı atayan matematiksel bir kuraldır.'
            : 'A function is a rule that assigns a single unique output y to each input x in its domain.'}
        </p>
      </div>

      {/* 3-Stage Pipeline: Input -> Processing Core -> Output */}
      <div className="machine-pipeline">
        {/* Stage 1: Input Hopper */}
        <div className="pipeline-stage input-stage">
          <div className="stage-label">{isTr ? '1. Girdi (x ∈ D)' : '1. Input (x ∈ D)'}</div>
          <div className="input-box">
            <label htmlFor="fn-input-x" className="sr-only">
              {isTr ? 'x Girdisi' : 'Input x'}
            </label>
            <div className="input-with-controls">
              <span className="input-prefix">x =</span>
              <input
                id="fn-input-x"
                type="text"
                className="fn-number-input"
                value={textValue}
                onChange={handleTextInput}
                aria-describedby="fn-domain-status"
              />
            </div>
            <input
              type="range"
              min="-6"
              max="6"
              step="0.1"
              value={inputX}
              onChange={handleSliderChange}
              className="fn-slider"
              aria-label={isTr ? 'x Sürgüsü' : 'x Slider'}
            />
            <div className="preset-buttons" role="group" aria-label={isTr ? 'Örnek x değerleri' : 'Sample x values'}>
              {presetInputs.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={`preset-btn ${Math.abs(inputX - preset) < 0.05 ? 'active' : ''}`}
                  onClick={() => {
                    onChangeX(preset);
                    setTextValue(preset.toString());
                  }}
                >
                  {isTr ? preset.toString().replace('.', ',') : preset}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stage 2: Processing Core */}
        <div className="pipeline-stage core-stage">
          <div className="stage-label">{isTr ? '2. İşlem / Kural (f)' : '2. Rule / Machine (f)'}</div>
          <div className="core-box">
            <div className="gear-icon" aria-hidden="true">
              ⚙️
            </div>
            <div className="core-formula">{meta.formulaLatex}</div>
            <div
              id="fn-domain-status"
              className={`domain-indicator ${evaluation.isInsideDomain ? 'domain-valid' : 'domain-invalid'}`}
            >
              {evaluation.isInsideDomain
                ? (isTr ? '✓ Girdi Tanım Kümesinde' : '✓ Input Inside Domain')
                : (isTr ? '✗ Tanım Kümesi Dışı (Gerçel Çıktı Yok)' : '✗ Outside Domain (No Real Output)')}
            </div>
            <div className="domain-range-spec">
              <div>
                <strong>{isTr ? 'Tanım D:' : 'Domain D:'}</strong> {meta.domainDescription[isTr ? 'tr' : 'en']}
              </div>
              <div>
                <strong>{isTr ? 'Görüntü R:' : 'Range R:'}</strong> {meta.rangeDescription[isTr ? 'tr' : 'en']}
              </div>
            </div>
          </div>
        </div>

        {/* Stage 3: Output Receiver */}
        <div className="pipeline-stage output-stage">
          <div className="stage-label">{isTr ? '3. Çıktı (y = f(x))' : '3. Output (y = f(x))'}</div>
          <div className="output-box">
            {!evaluation.isInsideDomain ? (
              <div className="output-empty">
                <span className="output-symbol">∅</span>
                <span className="output-msg">
                  {isTr ? 'Tanımsız / Çıktı Yok' : 'Undefined / No Output'}
                </span>
              </div>
            ) : evaluation.outputsY.length === 1 ? (
              <div className="output-single">
                <span className="output-symbol">y =</span>
                <span className="output-val" aria-live="polite">
                  {isTr
                    ? evaluation.outputsY[0]!.toFixed(3).replace('.', ',')
                    : evaluation.outputsY[0]!.toFixed(3)}
                </span>
                <span className="output-tag tag-success">
                  {isTr ? 'Tekil Çıktı (Fonksiyon Kuralı Sağlandı)' : 'Single Output (Function Invariant Met)'}
                </span>
              </div>
            ) : (
              <div className="output-multiple">
                <div className="output-row">
                  <span>y₁ = {evaluation.outputsY[0]!.toFixed(3)}</span>
                </div>
                <div className="output-row">
                  <span>y₂ = {evaluation.outputsY[1]!.toFixed(3)}</span>
                </div>
                <span className="output-tag tag-error">
                  {isTr ? 'İki Çıktı! (Fonksiyon Değildir)' : 'Two Outputs! (Not a Function)'}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
