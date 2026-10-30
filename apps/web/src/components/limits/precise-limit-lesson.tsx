'use client';

import React, {useState} from 'react';

type PreciseLimitLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'concept' | 'formal-proof' | 'asymmetric-negative' | 'ai-robustness';

export function PreciseLimitLesson({locale}: PreciseLimitLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('concept');

  return (
    <section className="lesson-panel" aria-labelledby="precise-limit-lesson-heading">
      <div className="panel-header">
        <h2 id="precise-limit-lesson-heading" className="panel-title">
          {isTr ? '📚 15 Katmanlı Pedagojik Ders: Bir Limitin Kesin Tanımı' : '📚 15-Layer Pedagogy: The Precise Definition of a Limit'}
        </h2>
        <span className="source-tag">Thomas’ Calculus 13e §2.3 (s. 77)</span>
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
          {isTr ? '1. Sezgi & İmalat Toleransı' : '1. Intuition & Tolerance'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-formal-proof"
          aria-selected={activeTab === 'formal-proof'}
          aria-controls="panel-formal-proof"
          className={`tab-btn ${activeTab === 'formal-proof' ? 'active' : ''}`}
          onClick={() => setActiveTab('formal-proof')}
        >
          {isTr ? '2. Formal Tanım & İspat' : '2. Formal Definition & Proof'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-asymmetric-negative"
          aria-selected={activeTab === 'asymmetric-negative'}
          aria-controls="panel-asymmetric-negative"
          className={`tab-btn ${activeTab === 'asymmetric-negative' ? 'active' : ''}`}
          onClick={() => setActiveTab('asymmetric-negative')}
        >
          {isTr ? '3. Asimetrik δ & Karşı-Örnekler' : '3. Asymmetric δ & Counter-Examples'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-ai-robustness"
          aria-selected={activeTab === 'ai-robustness'}
          aria-controls="panel-ai-robustness"
          className={`tab-btn ${activeTab === 'ai-robustness' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-robustness')}
        >
          {isTr ? '4. AI Adversarial Robustness' : '4. AI Adversarial Robustness'}
        </button>
      </div>

      {/* Tab 1: Concept & Tolerance */}
      {activeTab === 'concept' && (
        <div id="panel-concept" role="tabpanel" aria-labelledby="tab-concept" className="tab-content-panel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">01–02</span>{' '}
              {isTr ? 'Kanca ve Sezgi: "Yaklaşmak" Neden Yetersizdir?' : 'Hook & Intuition: Why Is "Approaching" Not Enough?'}
            </h3>
            <p>
              {isTr
                ? 'Thomas Calculus 13e Bölüm 2.2’de limiti gayriresmi olarak "x, c’ye yaklaştıkça f(x) değerlerinin yöneldiği L sayısı" olarak tanımlamıştık. Ancak modern bilim ve mühendislikte "yaklaşmak" (approaching) sözcüğü muğlaktır. Bir mikrometre ile bir nanometre arasındaki fark uzay roketinde facia ile başarı arasındaki farkı belirler!'
                : 'In Section 2.2, we informally described a limit as the value L that f(x) approaches as x approaches c. In rigorous mathematics and aerospace engineering, "approaching" is dangerously vague without a quantitative guarantee.'}
            </p>
            <p style={{marginTop: '8px'}}>
              {isTr
                ? 'Örneğin bir otomobil motorunun silindir çapı 4 cm olmalıdır. İmalat toleransı olarak en fazla ε = 0.05 cm sapmaya izin verilirse, bu motorun çalışabilmesi için torna tezgâhının kontrol parametresi (x) hangi δ hata payı içinde tutulmalıdır? Kesin limit tanımı işte bu tolerans oyununun kusursuz matematiksel modelidir.'
                : 'Suppose a machining tool must produce a cylinder with target radius 4 cm within tolerance ε = 0.05 cm. How tight must the input control dial δ be calibrated? The precise definition of a limit is the exact mathematical formalism of this tolerance contract.'}
            </p>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">03–04</span>{' '}
              {isTr ? 'Cauchy ve Weierstrass Devrimi: Bir Meydan Okuma Oyunu' : 'Cauchy & Weierstrass Milestone: A Two-Player Challenge Game'}
            </h3>
            <p>
              {isTr
                ? '19. yüzyılda Augustin-Louis Cauchy ve Karl Weierstrass limiti dinamik bir "hareket" olmaktan çıkarıp iki oyunculu statik bir meydan okuma mantığına dönüştürdü:'
                : 'In the 19th century, Cauchy and Weierstrass transformed limits from vague mechanical motions into a rigorous two-player adversarial challenge:'}
            </p>
            <ul style={{paddingLeft: '20px', margin: '8px 0', lineHeight: '1.6'}}>
              <li>
                <strong>{isTr ? '1. Oyuncu (Kritikçi/Şüpheci):' : 'Player 1 (The Skeptic):'}</strong>{' '}
                {isTr
                  ? 'Keyfi olarak ne kadar küçük olursa olsun bir hedef hata payı ε > 0 seçer (örneğin ε = 0.01 veya ε = 10⁻⁹).'
                  : 'Picks an arbitrarily small target tolerance ε > 0 (e.g. ε = 0.01 or ε = 10⁻⁹).'}
              </li>
              <li>
                <strong>{isTr ? '2. Oyuncu (İspatçı):' : 'Player 2 (The Prover):'}</strong>{' '}
                {isTr
                  ? 'Kritikçinin seçtiği her ε için öyle bir δ > 0 yarıçapı bulmalıdır ki, c noktasından en fazla δ kadar uzaktaki her x için fonksiyon çıktısı hedef L’den en fazla ε kadar sapsın.'
                  : 'Must provide a corresponding δ > 0 such that whenever x is within δ of c (x ≠ c), the output f(x) is guaranteed to stay within ε of L.'}
              </li>
            </ul>
          </section>
        </div>
      )}

      {/* Tab 2: Formal Proof */}
      {activeTab === 'formal-proof' && (
        <div id="panel-formal-proof" role="tabpanel" aria-labelledby="tab-formal-proof" className="tab-content-panel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">05–06</span>{' '}
              {isTr ? 'Tanım: Bir Limitin Kesin (Formal) ε-δ Tanımı (Thomas s. 78)' : 'Definition: Precise ε-δ Definition of a Limit (Thomas p. 78)'}
            </h3>
            <p>
              {isTr
                ? 'c noktasını içeren açık bir aralıkta (belki c hariç) tanımlı bir f(x) fonksiyonu için:'
                : 'Let f(x) be defined on an open interval containing c, except possibly at c itself:'}
            </p>
            <div className="math-display">
              {'$$\\lim_{x \\to c} f(x) = L$$'}
            </div>
            <p>
              {isTr
                ? 'olması demek; verilen her ε > 0 sayısına karşılık, aşağıdaki koşulu sağlayan bir δ > 0 sayısının var olması demektir:'
                : 'means that for every number ε > 0, there exists a corresponding number δ > 0 such that for all x:'}
            </p>
            <div className="math-display">
              {'$$0 < |x - c| < \\delta \\implies |f(x) - L| < \\epsilon$$'}
            </div>
            <p style={{fontSize: '12px', color: '#94a3b8'}}>
              {isTr
                ? '0 < |x - c| şartı, x = c noktasının kendisinin hariç tutulduğunu (fonksiyonun o noktada tanımlı olma zorunluluğunun olmadığını) kesinleştirir.'
                : 'The condition 0 < |x - c| enforces that x ≠ c, ensuring that the function need not be defined at c itself.'}
            </p>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">07–08</span>{' '}
              {isTr ? 'Adım Adım İspat: f(x) = 2x - 1 için lim(x → 4) = 7' : 'Step-by-Step Proof: lim(x → 4) (2x - 1) = 7'}
            </h3>
            <p>
              {isTr ? 'Aşama 1: Taslak / δ Bulma Adımı:' : 'Phase 1: Finding δ Algebraically:'}
            </p>
            <div className="math-display">
              {'$$|f(x) - L| < \\epsilon \\iff |(2x - 1) - 7| < \\epsilon \\iff |2x - 8| < \\epsilon \\iff 2|x - 4| < \\epsilon \\iff |x - 4| < \\frac{\\epsilon}{2}$$'}
            </div>
            <p style={{marginTop: '8px'}}>
              {isTr
                ? 'Bu cebirsel dönüşüm bize gereken δ adayını doğrudan verir: δ = ε / 2.'
                : 'This direct equivalence reveals the required delta candidate: δ = ε / 2.'}
            </p>
            <p style={{marginTop: '8px', color: '#34d399'}}>
              <strong>{isTr ? 'Aşama 2: Resmi İspat Metni:' : 'Phase 2: Formal Proof Statement:'}</strong><br />
              {isTr
                ? 'Herhangi bir ε > 0 verilsin. δ = ε / 2 seçelim. Eğer 0 < |x - 4| < δ ise; |f(x) - 7| = |2x - 8| = 2|x - 4| < 2δ = 2(ε / 2) = ε olur. Eşitsizlik her ε > 0 için sağlandığından tanım gereği lim(x → 4) (2x - 1) = 7 ispatlanmıştır. Q.E.D.'
                : 'Given any ε > 0, choose δ = ε / 2. If 0 < |x - 4| < δ, then |f(x) - 7| = |2x - 8| = 2|x - 4| < 2δ = 2(ε / 2) = ε. Hence by definition lim(x → 4) (2x - 1) = 7. Q.E.D.'}
            </p>
          </section>
        </div>
      )}

      {/* Tab 3: Asymmetric & Negative */}
      {activeTab === 'asymmetric-negative' && (
        <div id="panel-asymmetric-negative" role="tabpanel" aria-labelledby="tab-asymmetric-negative" className="tab-content-panel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">09–10</span>{' '}
              {isTr ? 'Thomas s. 79 Örnek 2: Asimetrik Eğriler ve min(δ₁, δ₂) Kuralı' : 'Thomas p. 79 Example 2: Asymmetric Curves & min(δ₁, δ₂) Rule'}
            </h3>
            <p>
              {isTr
                ? 'Eğri lineer değilse, L ± ε aralığına denk gelen x değerleri c noktasına simetrik uzaklıkta olmaz! Örneğin f(x) = √x, c = 4, L = 2 ve ε = 0.5 olsun:'
                : 'When f(x) is non-linear, the x-interval corresponding to L ± ε is asymmetric around c! Consider f(x) = √x, c = 4, L = 2, and ε = 0.5:'}
            </p>
            <div className="math-display">
              {'$$2 - 0.5 < \\sqrt{x} < 2 + 0.5 \\iff 1.5 < \\sqrt{x} < 2.5 \\iff 2.25 < x < 6.25$$'}
            </div>
            <p style={{marginTop: '8px'}}>
              {isTr
                ? 'c = 4 noktasından sol uzaklık: δ₁ = 4 - 2.25 = 1.75. Sağ uzaklık: δ₂ = 6.25 - 4 = 2.25. Simetrik bir (4 - δ, 4 + δ) aralığı seçmek zorunda olduğumuz için her iki tarafı da koridorda tutacak KÜÇÜK olan seçilmelidir:'
                : 'Left distance: δ₁ = 4 - 2.25 = 1.75. Right distance: δ₂ = 6.25 - 4 = 2.25. Since the definition demands a symmetric interval (c - δ, c + δ), we MUST choose the smaller value:'}
            </p>
            <div className="math-display">
              {'$$\\delta = \\min(\\delta_1, \\delta_2) = \\min(1.75, 2.25) = 1.75$$'}
            </div>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">11–12</span>{' '}
              {isTr ? 'Limitin Yokluğunun Kanıtı: Karşı-Örnek ile İhlal' : 'Proving Non-Existence: Counter-Example Violation'}
            </h3>
            <p>
              {isTr
                ? 'Bir limitin mevcut olmadığını ispatlamak için, öyle bir ε > 0 seçeriz ki hiçbir δ > 0 komşuluğu fonksiyonu bu koridorda tutamasın. Basamak fonksiyonu: f(x) = 1 (x > 0), 0 (x ≤ 0).'
                : 'To prove that a limit does not exist, we exhibit an ε > 0 for which no δ > 0 can contain the function. Heaviside step: f(x) = 1 (x > 0), 0 (x ≤ 0).'}
            </p>
            <p style={{marginTop: '8px'}}>
              {isTr
                ? 'Aday limit L = 1 olsun ve ε = 0.4 seçilsin. Hangi δ > 0 seçilirse seçilsin, x₁ = -δ / 2 noktası (0 - δ, 0 + δ) aralığındadır. Ancak bu noktada f(x₁) = 0’dır. Hata: |0 - 1| = 1.0 > 0.4 olur! Hiçbir δ bulunamayacağı için iki taraflı limit mevcut DEĞİLDİR.'
                : 'Let candidate limit L = 1 and pick ε = 0.4. For any δ > 0, the test point x = -δ / 2 lies in (0 - δ, 0 + δ) but evaluates to f(x) = 0. Error |0 - 1| = 1.0 > 0.4 breaches the corridor! No valid δ exists, proving the limit does not exist.'}
            </p>
          </section>
        </div>
      )}

      {/* Tab 4: AI Robustness */}
      {activeTab === 'ai-robustness' && (
        <div id="panel-ai-robustness" role="tabpanel" aria-labelledby="tab-ai-robustness" className="tab-content-panel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">13–14</span>{' '}
              {isTr ? 'Modern Yapay Zekâ: Adversarial Attacks ve ε-Topu' : 'Modern AI: Adversarial Attacks & The ε-Ball'}
            </h3>
            <p>
              {isTr
                ? 'Derin öğrenme modellerinde (örneğin otonom araç görme sistemleri) girdi görseline insan gözüyle ayırt edilemeyen mikroskobik hasmane gürültüler (adversarial noise) eklenebilir (Ian Goodfellow FGSM teorisi).'
                : 'In deep neural networks (e.g. autonomous vehicle vision), imperceptible adversarial perturbations can deceive image classifiers (Ian Goodfellow FGSM theory).'}
            </p>
            <div className="math-display">
              {'$$\\|x\' - x\\|_\\infty \\le \\delta \\implies \\|f(x\') - f(x)\\|_\\infty < \\epsilon$$'}
            </div>
            <p style={{marginTop: '8px'}}>
              {isTr
                ? 'Bu eşitsizlik, Calculus’teki 0 < |x - c| < δ ⇒ |f(x) - L| < ε tanımının çok boyutlu uzaydaki birebir izdüşümüdür. δ girdi uzayındaki güvenlik yarıçapını, ε ise çıktının sapabileceği en yüksek tolerans eşiğini temsil eder.'
                : 'This inequality is the exact multidimensional vector equivalent of the calculus epsilon-delta condition, where δ bounds the input perturbation ball and ε defines the maximum permissible output deviation.'}
            </p>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">15</span>{' '}
              {isTr ? 'Sayısal Kütüphanelerde Tolerans: np.isclose(atol, rtol)' : 'Tolerance in Scientific Computing: np.isclose(atol, rtol)'}
            </h3>
            <p>
              {isTr
                ? 'IEEE 754 kayan nokta mimarisi nedeniyle bilgisayarlarda a == b kontrolü asla güvenli değildir. NumPy, SciPy ve PyTorch gibi kütüphaneler Cauchy limit tanımından esinlenen tolerans bantları kullanır:'
                : 'Due to IEEE 754 float rounding, strict equality a == b is unsafe. Libraries like NumPy, SciPy, and PyTorch rely on tolerance bands directly rooted in the epsilon-delta limit formulation:'}
            </p>
            <div className="math-display">
              {'$$|a - b| \\le \\text{atol} + \\text{rtol} \\cdot |b|$$'}
            </div>
            <p>
              {isTr
                ? 'Calculus Lab boyunca gördüğümüz tüm sayısal doğrulama ve testler, 200 yıllık bu kesin limit tanımının dijital dünyadaki yaşayan uygulamasıdır.'
                : 'Every automated test and numerical verification throughout Calculus Lab is a living digital implementation of this 200-year-old foundational theorem.'}
            </p>
          </section>
        </div>
      )}
    </section>
  );
}
