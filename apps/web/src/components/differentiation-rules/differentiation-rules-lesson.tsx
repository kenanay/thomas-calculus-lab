/**
 * Differentiation Rules Lesson - Thomas 3.3
 * Turkish/English bilingual lesson content
 */

'use client';

import React, { useState } from 'react';

type DifferentiationRulesLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'basics' | 'advanced' | 'examples';

export function DifferentiationRulesLesson({ locale }: DifferentiationRulesLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('basics');

  return (
    <section className="lesson-panel" aria-labelledby="differentiation-rules-lesson-heading">
      <div className="panel-header">
        <h2 id="differentiation-rules-lesson-heading" className="panel-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Türev Kuralları'
            : '📚 15-Layer Pedagogy: Differentiation Rules'}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §3.3 (s. 136)"}</span>
      </div>

      {/* Tabs */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-rules-basics"
          aria-selected={activeTab === 'basics'}
          aria-controls="panel-rules-basics"
          className={`tab-btn ${activeTab === 'basics' ? 'active' : ''}`}
          onClick={() => setActiveTab('basics')}
        >
          {isTr ? '1. Temel Kurallar' : '1. Basic Rules'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-rules-advanced"
          aria-selected={activeTab === 'advanced'}
          aria-controls="panel-rules-advanced"
          className={`tab-btn ${activeTab === 'advanced' ? 'active' : ''}`}
          onClick={() => setActiveTab('advanced')}
        >
          {isTr ? '2. Çarpım & Bölüm' : '2. Product & Quotient'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-rules-examples"
          aria-selected={activeTab === 'examples'}
          aria-controls="panel-rules-examples"
          className={`tab-btn ${activeTab === 'examples' ? 'active' : ''}`}
          onClick={() => setActiveTab('examples')}
        >
          {isTr ? '3. Örnekler' : '3. Examples'}
        </button>
      </div>

      {/* Tab Panels */}
      <div className="tab-content">
        {/* Basics Tab */}
        {activeTab === 'basics' && (
          <div
            id="panel-rules-basics"
            role="tabpanel"
            aria-labelledby="tab-rules-basics"
            className="lesson-content"
          >
            <h3 className="section-title">
              {isTr ? 'Temel Türev Kuralları' : 'Basic Differentiation Rules'}
            </h3>

            {/* Power Rule */}
            <div className="concept-box">
              <h4 className="concept-title">
                {isTr ? '1. Kuvvet Kuralı (Power Rule)' : '1. Power Rule'}
              </h4>
              <div className="formula-box">
                <span className="formula-display">
                  d/dx[x<sup>n</sup>] = nx<sup>n−1</sup>
                </span>
              </div>
              <p className="concept-text">
                {isTr
                  ? 'Bir değişkenin kuvvetinin türevini almak için: üssü katsayıya çarp, üssü 1 azalt.'
                  : 'To differentiate a power of x: multiply by the exponent, then reduce the exponent by 1.'}
              </p>
              <div className="example-box">
                <strong>{isTr ? 'Örnekler:' : 'Examples:'}</strong>
                <ul className="example-list">
                  <li>
                    d/dx[x<sup>2</sup>] = 2x<sup>1</sup> = 2x
                  </li>
                  <li>
                    d/dx[x<sup>3</sup>] = 3x<sup>2</sup>
                  </li>
                  <li>
                    d/dx[x<sup>5</sup>] = 5x<sup>4</sup>
                  </li>
                </ul>
              </div>
            </div>

            {/* Constant Rule */}
            <div className="concept-box">
              <h4 className="concept-title">
                {isTr ? '2. Sabit Kuralı (Constant Rule)' : '2. Constant Rule'}
              </h4>
              <div className="formula-box">
                <span className="formula-display">d/dx[c] = 0</span>
              </div>
              <p className="concept-text">
                {isTr
                  ? 'Sabit bir sayının türevi her zaman sıfırdır.'
                  : 'The derivative of a constant is always zero.'}
              </p>
              <div className="example-box">
                <strong>{isTr ? 'Örnekler:' : 'Examples:'}</strong>
                <ul className="example-list">
                  <li>d/dx[5] = 0</li>
                  <li>d/dx[42] = 0</li>
                  <li>d/dx[π] = 0</li>
                </ul>
              </div>
            </div>

            {/* Constant Multiple Rule */}
            <div className="concept-box">
              <h4 className="concept-title">
                {isTr ? '3. Sabit Çarpan Kuralı' : '3. Constant Multiple Rule'}
              </h4>
              <div className="formula-box">
                <span className="formula-display">{"d/dx[c·f(x)] = c·f'(x)"}</span>
              </div>
              <p className="concept-text">
                {isTr
                  ? 'Sabit bir çarpan türev işleminden dışarı çıkar.'
                  : 'A constant factor can be pulled out of the derivative.'}
              </p>
              <div className="example-box">
                <strong>{isTr ? 'Örnekler:' : 'Examples:'}</strong>
                <ul className="example-list">
                  <li>d/dx[3x<sup>2</sup>] = 3·(2x) = 6x</li>
                  <li>d/dx[5x<sup>3</sup>] = 5·(3x<sup>2</sup>) = 15x<sup>2</sup></li>
                </ul>
              </div>
            </div>

            {/* Sum Rule */}
            <div className="concept-box">
              <h4 className="concept-title">
                {isTr ? '4. Toplam Kuralı (Sum Rule)' : '4. Sum Rule'}
              </h4>
              <div className="formula-box">
                <span className="formula-display">{"d/dx[f(x) + g(x)] = f'(x) + g'(x)"}</span>
              </div>
              <p className="concept-text">
                {isTr
                  ? 'Toplanan fonksiyonların türevi, türevlerin toplamına eşittir.'
                  : 'The derivative of a sum is the sum of the derivatives.'}
              </p>
              <div className="example-box">
                <strong>{isTr ? 'Örnekler:' : 'Examples:'}</strong>
                <ul className="example-list">
                  <li>d/dx[x<sup>2</sup> + x<sup>3</sup>] = 2x + 3x<sup>2</sup></li>
                  <li>d/dx[3x<sup>2</sup> + 5x + 2] = 6x + 5 + 0 = 6x + 5</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Advanced Tab */}
        {activeTab === 'advanced' && (
          <div
            id="panel-rules-advanced"
            role="tabpanel"
            aria-labelledby="tab-rules-advanced"
            className="lesson-content"
          >
            <h3 className="section-title">
              {isTr ? 'İleri Düzey Kurallar' : 'Advanced Rules'}
            </h3>

            {/* Product Rule */}
            <div className="concept-box">
              <h4 className="concept-title">
                {isTr ? '5. Çarpım Kuralı (Product Rule)' : '5. Product Rule'}
              </h4>
              <div className="formula-box">
                <span className="formula-display">
                  {"d/dx[f(x)·g(x)] = f'(x)·g(x) + f(x)·g'(x)"}
                </span>
              </div>
              <p className="concept-text">
                {isTr
                  ? 'İki fonksiyonun çarpımının türevi: ilkinin türevi × ikinci + ilk × ikincinin türevi'
                  : "The derivative of a product: first's derivative × second + first × second's derivative"}
              </p>
              <div className="example-box">
                <strong>{isTr ? 'Örnek:' : 'Example:'}</strong>
                <p>
                  {isTr ? 'f(x) = x² ve g(x) = x³ için:' : 'For f(x) = x² and g(x) = x³:'}
                </p>
                <ul className="example-list">
                  <li>{"f'(x) = 2x, g'(x) = 3x"}<sup>2</sup></li>
                  <li>d/dx[x<sup>2</sup>·x<sup>3</sup>] = (2x)·(x<sup>3</sup>) + (x<sup>2</sup>)·(3x<sup>2</sup>)</li>
                  <li>= 2x<sup>4</sup> + 3x<sup>4</sup> = 5x<sup>4</sup></li>
                </ul>
              </div>
              <div className="warning-box">
                <strong>⚠️ {isTr ? 'Dikkat:' : 'Warning:'}</strong>
                <p>
                  {isTr
                    ? 'Çarpım kuralı çarpanların türevlerinin çarpımı DEĞİLDİR!'
                    : 'The product rule is NOT the product of the derivatives!'}
                </p>
                <p>
                  {"❌ d/dx[f·g] ≠ f'·g'"}  
                  <br />
                  {"✅ d/dx[f·g] = f'·g + f·g'"}
                </p>
              </div>
            </div>

            {/* Quotient Rule */}
            <div className="concept-box">
              <h4 className="concept-title">
                {isTr ? '6. Bölüm Kuralı (Quotient Rule)' : '6. Quotient Rule'}
              </h4>
              <div className="formula-box">
                <span className="formula-display">
                  {"d/dx[f(x)/g(x)] = [f'(x)·g(x) − f(x)·g'(x)] / [g(x)]²"}
                </span>
              </div>
              <p className="concept-text">
                {isTr
                  ? 'Bölüm kuralı: (payın türevi × payda − pay × paydanın türevi) / payda²'
                  : 'Quotient rule: (derivative of numerator × denominator − numerator × derivative of denominator) / denominator²'}
              </p>
              <div className="example-box">
                <strong>{isTr ? 'Örnek:' : 'Example:'}</strong>
                <p>
                  {isTr ? 'f(x) = x² / x için:' : 'For f(x) = x² / x:'}
                </p>
                <ul className="example-list">
                  <li>
                    {isTr ? 'Pay: x², türevi 2x' : 'Numerator: x², derivative 2x'}
                  </li>
                  <li>
                    {isTr ? 'Payda: x, türevi 1' : 'Denominator: x, derivative 1'}
                  </li>
                  <li>d/dx[x<sup>2</sup>/x] = [(2x)·x − (x<sup>2</sup>)·1] / x²</li>
                  <li>= [2x<sup>2</sup> − x<sup>2</sup>] / x² = x² / x² = 1</li>
                </ul>
              </div>
              <div className="tip-box">
                <strong>💡 {isTr ? 'İpucu:' : 'Tip:'}</strong>
                <p>
                  {isTr
                    ? 'Bölüm kuralını hatırlamak için: "Lo d-Hi minus Hi d-Lo over Lo-Lo"'
                    : 'To remember: "Lo d-Hi minus Hi d-Lo over Lo-Lo"'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Examples Tab */}
        {activeTab === 'examples' && (
          <div
            id="panel-rules-examples"
            role="tabpanel"
            aria-labelledby="tab-rules-examples"
            className="lesson-content"
          >
            <h3 className="section-title">
              {isTr ? 'Adım Adım Örnekler' : 'Step-by-Step Examples'}
            </h3>

            {/* Example 1 */}
            <div className="concept-box">
              <h4 className="concept-title">
                {isTr ? 'Örnek 1: Polinom Türevi' : 'Example 1: Polynomial Derivative'}
              </h4>
              <p className="concept-text">
                {isTr ? 'f(x) = 3x² + 5x + 2 türevini bulalım:' : "Find the derivative of f(x) = 3x² + 5x + 2:"}
              </p>
              <div className="step-box">
                <p><strong>{isTr ? 'Adım 1:' : 'Step 1:'}</strong> {isTr ? 'Her terimi ayrı türevle' : 'Differentiate each term'}</p>
                <ul className="example-list">
                  <li>d/dx[3x²] = 3·(2x) = 6x</li>
                  <li>d/dx[5x] = 5·(1) = 5</li>
                  <li>d/dx[2] = 0</li>
                </ul>
                <p><strong>{isTr ? 'Adım 2:' : 'Step 2:'}</strong> {isTr ? 'Topla' : 'Add them up'}</p>
                <p className="result-box">{"f'(x) = 6x + 5"}</p>
              </div>
            </div>

            {/* Example 2 */}
            <div className="concept-box">
              <h4 className="concept-title">
                {isTr ? 'Örnek 2: Çarpım Kuralı' : 'Example 2: Product Rule'}
              </h4>
              <p className="concept-text">
                {isTr ? 'f(x) = (x² + 1)(x³ − 2) türevini bulalım:' : "Find the derivative of f(x) = (x² + 1)(x³ − 2):"}
              </p>
              <div className="step-box">
                <p><strong>{isTr ? 'Adım 1:' : 'Step 1:'}</strong> {isTr ? 'Fonksiyonları tanımla' : 'Identify functions'}</p>
                <ul className="example-list">
                  <li>{"u(x) = x² + 1, u'(x) = 2x"}</li>
                  <li>{"v(x) = x³ − 2, v'(x) = 3x²"}</li>
                </ul>
                <p><strong>{isTr ? 'Adım 2:' : 'Step 2:'}</strong> {isTr ? 'Çarpım kuralını uygula' : 'Apply product rule'}</p>
                <p>{"f'(x) = u'·v + u·v'"}</p>
                <p>{"f'(x) = (2x)(x³ − 2) + (x² + 1)(3x²)"}</p>
                <p><strong>{isTr ? 'Adım 3:' : 'Step 3:'}</strong> {isTr ? 'Sadeleştir' : 'Simplify'}</p>
                <p className="result-box">{"f'(x) = 2x"}<sup>4</sup>{" − 4x + 3x"}<sup>4</sup>{" + 3x² = 5x"}<sup>4</sup>{" + 3x² − 4x"}</p>
              </div>
            </div>

            {/* Example 3 */}
            <div className="concept-box">
              <h4 className="concept-title">
                {isTr ? 'Örnek 3: Bölüm Kuralı' : 'Example 3: Quotient Rule'}
              </h4>
              <p className="concept-text">
                {isTr ? 'f(x) = (x² + 1) / (x − 1) türevini bulalım:' : "Find the derivative of f(x) = (x² + 1) / (x − 1):"}
              </p>
              <div className="step-box">
                <p><strong>{isTr ? 'Adım 1:' : 'Step 1:'}</strong> {isTr ? 'Pay ve paydayı belirle' : 'Identify numerator and denominator'}</p>
                <ul className="example-list">
                  <li>{"u(x) = x² + 1, u'(x) = 2x"}</li>
                  <li>{"v(x) = x − 1, v'(x) = 1"}</li>
                </ul>
                <p><strong>{isTr ? 'Adım 2:' : 'Step 2:'}</strong> {isTr ? 'Bölüm kuralını uygula' : 'Apply quotient rule'}</p>
                <p>{"f'(x) = [u'·v − u·v'] / v²"}</p>
                <p>{"f'(x) = [(2x)(x − 1) − (x² + 1)(1)] / (x − 1)²"}</p>
                <p><strong>{isTr ? 'Adım 3:' : 'Step 3:'}</strong> {isTr ? 'Sadeleştir' : 'Simplify'}</p>
                <p>{"f'(x) = [2x² − 2x − x² − 1] / (x − 1)²"}</p>
                <p className="result-box">{"f'(x) = (x² − 2x − 1) / (x − 1)²"}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
