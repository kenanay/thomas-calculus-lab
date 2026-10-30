import Link from 'next/link';
import {topicPath, type TopicId} from '@/content/topics';
import type {Locale} from '@/i18n/routing';

type CurriculumTopic = Readonly<{
  id: TopicId;
  code: string;
  sourceBadge: string;
  bridgeBadge?: string;
  titleTr: string;
  titleEn: string;
  descTr: string;
  descEn: string;
}>;

type CurriculumChapter = Readonly<{
  chapterId: string;
  numberTr: string;
  numberEn: string;
  titleTr: string;
  titleEn: string;
  topics: readonly CurriculumTopic[];
}>;

const CHAPTERS: readonly CurriculumChapter[] = [
  {
    chapterId: 'ch-3-derivatives',
    numberTr: 'BÖLÜM 3',
    numberEn: 'CHAPTER 3',
    titleTr: 'Türevler (Derivatives)',
    titleEn: 'Derivatives',
    topics: [
      {
        id: 'thomas-03-01-tangents-and-derivative-at-a-point',
        code: '§3.1',
        sourceBadge: 'Thomas Ch. 3 (s. 123)',
        bridgeBadge: 'KÖPRÜ: Loss Gradyanı',
        titleTr: 'Teğetler ve Bir Noktada Türev',
        titleEn: 'Tangents & the Derivative at a Point',
        descTr: 'Fark bölümü limiti, sekanttan teğete dinamik dönüşüm, köşe ve dik teğet tespiti ve tek parametreli yapay zekâ loss gradyanı.',
        descEn: 'Limit of difference quotients, dynamic secants to tangent, corners & vertical tangents, and single-parameter loss gradient.'
      },
      {
        id: 'thomas-03-02-the-derivative-as-a-function',
        code: '§3.2',
        sourceBadge: 'Thomas Ch. 3 (s. 128)',
        bridgeBadge: 'KÖPRÜ: Dual Number Autodiff',
        titleTr: 'Bir Fonksiyon Olarak Türev',
        titleEn: 'The Derivative as a Function',
        descTr: 'Türev fonksiyonu f\'(x), eşzamanlı eğim izleme (derivative tracing), dom(f\') kısıtları, köşeler, dik teğetler ve dual sayılarla ileri yönlü autodiff.',
        descEn: 'Derivative function f\'(x), synchronized derivative tracing, domain constraints dom(f\'), corners, vertical tangents, and forward autodiff via dual numbers.'
      }
    ]
  },
  {
    chapterId: 'ch-2-limits',
    numberTr: 'BÖLÜM 2',
    numberEn: 'CHAPTER 2',
    titleTr: 'Limitler ve Süreklilik (Limits & Continuity)',
    titleEn: 'Limits & Continuity',
    topics: [
      {
        id: 'thomas-02-01-rates-of-change-tangents',
        code: '§2.1',
        sourceBadge: 'Thomas Ch. 2 (s. 59)',
        bridgeBadge: 'KÖPRÜ: Sayısal Gradyan',
        titleTr: 'Değişim Oranları ve Eğrilere Teğetler',
        titleEn: 'Rates of Change & Tangents',
        descTr: 'Galileo serbest düşme hızı, sekant kirişi eğimi, h→0 yaklaşımı ve sonlu farklarda katastrofik iptal analizi.',
        descEn: 'Galileo free-fall velocity, secant chord slopes, h→0 approach, and finite difference catastrophic cancellation.'
      },
      {
        id: 'thomas-02-02-limit-of-a-function-limit-laws',
        code: '§2.2',
        sourceBadge: 'Thomas Ch. 2 (s. 67)',
        bridgeBadge: 'KÖPRÜ: Floating Point',
        titleTr: 'Bir Fonksiyonun Limiti ve Limit Yasaları',
        titleEn: 'Limit of a Function & Limit Laws',
        descTr: 'İki taraflı limit yaklaşımı, kaldırılabilir delik süreksizliği, 6 limit yasası ve Sıkıştırma (Sandwich) Teoremi.',
        descEn: 'Two-sided approach, removable hole discontinuities, 6 fundamental limit laws, and the Squeeze Theorem.'
      },
      {
        id: 'thomas-02-03-precise-definition-limit',
        code: '§2.3',
        sourceBadge: 'Thomas Ch. 2 (s. 78)',
        bridgeBadge: 'KÖPRÜ: Adversarial Robustness',
        titleTr: 'Bir Limitin Kesin Tanımı (ε-δ)',
        titleEn: 'The Precise Definition of a Limit',
        descTr: 'Cauchy-Weierstrass formal ε-δ koridoru, asimetrik min(δ₁, δ₂) tüneli ve yapay zekâ hasmane gürültü direnci.',
        descEn: 'Formal Cauchy-Weierstrass ε-δ tolerance corridor, asymmetric min(δ₁, δ₂), and adversarial robustness.'
      },
      {
        id: 'thomas-02-04-one-sided-limits',
        code: '§2.4',
        sourceBadge: 'Thomas Ch. 2 (s. 88)',
        bridgeBadge: 'KÖPRÜ: ReLU Subgradient',
        titleTr: 'Tek Taraflı Limitler ve Parçalı Modeller',
        titleEn: 'One-Sided Limits & Piecewise Models',
        descTr: 'Sol ve sağ limitler, Teorem 6 iki taraflı varlık kriteri, Heaviside eşik adımı ve ReLU alt-gradyan hesabı.',
        descEn: 'Left and right limits, Theorem 6 two-sided existence, Heaviside step, and ReLU subgradient calculus.'
      },
      {
        id: 'thomas-02-05-continuity',
        code: '§2.5',
        sourceBadge: 'Thomas Ch. 2 (s. 95)',
        bridgeBadge: 'KÖPRÜ: Sürekli Optimizasyon',
        titleTr: 'Süreklilik ve Ara Değer Teoremi (IVT)',
        titleEn: 'Continuity & Intermediate Value Theorem',
        descTr: '3 koşullu süreklilik testi, delik onarımı, IVT bisection kök arayıcısı ve sürekli vekil optimizasyon.',
        descEn: '3-condition continuity test, hole remediation, IVT bisection root finder, and continuous surrogate optimization.'
      },
      {
        id: 'thomas-02-06-limits-involving-infinity-asymptotes',
        code: '§2.6',
        sourceBadge: 'Thomas Ch. 2 (s. 104)',
        bridgeBadge: 'KÖPRÜ: Overflow Normalization',
        titleTr: 'Sonsuzluk İçeren Limitler ve Asimptotlar',
        titleEn: 'Limits Involving Infinity & Asymptotes',
        descTr: 'x→±∞ son davranış, dikey, yatay ve eğik asimptotlar, rasyonel derece ayrımı ve kararlı Softmax normalizasyonu.',
        descEn: 'End behavior x→±∞, vertical/horizontal/oblique asymptotes, rational degree analysis, and stable softmax.'
      }
    ]
  },
  {
    chapterId: 'ch-1-functions',
    numberTr: 'BÖLÜM 1',
    numberEn: 'CHAPTER 1',
    titleTr: 'Fonksiyonlar (Functions)',
    titleEn: 'Functions',
    topics: [
      {
        id: 'thomas-01-01-functions',
        code: '§1.1',
        sourceBadge: 'Thomas Ch. 1 (s. 1)',
        titleTr: 'Fonksiyonlar ve Grafikleri',
        titleEn: 'Functions and Their Graphs',
        descTr: 'Tanım kümesi, görüntü kümesi, dikey doğru testi ve parça parça tanımlı modeller.',
        descEn: 'Domain and range, vertical line test, piecewise models, and elementary functions.'
      },
      {
        id: 'thomas-01-02-combining-functions',
        code: '§1.2',
        sourceBadge: 'Thomas Ch. 1 (s. 15)',
        titleTr: 'Fonksiyonların Birleştirilmesi',
        titleEn: 'Combining Functions',
        descTr: 'Cebirsel işlemler, bileşke (f∘g)(x), yatay-dikey ötelemeler ve simetri dönüşümleri.',
        descEn: 'Algebraic combinations, composition (f∘g)(x), shifting, scaling, and reflections.'
      },
      {
        id: 'thomas-01-03-trigonometric-functions',
        code: '§1.3',
        sourceBadge: 'Thomas Ch. 1 (s. 24)',
        bridgeBadge: 'KÖPRÜ: Transformer Encoding',
        titleTr: 'Trigonometrik Fonksiyonlar',
        titleEn: 'Trigonometric Functions',
        descTr: 'Birim çember, radyan dinamiği, sinüs/kosinüs dalgaları ve Transformer konumsal kodlama köprüsü.',
        descEn: 'Unit circle, radian dynamics, sine/cosine waves, and Transformer positional encodings.'
      },
      {
        id: 'thomas-01-04-graphing-software',
        code: '§1.4',
        sourceBadge: 'Thomas Ch. 1 (s. 35)',
        titleTr: 'Grafik Çizim Yazılımları',
        titleEn: 'Graphing Software',
        descTr: 'Gözlem pencereleri, örnekleme sıklığı, piksel çözünürlüğü ve grafik aldatmacaları.',
        descEn: 'Viewing windows, sampling frequency, pixel resolution limits, and graphical distortions.'
      },
      {
        id: 'thomas-01-05-exponential-functions',
        code: '§1.5',
        sourceBadge: 'Thomas Ch. 1 (s. 41)',
        titleTr: 'Üstel Fonksiyonlar',
        titleEn: 'Exponential Functions',
        descTr: 'Üstel büyüme, Euler sayısı e, yarılanma ömrü ve bileşik faiz dinamikleri.',
        descEn: 'Exponential growth, Euler number e, radioactive decay, and compound interest.'
      },
      {
        id: 'thomas-01-06-inverse-functions-logarithms',
        code: '§1.6',
        sourceBadge: 'Thomas Ch. 1 (s. 48)',
        titleTr: 'Ters Fonksiyonlar ve Logaritma',
        titleEn: 'Inverse Functions & Logarithms',
        descTr: 'Birebirlik, yatay doğru testi, y=x simetri yansıması ve doğal logaritma ln(x).',
        descEn: 'One-to-one property, horizontal line test, y=x symmetry, and natural logarithm ln(x).'
      }
    ]
  },
  {
    chapterId: 'ch-la-linear-algebra',
    numberTr: 'TAMAMLAYICI',
    numberEn: 'COMPLEMENTARY',
    titleTr: 'Lineer Cebir (Linear Algebra)',
    titleEn: 'Linear Algebra',
    topics: [
      {
        id: 'la-03-matrix-multiplication',
        code: 'LA-03',
        sourceBadge: 'EK: Linear Algebra',
        titleTr: 'Matris Çarpımı ve 2B Dönüşüm',
        titleEn: 'Matrix Multiplication & 2D Transformation',
        descTr: 'Boyut denetimi, satır×sütun iç çarpım izi, adım adım animatör ve 2B birim kare dönüşümü.',
        descEn: 'Dimension checks, row-by-column inner product trace, step animator, and 2D transformation.'
      }
    ]
  }
];

