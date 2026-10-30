'use client';

import React from 'react';
import type {ContinuityConditionCheck, ContinuityModelId, IvtEvaluation} from '@calculus/math-core';
import {CONTINUITY_CATALOG} from '@calculus/math-core';

type ContinuityStudioProps = Readonly<{
  selectedModel: ContinuityModelId;
  onSelectModel: (id: ContinuityModelId) => void;
  customFc: number | null;
  onChangeCustomFc: (val: number | null) => void;
  targetY: number;
  onChangeTargetY: (y: number) => void;
  conditionCheck: ContinuityConditionCheck;
  ivtEval: IvtEvaluation;
  onReset: () => void;
  locale: string;
}>;

export function ContinuityStudio({
  selectedModel,
  onSelectModel,
  customFc,
  onChangeCustomFc,
  targetY,
  onChangeTargetY,
  conditionCheck,
  ivtEval,
  onReset,
  locale
}: ContinuityStudioProps) {
  const isTr = locale === 'tr';

  return (
    <div className="limit-studio-panel">
      {/* Model Selection Header */}
      <div className="studio-card">
        <label className="card-label">
          {isTr ? '1. Model Fonksiyonu Seçin:' : '1. Select Model Function:'}
        </label>
        <div className="model-selector-grid" role="group" aria-label={isTr ? 'Fonksiyon modelleri' : 'Function models'}>
          {(Object.keys(CONTINUITY_CATALOG) as ContinuityModelId[]).map((key) => {
            const item = CONTINUITY_CATALOG[key];
            const active = key === selectedModel;
            return (
              <button
                key={key}
                id={`btn-model-${key}`}
                type="button"
                className={`model-pill-btn ${active ? 'active' : ''}`}
                onClick={() => onSelectModel(key)}
              >
                <span className="pill-title">{isTr ? item.nameTr : item.nameEn}</span>
                <span className="pill-formula">{item.formulaLatex}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Model-Specific Sub-Controls */}
      <div className="studio-card">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px'}}>
          <label className="card-label" style={{margin: 0}}>
            {isTr ? '2. Etkileşim Parametreleri & Değer Ayarı:' : '2. Interactive Parameters & Tuning:'}
          </label>
          <button
            id="btn-continuity-reset"
            type="button"
            className="action-btn-secondary"
            onClick={onReset}
            title={isTr ? 'Varsayılan değerlere sıfırla' : 'Reset to defaults'}
          >
            {isTr ? 'Sıfırla' : 'Reset'}
          </button>
        </div>

        {/* Removable Hole Tuning */}
        {selectedModel === 'removable-hole' && (
          <div className="hole-tuning-box" style={{background: 'rgba(30, 41, 59, 0.7)', padding: '12px', borderRadius: '8px'}}>
            <div style={{fontSize: '12px', color: '#cbd5e1', marginBottom: '8px'}}>
              {isTr
                ? 'x = 1.0 noktasındaki f(1) değerini belirleyin:'
                : 'Configure f(1) value at x = 1.0:'}
            </div>
            <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
              <button
                id="btn-fc-undefined"
                type="button"
                className={`quick-step-btn ${customFc === null ? 'active' : ''}`}
                style={{borderColor: '#f87171', color: customFc === null ? '#ffffff' : '#f87171'}}
                onClick={() => onChangeCustomFc(null)}
              >
                {isTr ? 'f(1) Tanımsız (Delik)' : 'f(1) Undefined (Hole)'}
              </button>
              <button
                id="btn-fc-detached"
                type="button"
                className={`quick-step-btn ${customFc === 4.0 ? 'active' : ''}`}
                style={{borderColor: '#f472b6', color: customFc === 4.0 ? '#ffffff' : '#f472b6'}}
                onClick={() => onChangeCustomFc(4.0)}
              >
                f(1) = 4.0 ({isTr ? 'Ayrık Nokta' : 'Detached'})
              </button>
              <button
                id="btn-fc-continuous"
                type="button"
                className={`quick-step-btn ${customFc === 2.0 ? 'active' : ''}`}
                style={{borderColor: '#34d399', color: customFc === 2.0 ? '#ffffff' : '#34d399'}}
                onClick={() => onChangeCustomFc(2.0)}
              >
                f(1) = 2.0 ({isTr ? 'Sürekli Yama' : 'Continuous Patch'})
              </button>
            </div>
          </div>
        )}

        {/* IVT Target Y0 Tuning */}
        {selectedModel === 'ivt-polynomial' && (
          <div className="ivt-tuning-box" style={{background: 'rgba(30, 41, 59, 0.7)', padding: '12px', borderRadius: '8px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '6px'}}>
              <span style={{fontSize: '12px', color: '#cbd5e1'}}>
                {isTr ? 'Ara Değer Hedefi (y₀):' : 'Intermediate Value Target (y₀):'}
              </span>
              <span style={{fontSize: '12px', fontWeight: 'bold', color: '#38bdf8'}}>
                y₀ = {targetY.toFixed(2)}
              </span>
            </div>
            <input
              id="ivt-target-y-slider"
              type="range"
              min={-1.0}
              max={5.0}
              step={0.1}
              value={targetY}
              onChange={(e) => onChangeTargetY(Number(e.target.value))}
              className="styled-slider"
              aria-label={isTr ? 'Ara değer hedefi y0' : 'Intermediate value target y0'}
            />
            <div style={{fontSize: '11px', color: '#94a3b8', marginTop: '6px'}}>
              {isTr
                ? `f(1) = -1.0 ile f(2) = 5.0 arasındadır. Teorem 11 gereğince f(c) = ${targetY.toFixed(2)} sağlayan c ∈ [1, 2] kökü mevcuttur.`
                : `Lies between f(1) = -1.0 and f(2) = 5.0. By Theorem 11, there exists c ∈ [1, 2] such that f(c) = ${targetY.toFixed(2)}.`}
            </div>
          </div>
        )}

        {/* Info text for other models */}
        {selectedModel !== 'removable-hole' && selectedModel !== 'ivt-polynomial' && (
          <p style={{fontSize: '12px', color: '#94a3b8', margin: 0}}>
            {isTr
              ? `c = ${conditionCheck.c} noktasında süreklilik 3 koşul testiyle aşağıda analiz edilmektedir.`
              : `Continuity at c = ${conditionCheck.c} is evaluated below against the 3 classic conditions.`}
          </p>
        )}
      </div>

      {/* 3-Condition Continuity Checklist Card */}
      <div className="studio-card result-summary-card" id="continuity-checklist-card">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px'}}>
          <h3 className="summary-title" style={{margin: 0}}>
            {isTr ? '3 Koşullu Süreklilik Testi' : 'The 3-Condition Continuity Test'}
          </h3>
          <span
            id="continuity-status-badge"
            className="sample-badge"
            style={{
              borderColor: conditionCheck.isContinuous ? '#10b981' : '#ef4444',
              color: conditionCheck.isContinuous ? '#34d399' : '#f87171',
              background: conditionCheck.isContinuous
                ? 'rgba(16, 185, 129, 0.15)'
                : 'rgba(239, 68, 68, 0.15)'
            }}
          >
            {conditionCheck.isContinuous
              ? (isTr ? '✅ Sürekli (Continuous)' : '✅ Continuous')
              : (isTr ? `❌ Süreksiz: ${conditionCheck.discontinuityType}` : `❌ Discontinuous: ${conditionCheck.discontinuityType}`)}
          </span>
        </div>

        <p className="summary-subtitle">
          {isTr
            ? `c = ${conditionCheck.c} noktasında Thomas 13e Bölüm 2.5 süreklilik şartları:`
            : `Thomas 13e Section 2.5 continuity conditions evaluated at c = ${conditionCheck.c}:`}
        </p>

        <div className="limit-metrics-grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))'}}>
          {/* Condition 1 */}
          <div
            id="cond-1-box"
            className={`metric-box ${conditionCheck.condition1Defined ? 'left-metric' : 'dne'}`}
            style={{borderColor: conditionCheck.condition1Defined ? '#10b981' : '#ef4444'}}
          >
            <span className="metric-label">{isTr ? '1. f(c) Tanımlı mı?' : '1. Is f(c) defined?'}</span>
            <span className="metric-value">
              {conditionCheck.condition1Defined
                ? (conditionCheck.fcValue !== null ? conditionCheck.fcValue.toFixed(4) : '-')
                : (isTr ? 'Tanımsız' : 'Undefined')}
            </span>
            <span
              id="cond-1-badge"
              className="metric-status"
              style={{color: conditionCheck.condition1Defined ? '#34d399' : '#f87171'}}
            >
              {conditionCheck.condition1Defined
                ? (isTr ? '✓ Koşul Sağlandı' : '✓ Satisfied')
                : (isTr ? '✗ Tanım Dışı' : '✗ Failed')}
            </span>
          </div>

          {/* Condition 2 */}
          <div
            id="cond-2-box"
            className={`metric-box ${conditionCheck.condition2LimitExists ? 'right-metric' : 'dne'}`}
            style={{borderColor: conditionCheck.condition2LimitExists ? '#10b981' : '#ef4444'}}
          >
            <span className="metric-label">{isTr ? '2. lim f(x) Mevcut mu?' : '2. Does lim f(x) exist?'}</span>
            <span className="metric-value">
              {conditionCheck.condition2LimitExists
                ? conditionCheck.limitValue!.toFixed(4)
                : (isTr ? 'YOK (DNE)' : 'DNE')}
            </span>
            <span
              id="cond-2-badge"
              className="metric-status"
              style={{color: conditionCheck.condition2LimitExists ? '#34d399' : '#f87171'}}
            >
              {conditionCheck.condition2LimitExists
                ? (isTr ? '✓ L⁻ = L⁺' : '✓ L⁻ = L⁺')
                : (isTr ? '✗ Limit Yok' : '✗ Failed')}
            </span>
          </div>

          {/* Condition 3 */}
          <div
            id="cond-3-box"
            className={`metric-box ${conditionCheck.condition3LimitEqualsFc ? 'outcome-metric exists' : 'outcome-metric dne'}`}
            style={{borderColor: conditionCheck.condition3LimitEqualsFc ? '#10b981' : '#ef4444'}}
          >
            <span className="metric-label">{isTr ? '3. lim f(x) = f(c) mi?' : '3. Does lim = f(c)?'}</span>
            <span className="metric-value">
              {conditionCheck.condition3LimitEqualsFc
                ? (isTr ? 'Eşit' : 'Equal')
                : (isTr ? 'Eşit Değil' : 'Not Equal')}
            </span>
            <span
              id="cond-3-badge"
              className="metric-status"
              style={{color: conditionCheck.condition3LimitEqualsFc ? '#34d399' : '#f87171'}}
            >
              {conditionCheck.condition3LimitEqualsFc
                ? (isTr ? '✓ L == f(c)' : '✓ L == f(c)')
                : (isTr ? '✗ L != f(c)' : '✗ L != f(c)')}
            </span>
          </div>
        </div>

        {/* Pedagogical Explanation Box */}
        <div className="theorem-explanation-badge" style={{marginTop: '12px'}}>
          {conditionCheck.isContinuous ? (
            <p className="badge-text success" style={{margin: 0}}>
              <strong>{isTr ? 'Fonksiyon Bu Noktada Süreklidir:' : 'Function is Continuous at c:'}</strong>{' '}
              {isTr
                ? `f(${conditionCheck.c}) = ${conditionCheck.fcValue?.toFixed(2)} değeri ile lim f(x) = ${conditionCheck.limitValue?.toFixed(2)} limiti birbirine tam eşittir.`
                : `f(${conditionCheck.c}) = ${conditionCheck.fcValue?.toFixed(2)} strictly equals lim f(x) = ${conditionCheck.limitValue?.toFixed(2)}.`}
            </p>
          ) : (
            <p className="badge-text danger" style={{margin: 0}}>
              <strong>{isTr ? 'Süreksizlik Tespit Edildi:' : 'Discontinuity Detected:'}</strong>{' '}
              {!conditionCheck.condition1Defined
                ? (isTr ? 'Koşul 1 ihlal edildi: f(c) fonksiyonel olarak tanımsızdır.' : 'Condition 1 violated: f(c) is undefined.')
                : !conditionCheck.condition2LimitExists
                  ? (isTr ? `Koşul 2 ihlal edildi: Sol limit (${conditionCheck.leftLimit}) ile sağ limit (${conditionCheck.rightLimit}) farklıdır.` : `Condition 2 violated: left limit (${conditionCheck.leftLimit}) != right limit (${conditionCheck.rightLimit}).`)
                  : (isTr ? `Koşul 3 ihlal edildi: Limit (${conditionCheck.limitValue?.toFixed(2)}) mevcut ancak f(c) = ${conditionCheck.fcValue?.toFixed(2)} değerine eşit değildir.` : `Condition 3 violated: limit (${conditionCheck.limitValue?.toFixed(2)}) != f(c) (${conditionCheck.fcValue?.toFixed(2)}).`)}
            </p>
          )}
        </div>
      </div>

      {/* IVT Bisection Details Card if active */}
      {selectedModel === 'ivt-polynomial' && ivtEval.isApplicable && (
        <div className="studio-card table-card" id="ivt-steps-card">
          <h4 className="card-label">
            {isTr ? '3. Ara Değer Teoremi (IVT) İkiye Bölme (Bisection) Adımları:' : '3. IVT Bisection Convergence Steps:'}
          </h4>
          {ivtEval.cFound !== null && (
            <p className="summary-subtitle" id="ivt-root-summary" style={{marginBottom: '10px', color: '#38bdf8'}}>
              {isTr
                ? `Teorem 11 güvencesiyle yakınsanan kök: c ≈ ${ivtEval.cFound.toFixed(4)}, f(c) ≈ ${ivtEval.fcFound?.toFixed(5)} (${ivtEval.steps.length} adım)`
                : `Root guaranteed by Theorem 11: c ≈ ${ivtEval.cFound.toFixed(4)}, f(c) ≈ ${ivtEval.fcFound?.toFixed(5)} (${ivtEval.steps.length} steps)`}
            </p>
          )}
          <div className="table-responsive-wrapper">
            <table className="numerical-approach-table">
              <thead>
                <tr>
                  <th scope="col">{isTr ? 'Adım' : 'Step'}</th>
                  <th scope="col">{isTr ? 'Sol (a)' : 'Left (a)'}</th>
                  <th scope="col">{isTr ? 'Orta (c)' : 'Mid (c)'}</th>
                  <th scope="col">{isTr ? 'Sağ (b)' : 'Right (b)'}</th>
                  <th scope="col">f(c)</th>
                  <th scope="col">{isTr ? 'Hata |f(c) - y₀|' : 'Error |f(c) - y₀|'}</th>
                </tr>
              </thead>
              <tbody>
                {ivtEval.steps.slice(0, 8).map((step) => {
                  const error = Math.abs(step.fMid - targetY).toFixed(5);
                  return (
                    <tr key={step.step}>
                      <td><strong>#{step.step}</strong></td>
                      <td>{step.left.toFixed(4)}</td>
                      <td style={{color: '#34d399', fontWeight: 'bold'}}>{step.mid.toFixed(4)}</td>
                      <td>{step.right.toFixed(4)}</td>
                      <td>{step.fMid.toFixed(4)}</td>
                      <td>{error}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
