'use client';

import React from 'react';
import type {OneSidedLimitEvaluation, OneSidedModelId} from '@calculus/math-core';
import {ONE_SIDED_CATALOG} from '@calculus/math-core';

type ApproachDirection = 'both' | 'left' | 'right';

type OneSidedStudioProps = Readonly<{
  selectedModel: OneSidedModelId;
  onSelectModel: (id: OneSidedModelId) => void;
  approachDirection: ApproachDirection;
  onChangeDirection: (dir: ApproachDirection) => void;
  currentStep: number;
  onChangeStep: (step: number) => void;
  evaluation: OneSidedLimitEvaluation;
  onReset: () => void;
  locale: string;
}>;

const QUICK_STEPS = [0.1, 0.05, 0.01, 0.005, 0.001];

export function OneSidedStudio({
  selectedModel,
  onSelectModel,
  approachDirection,
  onChangeDirection,
  currentStep,
  onChangeStep,
  evaluation,
  onReset,
  locale
}: OneSidedStudioProps) {
  const isTr = locale === 'tr';

  const formatVal = (v: number | null): string => {
    if (v === null) return isTr ? 'Tanımsız' : 'Undefined';
    return v.toFixed(4);
  };

  return (
    <div className="limit-studio-panel">
      {/* Model Selection Header */}
      <div className="studio-card">
        <label className="card-label" htmlFor="model-select">
          {isTr ? '1. Model Fonksiyonu Seçin:' : '1. Select Model Function:'}
        </label>
        <div className="model-selector-grid" role="group" aria-label={isTr ? 'Fonksiyon modelleri' : 'Function models'}>
          {(Object.keys(ONE_SIDED_CATALOG) as OneSidedModelId[]).map((key) => {
            const item = ONE_SIDED_CATALOG[key];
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

      {/* Approach Direction & Step Controls */}
      <div className="studio-card">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px'}}>
          <label className="card-label" style={{margin: 0}}>
            {isTr ? '2. Yaklaşım Yönü ve Adım Büyüklüğü (h):' : '2. Approach Direction & Step Size (h):'}
          </label>
          <button
            id="btn-one-sided-reset"
            type="button"
            className="action-btn-secondary"
            onClick={onReset}
            title={isTr ? 'Varsayılan değerlere sıfırla' : 'Reset to defaults'}
          >
            {isTr ? 'Sıfırla' : 'Reset'}
          </button>
        </div>

        {/* Direction Switcher */}
        <div className="direction-switcher" role="group" aria-label={isTr ? 'Yaklaşım yönü' : 'Approach direction'}>
          <button
            id="btn-dir-both"
            type="button"
            className={`dir-btn ${approachDirection === 'both' ? 'active' : ''}`}
            onClick={() => onChangeDirection('both')}
          >
            {isTr ? 'İki Yönlü (Sol + Sağ)' : 'Both (Left + Right)'}
          </button>
          <button
            id="btn-dir-left"
            type="button"
            className={`dir-btn dir-left ${approachDirection === 'left' ? 'active' : ''}`}
            onClick={() => onChangeDirection('left')}
          >
            {isTr ? 'Yalnız Sol (x → c⁻)' : 'Left Only (x → c⁻)'}
          </button>
          <button
            id="btn-dir-right"
            type="button"
            className={`dir-btn dir-right ${approachDirection === 'right' ? 'active' : ''}`}
            onClick={() => onChangeDirection('right')}
          >
            {isTr ? 'Yalnız Sağ (x → c⁺)' : 'Right Only (x → c⁺)'}
          </button>
        </div>

        {/* Step Slider & Quick Buttons */}
        <div className="slider-control-row" style={{marginTop: '16px'}}>
          <div className="slider-label-row">
            <span>{isTr ? 'Yaklaşım Adımı (h)' : 'Approach Step (h)'}:</span>
            <span className="numeric-badge">h = {currentStep.toFixed(4)}</span>
          </div>
          <input
            id="step-slider"
            type="range"
            min={0.001}
            max={0.2}
            step={0.001}
            value={currentStep}
            onChange={(e) => onChangeStep(Number(e.target.value))}
            className="styled-slider"
            aria-label={isTr ? 'Yaklaşım adımı h' : 'Approach step h'}
          />
          <div className="quick-buttons-row">
            {QUICK_STEPS.map((s) => (
              <button
                key={s}
                type="button"
                className={`quick-step-btn ${Math.abs(s - currentStep) < 1e-4 ? 'active' : ''}`}
                onClick={() => onChangeStep(s)}
              >
                h = {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Theorem 6: One-Sided Limit Summary Card */}
      <div className="studio-card result-summary-card" id="one-sided-summary-card">
        <h3 className="summary-title">
          {isTr ? 'Teorem 6: Tek Taraflı & İki Taraflı Limit Karşılaştırması' : 'Theorem 6: One-Sided vs Two-Sided Limit'}
        </h3>
        <p className="summary-subtitle">
          {isTr
            ? `c = ${evaluation.targetC} noktasında fonksiyonel limit davranışı:`
            : `Functional limit behavior at c = ${evaluation.targetC}:`}
        </p>

        <div className="limit-metrics-grid">
          {/* Left Limit */}
          <div className="metric-box left-metric" id="left-limit-box">
            <span className="metric-label">{isTr ? 'Sol Limit (x → c⁻)' : 'Left Limit (x → c⁻)'}</span>
            <span className="metric-value">
              {evaluation.leftLimit !== null ? evaluation.leftLimit.toFixed(4) : (isTr ? 'Tanım Dışı' : 'Outside')}
            </span>
            <span className="metric-status">
              {evaluation.leftLimit !== null ? 'lim_{x → c⁻} f(x)' : 'DOMAIN_OUT'}
            </span>
          </div>

          {/* Right Limit */}
          <div className="metric-box right-metric" id="right-limit-box">
            <span className="metric-label">{isTr ? 'Sağ Limit (x → c⁺)' : 'Right Limit (x → c⁺)'}</span>
            <span className="metric-value">
              {evaluation.rightLimit !== null ? evaluation.rightLimit.toFixed(4) : (isTr ? 'Tanım Dışı' : 'Outside')}
            </span>
            <span className="metric-status">
              {evaluation.rightLimit !== null ? 'lim_{x → c⁺} f(x)' : 'DOMAIN_OUT'}
            </span>
          </div>

          {/* Two-Sided Limit Outcome */}
          <div
            id="two-sided-outcome-box"
            className={`metric-box outcome-metric ${evaluation.twoSidedExists ? 'exists' : 'dne'}`}
          >
            <span className="metric-label">{isTr ? 'İki Taraflı Limit' : 'Two-Sided Limit'}</span>
            <span className="metric-value">
              {evaluation.twoSidedExists
                ? evaluation.twoSidedLimit!.toFixed(4)
                : (isTr ? 'YOK (DNE)' : 'DNE')}
            </span>
            <span className="metric-status">
              {evaluation.twoSidedExists
                ? (isTr ? 'L⁻ = L⁺ = L' : 'L⁻ = L⁺ = L')
                : evaluation.jumpSize !== null
                  ? `${isTr ? 'Sıçrama' : 'Jump'}: Δ=${evaluation.jumpSize.toFixed(2)}`
                  : (isTr ? 'Sınır Noktası' : 'Boundary')}
            </span>
          </div>
        </div>

        {/* Pedagogical Explanation Badge */}
        <div className="theorem-explanation-badge">
          {evaluation.twoSidedExists ? (
            <p className="badge-text success">
              <strong>{isTr ? 'Teorem 6 Doğrulandı:' : 'Theorem 6 Verified:'}</strong>{' '}
              {isTr
                ? `Sol limit (${evaluation.leftLimit}) ile sağ limit (${evaluation.rightLimit}) birbirine eşittir. Dolayısıyla iki taraflı limit mevcuttur ve L = ${evaluation.twoSidedLimit}.`
                : `Left limit (${evaluation.leftLimit}) equals right limit (${evaluation.rightLimit}). Therefore, the two-sided limit exists and L = ${evaluation.twoSidedLimit}.`}
            </p>
          ) : evaluation.discontinuityType === 'boundary' ? (
            <p className="badge-text warning">
              <strong>{isTr ? 'Uç Nokta Sınırı:' : 'Boundary Point:'}</strong>{' '}
              {isTr
                ? `x = ${evaluation.targetC} noktasının solunda fonksiyon reel sayılarda tanımlı değildir. Yalnızca sağ limit (${evaluation.rightLimit}) geçerlidir; iki taraflı limit aranamaz.`
                : `To the left of x = ${evaluation.targetC}, the function is not defined in reals. Only the right-hand limit (${evaluation.rightLimit}) exists; two-sided limit is undefined.`}
            </p>
          ) : (
            <p className="badge-text danger">
              <strong>{isTr ? 'Sıçrama Süreksizliği (Jump):' : 'Jump Discontinuity:'}</strong>{' '}
              {isTr
                ? `Sol limit (${evaluation.leftLimit}) ile sağ limit (${evaluation.rightLimit}) birbirinden farklıdır. Teorem 6 gereğince iki taraflı limit YOKTUR (DNE).`
                : `Left limit (${evaluation.leftLimit}) differs from right limit (${evaluation.rightLimit}). By Theorem 6, the two-sided limit DOES NOT EXIST (DNE).`}
            </p>
          )}
        </div>
      </div>

      {/* Directional Approach Table */}
      <div className="studio-card table-card" id="one-sided-table-card">
        <h4 className="card-label">
          {isTr ? '3. Sayısal Yaklaşım Değerleri Tablosu:' : '3. Numerical Approach Values Table:'}
        </h4>
        <div className="table-responsive-wrapper">
          <table className="numerical-approach-table">
            <thead>
              <tr>
                <th scope="col">{isTr ? 'Adım (h)' : 'Step (h)'}</th>
                <th scope="col" style={{color: '#38bdf8'}}>x⁻ = c - h</th>
                <th scope="col" style={{color: '#38bdf8'}}>f(x⁻)</th>
                <th scope="col" style={{color: '#f472b6'}}>x⁺ = c + h</th>
                <th scope="col" style={{color: '#f472b6'}}>f(x⁺)</th>
                <th scope="col">{isTr ? 'Fark |f⁺ - f⁻|' : 'Diff |f⁺ - f⁻|'}</th>
              </tr>
            </thead>
            <tbody>
              {evaluation.approaches.map((row) => {
                const diff = (row.yLeft !== null && row.yRight !== null)
                  ? Math.abs(row.yRight - row.yLeft).toFixed(4)
                  : '-';
                const isSelected = Math.abs(row.step - currentStep) < 1e-4;

                return (
                  <tr key={row.step} className={isSelected ? 'selected-row' : ''}>
                    <td><strong>{row.step}</strong></td>
                    <td style={{color: '#38bdf8'}}>{row.xLeft.toFixed(4)}</td>
                    <td style={{color: '#38bdf8'}}>{formatVal(row.yLeft)}</td>
                    <td style={{color: '#f472b6'}}>{row.xRight.toFixed(4)}</td>
                    <td style={{color: '#f472b6'}}>{formatVal(row.yRight)}</td>
                    <td>{diff}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
