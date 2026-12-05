'use client';

import React, { useState } from 'react';

type RateOfChangeLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'fundamentals' | 'acceleration' | 'examples';

export function RateOfChangeLesson({ locale }: RateOfChangeLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('fundamentals');

  return (
    <section className="lesson-panel" aria-labelledby="roc-lesson-heading">
      <div className="panel-header">
        <h2 id="roc-lesson-heading" className="panel-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Değişim Oranı Olarak Türev'
            : '📚 15-Layer Pedagogy: The Derivative as a Rate of Change'}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §3.4 (s. 146)"}</span>
      </div>

      {/* Tabs */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-roc-fundamentals"
          aria-selected={activeTab === 'fundamentals'}
          aria-controls="panel-roc-fundamentals"
          className={`tab-btn ${activeTab === 'fundamentals' ? 'active' : ''}`}
          onClick={() => setActiveTab('fundamentals')}
        >
          {isTr ? '1. Konum, Hız ve Sürat' : '1. Position, Velocity & Speed'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-roc-acceleration"
          aria-selected={activeTab === 'acceleration'}
          aria-controls="panel-roc-acceleration"
          className={`tab-btn ${activeTab === 'acceleration' ? 'active' : ''}`}
          onClick={() => setActiveTab('acceleration')}
        >
          {isTr ? '2. İvme ve Hareket Dinamiği' : '2. Acceleration & Dynamics'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-roc-examples"
          aria-selected={activeTab === 'examples'}
          aria-controls="panel-roc-examples"
          className={`tab-btn ${activeTab === 'examples' ? 'active' : ''}`}
          onClick={() => setActiveTab('examples')}
        >
          {isTr ? '3. Thomas Örnekleri' : '3. Thomas Examples'}
        </button>
      </div>

      <div className="lesson-content">
        {/* Tab 1: Fundamentals */}
        {activeTab === 'fundamentals' && (
          <div
            id="panel-roc-fundamentals"
            role="tabpanel"
            aria-labelledby="tab-roc-fundamentals"
            className="tab-content"
          >
            <div className="concept-box">
              <h3 className="concept-title">
                {isTr ? 'Ortalama Değişim Oranından Anlık Hıza' : 'From Average Rate to Instantaneous Velocity'}
              </h3>
              <p className="concept-text">
                {isTr
                  ? 'Bir parçacık bir doğru boyunca hareket ediyorsa, konumu zamanın fonksiyonu olarak s = f(t) ile verilir. t ile t + Δt arasındaki ortalama hız, konumdaki değişimin geçen zamana oranıdır:'
                  : 'If a particle moves along a coordinate line, its position is given as a function of time s = f(t). The average velocity over [t, t + Δt] is displacement divided by elapsed time:'}
              </p>
              <div className="formula-box">
                <span className="formula-display">
                  {"v_{\\text{ort}} = \\frac{\\Delta s}{\\Delta t} = \\frac{f(t + \\Delta t) - f(t)}{\\Delta t}"}
                </span>
              </div>
              <p className="concept-text">
                {isTr
                  ? 'Δt sıfıra yaklaşırken bu oranın limiti, t anındaki anlık hızı (velocity) tanımlar:'
                  : 'As Δt approaches zero, the limit of this average rate defines the instantaneous velocity:'}
              </p>
              <div className="formula-box">
                <span className="formula-display">
                  {"v(t) = \\frac{ds}{dt} = \\lim_{\\Delta t \\to 0} \\frac{f(t + \\Delta t) - f(t)}{\\Delta t} = s'(t)"}
                </span>
              </div>
            </div>

            <div className="concept-box">
              <h3 className="concept-title">
                {isTr ? 'Hız (Velocity) ile Sürat (Speed) Arasındaki Kritik Fark' : 'Critical Distinction: Velocity vs Speed'}
              </h3>
              <p className="concept-text">
                {isTr
                  ? 'Hız (velocity) yönlü bir büyüklüktür ve pozitif veya negatif olabilir. Sürat (speed) ise hızın mutlak değeridir; yön içermez:'
                  : 'Velocity is a signed quantity that indicates both rate and direction of motion. Speed is the absolute value of velocity without direction:'}
              </p>
              <div className="formula-box">
                <span className="formula-display">
                  {"\\text{Sürat (Speed)} = |v(t)| = \\left| \\frac{ds}{dt} \\right|"}
                </span>
              </div>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>{isTr ? 'Koşul' : 'Condition'}</th>
                      <th>{isTr ? 'Hareket Yönü' : 'Direction'}</th>
                      <th>{isTr ? 'Fiziksel Anlam' : 'Physical Meaning'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"v(t) > 0"}</td>
                      <td>{isTr ? 'İleri / Yukarı' : 'Forward / Upward'}</td>
                      <td>{isTr ? 'Konum s(t) artıyor' : 'Position s(t) is increasing'}</td>
                    </tr>
                    <tr>
                      <td>{"v(t) < 0"}</td>
                      <td>{isTr ? 'Geri / Aşağı' : 'Backward / Downward'}</td>
                      <td>{isTr ? 'Konum s(t) azalıyor' : 'Position s(t) is decreasing'}</td>
                    </tr>
                    <tr>
                      <td>{"v(t) = 0"}</td>
                      <td>{isTr ? 'Anlık Duraklama' : 'Instantaneously at Rest'}</td>
                      <td>{isTr ? 'Olası yön değiştirme noktası' : 'Potential turnaround point'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Acceleration & Dynamics */}
        {activeTab === 'acceleration' && (
          <div
            id="panel-roc-acceleration"
            role="tabpanel"
            aria-labelledby="tab-roc-acceleration"
            className="tab-content"
          >
            <div className="concept-box">
              <h3 className="concept-title">
                {isTr ? 'İvme (Acceleration) ve Sarsıntı (Jerk)' : 'Acceleration and Jerk'}
              </h3>
              <p className="concept-text">
                {isTr
                  ? 'İvme, hızın zamana göre türevidir; yani konumun ikinci türevidir. Sarsıntı (jerk) ise ivmenin değişim oranıdır (üçüncü türev):'
                  : 'Acceleration is the derivative of velocity with respect to time, which is the second derivative of position. Jerk is the rate of change of acceleration:'}
              </p>
              <div className="formula-box">
                <span className="formula-display">
                  {"a(t) = \\frac{dv}{dt} = \\frac{d^2s}{dt^2} = v'(t) = s''(t), \\quad j(t) = \\frac{da}{dt} = s'''(t)"}
                </span>
              </div>
            </div>

            <div className="concept-box">
              <h3 className="concept-title">
                {isTr ? 'Hızlanıyor mu, Yavaşlıyor mu? (Sign Rule)' : 'Speeding Up vs Slowing Down (Sign Rule)'}
              </h3>
              <p className="concept-text">
                {isTr
                  ? 'Günlük dilde pozitif ivme hızlanma sanılır; ancak fizikte hızlanma veya yavaşlama HIZ ile İVMENİN işaretlerinin uyumuna bağlıdır:'
                  : 'Common language equates positive acceleration with speeding up; however, physics dictates that speeding up depends on the mutual signs of velocity and acceleration:'}
              </p>
              <div className="table-responsive">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>v(t)</th>
                      <th>a(t)</th>
                      <th>v · a</th>
                      <th>{isTr ? 'Hareket Durumu' : 'State'}</th>
                      <th>{isTr ? 'Açıklama' : 'Explanation'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>+</td>
                      <td>+</td>
                      <td>+</td>
                      <td><span className="badge badge-success">{isTr ? 'Hızlanıyor' : 'Speeding Up'}</span></td>
                      <td>{isTr ? 'İleri gidiyor ve hızı artıyor' : 'Moving forward and gaining speed'}</td>
                    </tr>
                    <tr>
                      <td>+</td>
                      <td>-</td>
                      <td>-</td>
                      <td><span className="badge badge-warning">{isTr ? 'Yavaşlıyor' : 'Slowing Down'}</span></td>
                      <td>{isTr ? 'İleri gidiyor fakat fren yapıyor' : 'Moving forward but braking'}</td>
                    </tr>
                    <tr>
                      <td>-</td>
                      <td>-</td>
                      <td>+</td>
                      <td><span className="badge badge-success">{isTr ? 'Hızlanıyor' : 'Speeding Up'}</span></td>
                      <td>{isTr ? 'Geri gidiyor ve geri hızı artıyor' : 'Moving backward and gaining reverse speed'}</td>
                    </tr>
                    <tr>
                      <td>-</td>
                      <td>+</td>
                      <td>-</td>
                      <td><span className="badge badge-warning">{isTr ? 'Yavaşlıyor' : 'Slowing Down'}</span></td>
                      <td>{isTr ? 'Geri gidiyor fakat ileri kuvvet yavaşlatıyor' : 'Moving backward but forward force brakes it'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Thomas Examples */}
        {activeTab === 'examples' && (
          <div
            id="panel-roc-examples"
            role="tabpanel"
            aria-labelledby="tab-roc-examples"
            className="tab-content"
          >
            <div className="concept-box">
              <h3 className="concept-title">
                {isTr ? 'Thomas Örnek 2: s(t) = t³ − 6t² + 9t' : 'Thomas Example 2: s(t) = t³ − 6t² + 9t'}
              </h3>
              <p className="concept-text">
                {isTr
                  ? 'Yatay koordinat doğrusunda hareket eden bir parçacığın konum denklemini adım adım inceleyelim:'
                  : 'Examine the motion of a particle along a horizontal coordinate axis:'}
              </p>
              <ul className="example-list">
                <li>{"s(t) = t^3 - 6t^2 + 9t = t(t-3)^2"}</li>
                <li>{"v(t) = s'(t) = 3t^2 - 12t + 9 = 3(t-1)(t-3)"}</li>
                <li>{"a(t) = v'(t) = 6t - 12 = 6(t-2)"}</li>
              </ul>
              <div className="step-box">
                <p><strong>{isTr ? 'Zaman Aralıkları Analizi:' : 'Interval Breakdown:'}</strong></p>
                <p>• <strong>0 ≤ t &lt; 1:</strong> v &gt; 0, a &lt; 0 (v·a &lt; 0) → {isTr ? 'İleri gidiyor, yavaşlıyor.' : 'Moves forward, slowing down.'}</p>
                <p>• <strong>t = 1:</strong> v = 0, s = 4m → {isTr ? 'Anlık duraklama, 1. dönüm noktası.' : 'Instant rest, 1st turnaround point.'}</p>
                <p>• <strong>1 &lt; t &lt; 2:</strong> v &lt; 0, a &lt; 0 (v·a &gt; 0) → {isTr ? 'Geri gidiyor, hızlanıyor!' : 'Moves backward, speeding up!'}</p>
                <p>• <strong>t = 2:</strong> a = 0, v = -3m/s → {isTr ? 'İvme sıfır, maksimum geri sürat.' : 'Zero acceleration, maximum reverse speed.'}</p>
                <p>• <strong>2 &lt; t &lt; 3:</strong> v &lt; 0, a &gt; 0 (v·a &lt; 0) → {isTr ? 'Geri gidiyor, yavaşlıyor.' : 'Moves backward, slowing down.'}</p>
                <p>• <strong>t = 3:</strong> v = 0, s = 0m → {isTr ? 'Anlık duraklama, 2. dönüm noktası.' : 'Instant rest, 2nd turnaround point.'}</p>
                <p>• <strong>t &gt; 3:</strong> v &gt; 0, a &gt; 0 (v·a &gt; 0) → {isTr ? 'İleri gidiyor, hızlanıyor.' : 'Moves forward, speeding up.'}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
