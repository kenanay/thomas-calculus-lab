'use client';

import {useState} from 'react';

type GraphingLessonProps = Readonly<{
  locale: string;
}>;

type LessonTab = 'windows' | 'aliasing' | 'asymptotes' | 'ai';

export function GraphingLesson({locale}: GraphingLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<LessonTab>('windows');

  return (
    <article
      className="function-lesson-panel"
      role="region"
      aria-label={isTr ? 'Grafik Yazılımları Dersi' : 'Graphing Software Lesson'}
    >
      <header className="lesson-header">
        <div className="lesson-source-tag">
          <span className="source-pill thomas-pill">Thomas’ Calculus 13e §1.4 (s. 29)</span>
          <span className="source-pill ai-pill">
            {isTr ? 'AI Köprüsü: Kayıp Yüzeyi (Loss Surface) Görselleştirme' : 'AI Bridge: Loss Surface Visualization'}
          </span>
        </div>
        <h2 className="lesson-title">
          {isTr
            ? '1.4 Bilgisayar ve Hesap Makineleri ile Grafik Çizimi'
            : '1.4 Graphing with Software and Calculators'}
        </h2>
        <p className="lesson-lead">
          {isTr
            ? 'Bilgisayarlar fonksiyonların gerçek eğrilerini değil, ayrık örnekleme noktalarını çizer. Görüntüleme pencereleri, aliasing (örtüşme) tuzakları, sahte asimptotlar ve modern makine öğreniminde kayıp yüzeyi görselleştirmesi üzerine 15 katmanlı kılavuz.'
            : 'Computers render discrete samples rather than continuous curves. A 15-layer guide on viewing windows, aliasing artifacts, misleading asymptotes, and neural loss surface visualization.'}
        </p>
      </header>

      {/* Tabs */}
      <div className="lesson-nav-tabs" role="tablist" aria-label={isTr ? 'Ders Bölümleri' : 'Lesson Sections'}>
        <button
          type="button"
          role="tab"
          id="tab-graph-windows"
          aria-selected={activeTab === 'windows'}
          aria-controls="panel-graph-windows"
          className={`lesson-nav-btn ${activeTab === 'windows' ? 'active' : ''}`}
          onClick={() => setActiveTab('windows')}
        >
          {isTr ? '1. Pencere Tuzakları' : '1. Window Pitfalls'}
        </button>
        <button
          type="button"
          role="tab"
          id="tab-graph-aliasing"
          aria-selected={activeTab === 'aliasing'}
          aria-controls="panel-graph-aliasing"
          className={`lesson-nav-btn ${activeTab === 'aliasing' ? 'active' : ''}`}
          onClick={() => setActiveTab('aliasing')}
        >
          {isTr ? '2. Nyquist & Aliasing' : '2. Nyquist & Aliasing'}
        </button>
        <button
          type="button"
          role="tab"
          id="tab-graph-asymptotes"
          aria-selected={activeTab === 'asymptotes'}
          aria-controls="panel-graph-asymptotes"
          className={`lesson-nav-btn ${activeTab === 'asymptotes' ? 'active' : ''}`}
          onClick={() => setActiveTab('asymptotes')}
        >
          {isTr ? '3. Sahte Asimptotlar' : '3. False Asymptotes'}
        </button>
        <button
          type="button"
          role="tab"
          id="tab-graph-ai"
          aria-selected={activeTab === 'ai'}
          aria-controls="panel-graph-ai"
          className={`lesson-nav-btn ${activeTab === 'ai' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai')}
        >
          {isTr ? '4. Yapay Zekâ Bağı' : '4. AI Connection'}
        </button>
      </div>

      {/* Tab 1: Window Pitfalls (Layers 1-4) */}
      {activeTab === 'windows' && (
        <div id="panel-graph-windows" role="tabpanel" aria-labelledby="tab-graph-windows" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">01–02</span>{' '}
              {isTr ? 'Büyük Resim: Görüntüleme Penceresi Seçimi' : 'The Big Picture: Selecting Viewing Windows'}
            </h3>
            <p>
              {isTr
                ? 'Bir grafik hesap makinesi veya çizim yazılımı kullandığınızda ilk yapmanız gereken şey görüntüleme penceresini [x_min, x_max] × [y_min, y_max] belirlemektir. Ancak yanlış pencere, fonksiyonun en can alıcı özelliklerini gizleyebilir.'
                : 'When plotting a function on a graphing utility, the primary decision is choosing the viewing window [x_min, x_max] × [y_min, y_max]. An inappropriate window can completely obscure essential mathematical features.'}
            </p>
            <div className="callout-box">
              <strong>{isTr ? 'Klasik Örnek: f(x) = x³ - 49x' : 'Classic Example: f(x) = x³ - 49x'}</strong>
              <p>
                {isTr
                  ? 'Eğer pencereyi [-3, 3] × [-60, 60] seçerseniz, grafik yalnızca orijinde tek bir kökü olan basit bir kıvrım gibi görünür. Oysa x = ±7 kökleri pencerenin hemen dışında gizlidir! Doğru pencere [-10, 10] × [-150, 150] seçildiğinde fonksiyonun gerçek kübik karakteri ve üç kökü ortaya çıkar.'
                  : 'If you choose the window [-3, 3] × [-60, 60], the curve appears to have only a single root at the origin. The real roots x = ±7 lie just outside the frame! Expanding to [-10, 10] × [-150, 150] reveals the true three-root cubic morphology.'}
              </p>
            </div>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">03–04</span>{' '}
              {isTr ? 'Ölçek Orantısızlığı (Aspect Ratio Distortions)' : 'Aspect Ratio Distortions'}
            </h3>
            <p>
              {isTr
                ? 'X eksenindeki 1 birim ile Y eksenindeki 1 birim ekranda eşit piksel genişliğine sahip değilse (örneğin X: 1 birim = 50px, Y: 1 birim = 2px), çemberler elips gibi görünür ve dik doğruların 90° lik dikliği bozulur. Eşit ölçekleme (square window) geometrik doğruluk için esastır.'
                : 'Unless pixels per unit are equal across both axes (e.g. 1 unit X = 50px vs 1 unit Y = 2px), circles distort into ellipses and perpendicular lines appear skewed. An equal aspect ratio (square window) is critical for geometric fidelity.'}
            </p>
          </section>
        </div>
      )}

      {/* Tab 2: Nyquist & Aliasing (Layers 5-8) */}
      {activeTab === 'aliasing' && (
        <div id="panel-graph-aliasing" role="tabpanel" aria-labelledby="tab-graph-aliasing" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">05–06</span>{' '}
              {isTr ? 'Ayrık Örnekleme ve Aliasing (Örtüşme) Yanılsaması' : 'Discrete Sampling & Aliasing Artifacts'}
            </h3>
            <p>
              {isTr
                ? 'Yazılımlar eğrileri sonsuz sayıda noktayla çizemez; belirli aralıklarla N tane örnek nokta alır ve bu noktaları düz çizgilerle birleştirir. Eğer fonksiyonun salınım frekansı örnekleme sıklığına kıyasla çok yüksekse, "Aliasing" (örtüşme) meydana gelir.'
                : 'Software utilities cannot evaluate infinite continuum points; they evaluate N discrete samples and connect them with line segments. If the function oscillates faster than the sampling frequency, "Aliasing" creates synthetic illusions.'}
            </p>
            <div className="formula-highlight">
              <code>f(x) = sin(50x) &nbsp;⟹&nbsp; T = 2π / 50 ≈ 0.1256 rad</code>
            </div>
            <p>
              {isTr
                ? 'Nyquist-Shannon Örnekleme Teoremi: Bir dalgayı doğru yakalayabilmek için her periyotta en az 2 örnek alınmalıdır (Δx < T / 2). Eğer 0 ile 2 aralığında sadece 15 nokta alırsanız, Δx ≈ 0.14 olur ve ekranda gerçeğiyle hiç alakası olmayan yavaş salınımlı sahte bir dalga görürsünüz!'
                : 'Nyquist-Shannon Sampling Theorem: Faithfully capturing a signal requires at least 2 samples per period (Δx < T / 2). Evaluating over [0, 2] with only 15 points yields Δx ≈ 0.14, displaying a completely fictional low-frequency pseudo-wave!'}
            </p>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">07–08</span>{' '}
              {isTr ? 'Yüksek Frekanslı Gürültü ve İnce Detaylar' : 'High-Frequency Noise & Micro-Textures'}
            </h3>
            <p>
              {isTr
                ? 'f(x) = cos(x) + 0.05 sin(120x) gibi bir fonksiyonda, ana taşıyıcı kosinüs iken üzerine eklenmiş 120 rad/s frekansında mikro bir parazit vardır. Kaba örnekleme bu paraziti tamamen yutar; eğri pürüzsüz görünür. Ancak çözünürlüğü artırdığınızda gerçek dalgalanma görünür hale gelir.'
                : 'In f(x) = cos(x) + 0.05 sin(120x), a high-frequency (120 rad/s) micro-ripple rides atop the carrier cosine wave. Coarse sampling masks the ripple entirely, falsely depicting a smooth curve. Increasing resolution exposes the true micro-oscillations.'}
            </p>
          </section>
        </div>
      )}

      {/* Tab 3: False Asymptotes (Layers 9-11, 13-14) */}
      {activeTab === 'asymptotes' && (
        <div id="panel-graph-asymptotes" role="tabpanel" aria-labelledby="tab-graph-asymptotes" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">09–10</span>{' '}
              {isTr ? 'Düşey Asimptotlarda Sahte Çizgi Hatası' : 'False Vertical Line Artifact at Asymptotes'}
            </h3>
            <p>
              {isTr
                ? 'f(x) = 1 / (x - 2) fonksiyonunda x = 2 düşey asimptottur. x < 2 iken f(x) → -∞, x > 2 iken f(x) → +∞ olur. Fonksiyon x = 2 de tanımsızdır.'
                : 'For f(x) = 1 / (x - 2), x = 2 is a vertical asymptote. As x approaches 2 from the left, f(x) → -∞; from the right, f(x) → +∞. The function is undefined at x = 2.'}
            </p>
            <p>
              {isTr
                ? 'Naive (ilkel) çizim algoritmaları x = 1.99 daki (-100) noktası ile x = 2.01 deki (+100) noktasını düz bir çizgiyle birleştirir! Öğrenci bu çizgiyi fonksiyonun dikey bir parçası zanneder. Akıllı (smart) algoritmalar ise türev/eğim sıçramasını tespit ederek grafiği iki ayrı sürekli kola böler.'
                : 'Naive plotting routines connect sample (1.99, -100) directly to (2.01, +100) with a vertical line segment! Students often mistake this artifact for a vertical part of the graph. Smart algorithms detect the asymptote jump and decouple the branches.'}
            </p>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">13–14</span>{' '}
              {isTr ? 'Sayısal Yuvarlama ve Sık Yapılan Hatalar' : 'Numeric Precision & Common Mistakes'}
            </h3>
            <ul className="lesson-bullets">
              <li>
                <strong>Grafiğe Körlemesine Güvenme:</strong>{' '}
                {isTr
                  ? 'Bir bilgisayar grafiği asla matematiksel ispat yerine geçmez; yalnız bir ipucu ve sezgisel keşif aracıdır.'
                  : 'A computer plot is never a substitute for rigorous proof; it serves solely as an exploratory hypothesis generator.'}
              </li>
              <li>
                <strong>Pencereyi Genişletmeyi Unutmak:</strong>{' '}
                {isTr
                  ? 'Her zaman fonksiyonun köklerini, asimptotlarını ve limitlerini cebirsel olarak analiz edip pencereyi buna göre ayarlayın.'
                  : 'Always analyze domain, roots, and asymptotic limits algebraically before trusting a default window.'}
              </li>
            </ul>
          </section>
        </div>
      )}

      {/* Tab 4: AI Connection (Layer 12, 15) */}
      {activeTab === 'ai' && (
        <div id="panel-graph-ai" role="tabpanel" aria-labelledby="tab-graph-ai" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">12</span>{' '}
              {isTr ? 'Yapay Zekâ Köprüsü: Kayıp Yüzeyi (Loss Surface) Görselleştirmesi' : 'AI Bridge: Loss Surface Visualization'}
            </h3>
            <p>
              {isTr
                ? 'Milyarlarca parametreli derin yapay sinir ağlarında modelin eğitim başarısını optimize eden kayıp yüzeyini (loss landscape) 2B/3B olarak görselleştirmek isteriz (Li et al., "Visualizing the Loss Landscape of Neural Nets").'
                : 'In deep neural networks with billions of parameters, visualizing the high-dimensional loss landscape in 2D/3D (Li et al., "Visualizing the Loss Landscape of Neural Nets") is essential to understand optimization dynamics.'}
            </p>
            <p>
              {isTr
                ? 'Buradaki Thomas 1.4 dersi doğrudan yapay zekâya uzanır: Eğer loss yüzeyini kaba ızgaralarla örneklersek, dar ve keskin yerel minimumları (sharp minima) tamamen kaçırabilir veya düzensiz bir yüzeyi pürüzsüz sanabiliriz! Benzer şekilde adversarial perturbation (düşmanca gürültü), insan gözünün kaba örneklemede fark edemediği yüksek frekanslı sinüs dalgaları gibidir.'
                : 'The principles of Thomas §1.4 translate directly to AI: Coarse grid sampling can entirely miss sharp local minima or produce misleadingly smooth projections. Furthermore, adversarial perturbations operate like imperceptible high-frequency ripples that fool neural classifiers.'}
            </p>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">15</span>{' '}
              {isTr ? 'Özet ve Kendini Sınama' : 'Summary & Self-Check'}
            </h3>
            <div className="self-check-box">
              <p>
                <strong>{isTr ? 'Soru 1:' : 'Question 1:'}</strong>{' '}
                {isTr
                  ? 'f(x) = sin(100x) fonksiyonunun [0, 1] aralığında aliasing olmadan çizilebilmesi için en az kaç örnek nokta gerekir?'
                  : 'What is the minimum number of samples needed to plot f(x) = sin(100x) over [0, 1] without aliasing?'}
              </p>
              <p className="answer-reveal">
                <em>{isTr ? 'Cevap:' : 'Answer:'}</em> Periyot T = 2π / 100 ≈ 0.0628. Nyquist kuralı: Δx &lt; 0.0314. [0, 1] aralığında en az{' '}
                <strong>{isTr ? 'N ≥ 33 nokta (ideal olarak 100+ nokta)' : 'N ≥ 33 points (ideally 100+ points)'}</strong> gereklidir.
              </p>
            </div>
          </section>
        </div>
      )}
    </article>
  );
}
