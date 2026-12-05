/**
 * Differentiation Rules Studio - Thomas 3.3
 * Synchronized f(x) and f'(x) graph visualization
 */

'use client';

import React, { useState, useMemo } from 'react';
import { differentiatePolynomial } from '@calculus/math-core';

type DifferentiationRulesStudioProps = Readonly<{
  locale: string;
}>;

// Preset polynomial functions
const PRESETS = [
  { id: 'x2', expression: 'x^2', label: 'x²' },
  { id: 'x3', expression: 'x^3', label: 'x³' },
  { id: 'poly1', expression: '3x^2 + 5x + 2', label: '3x² + 5x + 2' },
  { id: 'poly2', expression: 'x^3 - 2x^2 + x', label: 'x³ − 2x² + x' },
] as const;

export function DifferentiationRulesStudio({ locale }: DifferentiationRulesStudioProps) {
  const isTr = locale === 'tr';
  const [input, setInput] = useState('x^2');
  const [derivative, setDerivative] = useState('2x');
  const [error, setError] = useState('');

  const computeDerivative = (expr: string) => {
    setError('');
    try {
      const result = differentiatePolynomial(expr);
      setDerivative(result.result);
    } catch {
      setError(
        isTr
          ? 'Geçersiz giriş. Basit polinom girin.'
          : 'Invalid input. Enter a simple polynomial.'
      );
      setDerivative('');
    }
  };

  const handleInputChange = (newInput: string) => {
    setInput(newInput);
    computeDerivative(newInput);
  };

  const handlePresetClick = (expression: string) => {
    setInput(expression);
    computeDerivative(expression);
  };

  // Simple evaluation for plotting (simplified, not full parser)
  const evaluateSimplePolynomial = useMemo(() => {
    return (expr: string, x: number): number | null => {
      try {
        // Very basic: handles x^n, cx^n, cx, c
        let result = 0;
        const terms = expr.split(/\s*\+\s*/).map((t) => t.trim());
        
        for (const term of terms) {
          const match = term.match(/^(-?\d*\.?\d*)(?:x(?:\^(\d+))?)?$/);
          if (!match) continue;
          
          const [, coef, exp] = match;
          const coefficient = coef === '' || coef === '-' ? (coef === '-' ? -1 : 1) : parseFloat(coef || '1');
          const exponent = exp ? parseInt(exp, 10) : term.includes('x') ? 1 : 0;
          
          result += coefficient * Math.pow(x, exponent);
        }
        
        return result;
      } catch {
        return null;
      }
    };
  }, []);

  // Generate simple SVG plot
  const renderPlot = (expr: string, color: string, label: string) => {
    const width = 400;
    const height = 300;
    const padding = 40;
    const xMin = -5;
    const xMax = 5;
    const yMin = -10;
    const yMax = 10;

    const scaleX = (x: number) => ((x - xMin) / (xMax - xMin)) * (width - 2 * padding) + padding;
    const scaleY = (y: number) => height - padding - ((y - yMin) / (yMax - yMin)) * (height - 2 * padding);

    // Generate points
    const points: string[] = [];
    const step = 0.1;
    for (let x = xMin; x <= xMax; x += step) {
      const y = evaluateSimplePolynomial(expr, x);
      if (y !== null && isFinite(y) && y >= yMin && y <= yMax) {
        points.push(`${scaleX(x)},${scaleY(y)}`);
      }
    }

    return (
      <svg
        width={width}
        height={height}
        className="graph-svg"
        aria-label={`${label} ${isTr ? 'grafiği' : 'graph'}`}
      >
        {/* Grid */}
        <line
          x1={padding}
          y1={scaleY(0)}
          x2={width - padding}
          y2={scaleY(0)}
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />
        <line
          x1={scaleX(0)}
          y1={padding}
          x2={scaleX(0)}
          y2={height - padding}
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />

        {/* Axis labels */}
        <text x={width - padding + 5} y={scaleY(0) + 5} fill="#a8b3be" fontSize="13">
          x
        </text>
        <text x={scaleX(0) + 5} y={padding - 5} fill="#a8b3be" fontSize="13">
          y
        </text>

        {/* Plot */}
        {points.length > 1 && (
          <polyline
            points={points.join(' ')}
            fill="none"
            stroke={color}
            strokeWidth="2.5"
          />
        )}

        {/* Label */}
        <text x={padding + 10} y={padding + 20} fill={color} fontSize="14" fontWeight="bold">
          {label}
        </text>
      </svg>
    );
  };

  return (
    <section className="studio-panel" aria-labelledby="diff-rules-studio-heading">
      <div className="panel-header">
        <h2 id="diff-rules-studio-heading" className="panel-title">
          {isTr ? '🎨 Grafik Stüdyosu: f(x) ve f\'(x)' : '🎨 Graph Studio: f(x) and f\'(x)'}
        </h2>
      </div>

      <div className="studio-content">
        {/* Input Controls */}
        <div className="control-section">
          <div className="control-group">
            <label htmlFor="studio-input" className="control-label">
              {isTr ? 'Fonksiyon f(x):' : 'Function f(x):'}
            </label>
            <input
              type="text"
              id="studio-input"
              className="input-field"
              value={input}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder={isTr ? 'Örn: x^2' : 'e.g., x^2'}
            />
          </div>

          {error && (
            <div className="error-box" role="alert">
              {error}
            </div>
          )}

          {derivative && !error && (
            <div className="result-box">
              <strong>{isTr ? 'Türev:' : 'Derivative:'}</strong>{' '}
              <span className="formula-inline">{"f'(x) = "}{derivative}</span>
            </div>
          )}

          {/* Presets */}
          <div className="preset-buttons">
            <span className="preset-label">{isTr ? 'Hızlı Seçim:' : 'Presets:'}</span>
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => handlePresetClick(preset.expression)}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Graph Display */}
        <div className="graph-container">
          <div className="graph-box">
            <h3 className="graph-title">{isTr ? 'Orijinal Fonksiyon' : 'Original Function'}</h3>
            {renderPlot(input, '#60a5fa', `f(x) = ${input}`)}
          </div>

          {derivative && (
            <div className="graph-box">
              <h3 className="graph-title">{isTr ? 'Türev Fonksiyonu' : 'Derivative Function'}</h3>
              {renderPlot(derivative, '#34d399', `f'(x) = ${derivative}`)}
            </div>
          )}
        </div>

        {/* Explanation */}
        <div className="info-box">
          <p>
            {isTr
              ? 'Sol grafik orijinal f(x) fonksiyonunu, sağ grafik türev f\'(x) fonksiyonunu gösterir. f\'(x), f(x)\'in her noktadaki eğimini verir.'
              : 'The left graph shows the original f(x) function, the right shows the derivative f\'(x). f\'(x) gives the slope of f(x) at each point.'}
          </p>
        </div>
      </div>
    </section>
  );
}
