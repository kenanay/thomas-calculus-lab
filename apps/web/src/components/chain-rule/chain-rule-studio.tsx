'use client';

import React, { useState, useMemo } from 'react';
import type { ChainRuleModelId } from '@calculus/math-core';
import {
  CHAIN_RULE_MODELS,
  evaluateChainRule,
  sampleChainCurves,
  simulateChainPerturbation,
} from '@calculus/math-core';

type ChainRuleStudioProps = Readonly<{
  locale: string;
}>;

// SVG plot dimensions
const PLOT_WIDTH = 460;
const PLOT_HEIGHT = 200;
const PAD = 32;

function scaleCompositeX(x: number, bounds: { xMin: number; xMax: number }): number {
  return PAD + ((x - bounds.xMin) / (bounds.xMax - bounds.xMin)) * (PLOT_WIDTH - 2 * PAD);
}

function scaleCompositeY(y: number, bounds: { yMin: number; yMax: number }): number {
  const clamped = Math.max(bounds.yMin, Math.min(bounds.yMax, y));
  return PLOT_HEIGHT - PAD - ((clamped - bounds.yMin) / (bounds.yMax - bounds.yMin)) * (PLOT_HEIGHT - 2 * PAD);
}

export function ChainRuleStudio({ locale }: ChainRuleStudioProps) {
  const isTr = locale === 'tr';
  const [modelId, setModelId] = useState<ChainRuleModelId>('polynomial-power');
  const meta = CHAIN_RULE_MODELS[modelId];

  const [xVal, setXVal] = useState<number>(meta.defaultX);
  const [dxVal, setDxVal] = useState<number>(0.05);

  // Synchronize x when model changes
  const handleModelChange = (id: ChainRuleModelId) => {
    setModelId(id);
    setXVal(CHAIN_RULE_MODELS[id].defaultX);
  };

  // Pure evaluations
  const evalResult = useMemo(() => {
    return evaluateChainRule(modelId, xVal);
  }, [modelId, xVal]);

  const perturbation = useMemo(() => {
    return simulateChainPerturbation(modelId, xVal, dxVal);
  }, [modelId, xVal, dxVal]);

  const curveData = useMemo(() => {
    return sampleChainCurves(modelId, meta.xRange[0], meta.xRange[1], 80);
  }, [modelId, meta.xRange]);

  // Compute SVG bounding boxes for composite curve F(x)
  const compositeBounds = useMemo(() => {
    let minY = Infinity;
    let maxY = -Infinity;
    for (const pt of curveData.compositePoints) {
      if (pt.y < minY) minY = pt.y;
      if (pt.y > maxY) maxY = pt.y;
    }
    if (!Number.isFinite(minY) || !Number.isFinite(maxY) || minY === maxY) {
      minY = -2;
      maxY = 10;
    }
    const padY = (maxY - minY) * 0.15 || 1;
    return {
      xMin: meta.xRange[0],
      xMax: meta.xRange[1],
      yMin: minY - padY,
      yMax: maxY + padY,
    };
  }, [curveData.compositePoints, meta.xRange]);

  // Build SVG path for composite curve
  const compositePath = useMemo(() => {
    return curveData.compositePoints
      .map((pt, i) => {
        const cx = scaleCompositeX(pt.x, compositeBounds);
        const cy = scaleCompositeY(pt.y, compositeBounds);
        return `${i === 0 ? 'M' : 'L'} ${cx.toFixed(1)} ${cy.toFixed(1)}`;
      })
      .join(' ');
  }, [curveData.compositePoints, compositeBounds]);

  const currentEval = evalResult.ok ? evalResult.value : null;

  // Tangent line endpoints
  const tangentEndpoints = useMemo(() => {
    if (!currentEval) return null;
    const span = (meta.xRange[1] - meta.xRange[0]) * 0.25;
    const x1 = xVal - span;
    const x2 = xVal + span;
    const y1 = currentEval.y + currentEval.dydx * (x1 - xVal);
    const y2 = currentEval.y + currentEval.dydx * (x2 - xVal);
    return {
      x1: scaleCompositeX(x1, compositeBounds),
      y1: scaleCompositeY(y1, compositeBounds),
      x2: scaleCompositeX(x2, compositeBounds),
      y2: scaleCompositeY(y2, compositeBounds),
    };
  }, [currentEval, xVal, meta.xRange, compositeBounds]);

  return (
    <section className="viewing-studio-panel" aria-labelledby="chain-studio-heading">
      <header className="card-header">
        <span className="source-tag">
          {isTr ? 'İNTERAKTİF ÇOK KADEMELİ HESAPLAMA STÜDYOSU' : 'INTERACTIVE MULTI-STAGE COMPUTATION STUDIO'}
        </span>
        <h2 id="chain-studio-heading" className="studio-title">
          {isTr ? 'Zincir Kuralı ve Değişim Çarpanı Laboratuvarı' : 'Chain Rule & Rate Multiplier Laboratory'}
        </h2>
        <p className="card-subtitle">
          {isTr
            ? 'Bileşke fonksiyonları iç ve dış aşamalara ayırın; ara türevlerin dişli çarklar gibi nasıl çarpıldığını eşzamanlı izleyin.'
            : 'Decompose composite functions into stages; explore how intermediate rates multiply like mechanical gear trains.'}
        </p>
      </header>

      {/* Model Selector */}
      <section className="studio-section" aria-labelledby="chain-model-heading">
        <h3 id="chain-model-heading" className="section-label">
          {isTr ? '1. Bileşke Fonksiyon Modeli Seçin' : '1. Choose Composite Function Model'}
        </h3>
        <div className="button-group" role="group" aria-label={isTr ? 'Model seçimi' : 'Model selection'}>
          {(Object.keys(CHAIN_RULE_MODELS) as ChainRuleModelId[]).map((id) => {
            const m = CHAIN_RULE_MODELS[id];
            const isSelected = modelId === id;
            return (
              <button
                key={id}
                type="button"
                className={`btn btn-sm ${isSelected ? 'btn-active' : 'btn-outline'}`}
                onClick={() => handleModelChange(id)}
              >
                {isTr ? m.nameTr : m.nameEn}
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive Sliders */}
      <section className="studio-section" aria-labelledby="chain-input-heading">
        <h3 id="chain-input-heading" className="section-label">
          {isTr ? '2. Girdi Değeri x ve Küçük Değişim Δx' : '2. Input Value x and Perturbation Δx'}
        </h3>
        <div className="controls-row">
          <div className="control-group">
            <label htmlFor="chain-x-slider">
              {isTr ? 'Girdi (x):' : 'Input (x):'} <strong>{xVal.toFixed(3)}</strong>
            </label>
            <input
              id="chain-x-slider"
              type="range"
              min={meta.xRange[0]}
              max={meta.xRange[1]}
              step={0.02}
              value={xVal}
              onChange={(e) => setXVal(parseFloat(e.target.value))}
              className="range-slider"
            />
            <div className="button-group" style={{ marginTop: '0.4rem' }}>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => setXVal(meta.defaultX)}
              >
                {isTr ? 'Varsayılan' : 'Default'} ({meta.defaultX})
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => setXVal(0)}
              >
                x = 0
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => setXVal(1.0)}
              >
                x = 1.0
              </button>
            </div>
          </div>

          <div className="control-group">
            <label htmlFor="chain-dx-slider">
              {isTr ? 'Değişim Adımı (Δx):' : 'Step Increment (Δx):'} <strong>{dxVal.toFixed(3)}</strong>
            </label>
            <input
              id="chain-dx-slider"
              type="range"
              min={0.005}
              max={0.2}
              step={0.005}
              value={dxVal}
              onChange={(e) => setDxVal(parseFloat(e.target.value))}
              className="range-slider"
            />
          </div>
        </div>
      </section>

      {/* Multi-Stage Visual Pipeline */}
      {currentEval && (
        <section className="studio-section" aria-labelledby="chain-pipeline-heading">
          <h3 id="chain-pipeline-heading" className="section-label">
            {isTr ? '3. Çok Kademeli Hesaplama Boru Hattı ve Dişli Çarpanı' : '3. Multi-Stage Pipeline & Gear Multiplier'}
          </h3>

          <div
            className="pipeline-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: meta.isThreeStage
                ? 'repeat(auto-fit, minmax(130px, 1fr))'
                : 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '1rem',
              padding: '1rem',
              background: 'rgba(0, 0, 0, 0.25)',
              borderRadius: '0.5rem',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            {/* Stage 1: Input to Inner */}
            <div className="stage-card" style={{ textAlign: 'center', padding: '0.5rem' }}>
              <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase' }}>
                {isTr ? 'Aşama 1: İç Fonksiyon' : 'Stage 1: Inner Function'}
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#38bdf8', margin: '0.25rem 0' }}>
                <code>{meta.innerLatex}</code>
              </div>
              <div style={{ fontSize: '1.1rem', color: '#e2e8f0', fontWeight: '600' }}>
                u = {currentEval.u.toFixed(3)}
              </div>
              <div style={{ fontSize: '0.85rem', color: '#38bdf8', marginTop: '0.25rem' }}>
                du/dx = <strong>{currentEval.dudx.toFixed(3)}</strong>
              </div>
            </div>

            {/* Operator Multiply Icon */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                color: '#f59e0b',
                fontWeight: 'bold',
              }}
              aria-hidden="true"
            >
              ×
            </div>

            {/* Stage 2: Inner to Outer */}
            <div className="stage-card" style={{ textAlign: 'center', padding: '0.5rem' }}>
              <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase' }}>
                {isTr ? 'Aşama 2: Dış Fonksiyon' : 'Stage 2: Outer Function'}
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#a78bfa', margin: '0.25rem 0' }}>
                <code>{meta.outerLatex}</code>
              </div>
              <div style={{ fontSize: '1.1rem', color: '#e2e8f0', fontWeight: '600' }}>
                y = {currentEval.y.toFixed(3)}
              </div>
              <div style={{ fontSize: '0.85rem', color: '#a78bfa', marginTop: '0.25rem' }}>
                dy/du = <strong>{currentEval.dydu.toFixed(3)}</strong>
              </div>
            </div>

            {/* Equals Icon */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                color: '#10b981',
                fontWeight: 'bold',
              }}
              aria-hidden="true"
            >
              =
            </div>

            {/* Total Derivative dy/dx */}
            <div
              className="stage-card"
              style={{
                textAlign: 'center',
                padding: '0.5rem',
                background: 'rgba(16, 185, 129, 0.1)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                borderRadius: '0.5rem',
              }}
            >
              <div style={{ fontSize: '0.75rem', color: '#34d399', textTransform: 'uppercase' }}>
                {isTr ? 'Bileşke Türevi dy/dx' : 'Composite Derivative dy/dx'}
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#34d399', margin: '0.25rem 0' }}>
                {currentEval.dydx.toFixed(3)}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>
                ({currentEval.dydu.toFixed(2)}) × ({currentEval.dudx.toFixed(2)})
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SVG Composite Plot & Tangent */}
      <section className="studio-section" aria-labelledby="chain-graph-heading">
        <h3 id="chain-graph-heading" className="section-label">
          {isTr ? '4. Bileşke Eğri F(x) ve Canlı Teğet Doğrusu' : '4. Composite Curve F(x) and Live Tangent'}
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <svg
            viewBox={`0 0 ${PLOT_WIDTH} ${PLOT_HEIGHT}`}
            width="100%"
            height="auto"
            style={{
              maxWidth: `${PLOT_WIDTH}px`,
              background: '#0f172a',
              borderRadius: '0.5rem',
              border: '1px solid #334155',
            }}
            role="img"
            aria-label={
              isTr
                ? `Bileşke fonksiyon grafiği. x = ${xVal.toFixed(2)}, eğim = ${currentEval?.dydx.toFixed(2)}`
                : `Composite function plot. x = ${xVal.toFixed(2)}, slope = ${currentEval?.dydx.toFixed(2)}`
            }
          >
            {/* Axes */}
            <line
              x1={PAD}
              y1={scaleCompositeY(0, compositeBounds)}
              x2={PLOT_WIDTH - PAD}
              y2={scaleCompositeY(0, compositeBounds)}
              stroke="#475569"
              strokeDasharray="3 3"
            />
            <line
              x1={scaleCompositeX(0, compositeBounds)}
              y1={PAD}
              x2={scaleCompositeX(0, compositeBounds)}
              y2={PLOT_HEIGHT - PAD}
              stroke="#475569"
              strokeDasharray="3 3"
            />

            {/* Composite curve path */}
            <path d={compositePath} fill="none" stroke="#38bdf8" strokeWidth="2.5" />

            {/* Tangent line */}
            {tangentEndpoints && (
              <line
                x1={tangentEndpoints.x1}
                y1={tangentEndpoints.y1}
                x2={tangentEndpoints.x2}
                y2={tangentEndpoints.y2}
                stroke="#f59e0b"
                strokeWidth="2"
              />
            )}

            {/* Current point */}
            {currentEval && (
              <circle
                cx={scaleCompositeX(xVal, compositeBounds)}
                cy={scaleCompositeY(currentEval.y, compositeBounds)}
                r="5"
                fill="#ec4899"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
            )}
          </svg>

          {currentEval && (
            <div
              style={{
                marginTop: '0.5rem',
                fontSize: '0.85rem',
                color: '#cbd5e1',
                textAlign: 'center',
              }}
            >
              {isTr ? 'Teğet Denklemi: ' : 'Tangent Equation: '}
              <strong style={{ color: '#f59e0b' }}>{currentEval.tangentLine.formulaLatex}</strong>
            </div>
          )}
        </div>
      </section>

      {/* Perturbation Comparison Table */}
      {perturbation.ok && (
        <section className="studio-section" aria-labelledby="chain-table-heading">
          <h3 id="chain-table-heading" className="section-label">
            {isTr
              ? '5. Değişim Oranı Doğrulaması (Δy/Δu × Δu/Δx ≈ dy/dx)'
              : '5. Rate Ratio Verification (Δy/Δu × Δu/Δx ≈ dy/dx)'}
          </h3>

          <div className="table-responsive" style={{ overflowX: 'auto' }}>
            <table
              className="data-table"
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '0.875rem',
                textAlign: 'left',
              }}
            >
              <thead>
                <tr style={{ borderBottom: '1px solid #334155', color: '#94a3b8' }}>
                  <th style={{ padding: '0.5rem' }}>{isTr ? 'Kavram' : 'Concept'}</th>
                  <th style={{ padding: '0.5rem' }}>{isTr ? 'Analitik Türev' : 'Analytical Derivative'}</th>
                  <th style={{ padding: '0.5rem' }}>{isTr ? 'Sayısal Fark Oranı (Δ/Δ)' : 'Finite Difference (Δ/Δ)'}</th>
                  <th style={{ padding: '0.5rem' }}>{isTr ? 'Hata Payı' : 'Error'}</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #1e293b' }}>
                  <td style={{ padding: '0.5rem' }}>
                    <strong>{isTr ? 'Aşama 1: İç Değişim' : 'Stage 1: Inner Rate'}</strong>
                  </td>
                  <td style={{ padding: '0.5rem', color: '#38bdf8' }}>
                    du/dx = {currentEval?.dudx.toFixed(4)}
                  </td>
                  <td style={{ padding: '0.5rem' }}>
                    Δu/Δx = {perturbation.value.ratioDeltaUOverDeltaX.toFixed(4)}
                  </td>
                  <td style={{ padding: '0.5rem', color: '#94a3b8' }}>
                    {Math.abs(perturbation.value.ratioDeltaUOverDeltaX - (currentEval?.dudx ?? 0)).toFixed(5)}
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid #1e293b' }}>
                  <td style={{ padding: '0.5rem' }}>
                    <strong>{isTr ? 'Aşama 2: Dış Değişim' : 'Stage 2: Outer Rate'}</strong>
                  </td>
                  <td style={{ padding: '0.5rem', color: '#a78bfa' }}>
                    dy/du = {currentEval?.dydu.toFixed(4)}
                  </td>
                  <td style={{ padding: '0.5rem' }}>
                    Δy/Δu = {perturbation.value.ratioDeltaYOverDeltaU.toFixed(4)}
                  </td>
                  <td style={{ padding: '0.5rem', color: '#94a3b8' }}>
                    {Math.abs(perturbation.value.ratioDeltaYOverDeltaU - (currentEval?.dydu ?? 0)).toFixed(5)}
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: '0.5rem' }}>
                    <strong style={{ color: '#34d399' }}>{isTr ? 'Toplam: Çarpım Kuralı' : 'Total: Product Rule'}</strong>
                  </td>
                  <td style={{ padding: '0.5rem', fontWeight: 'bold', color: '#34d399' }}>
                    dy/dx = {currentEval?.dydx.toFixed(4)}
                  </td>
                  <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>
                    (Δy/Δu) × (Δu/Δx) = {perturbation.value.productOfRatios.toFixed(4)}
                  </td>
                  <td style={{ padding: '0.5rem', color: '#94a3b8' }}>
                    {Math.abs(perturbation.value.productOfRatios - (currentEval?.dydx ?? 0)).toFixed(5)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}
    </section>
  );
}
