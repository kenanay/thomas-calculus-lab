'use client';

import {useState} from 'react';

type InfinityAsymptotesLessonProps = Readonly<{locale: string}>;
type LessonTab = 'story' | 'definitions' | 'examples' | 'proof-source';

export function InfinityAsymptotesLesson({locale}: InfinityAsymptotesLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<LessonTab>('story');
  const tabs: readonly {id: LessonTab; tr: string; en: string}[] = [
    {id: 'story', tr: '1–3 Hikâye ve Sezgi', en: '1–3 Story & Intuition'},
    {id: 'definitions', tr: '4–8 Tanım ve Formül', en: '4–8 Definitions & Formula'},
    {id: 'examples', tr: '9–11 Dört Örnek', en: '9–11 Four Examples'},
    {id: 'proof-source', tr: '12–15 Kod, Köprü ve Kaynak', en: '12–15 Code, Bridge & Source'}
  ];

  return (
    <section className="lesson-panel" aria-labelledby="infinity-lesson-heading">
      <div className="panel-header">
        <h2 id="infinity-lesson-heading" className="panel-title">
          {isTr ? '15 Katmanlı Ders: Ufuk Çizgileri ve Kaçış Duvarları' : '15-Layer Lesson: Horizons and Escape Walls'}
        </h2>
        <span className="source-tag">Thomas’ Calculus 13e §2.6 (s. 104)</span>
      </div>
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders katmanları' : 'Lesson layers'}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`infinity-lesson-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`infinity-lesson-panel-${tab.id}`}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {isTr ? tab.tr : tab.en}
          </button>
        ))}
      </div>

      {activeTab === 'story' && (
        <div id="infinity-lesson-panel-story" role="tabpanel" aria-labelledby="infinity-lesson-tab-story" tabIndex={0} className="tab-content">
          <h3>{isTr ? 'Katman 1 · Hikâye' : 'Layer 1 · Story'}</h3>
          <p>{isTr
            ? 'Bir uçuş kontrol mühendisi, sensör grafiğinin uzak zamanda hangi seviyeye yerleşeceğini ve belirli bir eşik yakınında neden ekrandan fırladığını ayırmak zorundadır. “Uzakta yaklaşmak” yatay ufku; “bir noktada sınırsız büyümek” dikey kaçış duvarını doğurur.'
            : 'A flight-control engineer must distinguish the level a sensor settles toward far in the future from a blow-up near one critical threshold. “Approaching far away” creates a horizontal horizon; “unbounded near a point” creates a vertical escape wall.'}</p>
          <h3>{isTr ? 'Katman 2 · Sezgi' : 'Layer 2 · Intuition'}</h3>
          <p>{isTr
            ? 'Asimptot grafiğin dokunmasının yasak olduğu bir duvar değildir. Önemli olan fonksiyon ile doğru arasındaki farkın ilgili yaklaşımda sıfıra gitmesidir; yatay asimptot kesilebilir.'
            : 'An asymptote is not a wall the graph is forbidden to touch. What matters is that the distance between the function and the line tends to zero in the relevant approach; a horizontal asymptote may be crossed.'}</p>
          <h3>{isTr ? 'Katman 3 · Ön Koşullar' : 'Layer 3 · Prerequisites'}</h3>
          <p>{isTr
            ? 'Limit yasaları (§2.2), tek taraflı limitler (§2.4), polinom derecesi, çarpanlara ayırma ve polinom bölmesi.'
            : 'Limit laws (§2.2), one-sided limits (§2.4), polynomial degree, factoring, and polynomial division.'}</p>
        </div>
      )}

      {activeTab === 'definitions' && (
        <div id="infinity-lesson-panel-definitions" role="tabpanel" aria-labelledby="infinity-lesson-tab-definitions" tabIndex={0} className="tab-content">
          <h3>{isTr ? 'Katman 4 · Kesin Tanımlar' : 'Layer 4 · Precise Definitions'}</h3>
          <p>{isTr
            ? 'limₓ→∞ f(x)=L demek: her ε&gt;0 için, x&gt;M olduğunda |f(x)−L|&lt;ε sağlayan bir M vardır. limₓ→c⁺ f(x)=+∞ demek: her B&gt;0 için, 0&lt;x−c&lt;δ olduğunda f(x)&gt;B sağlayan bir δ vardır.'
            : 'limₓ→∞ f(x)=L means: for every ε&gt;0 there is an M such that x&gt;M implies |f(x)−L|&lt;ε. limₓ→c⁺ f(x)=+∞ means: for every B&gt;0 there is a δ such that 0&lt;x−c&lt;δ implies f(x)&gt;B.'}</p>
          <h3>{isTr ? 'Katman 5 · Simgeler' : 'Layer 5 · Notation'}</h3>
          <p>{isTr
            ? '∞ bir reel sayı değildir; x→∞, x değerlerinin üstten sınırsız büyüdüğünü söyler. x=c dikey; y=L yatay; y=mx+b eğik asimptottur.'
            : '∞ is not a real number; x→∞ describes x growing without upper bound. x=c is vertical, y=L horizontal, and y=mx+b oblique.'}</p>
          <h3>{isTr ? 'Katman 6–7 · Görsel ve Deney' : 'Layers 6–7 · Visual & Lab'}</h3>
          <p>{isTr
            ? 'Üstteki M ve h kontrolleri aynı saf sonuçtan grafiği, yaklaşım tablosunu ve sonsuzluk işaretlerini üretir. Reset başlangıç durumuna döner; hiçbir değer saklanmaz.'
            : 'The M and h controls above feed the graph, approach table, and infinity signs from one pure result. Reset restores the initial state; nothing is persisted.'}</p>
          <h3>{isTr ? 'Katman 8 · Formül Anatomisi' : 'Layer 8 · Formula Anatomy'}</h3>
          <p>{isTr
            ? 'Rasyonel fonksiyonda pay/payda dereceleri eşitse yatay limit baş katsayıların oranıdır; pay derecesi küçükse limit 0’dır; pay derecesi bir büyükse polinom bölmesi eğik doğru + sıfıra giden kalan üretir.'
            : 'For a rational function, equal degrees give the ratio of leading coefficients; a smaller numerator degree gives limit 0; a numerator degree exactly one larger gives a slant line plus a remainder tending to zero.'}</p>
        </div>
      )}

      {activeTab === 'examples' && (
        <div id="infinity-lesson-panel-examples" role="tabpanel" aria-labelledby="infinity-lesson-tab-examples" tabIndex={0} className="tab-content">
          <h3>{isTr ? 'Katman 9 · Dört Özgün Çözümlü Örnek' : 'Layer 9 · Four Original Worked Examples'}</h3>
          <div className="card-subgrid">
            <article className="mini-card"><h4>{isTr ? 'Kolay · Karşıt' : 'Easy · Reciprocal'}</h4><p>f(x)=1+1/(x−2): 1/(x−2)→0, {isTr ? 'dolayısıyla y=1 yatay asimptot' : 'so y=1 is horizontal'}.</p></article>
            <article className="mini-card"><h4>{isTr ? 'Orta · Eşit Derece' : 'Intermediate · Equal Degree'}</h4><p>(3x²+2x−1)/(x²+1) → 3/1=3.</p></article>
            <article className="mini-card"><h4>{isTr ? 'Zor · Eğik' : 'Advanced · Oblique'}</h4><p>(x²−3)/(2x−4)=x/2+1+1/(2x−4); {isTr ? 'kalan →0' : 'remainder →0'}.</p></article>
            <article className="mini-card"><h4>{isTr ? 'AI · Kararlı Softmax' : 'AI · Stable Softmax'}</h4><p>[1000,999,998]−1000=[0,−1,−2]; exp {isTr ? 'taşmadan olasılığa dönüşür' : 'becomes probabilities without overflow'}.</p></article>
          </div>
          <h3>{isTr ? 'Katman 10 · Türetim / İspat Durumu' : 'Layer 10 · Derivation / Proof Status'}</h3>
          <p>{isTr
            ? 'Polinom bölmesi özdeşliği kesin cebirsel türetimdir. M–ε ve B–δ ifadeleri tanımdır. Sayısal tablo ve SVG yalnız sınamadır; tek başına ispat değildir.'
            : 'Polynomial division is an exact algebraic derivation. M–ε and B–δ statements are definitions. The numeric table and SVG are checks, not proofs by themselves.'}</p>
          <h3>{isTr ? 'Katman 11 · Kendin Dene' : 'Layer 11 · Try It'}</h3>
          <p>{isTr
            ? 'M’yi 10’dan 100’e çıkarıp mutlak hatayı karşılaştırın; sonra h’yi küçültüp dikey asimptotun iki yanında büyüklüğün arttığını ve işaretlerin ayrıldığını doğrulayın.'
            : 'Raise M from 10 to 100 and compare absolute errors; then shrink h and verify that magnitudes grow with distinct signs on the two sides of the vertical asymptote.'}</p>
        </div>
      )}

      {activeTab === 'proof-source' && (
        <div id="infinity-lesson-panel-proof-source" role="tabpanel" aria-labelledby="infinity-lesson-tab-proof-source" tabIndex={0} className="tab-content">
          <h3>{isTr ? 'Katman 12 · Kod İkizleri' : 'Layer 12 · Code Twins'}</h3>
          <p>{isTr
            ? 'Aşağıdaki Python, C, C++, Rust ve TypeScript örneklerinin tümü aynı M=100 vakasını ve aynı üç logiti hesaplar.'
            : 'The Python, C, C++, Rust, and TypeScript examples below all compute the same M=100 case and the same three logits.'}</p>
          <h3>{isTr ? 'Katman 13 · Yapay Zekâ Bağı' : 'Layer 13 · AI Connection'}</h3>
          <p>{isTr
            ? 'Bu KÖPRÜ kitaptaki bir AI örneği değildir. Büyük logitler, loss değerleri ve normlar matematiksel olarak anlamlı olsa bile sonlu bilgisayar aralığını aşabilir; normalization aynı oranları daha güvenli ölçekte hesaplar.'
            : 'This BRIDGE is not presented as a book AI example. Large logits, losses, and norms can exceed finite machine range even when mathematically meaningful; normalization computes equivalent ratios at a safer scale.'}</p>
          <h3>{isTr ? 'Katman 14 · İleri Bağlantı' : 'Layer 14 · Beyond'}</h3>
          <p>{isTr
            ? 'Bir sonraki adım türevlerdir: büyüme hızları, teğetler ve daha sonra L’Hôpital kuralı bu son davranış analizini genişletir.'
            : 'The next step is derivatives: rates, tangents, and later L’Hôpital’s rule extend this end-behavior analysis.'}</p>
          <h3>{isTr ? 'Katman 15 · Kaynak ve Sınırlamalar' : 'Layer 15 · Source & Limitations'}</h3>
          <p>{isTr
            ? 'KİTAP: Thomas’ Calculus 13e §2.6, basılı s.104. Özgün model, grafik ve anlatım yeniden üretilmiştir. KÖPRÜ: overflow/normalization. Motor yalnız katalogdaki reel rasyonel modelleri değerlendirir; genel sembolik çözücü değildir.'
            : 'BOOK: Thomas’ Calculus 13e §2.6, printed p.104. Models, graphs, and prose are original. BRIDGE: overflow/normalization. The engine evaluates only the catalogued real rational models; it is not a general symbolic solver.'}</p>
        </div>
      )}
    </section>
  );
}
