'use client';

import React, {useState} from 'react';

type RatesLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'concept' | 'freefall' | 'examples' | 'ai-gradient';

export function RatesLesson({locale}: RatesLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('concept');

  return (
    <section className="lesson-panel" aria-labelledby="rates-lesson-heading">
      <div className="panel-header">
        <h2 id="rates-lesson-heading" className="panel-title">
          {isTr ? '📚 15 Katmanlı Pedagojik Ders: Değişim Oranları ve Teğetler' : '📚 15-Layer Pedagogy: Rates of Change & Tangents'}
        </h2>
        <span className="source-tag">Thomas’ Calculus 13e §2.1 (s. 59)</span>
      </div>

      {/* Tabs */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-concept"
          aria-selected={activeTab === 'concept'}
          aria-controls="panel-concept"
          className={`tab-btn ${activeTab === 'concept' ? 'active' : ''}`}
          onClick={() => setActiveTab('concept')}
        >
          {isTr ? '1. Sezgi & Sekanttan Teğete' : '1. Intuition & Secant to Tangent'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-freefall"
          aria-selected={activeTab === 'freefall'}
          aria-controls="panel-freefall"
          className={`tab-btn ${activeTab === 'freefall' ? 'active' : ''}`}
          onClick={() => setActiveTab('freefall')}
        >
          {isTr ? '2. Galileo Serbest Düşme s(t)' : '2. Galileo Free Fall s(t)'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-examples"
          aria-selected={activeTab === 'examples'}
          aria-controls="panel-examples"
          className={`tab-btn ${activeTab === 'examples' ? 'active' : ''}`}
          onClick={() => setActiveTab('examples')}
        >
          {isTr ? '3. Çözümlü Örnekler & Tuzaklar' : '3. Worked Examples & Pitfalls'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-ai-gradient"
          aria-selected={activeTab === 'ai-gradient'}
          aria-controls="panel-ai-gradient"
          className={`tab-btn ${activeTab === 'ai-gradient' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-gradient')}
        >
          {isTr ? '4. AI Gradyan İnişi & Sayısal Fark' : '4. AI Gradient Descent & Finite Diff'}
        </button>
      </div>

      {/* Tab 1: Concept & Secant to Tangent */}
      {activeTab === 'concept' && (
        <div id="panel-concept" role="tabpanel" aria-labelledby="tab-concept" className="tab-content-panel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">01–02</span>{' '}
              {isTr ? 'Kanca ve Sezgi: Hız Göstergesi O Anda Ne Ölçüyor?' : 'Hook & Intuition: What Does a Speedometer Measure at an Instant?'}
            </h3>
            <p>
              {isTr
                ? 'Bir otoyolda 100 kilometrelik mesafeyi 1 saatte tamamlayan bir otomobilin ortalama hızı saatte 100 km’dir. Ancak bu, otomobilin yolculuk boyunca her saniye tam 100 km/s hızla gittiği anlamına gelmez. Trafik ışıklarında durmuş veya açık yolda 130 km/s hıza çıkmış olabilir. Peki arabanın hız göstergesi (speedometer) tam bir anda (örneğin t = 2. saniyede) ne ölçmektedir?'
                : 'A car traveling 100 km in 1 hour has an average speed of 100 km/h. But it likely stopped at red lights and sped up to 130 km/h on clear highways. What does the speedometer measure at one exact instant (e.g. at t = 2 seconds)?'}
            </p>
            <p style={{marginTop: '8px'}}>
              {isTr
                ? 'Tam bir "an"ın süresi sıfırdır (Δt = 0). O anda gidilen mesafe de sıfırdır (Δs = 0). Hız formülünü doğrudan yerine koymaya kalkarsak 0/0 tanımsızlığıyla karşılaşırız! Calculus’ün devrimsel buluşu şudur: Zaman aralığını (h = Δt) sıfıra sonsuz yaklaştırarak ortalama hızların yaklaştığı sınırı (limiti) bulmak.'
                : 'An exact instant has zero duration (Δt = 0), during which zero distance is covered (Δs = 0). Direct substitution yields 0/0! Calculus solves this dilemma by observing the limiting trend of average speeds as the time interval h shrinks toward zero.'}
            </p>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">03–04</span>{' '}
              {isTr ? 'Kesin Tanım: Ortalama Değişim Oranı ve Sekant Doğrusu' : 'Formal Definition: Average Rate of Change & Secant Line'}
            </h3>
            <p>
              {isTr
                ? 'y = f(x) fonksiyonunun [x₀, x₀ + h] aralığındaki ortalama değişim oranı (average rate of change), fonksiyondaki değişimin girdideki değişime oranıdır (fark bölümü / difference quotient):'
                : 'The average rate of change of y = f(x) over [x₀, x₀ + h] is the ratio of change in output to change in input (difference quotient):'}
            </p>
            <div className="formula-highlight">
              {'m_sec = Δy / Δx = [f(x₀ + h) - f(x₀)] / h'}
            </div>
            <p style={{marginTop: '10px'}}>
              {isTr
                ? 'Geometrik olarak m_sec, eğri üzerindeki P(x₀, f(x₀)) ve Q(x₀ + h, f(x₀ + h)) noktalarından geçen sekant doğrusunun (secant line) eğimidir. h sıfıra yaklaştıkça Q noktası eğri boyunca P noktasına doğru kayar ve sekant doğrusu eğriye P noktasında teğet olan doğruya (tangent line) dönüşür.'
                : 'Geometrically, m_sec is the slope of the secant line passing through P(x₀, f(x₀)) and Q(x₀ + h, f(x₀ + h)). As h → 0, Q slides along the curve toward P, causing the secant line to rotate and converge to the tangent line at P.'}
            </p>
          </section>
        </div>
      )}

      {/* Tab 2: Free Fall */}
      {activeTab === 'freefall' && (
        <div id="panel-freefall" role="tabpanel" aria-labelledby="tab-freefall" className="tab-content-panel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">05–06</span>{' '}
              {isTr ? 'Galileo Modeli: Serbest Düşen Cisimde Ortalama Hızdan Anlık Hıza' : 'Galileo Free Fall: From Average to Instantaneous Velocity'}
            </h3>
            <p>
              {isTr
                ? 'Hava direnci ihmal edildiğinde serbest düşen bir cismin t saniyede kat ettiği mesafe s(t) = 4.9t² metredir (Thomas s. 59). Cismin t = 2 saniye anındaki anlık hızını bulmak için t = 2 ile t = 2 + h aralığındaki ortalama hızı hesaplayalım:'
                : 'Neglecting air resistance, a heavy object dropped from rest falls s(t) = 4.9t² meters in t seconds (Thomas p. 59). To find the velocity at t = 2 s, we compute average velocity over [2, 2 + h]:'}
            </p>
            <div className="formula-highlight">
              {'v_avg = [s(2 + h) - s(2)] / h = [4.9(2 + h)² - 4.9(4)] / h'}
            </div>
            <p style={{marginTop: '10px'}}>
              {isTr
                ? 'Cebirsel açılım yapalım: (2 + h)² = 4 + 4h + h². İfadeyi yerine koyarsak:'
                : 'Expanding (2 + h)² = 4 + 4h + h² yields:'}
            </p>
            <div className="formula-highlight">
              {'v_avg = [19.6 + 19.6h + 4.9h² - 19.6] / h = [19.6h + 4.9h²] / h = 19.6 + 4.9h'}
            </div>
            <p style={{marginTop: '10px'}}>
              {isTr
                ? 'h ≠ 0 olduğu sürece pay ve paydayı h ile sadeleştirebiliriz! Şimdi h → 0 sınırına baktığımızda 4.9h terimi sıfıra gider ve geriye tam 19.6 m/s kalır. Bu, cismin t = 2 saniyesindeki anlık hızıdır (instantaneous velocity).'
                : 'For any h ≠ 0, we divide out h! As h → 0, 4.9h vanishes, leaving exactly 19.6 m/s. This is the instantaneous velocity at t = 2 s.'}
            </p>
          </section>
        </div>
      )}

      {/* Tab 3: Worked Examples & Pitfalls */}
      {activeTab === 'examples' && (
        <div id="panel-examples" role="tabpanel" aria-labelledby="tab-examples" className="tab-content-panel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">07–09</span>{' '}
              {isTr ? 'Çözümlü Örnekler: Parabol ve Ters Fonksiyon' : 'Worked Examples: Parabola and Reciprocal'}
            </h3>
            <div className="example-box">
              <strong style={{color: '#38bdf8'}}>
                {isTr ? 'Örnek 1: f(x) = x² fonksiyonunun x₀ = 1 noktasındaki teğet eğimi' : 'Example 1: Tangent slope of f(x) = x² at x₀ = 1'}
              </strong>
              <p style={{margin: '6px 0 0 0'}}>
                {'m_sec = [(1 + h)² - 1²] / h = [1 + 2h + h² - 1] / h = (2h + h²) / h = 2 + h.'}
                <br />
                {isTr ? 'h → 0 iken teğet eğimi m_tan = 2. Teğet denklemi: y - 1 = 2(x - 1) → y = 2x - 1.' : 'As h → 0, m_tan = 2. Tangent line: y - 1 = 2(x - 1) → y = 2x - 1.'}
              </p>
            </div>
            <div className="example-box" style={{marginTop: '12px'}}>
              <strong style={{color: '#38bdf8'}}>
                {isTr ? 'Örnek 2: f(x) = 1/x fonksiyonunun x₀ = 2 noktasındaki teğet eğimi' : 'Example 2: Tangent slope of f(x) = 1/x at x₀ = 2'}
              </strong>
              <p style={{margin: '6px 0 0 0'}}>
                {'m_sec = [1/(2 + h) - 1/2] / h = [(2 - (2 + h)) / (2(2 + h))] / h = -h / [2h(2 + h)] = -1 / [2(2 + h)].'}
                <br />
                {isTr ? 'h → 0 iken m_tan = -1 / (2 · 2) = -1/4 = -0.25.' : 'As h → 0, m_tan = -1 / (2 · 2) = -1/4 = -0.25.'}
              </p>
            </div>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">10</span>{' '}
              {isTr ? 'Kritik Tuzak: h = 0 Değerini Doğrudan Yerine Koymak' : 'Critical Pitfall: Substituting h = 0 Directly'}
            </h3>
            <div style={{color: '#fb7185', background: 'rgba(244, 63, 94, 0.1)', padding: '12px', borderRadius: '6px', border: '1px solid #f43f5e'}}>
              <strong>{isTr ? '⚠️ ASLA h = 0 YAZMAYIN!' : '⚠️ NEVER DIRECTLY SUBSTITUTE h = 0!'}</strong>
              <p style={{margin: '6px 0 0 0'}}>
                {isTr
                  ? 'Fark bölümünde h = 0 yazılırsa [f(x₀) - f(x₀)] / 0 = 0/0 tanımsızlığı elde edilir. Doğru yaklaşım: önce h ≠ 0 varsayımıyla paydaki h terimi paranteze alınıp paydadaki h ile sadeleştirilmeli, İŞLEM BİTTİKTEN SONRA h → 0 limitine geçilmelidir.'
                  : 'Setting h = 0 yields [f(x₀) - f(x₀)] / 0 = 0/0. You must first factor out h from the numerator assuming h ≠ 0, cancel with the denominator, and ONLY THEN evaluate the limit as h approaches 0.'}
              </p>
            </div>
          </section>
        </div>
      )}

      {/* Tab 4: AI & Finite Differences */}
      {activeTab === 'ai-gradient' && (
        <div id="panel-ai-gradient" role="tabpanel" aria-labelledby="tab-ai-gradient" className="tab-content-panel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">11–12</span>{' '}
              {isTr ? 'Yapay Zekâ Köprüsü: Gradyan İnişi ve Sayısal Doğrulama (Gradcheck)' : 'AI Bridge: Gradient Descent & Numerical Gradcheck'}
            </h3>
            <p>
              {isTr
                ? 'Büyük dil modelleri (LLM) ve derin sinir ağları milyarlarca ağırlık parametresine (θ) sahiptir. Bir tahmin hatasını (Loss) minimize etmek için ağırlıklar teğet eğiminin (gradyanın) tersi yönünde güncellenir:'
                : 'Deep neural networks and LLMs optimize billions of weights (θ) by stepping against the loss gradient (tangent slope):'}
            </p>
            <div className="formula-highlight">
              {'θ ← θ - η · ∇L(θ)'}
            </div>
            <p style={{marginTop: '10px'}}>
              {isTr
                ? 'Eğer gradyan pozitifse ağırlığı azaltırız; negatifse artırırız. Teğetin eğimi modelin "en dik iniş yönünü" gösterir. PyTorch gibi kütüphaneler analitik Autograd motorunu test ederken merkezi fark (Central Difference) yöntemini kullanır çünkü Taylor serisi gereği merkezi farkın hatası O(h²) iken ileri farkın hatası O(h)’dir.'
                : 'Positive gradient means decrease the weight; negative means increase. Central differences (O(h²)) are standard in frameworks like PyTorch for gradient checking because they eliminate first-order error.'}
            </p>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">13–15</span>{' '}
              {isTr ? 'Kayan Nokta İptali ve Kaynak Bildirimi' : 'Catastrophic Cancellation & Attribution'}
            </h3>
            <p>
              {isTr
                ? '64-bit IEEE 754 float sayılarında h < 10⁻¹⁴ seçildiğinde f(x+h) ile f(x) değerleri bellekte birbirine o kadar yaklaşır ki mantis bitleri sıfırlanır ve çıkarma işlemi devasa yuvarlama gürültüsü üretir. Bu yüzden pratik gradcheck testlerinde h = 10⁻⁵ veya 10⁻⁸ altın oranı tercih edilir.'
                : 'In 64-bit floating point math, h < 10⁻¹⁴ causes catastrophic cancellation where significant digits vanish. Therefore, real-world numerical tests use h ≈ 10⁻⁵ to 10⁻⁸.'}
            </p>
            <div style={{fontSize: '12px', color: '#8b949e', marginTop: '10px'}}>
              <strong>{isTr ? 'Kaynak: ' : 'Source: '}</strong>
              Thomas’ Calculus 13e Bölüm 2.1 (s. 59). Geliştirici: Kenan AY.
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
