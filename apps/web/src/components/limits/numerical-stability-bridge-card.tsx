'use client';

import React, {useState} from 'react';
import {compareNumericalStability} from '@calculus/math-core';

type NumericalStabilityBridgeCardProps = Readonly<{
  locale: string;
}>;

const PRESET_X_VALUES: readonly number[] = [0.1, 0.01, 1e-4, 1e-6, 1e-7, 1e-8];

export function NumericalStabilityBridgeCard({locale}: NumericalStabilityBridgeCardProps) {
  const isTr = locale === 'tr';
  const [selectedX, setSelectedX] = useState<number>(1e-7);

  const comparison = compareNumericalStability(selectedX);

  return (
    <div
      className="viewing-studio-panel"
      style={{
        border: '1px solid #0284c7',
        background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.95) 0%, rgba(8, 14, 26, 0.95) 100%)'
      }}
    >
      <div className="panel-header">
        <h2 className="panel-title" style={{color: '#38bdf8'}}>
          {isTr
            ? '🤖 AI ve Sayısal Hesaplama Köprüsü: Kayan Nokta Tuzağı (Thomas s. 69)'
            : '🤖 AI & Scientific Computing Bridge: Floating-Point Cancellation Trap (Thomas p. 69)'}
        </h2>
        <span
          id="stability-status-badge"
          className="sample-badge"
          style={{
            borderColor: comparison.hasSufferedCancellation ? '#ef4444' : '#10b981',
            color: comparison.hasSufferedCancellation ? '#f87171' : '#34d399',
            background: comparison.hasSufferedCancellation
              ? 'rgba(239, 68, 68, 0.15)'
              : 'rgba(16, 185, 129, 0.15)'
          }}
        >
          {comparison.hasSufferedCancellation
            ? isTr
              ? '⚠️ Katastrofik İptal Gerçekleşti (%100 Hata)'
              : '⚠️ Catastrophic Cancellation (100% Error)'
            : isTr
              ? '✅ Sayısal Olarak Kararlı'
              : '✅ Numerically Stable'}
        </span>
      </div>

      <p style={{fontSize: '13px', color: '#94a3b8', lineHeight: '1.5', margin: '4px 0 12px 0'}}>
        {isTr
          ? 'Thomas Calculus 13e Sayfa 69’da incelenen klasik hesap makinesi tuzağı: f(x) = (√(x² + 100) - 10) / x² fonksiyonunda x → 0 limitinin cebirsel değeri tam 1/20 = 0.05’tir. Ancak modern bilgisayarların IEEE 754 64-bit float mimarisinde x küçüldükçe √(x²+100) mantisi 10.0’a yuvarlanır, çıkarma sonucu sıfırlanır ve naive formül tamamen çöker!'
          : 'Classic computational trap from Thomas Calculus 13e, p. 69: The algebraic limit of f(x) = (√(x² + 100) - 10) / x² as x → 0 is exactly 1/20 = 0.05. In IEEE 754 64-bit floating point hardware, as x shrinks, √(x²+100) rounds to 10.0, the subtraction vanishes to 0.0, and the naive formula collapses!'}
      </p>

      {/* Preset Buttons for X */}
      <div style={{marginBottom: '16px'}}>
        <label htmlFor="select-x-preset" className="control-label" style={{display: 'block', marginBottom: '8px'}}>
          {isTr ? 'x Değeri Seçin (Sıfıra Yaklaşım Derecesi):' : 'Select x Value (Degree of Approach to Zero):'}
        </label>
        <div id="select-x-preset" className="quick-btn-group" role="group" aria-label={isTr ? 'x presetleri' : 'x presets'}>
          {PRESET_X_VALUES.map((val) => {
            const isSelected = selectedX === val;
            const label = val >= 0.001 ? val.toString() : val.toExponential(0);
            return (
              <button
                key={val}
                id={`btn-x-${val.toString().replace('.', '_')}`}
                type="button"
                className={`quick-step-btn ${isSelected ? 'active' : ''}`}
                onClick={() => setSelectedX(val)}
                aria-pressed={isSelected}
              >
                {`x = ${label}`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Comparison Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '12px',
          marginBottom: '16px'
        }}
      >
        {/* Naive formula box */}
        <div
          style={{
            padding: '12px',
            borderRadius: '6px',
            background: comparison.hasSufferedCancellation
              ? 'rgba(239, 68, 68, 0.1)'
              : 'rgba(30, 41, 59, 0.5)',
            border: `1px solid ${comparison.hasSufferedCancellation ? '#ef4444' : '#334155'}`
          }}
        >
          <div style={{fontSize: '11px', textTransform: 'uppercase', color: '#f87171', fontWeight: 'bold', marginBottom: '4px'}}>
            {isTr ? '❌ Naive Float Hesabı (Hileli/Çöken)' : '❌ Naive Float Formula (Unstable)'}
          </div>
          <div style={{fontFamily: 'monospace', fontSize: '13px', color: '#cbd5e1', marginBottom: '8px'}}>
            f(x) = (√(x² + 100) - 10) / x²
          </div>
          <div style={{fontSize: '20px', fontFamily: 'monospace', fontWeight: 'bold', color: comparison.naiveValue === 0 ? '#ef4444' : '#e2e8f0'}}>
            {comparison.naiveValue.toFixed(8)}
          </div>
          <div style={{fontSize: '11px', color: '#94a3b8', marginTop: '4px'}}>
            {isTr ? 'Mutlak Hata:' : 'Absolute Error:'} {comparison.naiveError.toExponential(4)}
          </div>
        </div>

        {/* Stabilized conjugate box */}
        <div
          style={{
            padding: '12px',
            borderRadius: '6px',
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid #10b981'
          }}
        >
          <div style={{fontSize: '11px', textTransform: 'uppercase', color: '#34d399', fontWeight: 'bold', marginBottom: '4px'}}>
            {isTr ? '✅ Eşlenik ile Rasyonelleştirilmiş (Stabil)' : '✅ Rationalized with Conjugate (Stable)'}
          </div>
          <div style={{fontFamily: 'monospace', fontSize: '13px', color: '#cbd5e1', marginBottom: '8px'}}>
            f_stable(x) = 1 / (√(x² + 100) + 10)
          </div>
          <div style={{fontSize: '20px', fontFamily: 'monospace', fontWeight: 'bold', color: '#34d399'}}>
            {comparison.stabilizedValue.toFixed(8)}
          </div>
          <div style={{fontSize: '11px', color: '#94a3b8', marginTop: '4px'}}>
            {isTr ? 'Mutlak Hata:' : 'Absolute Error:'} {comparison.stabilizedError.toExponential(4)}
          </div>
        </div>
      </div>

      {/* Explanation Banner */}
      <div
        className="callout-box"
        style={{
          margin: '0',
          borderColor: comparison.hasSufferedCancellation ? '#ef4444' : '#0284c7'
        }}
      >
        <div style={{fontSize: '12px', lineHeight: '1.5', color: '#cbd5e1'}}>
          <strong style={{color: comparison.hasSufferedCancellation ? '#f87171' : '#38bdf8'}}>
            {isTr ? 'Matematiksel Teşhis: ' : 'Mathematical Diagnosis: '}
          </strong>
          {isTr ? comparison.explanationTr : comparison.explanationEn}
        </div>
        <div style={{fontSize: '11px', color: '#94a3b8', marginTop: '6px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '6px'}}>
          <strong>{isTr ? 'Derin Öğrenme / AI Bağlantısı: ' : 'Deep Learning / AI Connection: '}</strong>
          {isTr
            ? 'Yapay zekada Softmax ve Cross-Entropy kayıp fonksiyonlarında karşılaşılan "Log-Sum-Exp" hilesi de tam olarak bu limit prensibine dayanır: cebirsel olarak denk ama kayan nokta donanımında taşma/sıfırlanma (underflow/overflow) yapmayan eşlenik formlar kullanılır.'
            : 'The classic "Log-Sum-Exp" trick in AI Softmax and Cross-Entropy loss computation is founded on this exact limit principle: replacing mathematically identical naive expressions with algebraically rewritten, numerically stable representations.'}
        </div>
      </div>
    </div>
  );
}
