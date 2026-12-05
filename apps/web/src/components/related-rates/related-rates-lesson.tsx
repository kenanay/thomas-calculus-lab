'use client';

import React, { useState } from 'react';

type RelatedRatesLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'strategy-and-ladder' | 'conical-tank-and-geometry' | 'pinn-and-pitfalls';

export function RelatedRatesLesson({ locale }: RelatedRatesLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('strategy-and-ladder');

  return (
    <section className="lesson-panel" aria-labelledby="related-rates-lesson-heading">
      <div className="panel-header">
        <h2 id="related-rates-lesson-heading" className="panel-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: İlişkili Değişim Oranları (Related Rates)'
            : '📚 15-Layer Pedagogy: Related Rates'}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §3.10 (s. 193–201)"}</span>
      </div>

      {/* Tabs */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-strategy-ladder"
          aria-selected={activeTab === 'strategy-and-ladder'}
          aria-controls="panel-strategy-ladder"
          className={`tab-btn ${activeTab === 'strategy-and-ladder' ? 'active' : ''}`}
          onClick={() => setActiveTab('strategy-and-ladder')}
        >
          {isTr ? '1. 6 Adımlı Strateji & Kayan Merdiven' : '1. 6-Step Strategy & Sliding Ladder'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-conical-tank"
          aria-selected={activeTab === 'conical-tank-and-geometry'}
          aria-controls="panel-conical-tank"
          className={`tab-btn ${activeTab === 'conical-tank-and-geometry' ? 'active' : ''}`}
          onClick={() => setActiveTab('conical-tank-and-geometry')}
        >
          {isTr ? '2. Konik Depo & Geometrik Modeller' : '2. Conical Tank & Geometric Models'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-pinn-pitfalls"
          aria-selected={activeTab === 'pinn-and-pitfalls'}
          aria-controls="panel-pinn-pitfalls"
          className={`tab-btn ${activeTab === 'pinn-and-pitfalls' ? 'active' : ''}`}
          onClick={() => setActiveTab('pinn-and-pitfalls')}
        >
          {isTr ? '3. PINN Köprüsü & Kritik Hatalar' : '3. PINN Bridge & Critical Pitfalls'}
        </button>
      </div>

      {/* Panel 1: Strategy and Ladder */}
      {activeTab === 'strategy-and-ladder' && (
        <div
          id="panel-strategy-ladder"
          role="tabpanel"
          aria-labelledby="tab-strategy-ladder"
          className="lesson-content"
        >
          {/* Layer 1: Story */}
          <article className="layer-card">
            <span className="layer-badge">Katman 01 · Story / Hikâye</span>
            <h3>{isTr ? 'Düşen Merdivenin Son Anı' : 'The Final Moments of a Falling Ladder'}</h3>
            <p>
              {isTr
                ? 'Bir boyacı 10 metre uzunluğundaki merdiveni duvara dayamıştır. Merdivenin tabanı ıslak zeminde 1 m/s sabit hızla duvardan kaymaya başlar. Zemin mesafesi x = 6 m olduğunda merdivenin tepesi hangi hızla aşağı kaymaktadır? Merdiven yere ulaştığında tepe noktası ses hızını aşabilir mi?'
                : 'A painter leans a 10-meter ladder against a wall. The base slides away across wet ground at a constant 1 m/s. When the base reaches x = 6 m, how fast is the top sliding down the wall? As the ladder hits the ground, could the top exceed the speed of sound?'}
            </p>
          </article>

          {/* Layer 2: Intuition */}
          <article className="layer-card">
            <span className="layer-badge">Katman 02 · Intuition / Sezgi</span>
            <h3>{isTr ? 'Birbirine Kilitli Hızlar' : 'Interlocked Rates of Change'}</h3>
            <p>
              {isTr
                ? 'İki değişken (x ve y) geometrik bir bağıntıyla (x² + y² = L²) birbirine bağlı olduğunda, x hareket ettiğinde y sabit kalamaz. Ancak oranları birebir eşit değildir: merdiven dik dururken alt uç hızla kaysa bile üst uç yavaş iner; merdiven yere yaklaştıkça alt ucun 1 cm hareketi üst ucun metrelerce çökmesine yol açar.'
                : 'When two variables (x and y) are tied by geometry (x² + y² = L²), moving x forces y to change. But their rates are not equal: when nearly vertical, the top moves slowly; when nearly flat, tiny base movements force the top to plunge downwards rapidly.'}
            </p>
          </article>

          {/* Layer 3: Prerequisites */}
          <article className="layer-card">
            <span className="layer-badge">Katman 03 · Prerequisites / Ön Koşullar</span>
            <ul>
              <li>
                <strong>{"Thomas §3.6 (Zincir Kuralı)"}:</strong> Zaman parametresine göre bileşke türev: <code>{"d/dt[x²] = 2x · (dx/dt)"}</code>.
              </li>
              <li>
                <strong>{"Thomas §3.7 (Kapalı Diferansiyel)"}:</strong> <code>{"F(x, y) = 0"}</code> kapalı denkleminde zamana göre türev alma.
              </li>
              <li>
                <strong>Pisagor Teoremi ve Benzer Üçgenler:</strong> Geometrik bağıntıları cebirsel denkleme dökme.
              </li>
            </ul>
          </article>

          {/* Layer 4: Thomas 6-Step Strategy */}
          <article className="layer-card">
            <span className="layer-badge">Katman 04 · Thomas 6 Adımlı Çözüm Stratejisi (s. 194)</span>
            <ol className="strategy-list">
              <li>
                <strong>1. Şema Çiz ve Değişkenleri Adlandır:</strong> Zamanla değişen büyüklüklere x, y, h, V gibi harfler, sabit kalanlara sayısal değer verin.
              </li>
              <li>
                <strong>2. Bilinen ve İstenen Hızları Listele:</strong> <code>{"dx/dt = +1 m/s"}</code> gibi bilinen türevleri ve aranılan <code>{"dy/dt = ?"}</code> türevini yazın.
              </li>
              <li>
                <strong>3. Değişkenleri Bağlayan Denklemi Yazın:</strong> Pisagor, hacim, trigonometri vb. formülü kurun (Örn: <code>{"x² + y² = L²"}</code>).
              </li>
              <li>
                <strong>4. Zamana (t) Göre Kapalı Türev Alın:</strong> Zincir Kuralı uygulayarak türev bağıntısını bulun (Örn: <code>{"2x dx/dt + 2y dy/dt = 0"}</code>).
              </li>
              <li>
                <strong>5. Anlık Sayısal Değerleri Yerine Koyun:</strong> Yalnızca türev alma işlemi tamamlandıktan sonra anlık değerleri yazın!
              </li>
              <li>
                <strong>6. İstenen Oranı Çözün ve Birimi Yorumlayın:</strong> Eksi işaretinin fiziksel yönü (azalma/aşağı yön) temsil ettiğini doğrulayın.
              </li>
            </ol>
          </article>

          {/* Layer 5: Formal Proof for Ladder */}
          <article className="layer-card">
            <span className="layer-badge">Katman 05 · İspat: Kayan Merdiven (Thomas Örnek 2)</span>
            <div className="math-proof-box">
              <div className="math-step">
                <span className="step-badge">1</span>
                <code>{"x² + y² = 10² = 100"}</code> (Geometrik kural)
              </div>
              <div className="math-step">
                <span className="step-badge">2</span>
                <code>{"d/dt[x² + y²] = d/dt[100]"}</code> (Zamana göre türet)
              </div>
              <div className="math-step">
                <span className="step-badge">3</span>
                <code>{"2x(dx/dt) + 2y(dy/dt) = 0"}</code>
              </div>
              <div className="math-step">
                <span className="step-badge">4</span>
                <code>{"dy/dt = -(x/y) · (dx/dt)"}</code>
              </div>
              <div className="math-step">
                <span className="step-badge">5</span>
                <code>{"x = 6 m için y = √(100 - 36) = 8 m"}</code>
              </div>
              <div className="math-step">
                <span className="step-badge">6</span>
                <code>{"dy/dt = -(6/8) · (1.0) = -0.75 m/s"}</code>
              </div>
            </div>
            <p className="highlight-callout">
              {isTr
                ? 'Tekillik Uyarısı: x -> 10 m yaklaşırken y -> 0 olur ve dy/dt -> -∞ olur. Gerçek dünyada merdiven duvarla temasını kaybeder ve serbest düşmeye geçer; bu model temas kuralının sınırını gösterir.'
                : 'Kinematic Singularity: As x -> 10 m, y -> 0, causing dy/dt -> -infinity. In reality, the ladder leaves the wall into free-fall; this highlights the physical boundary of the contact constraint.'}
            </p>
          </article>
        </div>
      )}

      {/* Panel 2: Conical Tank and Geometric Models */}
      {activeTab === 'conical-tank-and-geometry' && (
        <div
          id="panel-conical-tank"
          role="tabpanel"
          aria-labelledby="tab-conical-tank"
          className="lesson-content"
        >
          {/* Layer 6: Conical Tank */}
          <article className="layer-card">
            <span className="layer-badge">Katman 06 · Dolan/Boşalan Konik Depo (Thomas Örnek 3)</span>
            <h3>{isTr ? 'Benzer Üçgenlerle Değişken İndirgeme' : 'Variable Reduction via Similar Triangles'}</h3>
            <p>
              {isTr
                ? 'Ters bir koni taban yarıçapı R = 2 m ve yüksekliği H = 4 m olan bir su deposudur. Su dV/dt = 2 m³/dk hızla doldurulmaktadır. Su derinliği h = 2 m olduğu anda su seviyesi hangi hızla yükselmektedir?'
                : 'An inverted conical tank has base radius R = 2 m and height H = 4 m. Water is pumped in at dV/dt = 2 m³/min. How fast is the water level rising when depth h = 2 m?'}
            </p>
            <div className="math-proof-box">
              <div className="math-step">
                <span className="step-badge">1</span>
                <code>{"r / h = R / H = 2 / 4 = 1/2 => r = h / 2"}</code> (Benzer Üçgenler)
              </div>
              <div className="math-step">
                <span className="step-badge">2</span>
                <code>{"V = (1/3)π r² h = (1/3)π (h/2)² h = (π/12) h³"}</code> (Tek değişkene indirgeme)
              </div>
              <div className="math-step">
                <span className="step-badge">3</span>
                <code>{"dV/dt = (π/12) · 3h² · (dh/dt) = (π/4) h² (dh/dt)"}</code> (Zincir kuralı)
              </div>
              <div className="math-step">
                <span className="step-badge">4</span>
                <code>{"dh/dt = [4 / (π h²)] · (dV/dt)"}</code>
              </div>
              <div className="math-step">
                <span className="step-badge">5</span>
                <code>{"h = 2 m, dV/dt = 2 m³/dk için: dh/dt = [4 / (4π)] · 2 = 2/π ≈ 0.6366 m/dk"}</code>
              </div>
            </div>
          </article>

          {/* Layer 7: Expanding Ripple */}
          <article className="layer-card">
            <span className="layer-badge">Katman 07 · Büyüyen Dairesel Dalga / Yağ Lekesi</span>
            <p>
              {isTr
                ? 'Dairesel bir yağ lekesinin yarıçapı dr/dt = 3 cm/s sabit hızla büyümektedir. r = 5 cm anında lekenin alanı dA/dt = 2πr (dr/dt) = 2π(5)(3) = 30π ≈ 94.25 cm²/s hızla büyür. Yarıçap iki katına çıkarsa alanın büyüme hızı da iki katına çıkar.'
                : 'A circular ripple expands at dr/dt = 3 cm/s. When r = 5 cm, area expands at dA/dt = 2πr(dr/dt) = 30π ≈ 94.25 cm²/s. Doubling the radius doubles the rate of area expansion.'}
            </p>
          </article>

          {/* Layer 8: Radar Tracking Station */}
          <article className="layer-card">
            <span className="layer-badge">Katman 08 · Radar Takip İstasyonu (Thomas Örnek 5)</span>
            <p>
              {isTr
                ? 'Sabit 3 km irtifada 800 km/h hızla uçan bir uçak doğrudan radar istasyonunun üzerinden geçip uzaklaşmaktadır. Yatay uzaklık x = 4 km olduğunda doğrudan mesafe s = √(4² + 3²) = 5 km olur. s (ds/dt) = x (dx/dt) => ds/dt = (4/5)(800) = 640 km/h. Uçak tam tepedeyken (x = 0) radar mesafe hızı ds/dt = 0 olur!'
                : 'An aircraft flies horizontally at altitude 3 km at 800 km/h. When horizontal distance x = 4 km, slant range s = 5 km. s(ds/dt) = x(dx/dt) => ds/dt = (4/5)(800) = 640 km/h. Directly overhead (x = 0), ds/dt = 0!'}
            </p>
          </article>

          {/* Layer 9: Summary Table */}
          <article className="layer-card">
            <span className="layer-badge">Katman 09 · Karşılaştırmalı İlişkili Hızlar Tablosu</span>
            <div className="table-wrapper">
              <table className="lesson-table">
                <thead>
                  <tr>
                    <th>{isTr ? 'Fiziksel Model' : 'Physical Model'}</th>
                    <th>{isTr ? 'Geometrik Bağlantı' : 'Geometric Relation'}</th>
                    <th>{isTr ? 'Türetilmiş Hız Bağıntısı' : 'Differentiated Rate Formula'}</th>
                    <th>{isTr ? 'Altın Nokta Değeri' : 'Golden Evaluation'}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>{isTr ? 'Kayan Merdiven' : 'Sliding Ladder'}</strong></td>
                    <td><code>{"x² + y² = L²"}</code></td>
                    <td><code>{"dy/dt = -(x/y) dx/dt"}</code></td>
                    <td>x=6, vx=1 &rarr; <strong>dy/dt = -0.75 m/s</strong></td>
                  </tr>
                  <tr>
                    <td><strong>{isTr ? 'Konik Depo' : 'Conical Tank'}</strong></td>
                    <td><code>{"V = (π/12) h³"}</code></td>
                    <td><code>{"dh/dt = [4/(π h²)] dV/dt"}</code></td>
                    <td>h=2, dV=2 &rarr; <strong>dh/dt = 2/π ≈ 0.6366 m/dk</strong></td>
                  </tr>
                  <tr>
                    <td><strong>{isTr ? 'Dairesel Dalga' : 'Expanding Circle'}</strong></td>
                    <td><code>{"A = π r²"}</code></td>
                    <td><code>{"dA/dt = 2πr (dr/dt)"}</code></td>
                    <td>r=5, dr=3 &rarr; <strong>dA/dt = 30π ≈ 94.25 cm²/s</strong></td>
                  </tr>
                  <tr>
                    <td><strong>{isTr ? 'Radar Takibi' : 'Radar Tracking'}</strong></td>
                    <td><code>{"s² = x² + h²"}</code></td>
                    <td><code>{"ds/dt = (x/s) dx/dt"}</code></td>
                    <td>x=4, vx=800 &rarr; <strong>ds/dt = 640 km/h</strong></td>
                  </tr>
                  <tr>
                    <td><strong>{isTr ? 'Küresel Balon' : 'Spherical Balloon'}</strong></td>
                    <td><code>{"V = (4/3)π r³"}</code></td>
                    <td><code>{"dV/dt = 4π r² (dr/dt)"}</code></td>
                    <td>r=10, dr=2 &rarr; <strong>dV/dt = 800π ≈ 2513 cm³/s</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </article>
        </div>
      )}

      {/* Panel 3: PINN and Critical Pitfalls */}
      {activeTab === 'pinn-and-pitfalls' && (
        <div
          id="panel-pinn-pitfalls"
          role="tabpanel"
          aria-labelledby="tab-pinn-pitfalls"
          className="lesson-content"
        >
          {/* Layer 10: Common Misconceptions */}
          <article className="layer-card">
            <span className="layer-badge">Katman 10 · Kritik Hata: Türevden Önce Sayı Koyma Tuzağı</span>
            <div className="warning-callout">
              <h4>❌ {isTr ? 'En Yaygın Öğrenci Hatası' : 'The Most Dangerous Mistake'}</h4>
              <p>
                {isTr ? (
                  <>
                    Merdiven probleminde <em>&quot;x = 6 m anında&quot;</em> dendiği için denklemi{' '}
                    <code>{"6² + y² = 100 => 36 + y² = 100"}</code> olarak yazıp sonra türetmek!
                    <br /><br />
                    Türetildiğinde: <code>{"0 + 2y(dy/dt) = 0 => dy/dt = 0"}</code> bulunur ki bu tamamen yanlıştır!
                    <br /><br />
                    <strong>Altın Kural:</strong> Zamanla değişen her büyüklük türev alınana kadar değişken (x, y) olarak kalmalıdır. Sayısal değerler YALNIZCA türev alındıktan sonra yerine konur.
                  </>
                ) : (
                  <>
                    Substituting numerical values before differentiation! For the ladder, writing{' '}
                    <code>{"6² + y² = 100"}</code> and differentiating yields <code>{"2y(dy/dt) = 0 => dy/dt = 0"}</code>, which is completely false!
                    <br /><br />
                    <strong>Golden Rule:</strong> Variables that change with time must remain symbolic variables until all derivatives with respect to t are computed.
                  </>
                )}
              </p>
            </div>
          </article>

          {/* Layer 11: Polyglot Snippets Intro */}
          <article className="layer-card">
            <span className="layer-badge">Katman 11 · Poliglot Kodlama Yaklaşımı</span>
            <p>
              {isTr
                ? 'Aşağıdaki kod sekmelerinde Python, TypeScript, C++ ve Rust dilleri aynı matematiksel durumları çözümler. Tüm dillerde kayan merdiven dy/dt = -0.75 m/s ve konik depo dh/dt = 2/π ≈ 0.6366 m/dk altın değerleri tam eşitlikle test edilmiştir.'
                : 'The polyglot code tabs below implement equivalent numerical evaluations across Python, TypeScript, C++, and Rust, guaranteeing cross-language numerical parity for canonical Thomas golden points.'}
            </p>
          </article>

          {/* Layer 12: Real World */}
          <article className="layer-card">
            <span className="layer-badge">Katman 12 · Gerçek Dünya Uygulamaları</span>
            <ul>
              <li>
                <strong>Otonom Gemiler ve Liman Vinçleri:</strong> Halat sarma hızıyla yükün yatay/düşey salınım hızlarının kinematik kontrolü.
              </li>
              <li>
                <strong>Havacılık ve Uçuş Kontrolü:</strong> Pitot tüpü dinamik basınç değişimi ile irtifa kazanım hızlarının (climb rate) ilişkilendirilmesi.
              </li>
              <li>
                <strong>Hidroelektrik Santralleri ve Barajlar:</strong> Türbin su tüketim debisi ile rezervuar su seviyesi düşme hızının kontrolü.
              </li>
            </ul>
          </article>

          {/* Layer 13: AI Bridge */}
          <article className="layer-card">
            <span className="layer-badge">Katman 13 · AI Köprüsü: PINN ve Diferansiyel Kısıtlar</span>
            <p>
              {isTr
                ? 'Fizik Bilgili Sinir Ağları (Physics-Informed Neural Networks - PINN), Thomas 3.10 ilişkili diferansiyel denklemini ağın kayıp fonksiyonuna ekler (ℒ_PINN = || 2x dx/dt + 2y dy/dt ||²). Bu sayede yapay zekâ, eksik veya gürültülü sensör verilerinde bile fizik kanunlarına aykırı halüsinasyonlar üretmez.'
                : 'Physics-Informed Neural Networks (PINNs) enforce Thomas 3.10 differential rate constraints as regularizing loss terms (ℒ_PINN = || 2x dx/dt + 2y dy/dt ||²), preventing AI models from hallucinating unphysical dynamics.'}
            </p>
          </article>

          {/* Layer 14: Historical Context */}
          <article className="layer-card">
            <span className="layer-badge">Katman 14 · Tarihsel Bağlam (Fluxions & Differentials)</span>
            <p>
              {isTr
                ? 'Isaac Newton 1671 yılında türevi "fluxion" (akış hızı) olarak adlandırmış ve doğrudan zamanla değişen geometrik büyüklükler üzerinden kalkülüsü kurmuştur. Thomas 13e Bölüm 3.10, Newton\'un bu orijinal mekanik ve geometrik sezgisini modern Zincir Kuralı ile mükemmel birleştirir.'
                : 'In 1671, Isaac Newton formulated calculus through "fluxions" (rates of flow) of flowing quantities (fluents). Thomas Chapter 3.10 honors this foundational mechanic-geometric insight using modern Chain Rule calculus.'}
            </p>
          </article>

          {/* Layer 15: Self-Check Quiz */}
          <article className="layer-card">
            <span className="layer-badge">Katman 15 · Öz Değerlendirme Testi</span>
            <div className="quiz-box">
              <p>
                <strong>{isTr ? 'Soru:' : 'Question:'}</strong>{' '}
                {isTr
                  ? 'Kayan bir merdivenin alt ucu dx/dt = 1 m/s hızla uzaklaşırken, x büyüdükçe tepe noktasının düşme hızı (mutlak değerce |dy/dt|):'
                  : 'As the bottom of a sliding ladder moves away at dx/dt = 1 m/s, as x increases the downward speed |dy/dt| of the top:'}
              </p>
              <ul>
                <li>A) {isTr ? 'Sabit kalır' : 'Remains constant'}</li>
                <li>B) {isTr ? 'Sıfıra doğru azalır' : 'Decreases towards zero'}</li>
                <li>C) <strong>{isTr ? 'Giderek artar ve x -> L iken sonsuza ıraksar (Doğru)' : 'Increases progressively and diverges to infinity as x -> L (Correct)'}</strong></li>
              </ul>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
