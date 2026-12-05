'use client';

import React, { useState } from 'react';

type LHopitalLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'lhopital-foundations' | 'proof-and-forms' | 'ai-traps-quiz';

export function LHopitalLesson({ locale }: LHopitalLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('lhopital-foundations');

  return (
    <section className="lesson-panel" aria-labelledby="lhopital-lesson-heading">
      <div className="panel-header">
        <h2 id="lhopital-lesson-heading" className="panel-title">
          {isTr
            ? "📚 15 Katmanlı Pedagojik Ders: Belirsiz Şekiller ve L'Hôpital Kuralı"
            : "📚 15-Layer Pedagogy: Indeterminate Forms and L'Hôpital's Rule"}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §4.5 (s. 258–266)"}</span>
      </div>

      {/* Tab Navigation */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-lhopital-foundations"
          aria-selected={activeTab === 'lhopital-foundations'}
          aria-controls="panel-lhopital-foundations"
          className={`tab-btn ${activeTab === 'lhopital-foundations' ? 'active' : ''}`}
          onClick={() => setActiveTab('lhopital-foundations')}
        >
          {isTr ? "1. 0/0 ve L'Hôpital Temeli" : "1. 0/0 & L'Hôpital Foundations"}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-lhopital-proof"
          aria-selected={activeTab === 'proof-and-forms'}
          aria-controls="panel-lhopital-proof"
          className={`tab-btn ${activeTab === 'proof-and-forms' ? 'active' : ''}`}
          onClick={() => setActiveTab('proof-and-forms')}
        >
          {isTr ? '2. Cauchy İspatı & Diğer Formlar' : '2. Cauchy Proof & Other Forms'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-lhopital-ai-traps"
          aria-selected={activeTab === 'ai-traps-quiz'}
          aria-controls="panel-lhopital-ai-traps"
          className={`tab-btn ${activeTab === 'ai-traps-quiz' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-traps-quiz')}
        >
          {isTr ? '3. Yapay Zekâ Köprüsü & Tuzaklar' : '3. AI Bridge & Misconceptions'}
        </button>
      </div>

      {/* Tab 1: Foundations */}
      {activeTab === 'lhopital-foundations' && (
        <div
          id="panel-lhopital-foundations"
          role="tabpanel"
          aria-labelledby="tab-lhopital-foundations"
          className="lesson-content space-y-6"
        >
          {/* Layer 1: Hook */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 1 · SEZGİSEL KANCA' : 'LAYER 1 · INTUITIVE HOOK'}</span>
            <h3 className="layer-title">
              {isTr
                ? 'İki Aracın Bitiş Çizgisindeki Yarışı: 0/0 Nasıl Bir Sayıya Dönüşür?'
                : 'Two Cars Racing to the Finish: How 0/0 Becomes a Finite Number'}
            </h3>
            <p className="layer-text">
              {isTr
                ? 'İki yarış arabasının aynı bitiş çizgisine doğru ilerlediğini düşünün. Bitiş anında her iki aracın da hedefe kalan mesafesi sıfırdır: f(x) → 0 ve g(x) → 0. O anda kalan mesafelerin oranı 0/0\'dır; bu oran doğrudan hesaplanamaz ve "belirsizdir". Fakat tam çizgiye vardıkları andaki hız göstergelerini (türevlerini) okursanız: A aracı 120 km/s ile, B aracı 60 km/s ile geçiyorsa, A aracı B\'ye göre tam 2 kat hızlı yaklaşmıştır. L\'Hôpital kuralının ardındaki dâhiyane sezgi budur: Sıfıra giden fonksiyonların oranı, sıfıra varış hızlarının (türevlerinin) oranına eşittir!'
                : 'Imagine two cars racing toward the exact same finish line. At the instant of arrival, both remaining distances vanish: f(x) -> 0 and g(x) -> 0. Their distance ratio 0/0 is indeterminate. However, if you read their speedometers at that final split second (their derivatives)—say Car A speeds at 120 km/h and Car B at 60 km/h—Car A approached twice as fast. That is the core intuition of L\'Hôpital\'s Rule: The limit of vanishing quantities equals the ratio of their rates of approach!'}
            </p>
          </article>

          {/* Layer 2: Core Theorem 6 */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 2 · ÇEKİRDEK TEOREM' : 'LAYER 2 · CORE THEOREM'}</span>
            <h3 className="layer-title">
              {isTr ? "L'Hôpital Kuralı (Teorem 6)" : "L'Hôpital's Rule (Theorem 6)"}
            </h3>
            <div className="math-box">
              <p className="font-semibold text-sky-300">
                {isTr ? 'Teorem 6 (Thomas 13e, s. 258):' : 'Theorem 6 (Thomas 13e, p. 258):'}
              </p>
              <p className="mt-2 text-slate-200">
                {isTr
                  ? "f(a) = g(a) = 0 olsun. a noktasını içeren açık bir I aralığında f ve g türevlenebilir ve x ≠ a için g'(x) ≠ 0 olsun:"
                  : "Suppose f(a) = g(a) = 0, and that f and g are differentiable on an open interval I containing a with g'(x) != 0 for x != a:"}
              </p>
              <div className="my-3 rounded bg-slate-950/80 p-3 text-center font-mono text-base font-bold text-emerald-300">
                lim_{`{x \\to a}`} [f(x) / g(x)] = lim_{`{x \\to a}`} [f&apos;(x) / g&apos;(x)]
              </div>
              <p className="text-xs text-slate-300">
                {isTr
                  ? "Sağdaki limit varsa (veya ±∞ ise) soldaki limit de vardır ve bu değere eşittir."
                  : "Assuming the limit on the right exists (or equals +/- inf), the limit on the left exists and equals that value."}
              </p>
            </div>
          </article>

          {/* Layer 3: Linear Approximation Intuition */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 3 · LİNEER YAKLAŞIM SEZGİSİ' : 'LAYER 3 · LINEAR APPROXIMATION'}</span>
            <h3 className="layer-title">
              {isTr
                ? 'Teğet Doğrularıyla Hızlı Kanıt Sezgisi'
                : 'Intuitive Proof via Tangent Line Linearizations'}
            </h3>
            <p className="layer-text">
              {isTr
                ? 'a noktası yakınında f(x) ve g(x) fonksiyonlarının teğet doğrusu yaklaşımlarını (lineerleştirmelerini) yazalım:'
                : 'Write the tangent line linear approximations for f(x) and g(x) near point a:'}
            </p>
            <div className="math-box font-mono text-xs">
              <p className="text-cyan-300">f(x) ≈ f(a) + f&apos;(a)(x - a) = 0 + f&apos;(a)(x - a)</p>
              <p className="text-purple-300">g(x) ≈ g(a) + g&apos;(a)(x - a) = 0 + g&apos;(a)(x - a)</p>
              <p className="mt-2 text-slate-200">
                Oranlandığında (x - a) çarpanı sadeleşir:
              </p>
              <p className="mt-1 text-emerald-300 font-bold">
                f(x) / g(x) ≈ [f&apos;(a)(x - a)] / [g&apos;(a)(x - a)] = f&apos;(a) / g&apos;(a)
              </p>
              <p className="mt-2 text-slate-300">
                x → a limitinde bu yaklaşım tam eşitliğe dönüşür!
              </p>
            </div>
          </article>
        </div>
      )}

      {/* Tab 2: Cauchy MVT Proof & Other Forms */}
      {activeTab === 'proof-and-forms' && (
        <div
          id="panel-lhopital-proof"
          role="tabpanel"
          aria-labelledby="tab-lhopital-proof"
          className="lesson-content space-y-6"
        >
          {/* Layer 6: Cauchy MVT Proof */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 6 · TİTİZ MATEMATİKSEL İSPAT' : 'LAYER 6 · RIGOROUS CAUCHY PROOF'}</span>
            <h3 className="layer-title">
              {isTr
                ? 'Cauchy Ortalama Değer Teoremi ile Titiz İspat'
                : 'Rigorous Proof via Cauchy Mean Value Theorem'}
            </h3>
            <p className="layer-text">
              {isTr
                ? 'Standart Ortalama Değer Teoremi iki fonksiyonun eşzamanlı oranını ispatlamaya yetmez. Augustin-Louis Cauchy\'nin Genelleştirilmiş Ortalama Değer Teoremi (Cauchy MVT) devreye girer:'
                : 'Standard MVT cannot bound simultaneous ratios. We invoke the Cauchy Mean Value Theorem:'}
            </p>
            <div className="math-box font-mono text-xs">
              <p className="text-purple-300 font-semibold">
                [f(x) - f(a)] / [g(x) - g(a)] = f&apos;(c) / g&apos;(c)
              </p>
              <p className="mt-2 text-slate-300">
                Burada c noktası a ile x arasındadır. f(a) = 0 ve g(a) = 0 olduğundan:
              </p>
              <p className="mt-1 text-emerald-300 font-bold">
                f(x) / g(x) = f&apos;(c) / g&apos;(c)
              </p>
              <p className="mt-2 text-slate-300">
                x → a limitine geçildiğinde, c noktası a ile x arasında sıkıştığı için (Sıkıştırma Teoremi) zorunlu olarak c → a olur. Dolayısıyla:
              </p>
              <p className="mt-1 text-sky-300 font-bold">
                lim_{`{x \\to a}`} [f(x) / g(x)] = lim_{`{c \\to a}`} [f&apos;(c) / g&apos;(c)] = lim_{`{x \\to a}`} [f&apos;(x) / g&apos;(x)]
              </p>
              <p className="mt-2 text-slate-400">
                Q.E.D. (İspat tamamlandı).
              </p>
            </div>
          </article>

          {/* Layer 7: Sequential L'Hopital */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 7 · ARDIŞIK TÜREVLEME' : 'LAYER 7 · SEQUENTIAL DIFFERENTIATION'}</span>
            <h3 className="layer-title">
              {isTr ? "Ardışık (Çok Adımlı) L'Hôpital Kuralı" : "Sequential (Multi-Step) L'Hôpital's Rule"}
            </h3>
            <p className="layer-text">
              {isTr
                ? "Bir kez türev alındığında f'(x)/g'(x) hâlâ 0/0 veya ∞/∞ belirsizliği veriyorsa, kural ardışık olarak tekrar uygulanır:"
                : "If f'(x)/g'(x) remains 0/0 or inf/inf, apply L'Hôpital sequentially until a determinate form is reached:"}
            </p>
            <div className="math-box font-mono text-xs text-slate-200">
              <p className="text-yellow-300 font-bold">
                lim_{`{x \\to 0}`} (1 - cos x) / x²  [0/0]
              </p>
              <p className="mt-1 text-slate-300">
                = lim_{`{x \\to 0}`} sin(x) / (2x)   [Hâlâ 0/0!]
              </p>
              <p className="mt-1 text-emerald-300 font-bold">
                = lim_{`{x \\to 0}`} cos(x) / 2 = cos(0) / 2 = 1/2 = 0.5
              </p>
            </div>
          </article>

          {/* Layer 8 & 9: Other Indeterminate Forms */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 8 & 9 · DİĞER BELİRSİZ BİÇİMLER' : 'LAYER 8 & 9 · OTHER FORMS'}</span>
            <h3 className="layer-title">
              {isTr
                ? '0·∞, ∞ - ∞ ve Üstel Belirsizliklerin (0⁰, 1^∞, ∞⁰) İndirgenmesi'
                : 'Reducing 0·∞, ∞ - ∞ and Exponential Forms (0⁰, 1^∞, ∞⁰)'}
            </h3>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="rounded-lg border border-slate-700 bg-slate-800/40 p-2.5">
                <strong className="text-sky-300">1. Çarpım Belirsizliği (0 · ∞):</strong>
                <p className="mt-1">
                  f(x)·g(x) = f(x) / [1/g(x)] yazılarak 0/0 veya ∞/∞ kesir biçimine dönüştürülür.
                </p>
              </div>
              <div className="rounded-lg border border-slate-700 bg-slate-800/40 p-2.5">
                <strong className="text-purple-300">2. Fark Belirsizliği (∞ - ∞):</strong>
                <p className="mt-1">
                  Ortak payda ve cebirsel düzenleme ile kesir tek bir paydaya toplanır (örn. 1/sin x - 1/x).
                </p>
              </div>
              <div className="rounded-lg border border-slate-700 bg-slate-800/40 p-2.5">
                <strong className="text-emerald-300">3. Üstel Belirsizlikler (0⁰, 1^∞, ∞⁰):</strong>
                <p className="mt-1">
                  Doğal logaritma alınır: y = [f(x)]^g(x) ⟹ ln y = g(x)·ln f(x). Limiti L olarak hesaplandıktan sonra e^L alınarak asıl limit bulunur.
                </p>
              </div>
            </div>
          </article>
        </div>
      )}

      {/* Tab 3: AI Bridge, Misconceptions & Quiz */}
      {activeTab === 'ai-traps-quiz' && (
        <div
          id="panel-lhopital-ai-traps"
          role="tabpanel"
          aria-labelledby="tab-lhopital-ai-traps"
          className="lesson-content space-y-6"
        >
          {/* Layer 10: Deep Learning Stability Bridge */}
          <article className="layer-card border-sky-500/30 bg-sky-950/20">
            <span className="layer-tag">{isTr ? 'KATMAN 10 · YAPAY ZEKÂ KÖPRÜSÜ' : 'LAYER 10 · AI STABILITY BRIDGE'}</span>
            <h3 className="layer-title">
              {isTr
                ? 'Derin Öğrenmede Log-Sum-Exp ve Aktivasyon Limitleri'
                : 'Log-Sum-Exp Trick & Activation Function Limits in Deep Learning'}
            </h3>
            <p className="layer-text">
              {isTr
                ? 'Büyük dil modellerinde (LLM) veya görüntü sınıflandırmada Softmax hesaplanırken exp(z) değerleri float64 sınırını aşarak e^1000 = inf üretir. Bu durum pay ve paydayı sonsuza sürükleyerek inf/inf belirsizliğine ve kayıp fonksiyonunda NaN çökmesine yol açar. Log-Sum-Exp tekniği (M = max z_j kaydırması) ve L\'Hôpital sınır analizi, bu oranları her zaman kararlı aralıkta tutar. Ayrıca GELU ve Swish gibi modern aktivasyon fonksiyonlarının x → 0 limitleri autodiff grafında L\'Hôpital kuralı prensipleriyle güvenceye alınır.'
                : 'In modern LLMs and vision networks, exponentiating large logits in Softmax easily overflows to inf, creating an inf/inf ratio that crashes into NaN loss. The Log-Sum-Exp trick shifts logits by M = max z_j, anchoring exponents to stable domains. Furthermore, activation functions like GELU and Swish rely on L\'Hôpital analysis near zero to avoid division-by-zero anomalies in autodiff computation graphs.'}
            </p>
          </article>

          {/* Layer 11: Common Pitfalls */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 11 · TUZAKLAR & YANILGILAR' : 'LAYER 11 · COMMON PITFALLS'}</span>
            <h3 className="layer-title">
              {isTr ? 'Öğrencilerin En Çok Düştüğü 3 Kritik Hata' : 'Top 3 Student Misconceptions'}
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="rounded-lg border border-rose-500/20 bg-rose-950/20 p-3">
                <strong className="text-rose-300">
                  {isTr
                    ? 'Tuzak 1: "Her kesirli limit sorusunda hemen türev alırım."'
                    : 'Pitfall 1: "Blindly differentiating every fractional limit."'}
                </strong>
                <p className="mt-1 text-xs">
                  {isTr
                    ? 'BÜYÜK HATA! lim_{x→0} (x+1)/(2x+1) limitinde yerine koyma (0+1)/(0+1) = 1 verir. Belirsizlik YOKTUR. L\'Hôpital uygulanırsa (1)/(2) = 0.5 bulunur ki bu KESİNLİKLE YANLIŞTIR!'
                    : 'CRITICAL ERROR! For lim_{x->0} (x+1)/(2x+1), direct substitution gives 1/1 = 1. Applying L\'Hôpital gives (1)/(2) = 0.5, which is completely WRONG!'}
                </p>
              </li>
              <li className="rounded-lg border border-rose-500/20 bg-rose-950/20 p-3">
                <strong className="text-rose-300">
                  {isTr
                    ? 'Tuzak 2: "Bölüm Türevi kuralını uygulamak."'
                    : 'Pitfall 2: "Applying the Quotient Rule instead of separate derivatives."'}
                </strong>
                <p className="mt-1 text-xs">
                  {isTr
                    ? "L'Hôpital [f(x)/g(x)]' türevini ALMAZ! Payın türevi f'(x) ile paydanın türevi g'(x) ayrı ayrı alınarak birbirine oranlanır: f'(x)/g'(x)."
                    : "L'Hôpital does NOT compute the derivative of the quotient [f/g]'! You differentiate the numerator and denominator separately: f'(x) / g'(x)."}
                </p>
              </li>
              <li className="rounded-lg border border-rose-500/20 bg-rose-950/20 p-3">
                <strong className="text-rose-300">
                  {isTr
                    ? 'Tuzak 3: "Belirsizlik bittiği halde türev almaya devam etmek."'
                    : 'Pitfall 3: "Differentiating past the point where indeterminacy ends."'}
                </strong>
                <p className="mt-1 text-xs">
                  {isTr
                    ? "Belirsizlik çözüldüğü anda türev alma işlemi derhal DURMALIDIR. Fazladan alınan her türev asıl limiti bozar."
                    : "The moment indeterminacy is resolved, STOP differentiating immediately. Further differentiation destroys the valid limit."}
                </p>
              </li>
            </ul>
          </article>

          {/* Layer 12: Self-Check Quiz */}
          <article className="layer-card">
            <span className="layer-tag">{isTr ? 'KATMAN 12 · KAVRAM DENETİMİ (QUIZ)' : 'LAYER 12 · SELF-CHECK QUIZ'}</span>
            <h3 className="layer-title">
              {isTr ? 'Kendinizi Test Edin' : 'Test Your Understanding'}
            </h3>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-3">
                <p className="font-semibold text-white">
                  {isTr
                    ? 'Soru 1: lim_{x→0} (eˣ - 1 - x) / x² limitinin değeri nedir?'
                    : 'Q1: What is the limit of (e^x - 1 - x) / x^2 as x -> 0?'}
                </p>
                <p className="mt-2 text-slate-400">
                  {isTr
                    ? 'Cevap: 1/2. İlk adımda (1-1-0)/0 = 0/0. 1. türev: (eˣ - 1)/(2x) -> 0/0. 2. türev: eˣ / 2 -> e⁰ / 2 = 1/2.'
                    : 'Answer: 1/2. Step 0 is 0/0. Step 1: (e^x - 1)/(2x) -> 0/0. Step 2: e^x / 2 -> e^0 / 2 = 1/2.'}
                </p>
              </div>

              <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-3">
                <p className="font-semibold text-white">
                  {isTr
                    ? 'Soru 2: Cauchy Ortalama Değer Teoremi olmasaydı L\'Hôpital kuralını tek bir MVT ile ispatlamak neden mümkün olmazdı?'
                    : 'Q2: Why could L\'Hôpital not be proven with standard MVT alone without Cauchy MVT?'}
                </p>
                <p className="mt-2 text-slate-400">
                  {isTr
                    ? 'Cevap: Standart MVT pay için c₁ ve payda için c₂ olmak üzere İKİ FARKLI ara nokta üretir (f\'(c₁)/g\'(c₂)). c₁ ve c₂ birbirinden farklı olabileceğinden türevlerin oranı tek bir noktada eşitlenemez. Cauchy MVT her iki fonksiyon için TEK VE ORTAK bir c noktası garanti eder.'
                    : 'Answer: Standard MVT yields two distinct points c_1 and c_2 for numerator and denominator (f\'(c_1)/g\'(c_2)). Cauchy MVT guarantees a single shared point c for both functions simultaneously.'}
                </p>
              </div>
            </div>
          </article>

          {/* Layer 14 & 15: Summary & Citation */}
          <article className="layer-card border-sky-500/30 bg-sky-950/10">
            <span className="layer-tag">{isTr ? 'KATMAN 14 & 15 · ÖZET & ATIF' : 'LAYER 14 & 15 · SUMMARY & CITATION'}</span>
            <h3 className="layer-title">
              {isTr ? 'Özet ve Kaynakça' : 'Summary & Citation'}
            </h3>
            <p className="layer-text">
              {isTr
                ? "L'Hôpital Kuralı, 0/0 ve ∞/∞ belirsizliklerini çözmek için kalkülüsün en zarif ve güçlü aracıdır. Doğrudan yerine koyma başarısız olduğunda oranların limitini eğimlerin limitine tercüme eder. Kuralın geçerlilik koşulları (kesin belirsizlik varlığı) her adımda titizlikle denetlenmelidir."
                : "L'Hôpital's Rule is calculus's premier tool for resolving 0/0 and inf/inf indeterminacies by converting vanishing quantity ratios into tangent slope ratios. Its strict prerequisites must be verified at every step."}
            </p>
            <div className="mt-3 border-t border-slate-700/60 pt-3 text-xs text-slate-400">
              <p>
                <strong>{isTr ? 'Kaynak Kitap:' : 'Source:'}</strong> George B. Thomas Jr., Maurice D. Weir, Joel Hass. <em>Thomas’ Calculus</em>, 13th Edition, Chapter 4.5 “Indeterminate Forms and L’Hôpital’s Rule”, pp. 258–266.
              </p>
              <p className="mt-1">
                <strong>{isTr ? 'Geliştirici & Mimari:' : 'Developer & Architecture:'}</strong> Kenan AY — Thomas’ Calculus Lab (2026).
              </p>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