type CurriculumDirectoryProps = Readonly<{
  locale: Locale;
}>;

export function CurriculumDirectory({locale}: CurriculumDirectoryProps) {
  const isTr = locale === 'tr';

  return (
    <section id="curriculum" className="curriculum-section shell" aria-labelledby="curriculum-heading">
      <div className="section-heading">
        <p className="section-index">{isTr ? 'MÜFREDAT' : 'CURRICULUM'}</p>
        <h2 id="curriculum-heading">
          {isTr ? 'İnteraktif Laboratuvarlar Kataloğu' : 'Interactive Labs Catalog'}
        </h2>
      </div>

      <p className="curriculum-lead">
        {isTr
          ? 'Thomas’ Calculus 13e sırasına bağlı, matematik motoru görselleştirmeden ayrılmış 14 tam işlevli laboratuvar. İlgilendiğiniz konuyu seçerek doğrudan çalışmaya başlayabilirsiniz.'
          : '14 fully functioning laboratories aligned with Thomas’ Calculus 13e, decoupled into pure mathematics and presentations. Choose any topic below to open its laboratory.'}
      </p>

      <div className="chapters-container">
        {CHAPTERS.map((chapter) => (
          <div key={chapter.chapterId} className="chapter-group">
            <div className="chapter-header">
              <span className="chapter-badge">{isTr ? chapter.numberTr : chapter.numberEn}</span>
              <h3 className="chapter-title">{isTr ? chapter.titleTr : chapter.titleEn}</h3>
            </div>

            <div className="topics-grid">
              {chapter.topics.map((item) => (
                <article key={item.id} className="topic-card">
                  <div className="topic-card-top">
                    <span className="topic-code">{item.code}</span>
                    <div className="topic-badges">
                      <span className="source-tag-mini">{item.sourceBadge}</span>
                      {item.bridgeBadge && (
                        <span className="bridge-tag-mini">{item.bridgeBadge}</span>
                      )}
                    </div>
                  </div>

                  <h4 className="topic-card-title">
                    {isTr ? item.titleTr : item.titleEn}
                  </h4>

                  <p className="topic-card-desc">
                    {isTr ? item.descTr : item.descEn}
                  </p>

                  <div className="topic-card-action">
                    <Link
                      href={topicPath(item.id, locale)}
                      className="topic-card-link"
                      aria-label={`${item.code} ${isTr ? item.titleTr : item.titleEn} ${isTr ? 'atölyesini aç' : 'open lab'}`}
                    >
                      <span>{isTr ? 'Atölyeyi Aç' : 'Open Lab'}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
