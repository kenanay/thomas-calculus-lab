'use client';

import React, { useState } from 'react';

type ExtremeValuesLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'evt-and-definitions' | 'fermat-and-critical-points' | 'proofs-ai-and-checklist';

export function ExtremeValuesLesson({ locale }: ExtremeValuesLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('evt-and-definitions');

  return (
    <section className="lesson-panel" aria-labelledby="extreme-values-lesson-heading">
      <div className="panel-header">
        <h2 id="extreme-values-lesson-heading" className="panel-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Fonksiyonların Ekstremum Değerleri (Extreme Values of Functions)'
            : '📚 15-Layer Pedagogy: Extreme Values of Functions'}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §4.1 (s. 223–231)"}</span>
      </div>

      {/* Tabs */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-evt-def"
          aria-selected={activeTab === 'evt-and-definitions'}
          aria-controls="panel-evt-def"
          className={`tab-btn ${activeTab === 'evt-and-definitions' ? 'active' : ''}`}
          onClick={() => setActiveTab('evt-and-definitions')}
        >
          {isTr ? '1. Ekstremum Tanımları & EVT' : '1. Extrema Definitions & EVT'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-fermat-crit"
          aria-selected={activeTab === 'fermat-and-critical-points'}
          aria-controls="panel-fermat-crit"
          className={`tab-btn ${activeTab === 'fermat-and-critical-points' ? 'active' : ''}`}
          onClick={() => setActiveTab('fermat-and-critical-points')}
        >
          {isTr ? '2. Fermat Teoremi & Thomas 3-Adım' : '2. Fermat Theorem & Thomas 3-Step'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-proofs-ai"
          aria-selected={activeTab === 'proofs-ai-and-checklist'}
          aria-controls="panel-proofs-ai"
          className={`tab-btn ${activeTab === 'proofs-ai-and-checklist' ? 'active' : ''}`}
          onClick={() => setActiveTab('proofs-ai-and-checklist')}
        >
          {isTr ? '3. İspatlar, Kutu Kısıtlı AI & Denetim' : '3. Proofs, Box AI & Checklist'}
        </button>
      </div>

      {/* Tab 1: EVT and Definitions */}
      {activeTab === 'evt-and-definitions' && (
        <div
          id="panel-evt-def"
          role="tabpanel"
          aria-labelledby="tab-evt-def"
          className="lesson-content"
        >
          {/* Layer 1: Story / Hook */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 01 · Story / Hikâye' : 'Layer 01 · Story'}</span>
            <h3>{isTr ? 'Kayıp Dağları ve Vadilerinde En İyiyi Aramak' : 'Searching for the Best in Mountains of Loss'}</h3>
            <p>
              {isTr
                ? 'Bir roket motoru tasarlarken yanma verimini en yüksek (maksimum), yakıt tüketimini ise en düşük (minimum) seviyede tutmak istersiniz. Bir yapay zekâ modelini eğitirken de tahmin hatasını (loss) minimize etmeye çalışırsınız. Matematikte "en büyük" ve "en küçük" değerleri bulma arayışı, optimizasyon biliminin temel taşıdır. Fakat bir eğrinin sonsuz noktası arasında en tepedeki zirveyi veya en dipteki vadiyi nasıl bulabiliriz? Tüm noktaları tek tek denemek imkânsızdır; türev bize zirvelerin ve vadilerin nerede saklandığını gösteren pusuladır.'
                : 'When engineering a rocket engine, you aim to maximize combustion efficiency while minimizing fuel mass. In machine learning, you seek to minimize loss. The search for extrema is the cornerstone of optimization. But on a continuous curve with infinitely many points, how do we locate the absolute summit or the lowest abyss? Calculus gives us the compass: derivatives reveal precisely where extrema hide.'}
            </p>
          </article>

          {/* Layer 2: Definition: Absolute Extrema */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 02 · Tanım: Mutlak Ekstremumlar' : 'Layer 02 · Definition: Absolute Extrema'}</span>
            <h3>{isTr ? 'Mutlak (Global) Maksimum ve Minimum' : 'Absolute (Global) Maximum and Minimum'}</h3>
            <p>
              {isTr
                ? 'f fonksiyonunun tanım kümesi D olsun ve c ∈ D verilsin:'
                : 'Let f be a function with domain D and let c ∈ D:'}
            </p>
            <div className="math-display">
              <code>{'f(c) ≥ f(x) (∀ x ∈ D)  ⟹  f(c) mutlak maksimumdur (absolute maximum)'}</code>
              <br />
              <code>{'f(c) ≤ f(x) (∀ x ∈ D)  ⟹  f(c) mutlak minimumdur (absolute minimum)'}</code>
            </div>
            <p>
              {isTr
                ? 'Mutlak maksimum veya mutlak minimum değerlerine fonksiyonun "mutlak ekstremumları" (veya global ekstremumları) denir.'
                : 'Absolute maximum and minimum values are collectively referred to as absolute extrema (or global extrema).'}
            </p>
          </article>

          {/* Layer 3: Definition: Local Extrema */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 03 · Tanım: Yerel Ekstremumlar' : 'Layer 03 · Definition: Local Extrema'}</span>
            <h3>{isTr ? 'Yerel (Bağıl) Maksimum ve Minimum' : 'Local (Relative) Maximum and Minimum'}</h3>
            <p>
              {isTr
                ? 'Bir tepe noktası tüm Dünya\'nın en yüksek noktası (Everest) olmak zorunda değildir; kendi civarındaki tepelerin en yükseği olması "yerel maksimum" olması için yeterlidir:'
                : 'A mountain peak does not have to be the tallest point on Earth (Everest); it suffices to be higher than all surrounding neighboring ground to be a local maximum:'}
            </p>
            <div className="math-display">
              <code>{'(c - δ, c + δ) açık aralığındaki her x için f(c) ≥ f(x)  ⟹  f(c) yerel maksimumdur'}</code>
              <br />
              <code>{'(c - δ, c + δ) açık aralığındaki her x için f(c) ≤ f(x)  ⟹  f(c) yerel minimumdur'}</code>
            </div>
            <p>
              {isTr
                ? 'Yerel ekstremumlar yalnızca tanım kümesinin İÇ NOKTALARINDA (interior points) tanımlanır. Uç noktalar geleneksel olarak Thomas 13e\'de yerel ekstremum sayılmaz (ancak mutlak ekstremum olabilirler).'
                : 'Local extrema are defined at INTERIOR points of the domain. In Thomas 13e convention, endpoints are not called local extrema, but can be absolute extrema.'}
            </p>
          </article>

          {/* Layer 4: Theorem 1: Extreme Value Theorem (EVT) */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 04 · Teorem 1: Ekstremum Değer Teoremi (EVT)' : 'Layer 04 · Theorem 1: EVT'}</span>
            <h3>{isTr ? 'Kapalı ve Sınırlı Aralıkta Varlık Garantisi' : 'Existence Guarantee on Closed Bounded Intervals'}</h3>
            <p>
              {isTr
                ? 'Teorem 1 (EVT): Eğer f fonksiyonu kapalı ve sınırlı [a, b] aralığında sürekli ise, f bu aralıkta hem bir mutlak maksimum M değerine hem de bir mutlak minimum m değerine MUTLAKA ulaşır.'
                : 'Theorem 1 (Extreme Value Theorem - EVT): If f is continuous on a closed, bounded interval [a, b], then f attains both an absolute maximum value M and an absolute minimum value m in [a, b].'}
            </p>
            <div className="math-display">
              <code>{'∃ x_1, x_2 ∈ [a, b]  öyle ki  m = f(x_1) ≤ f(x) ≤ f(x_2) = M  (∀ x ∈ [a, b])'}</code>
            </div>
            <p>
              {isTr
                ? 'Bu teorem analizin en güçlü varoluş teoremlerinden biridir. Fonksiyonun türevlenebilir olması gerekmez; yalnızca SÜREKLİ ve aralığın KAPALI-SINIRLI olması yeterlidir.'
                : 'This is a cornerstone existence theorem of real analysis. Differentiability is not required; only continuity on a closed, bounded interval is needed.'}
            </p>
          </article>

          {/* Layer 5: Non-Examples & Broken Hypotheses */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 05 · Karşıt Örnekler: EVT Koşulları Bozulursa Ne Olur?' : 'Layer 05 · Broken Hypotheses'}</span>
            <h3>{isTr ? 'Açık Aralıklar ve Süreksizlik Tuzakları' : 'Open Intervals and Discontinuity Pitfalls'}</h3>
            <p>
              {isTr
                ? 'EVT koşullarından biri bile ihlal edilirse mutlak ekstremumlar var olmayabilir:'
                : 'If any hypothesis of EVT is violated, absolute extrema may fail to exist:'}
            </p>
            <ul className="lesson-list">
              <li>
                <strong>{isTr ? 'Açık Aralık (Sınırlı ama kapalı değil):' : 'Open Interval (Bounded but not closed):'}</strong>{' '}
                {isTr
                  ? 'f(x) = x fonksiyonu (0, 1) aralığında süreklidir, ancak ne mutlak maksimuma (1 değerine asla ulaşamaz) ne de mutlak minimuma (0 değerine asla ulaşamaz) sahiptir.'
                  : 'f(x) = x on (0, 1) is continuous, but attains neither absolute maximum (approaches 1 but never reaches it) nor absolute minimum.'}
              </li>
              <li>
                <strong>{isTr ? 'Süreksiz Fonksiyon:' : 'Discontinuous Function:'}</strong>{' '}
                {isTr
                  ? '[0, 1] kapalı aralığında f(x) = x (x < 1 için) ve f(1) = 0 tanımlanırsa, f sürekli değildir ve mutlak maksimumu yoktur.'
                  : 'On [0, 1], let f(x) = x for x < 1 and f(1) = 0. Because f is discontinuous at 1, it attains no absolute maximum.'}
              </li>
              <li>
                <strong>{isTr ? 'Sınırsız Aralık:' : 'Unbounded Interval:'}</strong>{' '}
                {isTr
                  ? 'f(x) = x² fonksiyonu [0, ∞) aralığında süreklidir, fakat sonsuza ıraksadığı için mutlak maksimumu yoktur.'
                  : 'f(x) = x² on [0, ∞) is continuous, but has no absolute maximum because it grows without bound.'}
              </li>
            </ul>
          </article>
        </div>
      )}

      {/* Tab 2: Fermat and Critical Points */}
      {activeTab === 'fermat-and-critical-points' && (
        <div
          id="panel-fermat-crit"
          role="tabpanel"
          aria-labelledby="tab-fermat-crit"
          className="lesson-content"
        >
          {/* Layer 6: Theorem 2: Fermat's Theorem */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 06 · Teorem 2: Fermat Teoremi' : 'Layer 06 · Theorem 2: Fermat Theorem'}</span>
            <h3>{isTr ? 'Yerel Ekstremumlarda Birinci Türev Teoremi' : 'First Derivative Theorem for Local Extrema'}</h3>
            <p>
              {isTr
                ? 'Eğer f fonksiyonu tanım kümesinin bir iç noktası olan c\'de bir yerel ekstremum değerine (yerel maksimum veya yerel minimum) sahipse ve f\'(c) tanımlı ise, o zaman:'
                : 'If f has a local extremum (local maximum or local minimum) at an interior point c of its domain, and if f\'(c) exists, then:'}
            </p>
            <div className="math-display">
              <code>{"f'(c) = 0"}</code>
            </div>
            <p>
              {isTr
                ? 'Geometrik Yorum: Düzgün bir eğrinin tepe noktasında veya vadi tabanında teğet doğrusu tamamen YATAYDIR (eğim sıfırdır).'
                : 'Geometric Interpretation: At the smooth peak or trough of a differentiable curve, the tangent line is completely HORIZONTAL (slope = 0).'}
            </p>
          </article>

          {/* Layer 7: Definition: Critical Point */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 07 · Tanım: Kritik Nokta' : 'Layer 07 · Definition: Critical Point'}</span>
            <h3>{isTr ? 'Kritik Nokta (Critical Point) Nedir?' : 'What is a Critical Point?'}</h3>
            <p>
              {isTr
                ? 'Bir f fonksiyonunun tanım kümesinin bir İÇ NOKTASI c için:'
                : 'An INTERIOR point c in the domain of a function f is a critical point if:'}
            </p>
            <div className="math-display">
              <code>{"f'(c) = 0   veya   f'(c) TANIMSIZDIR (does not exist)"}</code>
            </div>
            <p>
              {isTr
                ? 'Önemli Not: Kritik nokta daima tanım kümesinin İÇİNDE olmalıdır; uç noktalar (endpoints) kritik nokta DEĞİLDİR, onlar "uç nokta adaylarıdır".'
                : 'Crucial Note: A critical point must be in the domain INTERIOR; endpoints are not critical points, they are boundary candidates.'}
            </p>
          </article>

          {/* Layer 8: Critical Points with Undefined Derivative */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 08 · Türevin Olmadığı Kritik Noktalar' : 'Layer 08 · Non-Differentiable Criticals'}</span>
            <h3>{isTr ? 'Sivri Uçlar (Cusps) ve Köşeler (Corners)' : 'Cusps and Corners'}</h3>
            <p>
              {isTr
                ? 'Fermat Teoremi f\'(c)=0 olmasını türevin varlığına bağlar. Peki türevin olmadığı yerlerde ekstremum oluşabilir mi? Kesinlikle evet!'
                : 'Fermat’s Theorem guarantees f\'(c)=0 only when the derivative exists. Can extrema occur where the derivative fails to exist? Absolutely!'}
            </p>
            <ul className="lesson-list">
              <li>
                <strong>{isTr ? 'Köşe Noktası (Corner):' : 'Corner Point:'}</strong>{' '}
                <code>{"f(x) = |x - 1| - 2"}</code>{' '}
                {isTr
                  ? 'fonksiyonunda x = 1 noktasında sağ ve sol türevler farklıdır (+1 ve -1). Türev yoktur, ancak x = 1 noktası açıkça mutlak minimumdur (y = -2).'
                  : 'has distinct one-sided derivatives (+1 and -1) at x = 1. Derivative does not exist, yet x = 1 is the absolute minimum (y = -2).'}
              </li>
              <li>
                <strong>{isTr ? 'Sivri Uç (Cusp):' : 'Cusp Point:'}</strong>{' '}
                <code>{"f(x) = x^(2/3)"}</code>{' '}
                {isTr
                  ? 'fonksiyonunda f\'(x) = 2 / (3 x^(1/3)) olup x = 0 noktasında paydayı sıfır yapar (dikey teğet). Türev yoktur, ancak x = 0 mutlak minimumdur.'
                  : 'has f\'(x) = 2 / (3 x^(1/3)), which blows up at x = 0 (vertical tangent). Derivative does not exist, yet x = 0 is the absolute minimum.'}
              </li>
            </ul>
          </article>

          {/* Layer 9: Converse Warning */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 09 · Kritik Uyarı: Teoremin Tersi Doğru Değildir!' : 'Layer 09 · Converse Warning'}</span>
            <h3>{"f'(c) = 0 Olması Ekstremumu Garanti Etmez"}</h3>
            <p>
              {isTr
                ? 'En yaygın öğrenci hatası, türevin sıfır olduğu her noktada bir maksimum veya minimum olduğunu varsaymaktır. Bu YANLIŞTIR!'
                : 'A widespread error is assuming every point where f\'(c) = 0 must be an extremum. This is FALSE!'}
            </p>
            <div className="math-display">
              <code>{"f(x) = x^3 ⟹ f'(x) = 3x^2 ⟹ f'(0) = 0"}</code>
            </div>
            <p>
              {isTr
                ? 'x = 0 noktasında teğet yataydır (f\'(0) = 0), fakat x < 0 için f(x) < 0 ve x > 0 için f(x) > 0 olduğundan x = 0 ne bir yerel maksimumdur ne de bir yerel minimumdur. Bu bir dönüm (inflection) / eyer noktasıdır.'
                : 'At x = 0 the tangent is horizontal (f\'(0) = 0), but f(x) < 0 for x < 0 and f(x) > 0 for x > 0. Thus x = 0 is neither a local max nor min; it is an inflection point.'}
            </p>
          </article>

          {/* Layer 10: Thomas 3-Step Procedure */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 10 · Thomas 3-Adım Algoritması' : 'Layer 10 · Thomas 3-Step Algorithm'}</span>
            <h3>{isTr ? 'Kapalı [a, b] Aralığında Mutlak Ekstremumları Bulma' : 'Finding Absolute Extrema on Closed [a, b]'}</h3>
            <p>
              {isTr
                ? 'Thomas’ Calculus 13e Bölüm 4.1 sayfa 227\'deki standart 3-adım prosedürü:'
                : 'The canonical 3-step procedure from Thomas’ Calculus 13e Section 4.1 p. 227:'}
            </p>
            <ol className="lesson-numbered-list">
              <li>
                <strong>{isTr ? '1. Adım (Kritik Noktaları Bul):' : 'Step 1 (Find Critical Points):'}</strong>{' '}
                {isTr
                  ? 'f fonksiyonunun (a, b) AÇIK aralığında kalan tüm kritik noktalarını (f\'(x) = 0 veya f\' tanımsız) belirleyin.'
                  : 'Find all critical points of f in the OPEN interval (a, b) where f\'(x) = 0 or f\' is undefined.'}
              </li>
              <li>
                <strong>{isTr ? '2. Adım (Adayları Değerlendir):' : 'Step 2 (Evaluate Candidates):'}</strong>{' '}
                {isTr
                  ? 'f fonksiyonunu bulunan tüm kritik noktalarda ve [a, b] aralığının a ve b uç noktalarında hesaplayın.'
                  : 'Evaluate f at all interior critical points and at boundary endpoints a and b.'}
              </li>
              <li>
                <strong>{isTr ? '3. Adım (Karşılaştır):' : 'Step 3 (Compare Values):'}</strong>{' '}
                {isTr
                  ? 'Elde edilen değerler listesindeki en büyük sayı mutlak maksimum, en küçük sayı ise mutlak minimumdur.'
                  : 'The largest candidate value is the absolute maximum, and the smallest is the absolute minimum.'}
              </li>
            </ol>
          </article>
        </div>
      )}

      {/* Tab 3: Proofs, AI Bridge and Checklist */}
      {activeTab === 'proofs-ai-and-checklist' && (
        <div
          id="panel-proofs-ai"
          role="tabpanel"
          aria-labelledby="tab-proofs-ai"
          className="lesson-content"
        >
          {/* Layer 11: Worked Golden Example 1 */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 11 · Çözümlü Altın Örnek 1: Kübik Polinom' : 'Layer 11 · Worked Golden Example 1: Cubic'}</span>
            <h3>{"f(x) = x³ - 3x² + 1  üzerinde  [-0.5, 4.0]"}</h3>
            <p>
              {isTr
                ? 'Thomas 13e Örnek 3\'ün adım adım çözümü:'
                : 'Step-by-step resolution of Thomas 13e Example 3:'}
            </p>
            <ul className="lesson-list">
              <li>
                <code>{"f'(x) = 3x^2 - 6x = 3x(x - 2) = 0 ⟹ x = 0 ve x = 2"}</code>{' '}
                {isTr ? '(-0.5, 4.0 içinde her ikisi de yer alır).' : '(both lie within (-0.5, 4.0)).'}
              </li>
              <li>
                {isTr ? 'Aday Listesi:' : 'Candidate Table:'}
                <br />
                <code>{"f(-0.5) = (-0.5)^3 - 3(-0.5)^2 + 1 = 0.125  (Sol uç)"}</code>
                <br />
                <code>{"f(0) = 1.0  (Kritik nokta, yerel maks)"}</code>
                <br />
                <code>{"f(2) = 8 - 12 + 1 = -3.0  (Kritik nokta, MUTLAK MİNİMUM)"}</code>
                <br />
                <code>{"f(4) = 64 - 48 + 1 = 17.0  (Sağ uç, MUTLAK MAKSİMUM)"}</code>
              </li>
            </ul>
          </article>

          {/* Layer 12: Worked Golden Example 2 */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 12 · Çözümlü Altın Örnek 2: Sivri Uçlu Fonksiyon' : 'Layer 12 · Worked Golden Example 2: Cusp'}</span>
            <h3>{"f(x) = x^(2/3)  üzerinde  [-1.0, 8.0]"}</h3>
            <p>
              {isTr
                ? 'Thomas 13e Örnek 4\'ün adım adım çözümü:'
                : 'Step-by-step resolution of Thomas 13e Example 4:'}
            </p>
            <ul className="lesson-list">
              <li>
                <code>{"f'(x) = 2 / (3 x^(1/3))"}</code>. {isTr ? 'Türev x = 0 noktasında tanımsızdır (f\'(0) yoktur). Ancak 0 ∈ (-1, 8) olduğundan x = 0 bir KRİTİK NOKTADIR.' : 'Derivative undefined at x = 0. Since 0 ∈ (-1, 8), x = 0 is a CRITICAL POINT.'}
              </li>
              <li>
                {isTr ? 'Aday Listesi:' : 'Candidate Table:'}
                <br />
                <code>{"f(-1) = ((-1)^2)^(1/3) = 1.0  (Sol uç)"}</code>
                <br />
                <code>{"f(0) = 0.0  (Sivri uç kritik nokta, MUTLAK MİNİMUM)"}</code>
                <br />
                <code>{"f(8) = ((8)^2)^(1/3) = 64^(1/3) = 4.0  (Sağ uç, MUTLAK MAKSİMUM)"}</code>
              </li>
            </ul>
          </article>

          {/* Layer 13: Mathematical Proof of Fermat's Theorem */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 13 · Matematiksel İspat: Fermat Teoremi' : 'Layer 13 · Proof: Fermat Theorem'}</span>
            <h3>{isTr ? 'Fark Oranlarının Sıkıştırılması İspatı' : 'Proof via Difference Quotients & Squeeze'}</h3>
            <p>
              {isTr
                ? 'Varsayalım ki f fonksiyonu iç nokta c\'de bir yerel maksimuma sahip olsun. O halde c\'nin yeterince yakınında h > 0 ve h < 0 için f(c + h) ≤ f(c), yani f(c + h) - f(c) ≤ 0 olur.'
                : 'Suppose f achieves a local maximum at interior c. For sufficiently small h, f(c + h) ≤ f(c), meaning f(c + h) - f(c) ≤ 0.'}
            </p>
            <div className="math-display">
              <code>{"h > 0 için: (f(c + h) - f(c)) / h ≤ 0  ⟹  lim_{h→0^+} (f(c + h) - f(c)) / h = f'_+(c) ≤ 0"}</code>
              <br />
              <code>{"h < 0 için: (f(c + h) - f(c)) / h ≥ 0  ⟹  lim_{h→0^-} (f(c + h) - f(c)) / h = f'_-(c) ≥ 0"}</code>
            </div>
            <p>
              {isTr
                ? 'Hipotez gereği f\'(c) tanımlı olduğundan sağ ve sol türevler eşit olmalıdır: f\'(c) = f\'_+(c) = f\'_-(c). Hem ≤ 0 hem de ≥ 0 olan yegâne reel sayı 0\'dır. Dolayısıyla f\'(c) = 0 olmak zorundadır. ■'
                : 'Since f\'(c) exists by hypothesis, one-sided limits must coincide: f\'(c) = f\'_+(c) = f\'_-(c). The only real number satisfying both ≤ 0 and ≥ 0 is zero. Thus f\'(c) = 0. ■'}
            </p>
          </article>

          {/* Layer 14: AI & Optimization Bridge */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 14 · Yapay Zekâ Köprüsü: Kutu Kısıtlı Optimizasyon' : 'Layer 14 · AI Bridge: Box Constraints'}</span>
            <h3>{isTr ? 'Makine Öğreniminde Aktif Sınırlar ve Karush-Kuhn-Tucker (KKT)' : 'Active Constraints & KKT in Machine Learning'}</h3>
            <p>
              {isTr
                ? 'Derin öğrenmede ağırlık kırpma (weight clipping, örn. WGAN), destek vektör makinelerinde (SVM C parametresi) veya hiperparametre aramalarında ağırlıklar [w_min, w_max] kutusu içine hapsedilir. Fermat Teoremi iç noktalar için ∇L = 0 gerektirir; ancak global minimum kutunun dışındaysa optimum nokta sınırda sıkışır. Bu durumda gradyan inişi sınıra çarpar ve sınır kısıtı "aktif" hale gelir (∇L ≠ 0). Uç noktaları test etmenin önemi yapay zekâda kısıtlı optimizasyonun temelini oluşturur.'
                : 'In machine learning (weight clipping in WGAN, SVM dual box constraints, hyperparameter sweeps), parameters are bounded to [w_min, w_max]. While Fermat demands ∇L = 0 inside, unconstrained minima often lie outside, forcing the optimizer to pin against the boundary with a non-zero gradient (active constraint). Testing endpoints is foundational to constrained optimization.'}
            </p>
          </article>

          {/* Layer 15: Concept Checklist & Common Traps */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 15 · Kavram Denetim Listesi & Tuzaklar' : 'Layer 15 · Checklist & Traps'}</span>
            <h3>{isTr ? 'Sınavlarda ve Mülakatlarda En Sık Yapılan 4 Hata' : 'Top 4 Traps in Exams and Interviews'}</h3>
            <ul className="lesson-list">
              <li>
                <strong>{isTr ? 'Tuzak 1: Uç noktaları (Endpoints) unutmak.' : 'Trap 1: Forgetting endpoints.'}</strong>{' '}
                {isTr
                  ? 'Mutlak maksimum veya minimum çoğunlukla uç noktalarda (a veya b) gerçekleşir! Yalnızca f\'=0 noktalarına bakmak ölümcül bir hatadır.'
                  : 'Absolute extrema frequently occur at endpoints a or b! Evaluating only interior critical points misses the boundary global optimum.'}
              </li>
              <li>
                <strong>{isTr ? 'Tuzak 2: f\'=0 noktasının ekstremum olduğunu varsaymak.' : 'Trap 2: Assuming f\'=0 implies an extremum.'}</strong>{' '}
                {isTr
                  ? 'f(x) = x³ örneğinde görüldüğü gibi f\'(0)=0 olmasına rağmen ne maks ne min vardır. Adayları fonksiyon değerine bakarak doğrulayın.'
                  : 'As in f(x) = x³, f\'(0)=0 is an inflection point, not an extremum. Always evaluate the candidate table values.'}
              </li>
              <li>
                <strong>{isTr ? 'Tuzak 3: Türevin olmadığı noktaları yok saymak.' : 'Trap 3: Ignoring non-differentiable critical points.'}</strong>{' '}
                {isTr
                  ? '|x| ve x^(2/3) gibi fonksiyonlarda ekstremum türevin olmadığı sivri uçlarda gerçekleşir.'
                  : 'Cusps and corners (|x|, x^(2/3)) are valid critical points where absolute extrema regularly occur.'}
              </li>
              <li>
                <strong>{isTr ? 'Tuzak 4: EVT\'yi açık veya sınırsız aralıklara uygulamak.' : 'Trap 4: Applying EVT to open or unbounded domains.'}</strong>{' '}
                {isTr
                  ? 'Aralık kapalı ve sınırlı değilse EVT garantisi çöker.'
                  : 'If the domain is open or unbounded, EVT does not apply and extrema may fail to exist.'}
              </li>
            </ul>
          </article>
        </div>
      )}
    </section>
  );
}
