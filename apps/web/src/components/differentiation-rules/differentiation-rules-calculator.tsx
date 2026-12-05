/**
 * Differentiation Rules Calculator - Thomas 3.3
 * Interactive rule application with step-by-step explanations
 */

'use client';

import React, { useState } from 'react';
import {
  differentiatePolynomial,
  applyProductRule,
  applyQuotientRule,
  type DerivativeStep,
} from '@calculus/math-core';

type DifferentiationRulesCalculatorProps = Readonly<{
  locale: string;
}>;

type RuleType = 'polynomial' | 'product' | 'quotient';

export function DifferentiationRulesCalculator({ locale }: DifferentiationRulesCalculatorProps) {
  const isTr = locale === 'tr';
  const [ruleType, setRuleType] = useState<RuleType>('polynomial');
  const [input, setInput] = useState('3x^2 + 5x + 2');
  const [steps, setSteps] = useState<DerivativeStep[]>([]);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  // Product rule inputs
  const [productF, setProductF] = useState('x^2');
  const [productG, setProductG] = useState('x^3');

  // Quotient rule inputs
  const [quotientNum, setQuotientNum] = useState('x^2');
  const [quotientDen, setQuotientDen] = useState('x');

  const handleDifferentiate = (customInput?: string) => {
    setError('');
    setSteps([]);
    setResult('');

    try {
      if (ruleType === 'polynomial') {
        const targetExpr = typeof customInput === 'string' ? customInput : input;
        const { steps: derivSteps, result: derivResult } = differentiatePolynomial(targetExpr);
        setSteps(derivSteps);
        setResult(derivResult);
      } else if (ruleType === 'product') {
        const fResult = differentiatePolynomial(productF);
        const gResult = differentiatePolynomial(productG);
        
        const step = applyProductRule(
          { expression: productF, derivative: fResult.result },
          { expression: productG, derivative: gResult.result }
        );
        setSteps([step]);
        setResult(step.output);
      } else if (ruleType === 'quotient') {
        const numResult = differentiatePolynomial(quotientNum);
        const denResult = differentiatePolynomial(quotientDen);
        
        const step = applyQuotientRule(
          { expression: quotientNum, derivative: numResult.result },
          { expression: quotientDen, derivative: denResult.result }
        );
        setSteps([step]);
        setResult(step.output);
      }
    } catch {
      setError(
        isTr
          ? 'Hata: Geçersiz giriş. Lütfen basit bir polinom girin (örn: 3x^2 + 5x + 2)'
          : 'Error: Invalid input. Please enter a simple polynomial (e.g., 3x^2 + 5x + 2)'
      );
    }
  };

  return (
    <section className="lab-panel" aria-labelledby="differentiation-rules-lab-heading">
      <div className="panel-header">
        <h2 id="differentiation-rules-lab-heading" className="panel-title">
          {isTr ? '🧪 İnteraktif Hesaplayıcı: Türev Kuralları' : '🧪 Interactive Calculator: Differentiation Rules'}
        </h2>
      </div>

      <div className="lab-content">
        {/* Rule Type Selector */}
        <div className="control-group">
          <label className="control-label" id="rule-type-label">
            {isTr ? 'Kural Seçin:' : 'Select Rule:'}
          </label>
          <div className="button-group" role="group" aria-labelledby="rule-type-label">
            <button
              type="button"
              className={`btn ${ruleType === 'polynomial' ? 'btn-active' : 'btn-secondary'}`}
              onClick={() => setRuleType('polynomial')}
            >
              {isTr ? 'Polinom (Kuvvet+Toplam)' : 'Polynomial (Power+Sum)'}
            </button>
            <button
              type="button"
              className={`btn ${ruleType === 'product' ? 'btn-active' : 'btn-secondary'}`}
              onClick={() => setRuleType('product')}
            >
              {isTr ? 'Çarpım Kuralı' : 'Product Rule'}
            </button>
            <button
              type="button"
              className={`btn ${ruleType === 'quotient' ? 'btn-active' : 'btn-secondary'}`}
              onClick={() => setRuleType('quotient')}
            >
              {isTr ? 'Bölüm Kuralı' : 'Quotient Rule'}
            </button>
          </div>
        </div>

        {/* Input Controls */}
        <div className="control-section">
          {ruleType === 'polynomial' && (
            <div className="control-group">
              <label htmlFor="polynomial-input" className="control-label">
                {isTr ? 'Polinom Fonksiyonu f(x):' : 'Polynomial Function f(x):'}
              </label>
              <input
                type="text"
                id="polynomial-input"
                className="input-field"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={isTr ? 'Örn: 3x^2 + 5x + 2' : 'e.g., 3x^2 + 5x + 2'}
              />
              <p className="help-text">
                {isTr
                  ? 'Format: ax^n + bx^m + ... (örn: x^3, 2x^2, -5x, 7)'
                  : 'Format: ax^n + bx^m + ... (e.g., x^3, 2x^2, -5x, 7)'}
              </p>
            </div>
          )}

          {ruleType === 'product' && (
            <>
              <div className="control-group">
                <label htmlFor="product-f-input" className="control-label">
                  {isTr ? 'İlk Fonksiyon f(x):' : 'First Function f(x):'}
                </label>
                <input
                  type="text"
                  id="product-f-input"
                  className="input-field"
                  value={productF}
                  onChange={(e) => setProductF(e.target.value)}
                  placeholder={isTr ? 'Örn: x^2' : 'e.g., x^2'}
                />
              </div>
              <div className="control-group">
                <label htmlFor="product-g-input" className="control-label">
                  {isTr ? 'İkinci Fonksiyon g(x):' : 'Second Function g(x):'}
                </label>
                <input
                  type="text"
                  id="product-g-input"
                  className="input-field"
                  value={productG}
                  onChange={(e) => setProductG(e.target.value)}
                  placeholder={isTr ? 'Örn: x^3' : 'e.g., x^3'}
                />
              </div>
            </>
          )}

          {ruleType === 'quotient' && (
            <>
              <div className="control-group">
                <label htmlFor="quotient-num-input" className="control-label">
                  {isTr ? 'Pay (Numerator):' : 'Numerator:'}
                </label>
                <input
                  type="text"
                  id="quotient-num-input"
                  className="input-field"
                  value={quotientNum}
                  onChange={(e) => setQuotientNum(e.target.value)}
                  placeholder={isTr ? 'Örn: x^2' : 'e.g., x^2'}
                />
              </div>
              <div className="control-group">
                <label htmlFor="quotient-den-input" className="control-label">
                  {isTr ? 'Payda (Denominator):' : 'Denominator:'}
                </label>
                <input
                  type="text"
                  id="quotient-den-input"
                  className="input-field"
                  value={quotientDen}
                  onChange={(e) => setQuotientDen(e.target.value)}
                  placeholder={isTr ? 'Örn: x' : 'e.g., x'}
                />
              </div>
            </>
          )}

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => handleDifferentiate()}
          >
            {isTr ? '🔍 Türevini Al' : '🔍 Differentiate'}
          </button>
        </div>

        {/* Error Display */}
        {error && (
          <div className="error-box" role="alert">
            <strong>⚠️ {isTr ? 'Hata' : 'Error'}:</strong> {error}
          </div>
        )}

        {/* Steps Display */}
        {steps.length > 0 && (
          <div className="result-section">
            <h3 className="section-title">
              {isTr ? 'Adım Adım Çözüm:' : 'Step-by-Step Solution:'}
            </h3>
            <div className="steps-container">
              {steps.map((step, index) => (
                <div key={index} className="step-box">
                  <div className="step-header">
                    <span className="step-number">
                      {isTr ? 'Adım' : 'Step'} {index + 1}
                    </span>
                    <span className="step-rule">
                      {step.rule === 'power' && (isTr ? 'Kuvvet Kuralı' : 'Power Rule')}
                      {step.rule === 'constant' && (isTr ? 'Sabit Kuralı' : 'Constant Rule')}
                      {step.rule === 'sum' && (isTr ? 'Toplam Kuralı' : 'Sum Rule')}
                      {step.rule === 'product' && (isTr ? 'Çarpım Kuralı' : 'Product Rule')}
                      {step.rule === 'quotient' && (isTr ? 'Bölüm Kuralı' : 'Quotient Rule')}
                      {step.rule === 'constantMultiple' && (isTr ? 'Sabit Çarpan' : 'Constant Multiple')}
                    </span>
                  </div>
                  <div className="step-content">
                    <p className="step-input">
                      <strong>{isTr ? 'Giriş:' : 'Input:'}</strong>{' '}
                      <span className="formula-inline">{step.input}</span>
                    </p>
                    <p className="step-output">
                      <strong>{isTr ? 'Çıkış:' : 'Output:'}</strong>{' '}
                      <span className="formula-inline">{step.output}</span>
                    </p>
                    <p className="step-explanation">
                      {isTr ? step.explanation.tr : step.explanation.en}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Final Result */}
            <div className="final-result">
              <h4 className="result-title">{isTr ? '✅ Sonuç:' : '✅ Final Result:'}</h4>
              <div className="result-box">
                <span className="formula-display">{"f'(x) = "}{result}</span>
              </div>
            </div>
          </div>
        )}

        {/* Preset Examples */}
        {steps.length === 0 && (
          <div className="examples-section">
            <h3 className="section-title">{isTr ? '💡 Örnek Denemeler:' : '💡 Try These Examples:'}</h3>
            <div className="example-buttons">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setRuleType('polynomial');
                  setInput('x^2');
                  handleDifferentiate('x^2');
                }}
              >
                x²
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setRuleType('polynomial');
                  setInput('3x^2 + 5x + 2');
                  handleDifferentiate('3x^2 + 5x + 2');
                }}
              >
                3x² + 5x + 2
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setRuleType('polynomial');
                  setInput('x^4 - 2x^3 + x');
                  handleDifferentiate('x^4 - 2x^3 + x');
                }}
              >
                x⁴ − 2x³ + x
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
