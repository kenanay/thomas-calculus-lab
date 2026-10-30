'use client';

import type {FunctionId, TransformParams} from '@calculus/math-core';

type TransformationStudioProps = Readonly<{
  baseFnId: FunctionId;
  params: TransformParams;
  onChangeParams: (newParams: TransformParams) => void;
  onChangeBaseFn?: (fn: FunctionId) => void;
  locale: string;
}>;

export function TransformationStudio({
  baseFnId,
  params,
  onChangeParams,
  onChangeBaseFn,
  locale
}: TransformationStudioProps) {
  const isTr = locale === 'tr';
  const {a, b, h, k} = params;

  function update(partial: Partial<TransformParams>) {
    onChangeParams({...params, ...partial});
  }

  function formatFormula(): string {
    // Format y = a * f(b(x - h)) + k
    const aStr = a === 1 ? '' : a === -1 ? '-' : `${a} · `;
    const hStr = h === 0 ? 'x' : h > 0 ? `(x - ${h})` : `(x + ${Math.abs(h)})`;
    const bStr = b === 1 ? hStr : `${b}${hStr}`;
    const kStr = k === 0 ? '' : k > 0 ? ` + ${k}` : ` - ${Math.abs(k)}`;

    if (baseFnId === 'square') {
      return `y = ${aStr}${bStr}²${kStr}`;
    } else if (baseFnId === 'square-root') {
      return `y = ${aStr}√[${bStr}]${kStr}`;
    }
    return `y = ${aStr}f(${bStr})${kStr}`;
  }

  return (
    <div className="transform-studio-panel" role="region" aria-label={isTr ? 'Dönüşüm Kontrolleri' : 'Transformation Controls'}>
      <div className="studio-header">
        <h2 className="studio-title">
          {isTr ? '📐 Grafik Kaydırma ve Ölçekleme Stüdyosu' : '📐 Shifting & Scaling Studio'}
        </h2>
        {onChangeBaseFn && (
          <div className="base-fn-toggle-row" role="group" aria-label={isTr ? 'Baz fonksiyon' : 'Base function'}>
            <button
              type="button"
              className={`studio-preset-btn ${baseFnId === 'square' ? 'active' : ''}`}
              onClick={() => onChangeBaseFn('square')}
            >
              f(x) = x²
            </button>
            <button
              type="button"
              className={`studio-preset-btn ${baseFnId === 'square-root' ? 'active' : ''}`}
              onClick={() => onChangeBaseFn('square-root')}
            >
              f(x) = √x
            </button>
          </div>
        )}
        <div className="studio-formula-badge" aria-live="polite">
          {formatFormula()}
        </div>
      </div>

      <div className="controls-grid">
        {/* Horizontal Shift (h) */}
        <div className="control-group">
          <div className="control-label-row">
            <label htmlFor="param-h">
              <strong>h</strong> ({isTr ? 'Yatay Kaydırma' : 'Horizontal Shift'}):
            </label>
            <span className="control-value">{h > 0 ? `+${h}` : h}</span>
          </div>
          <input
            id="param-h"
            type="range"
            min="-4"
            max="4"
            step="0.5"
            value={h}
            onChange={(e) => update({h: parseFloat(e.target.value)})}
            className="transform-slider"
          />
          <span className="control-hint">
            {h > 0
              ? (isTr ? `Sağa ${h} birim kaydı` : `Shifted right by ${h}`)
              : h < 0
                ? (isTr ? `Sola ${Math.abs(h)} birim kaydı` : `Shifted left by ${Math.abs(h)}`)
                : (isTr ? 'Merkezde' : 'At origin')}
          </span>
        </div>

        {/* Vertical Shift (k) */}
        <div className="control-group">
          <div className="control-label-row">
            <label htmlFor="param-k">
              <strong>k</strong> ({isTr ? 'Düşey Kaydırma' : 'Vertical Shift'}):
            </label>
            <span className="control-value">{k > 0 ? `+${k}` : k}</span>
          </div>
          <input
            id="param-k"
            type="range"
            min="-4"
            max="4"
            step="0.5"
            value={k}
            onChange={(e) => update({k: parseFloat(e.target.value)})}
            className="transform-slider"
          />
          <span className="control-hint">
            {k > 0
              ? (isTr ? `Yukarı ${k} birim yükseldi` : `Shifted up by ${k}`)
              : k < 0
                ? (isTr ? `Aşağı ${Math.abs(k)} birim indi` : `Shifted down by ${Math.abs(k)}`)
                : (isTr ? 'Merkezde' : 'At origin')}
          </span>
        </div>

        {/* Vertical Scale / Reflection (a) */}
        <div className="control-group">
          <div className="control-label-row">
            <label htmlFor="param-a">
              <strong>a</strong> ({isTr ? 'Düşey Ölçek / Yansıma' : 'Vertical Stretch / Reflection'}):
            </label>
            <span className="control-value">{a}</span>
          </div>
          <input
            id="param-a"
            type="range"
            min="-3"
            max="3"
            step="0.5"
            value={a}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              update({a: val === 0 ? 0.5 : val});
            }}
            className="transform-slider"
          />
          <span className="control-hint">
            {a < 0
              ? (isTr ? 'x-eksenine göre ters çevrildi' : 'Reflected across x-axis')
              : Math.abs(a) > 1
                ? (isTr ? `${a}× düşey esnetildi` : `Stretched vertically ${a}×`)
                : (isTr ? 'Standart ölçek' : 'Standard scale')}
          </span>
        </div>

        {/* Horizontal Scale / Reflection (b) */}
        <div className="control-group">
          <div className="control-label-row">
            <label htmlFor="param-b">
              <strong>b</strong> ({isTr ? 'Yatay Ölçek / Sıkıştırma' : 'Horizontal Stretch / Compression'}):
            </label>
            <span className="control-value">{b}</span>
          </div>
          <input
            id="param-b"
            type="range"
            min="-2"
            max="2"
            step="0.5"
            value={b}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              update({b: val === 0 ? 1 : val});
            }}
            className="transform-slider"
          />
          <span className="control-hint">
            {b < 0
              ? (isTr ? 'y-eksenine göre yansıtıldı' : 'Reflected across y-axis')
              : Math.abs(b) > 1
                ? (isTr ? 'Yatay sıkıştırıldı' : 'Compressed horizontally')
                : (isTr ? 'Standart ölçek' : 'Standard scale')}
          </span>
        </div>
      </div>

      <div className="preset-row">
        <span className="preset-title">{isTr ? 'Hızlı Dönüşümler:' : 'Quick Presets:'}</span>
        <button
          type="button"
          className="studio-preset-btn"
          onClick={() => onChangeParams({a: 1, b: 1, h: 2, k: 0})}
        >
          {isTr ? 'Sağa Kaydır (h=2)' : 'Shift Right (h=2)'}
        </button>
        <button
          type="button"
          className="studio-preset-btn"
          onClick={() => onChangeParams({a: 1, b: 1, h: 0, k: 3})}
        >
          {isTr ? 'Yukarı Kaldır (k=3)' : 'Shift Up (k=3)'}
        </button>
        <button
          type="button"
          className="studio-preset-btn"
          onClick={() => onChangeParams({a: -1, b: 1, h: 0, k: 0})}
        >
          {isTr ? 'Ters Çevir (a=-1)' : 'Reflect x-axis (a=-1)'}
        </button>
        <button
          type="button"
          className="studio-preset-btn reset-btn"
          onClick={() => onChangeParams({a: 1, b: 1, h: 0, k: 0})}
        >
          {isTr ? '↺ Sıfırla' : '↺ Reset'}
        </button>
      </div>
    </div>
  );
}
