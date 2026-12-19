import type {Locale} from '@/i18n/routing';

export type TopicId =
  | 'la-03-matrix-multiplication'
  | 'thomas-01-01-functions'
  | 'thomas-01-02-combining-functions'
  | 'thomas-01-03-trigonometric-functions'
  | 'thomas-01-04-graphing-software'
  | 'thomas-01-05-exponential-functions'
  | 'thomas-01-06-inverse-functions-logarithms'
  | 'thomas-02-01-rates-of-change-tangents'
  | 'thomas-02-02-limit-of-a-function-limit-laws'
  | 'thomas-02-03-precise-definition-limit'
  | 'thomas-02-04-one-sided-limits'
  | 'thomas-02-05-continuity'
  | 'thomas-02-06-limits-involving-infinity-asymptotes'
  | 'thomas-03-01-tangents-and-derivative-at-a-point'
  | 'thomas-03-02-the-derivative-as-a-function'
  | 'thomas-03-03-differentiation-rules'
  | 'thomas-03-04-rate-of-change'
  | 'thomas-03-05-trigonometric-derivatives'
  | 'thomas-03-06-the-chain-rule'
  | 'thomas-03-07-implicit-differentiation'
  | 'thomas-03-08-derivatives-of-inverse-functions-and-logarithms'
  | 'thomas-03-09-inverse-trigonometric-functions'
  | 'thomas-03-10-related-rates'
  | 'thomas-03-11-linearization-differentials'
  | 'thomas-04-01-extreme-values'
  | 'thomas-04-02-mean-value-theorem'
  | 'thomas-04-03-monotonicity-and-first-derivative-test'
  | 'thomas-04-04-concavity-curve-sketching'
  | 'thomas-04-05-indeterminate-forms-lhopitals-rule'
  | 'thomas-04-06-applied-optimization'
  | 'thomas-04-07-newtons-method'
  | 'thomas-04-08-antiderivatives'
  | 'thomas-05-01-area-and-estimating-with-finite-sums'
  | 'thomas-05-02-sigma-notation-and-limits-of-finite-sums'
  | 'thomas-05-03-the-definite-integral'
  | 'thomas-05-04-the-fundamental-theorem-of-calculus'
  | 'thomas-05-05-indefinite-integrals-and-the-substitution-method'
  | 'thomas-05-06-definite-substitutions-and-area-between-curves'
  | 'thomas-06-01-volumes-using-cross-sections'
  | 'thomas-06-02-volumes-using-cylindrical-shells'
  | 'thomas-06-03-arc-length'
  | 'thomas-06-04-areas-of-surfaces-of-revolution'
  | 'thomas-06-05-work-and-fluid-forces'
  | 'thomas-06-06-moments-and-centers-of-mass'
  | 'thomas-07-01-the-logarithm-defined-as-an-integral'
  | 'thomas-07-02-exponential-change-separable-equations'
  | 'thomas-07-03-hyperbolic-functions'
  | 'thomas-07-04-relative-rates-of-growth'
  | 'thomas-08-01-using-basic-integration-formulas'
  | 'thomas-08-02-integration-by-parts'
  | 'thomas-08-03-trigonometric-integrals'
  | 'thomas-08-04-trigonometric-substitutions'
  | 'thomas-08-05-partial-fractions'
  | 'thomas-08-06-integral-tables-and-cas'
  | 'thomas-08-07-numerical-integration'
  | 'thomas-08-08-improper-integrals'
  | 'thomas-08-09-probability'
  | 'thomas-09-01-solutions-slope-fields-eulers-method'
  | 'thomas-09-02-first-order-linear-equations'
  | 'thomas-09-03-differential-equation-applications'
  | 'thomas-09-04-graphical-solutions-autonomous-equations'
  | 'thomas-09-05-systems-of-equations-phase-planes'
  | 'thomas-10-01-sequences'
  | 'thomas-10-02-infinite-series'
  | 'thomas-10-03-the-integral-test'
  | 'thomas-10-04-comparison-tests'
  | 'thomas-10-05-ratio-and-root-tests'
  | 'thomas-10-06-alternating-series-conditional-convergence'
  | 'thomas-10-07-power-series'
  | 'thomas-10-08-taylor-and-maclaurin-series'
  | 'thomas-10-09-convergence-of-taylor-series'
  | 'thomas-10-10-the-binomial-series-and-applications-of-taylor-series'
  | 'thomas-11-01-parametrizations-of-plane-curves'
  | 'thomas-11-02-calculus-with-parametric-curves'
  | 'thomas-11-03-polar-coordinates'
  | 'thomas-11-04-graphing-polar-coordinate-equations'
  | 'thomas-11-05-areas-and-lengths-in-polar-coordinates'
  | 'thomas-11-06-conic-sections'
  | 'thomas-11-07-conics-in-polar-coordinates'
  | 'thomas-12-01-three-dimensional-coordinate-systems'
  | 'thomas-12-02-vectors'
  | 'thomas-12-03-the-dot-product'
  | 'thomas-12-04-the-cross-product'
  | 'thomas-12-05-lines-and-planes-in-space'
  | 'thomas-12-06-cylinders-and-quadric-surfaces'
  | 'thomas-13-01-curves-in-space-and-their-tangents'
  | 'thomas-13-02-integrals-of-vector-functions-projectile-motion'
  | 'thomas-13-03-arc-length-in-space'
  | 'thomas-13-04-curvature-and-normal-vectors'
  | 'thomas-13-05-tangential-and-normal-components-of-acceleration'
  | 'thomas-13-06-velocity-and-acceleration-in-polar-coordinates'
  | 'thomas-14-01-functions-of-several-variables'
  | 'thomas-14-02-limits-and-continuity-in-higher-dimensions'
  | 'thomas-14-03-partial-derivatives'
  | 'thomas-14-04-the-chain-rule'
  | 'thomas-14-05-directional-derivatives-and-gradient-vectors'
  | 'thomas-14-06-tangent-planes-and-differentials'
  | 'thomas-14-07-extreme-values-and-saddle-points'
  | 'thomas-14-08-lagrange-multipliers'
  | 'thomas-14-09-taylors-formula-for-two-variables'
  | 'thomas-14-10-partial-derivatives-with-constrained-variables'
  | 'thomas-15-01-double-and-iterated-integrals-over-rectangles'
  | 'thomas-15-02-double-integrals-over-general-regions'
  | 'thomas-15-03-area-by-double-integration'
  | 'thomas-15-04-double-integrals-in-polar-form'
  | 'thomas-15-05-triple-integrals-in-rectangular-coordinates'
  | 'thomas-15-06-moments-and-centers-of-mass-3d'
  | 'thomas-15-07-triple-integrals-in-cylindrical-and-spherical-coordinates'
  | 'thomas-15-08-substitutions-in-multiple-integrals'
  | 'thomas-16-01-line-integrals'
  | 'thomas-16-02-vector-fields-work-circulation-and-flux'
  | 'thomas-16-03-path-independence-and-potential-functions'
  | 'thomas-16-04-greens-theorem-in-the-plane'
  | 'thomas-16-05-surfaces-and-area'
  | 'thomas-16-06-surface-integrals'
  | 'thomas-16-07-stokes-theorem'
  | 'thomas-16-08-the-divergence-theorem-and-a-unified-theory';

export type SourceType = 'thomas-chapter' | 'additional-linear-algebra';

type TopicPath = Readonly<{
  section: 'konular' | 'topics';
  slug: string;
}>;

type TopicDefinition = Readonly<{
  id: TopicId;
  sourceType: SourceType;
  paths: Readonly<Record<Locale, TopicPath>>;
}>;

export const topics: readonly TopicDefinition[] = [
  {
    id: 'la-03-matrix-multiplication',
    sourceType: 'additional-linear-algebra',
    paths: {
      tr: {section: 'konular', slug: 'matris'},
      en: {section: 'topics', slug: 'matrices'}
    }
  },
  {
    id: 'thomas-01-01-functions',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'fonksiyonlar'},
      en: {section: 'topics', slug: 'functions'}
    }
  },
  {
    id: 'thomas-01-02-combining-functions',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'fonksiyon-bilesimi'},
      en: {section: 'topics', slug: 'composite-functions'}
    }
  },
  {
    id: 'thomas-01-03-trigonometric-functions',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'trigonometri'},
      en: {section: 'topics', slug: 'trigonometric-functions'}
    }
  },
  {
    id: 'thomas-01-04-graphing-software',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'grafik-yazilimlari'},
      en: {section: 'topics', slug: 'graphing-software'}
    }
  },
  {
    id: 'thomas-01-05-exponential-functions',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'ustel-fonksiyonlar'},
      en: {section: 'topics', slug: 'exponential-functions'}
    }
  },
  {
    id: 'thomas-01-06-inverse-functions-logarithms',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'ters-fonksiyonlar-ve-logaritma'},
      en: {section: 'topics', slug: 'inverse-functions-and-logarithms'}
    }
  },
  {
    id: 'thomas-02-01-rates-of-change-tangents',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'degisim-oranlari-ve-tegetler'},
      en: {section: 'topics', slug: 'rates-of-change-and-tangents'}
    }
  },
  {
    id: 'thomas-02-02-limit-of-a-function-limit-laws',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'fonksiyonun-limiti-ve-limit-yasalari'},
      en: {section: 'topics', slug: 'limit-of-a-function-and-limit-laws'}
    }
  },
  {
    id: 'thomas-02-03-precise-definition-limit',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'bir-limitin-kesin-tanimi'},
      en: {section: 'topics', slug: 'the-precise-definition-of-a-limit'}
    }
  },
  {
    id: 'thomas-02-04-one-sided-limits',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'tek-tarafli-limitler'},
      en: {section: 'topics', slug: 'one-sided-limits'}
    }
  },
  {
    id: 'thomas-02-05-continuity',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'sureklilik'},
      en: {section: 'topics', slug: 'continuity'}
    }
  },
  {
    id: 'thomas-02-06-limits-involving-infinity-asymptotes',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'sonsuzluk-iceren-limitler-ve-asimptotlar'},
      en: {section: 'topics', slug: 'limits-involving-infinity-and-asymptotes'}
    }
  },
  {
    id: 'thomas-03-01-tangents-and-derivative-at-a-point',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'tegetler-ve-bir-noktada-turev'},
      en: {section: 'topics', slug: 'tangents-and-the-derivative-at-a-point'}
    }
  },
  {
    id: 'thomas-03-02-the-derivative-as-a-function',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'bir-fonksiyon-olarak-turev'},
      en: {section: 'topics', slug: 'the-derivative-as-a-function'}
    }
  },
  {
    id: 'thomas-03-03-differentiation-rules',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'turev-kurallari'},
      en: {section: 'topics', slug: 'differentiation-rules'}
    }
  },
  {
    id: 'thomas-03-04-rate-of-change',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'degisim-orani-olarak-turev'},
      en: {section: 'topics', slug: 'the-derivative-as-a-rate-of-change'}
    }
  },
  {
    id: 'thomas-03-05-trigonometric-derivatives',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'trigonometrik-fonksiyonlarin-turevleri'},
      en: {section: 'topics', slug: 'derivatives-of-trigonometric-functions'}
    }
  },
  {
    id: 'thomas-03-06-the-chain-rule',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'zincir-kurali'},
      en: {section: 'topics', slug: 'the-chain-rule'}
    }
  },
  {
    id: 'thomas-03-07-implicit-differentiation',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'kapali-fonksiyon-turevi'},
      en: {section: 'topics', slug: 'implicit-differentiation'}
    }
  },
  {
    id: 'thomas-03-08-derivatives-of-inverse-functions-and-logarithms',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'ters-fonksiyonlar-ve-logaritma-turevleri'},
      en: {section: 'topics', slug: 'derivatives-of-inverse-functions-and-logarithms'}
    }
  },
  {
    id: 'thomas-03-09-inverse-trigonometric-functions',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'ters-trigonometrik-fonksiyonlar'},
      en: {section: 'topics', slug: 'inverse-trigonometric-functions'}
    }
  },
  {
    id: 'thomas-03-10-related-rates',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'iliskili-oranlar'},
      en: {section: 'topics', slug: 'related-rates'}
    }
  },
  {
    id: 'thomas-03-11-linearization-differentials',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'lineerlestirme-ve-diferansiyeller'},
      en: {section: 'topics', slug: 'linearization-and-differentials'}
    }
  },
  {
    id: 'thomas-04-01-extreme-values',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'ekstremum-degerler'},
      en: {section: 'topics', slug: 'extreme-values'}
    }
  },
  {
    id: 'thomas-04-02-mean-value-theorem',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'ortalama-deger-teoremi'},
      en: {section: 'topics', slug: 'mean-value-theorem'}
    }
  },
  {
    id: 'thomas-04-03-monotonicity-and-first-derivative-test',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'monotonluk-ve-birinci-turev-testi'},
      en: {section: 'topics', slug: 'monotonicity-and-the-first-derivative-test'}
    }
  },
  {
    id: 'thomas-04-04-concavity-curve-sketching',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'disbukeylik-ve-egri-cizimi'},
      en: {section: 'topics', slug: 'concavity-and-curve-sketching'}
    }
  },
  {
    id: 'thomas-04-05-indeterminate-forms-lhopitals-rule',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'belirsiz-sekiller-ve-lhopital-kurali'},
      en: {section: 'topics', slug: 'indeterminate-forms-and-lhopitals-rule'}
    }
  },
  {
    id: 'thomas-04-06-applied-optimization',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'uygulamali-optimizasyon'},
      en: {section: 'topics', slug: 'applied-optimization'}
    }
  },
  {
    id: 'thomas-04-07-newtons-method',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'newton-yontemi'},
      en: {section: 'topics', slug: 'newtons-method'}
    }
  },
  {
    id: 'thomas-04-08-antiderivatives',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'ters-turevler'},
      en: {section: 'topics', slug: 'antiderivatives'}
    }
  },
  {
    id: 'thomas-05-01-area-and-estimating-with-finite-sums',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'sonlu-toplamlar-ve-alan'},
      en: {section: 'topics', slug: 'finite-sums-and-area'}
    }
  },
  {
    id: 'thomas-05-02-sigma-notation-and-limits-of-finite-sums',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'sigma-gosterimi-ve-sonlu-toplamlarin-limitleri'},
      en: {section: 'topics', slug: 'sigma-notation-and-limits-of-finite-sums'}
    }
  },
  {
    id: 'thomas-05-03-the-definite-integral',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'belirli-integral'},
      en: {section: 'topics', slug: 'the-definite-integral'}
    }
  },
  {
    id: 'thomas-05-04-the-fundamental-theorem-of-calculus',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'kalkulusun-temel-teoremi'},
      en: {section: 'topics', slug: 'the-fundamental-theorem-of-calculus'}
    }
  },
  {
    id: 'thomas-05-05-indefinite-integrals-and-the-substitution-method',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'belirsiz-integraller-ve-degisken-degistirme'},
      en: {section: 'topics', slug: 'indefinite-integrals-and-the-substitution-method'}
    }
  },
  {
    id: 'thomas-05-06-definite-substitutions-and-area-between-curves',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'belirli-integralde-degisken-degistirme-ve-egriler-arasindaki-alan'},
      en: {section: 'topics', slug: 'definite-integral-substitutions-and-the-area-between-curves'}
    }
  },
  {
    id: 'thomas-06-01-volumes-using-cross-sections',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'kesitlerle-hacim-hesabi'},
      en: {section: 'topics', slug: 'volumes-using-cross-sections'}
    }
  },
  {
    id: 'thomas-06-02-volumes-using-cylindrical-shells',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'silindirik-kabuklarla-hacim-hesabi'},
      en: {section: 'topics', slug: 'volumes-using-cylindrical-shells'}
    }
  },
  {
    id: 'thomas-06-03-arc-length',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'yay-uzunlugu'},
      en: {section: 'topics', slug: 'arc-length'}
    }
  },
  {
    id: 'thomas-06-04-areas-of-surfaces-of-revolution',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'donel-yuzeylerin-alanlari'},
      en: {section: 'topics', slug: 'areas-of-surfaces-of-revolution'}
    }
  },
  {
    id: 'thomas-06-05-work-and-fluid-forces',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'is-ve-akiskan-kuvvetleri'},
      en: {section: 'topics', slug: 'work-and-fluid-forces'}
    }
  },
  {
    id: 'thomas-06-06-moments-and-centers-of-mass',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'momentler-ve-kutle-merkezleri'},
      en: {section: 'topics', slug: 'moments-and-centers-of-mass'}
    }
  },
  {
    id: 'thomas-07-01-the-logarithm-defined-as-an-integral',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'integral-olarak-logaritma'},
      en: {section: 'topics', slug: 'the-logarithm-defined-as-an-integral'}
    }
  },
  {
    id: 'thomas-07-02-exponential-change-separable-equations',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'ustel-degisim-ve-diferansiyel-denklemler'},
      en: {section: 'topics', slug: 'exponential-change-and-separable-differential-equations'}
    }
  },
  {
    id: 'thomas-07-03-hyperbolic-functions',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'hiperbolik-fonksiyonlar'},
      en: {section: 'topics', slug: 'hyperbolic-functions'}
    }
  },
  {
    id: 'thomas-07-04-relative-rates-of-growth',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'bagil-buyume-oranlari'},
      en: {section: 'topics', slug: 'relative-rates-of-growth'}
    }
  },
  {
    id: 'thomas-08-01-using-basic-integration-formulas',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'temel-integral-formulleri'},
      en: {section: 'topics', slug: 'using-basic-integration-formulas'}
    }
  },
  {
    id: 'thomas-08-02-integration-by-parts',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'kismi-integrasyon'},
      en: {section: 'topics', slug: 'integration-by-parts'}
    }
  },
  {
    id: 'thomas-08-03-trigonometric-integrals',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'trigonometrik-integraller'},
      en: {section: 'topics', slug: 'trigonometric-integrals'}
    }
  },
  {
    id: 'thomas-08-04-trigonometric-substitutions',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'trigonometrik-degisken-degistirme'},
      en: {section: 'topics', slug: 'trigonometric-substitutions'}
    }
  },
  {
    id: 'thomas-08-05-partial-fractions',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'basit-kesirler-yontemi'},
      en: {section: 'topics', slug: 'partial-fractions'}
    }
  },
  {
    id: 'thomas-08-06-integral-tables-and-cas',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'integral-tablolari-ve-bilgisayarli-cebir'},
      en: {section: 'topics', slug: 'integral-tables-and-cas'}
    }
  },
  {
    id: 'thomas-08-07-numerical-integration',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'sayisal-integrasyon'},
      en: {section: 'topics', slug: 'numerical-integration'}
    }
  },
  {
    id: 'thomas-08-08-improper-integrals',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'has-olmayan-integraller'},
      en: {section: 'topics', slug: 'improper-integrals'}
    }
  },
  {
    id: 'thomas-08-09-probability',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'olasilik'},
      en: {section: 'topics', slug: 'probability'}
    }
  },
  {
    id: 'thomas-09-01-solutions-slope-fields-eulers-method',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'egim-alanlari-ve-euler-yontemi'},
      en: {section: 'topics', slug: 'slope-fields-and-eulers-method'}
    }
  },
  {
    id: 'thomas-09-02-first-order-linear-equations',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'birinci-derece-lineer-denklemler'},
      en: {section: 'topics', slug: 'first-order-linear-equations'}
    }
  },
  {
    id: 'thomas-09-03-differential-equation-applications',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'diferansiyel-denklem-uygulamalari'},
      en: {section: 'topics', slug: 'differential-equation-applications'}
    }
  },
  {
    id: 'thomas-09-04-graphical-solutions-autonomous-equations',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'otonom-denklemlerin-grafik-cozumleri'},
      en: {section: 'topics', slug: 'graphical-solutions-of-autonomous-equations'}
    }
  },
  {
    id: 'thomas-09-05-systems-of-equations-phase-planes',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'denklem-sistemleri-ve-faz-duzlemleri'},
      en: {section: 'topics', slug: 'systems-of-equations-and-phase-planes'}
    }
  },
  {
    id: 'thomas-10-01-sequences',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'diziler'},
      en: {section: 'topics', slug: 'sequences'}
    }
  },
  {
    id: 'thomas-10-02-infinite-series',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'sonsuz-seriler'},
      en: {section: 'topics', slug: 'infinite-series'}
    }
  },
  {
    id: 'thomas-10-03-the-integral-test',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'integral-testi'},
      en: {section: 'topics', slug: 'the-integral-test'}
    }
  },
  {
    id: 'thomas-10-04-comparison-tests',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'karsilastirma-testleri'},
      en: {section: 'topics', slug: 'comparison-tests'}
    }
  },
  {
    id: 'thomas-10-05-ratio-and-root-tests',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'mutlak-yakinsama-oran-ve-kok-testleri'},
      en: {section: 'topics', slug: 'absolute-convergence-ratio-and-root-tests'}
    }
  },
  {
    id: 'thomas-10-06-alternating-series-conditional-convergence',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'alternansli-seriler-ve-kosullu-yakinsama'},
      en: {section: 'topics', slug: 'alternating-series-and-conditional-convergence'}
    }
  },
  {
    id: 'thomas-10-07-power-series',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'kuvvet-serileri'},
      en: {section: 'topics', slug: 'power-series'}
    }
  },
  {
    id: 'thomas-10-08-taylor-and-maclaurin-series',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'taylor-ve-maclaurin-serileri'},
      en: {section: 'topics', slug: 'taylor-and-maclaurin-series'}
    }
  },
  {
    id: 'thomas-10-09-convergence-of-taylor-series',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'taylor-serilerinin-yakinsakligi'},
      en: {section: 'topics', slug: 'convergence-of-taylor-series'}
    }
  },
  {
    id: 'thomas-10-10-the-binomial-series-and-applications-of-taylor-series',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'binom-serisi-ve-taylor-uygulamalari'},
      en: {section: 'topics', slug: 'the-binomial-series-and-applications-of-taylor-series'}
    }
  },
  {
    id: 'thomas-11-01-parametrizations-of-plane-curves',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'duzlem-egrilerinin-parametrelendirilmesi'},
      en: {section: 'topics', slug: 'parametrizations-of-plane-curves'}
    }
  },
  {
    id: 'thomas-11-02-calculus-with-parametric-curves',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'parametrik-egrilerle-kalkulus'},
      en: {section: 'topics', slug: 'calculus-with-parametric-curves'}
    }
  },
  {
    id: 'thomas-11-03-polar-coordinates',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'kutupsal-koordinatlar'},
      en: {section: 'topics', slug: 'polar-coordinates'}
    }
  },
  {
    id: 'thomas-11-04-graphing-polar-coordinate-equations',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'kutupsal-koordinat-denklemlerinin-grafikleri'},
      en: {section: 'topics', slug: 'graphing-polar-coordinate-equations'}
    }
  },
  {
    id: 'thomas-11-05-areas-and-lengths-in-polar-coordinates',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'kutupsal-koordinatlarda-alan-ve-uzunluklar'},
      en: {section: 'topics', slug: 'areas-and-lengths-in-polar-coordinates'}
    }
  },
  {
    id: 'thomas-11-06-conic-sections',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'konik-kesitler'},
      en: {section: 'topics', slug: 'conic-sections'}
    }
  },
  {
    id: 'thomas-11-07-conics-in-polar-coordinates',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'kutupsal-koordinatlarda-konikler'},
      en: {section: 'topics', slug: 'conics-in-polar-coordinates'}
    }
  },
  {
    id: 'thomas-12-01-three-dimensional-coordinate-systems',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'uc-boyutlu-koordinat-sistemleri'},
      en: {section: 'topics', slug: 'three-dimensional-coordinate-systems'}
    }
  },
  {
    id: 'thomas-12-02-vectors',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'vektorler'},
      en: {section: 'topics', slug: 'vectors'}
    }
  },
  {
    id: 'thomas-12-03-the-dot-product',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'nokta-carpimi'},
      en: {section: 'topics', slug: 'the-dot-product'}
    }
  },
  {
    id: 'thomas-12-04-the-cross-product',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'vektorel-carpim'},
      en: {section: 'topics', slug: 'the-cross-product'}
    }
  },
  {
    id: 'thomas-12-05-lines-and-planes-in-space',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'uzayda-dogrular-ve-duzlemler'},
      en: {section: 'topics', slug: 'lines-and-planes-in-space'}
    }
  },
  {
    id: 'thomas-12-06-cylinders-and-quadric-surfaces',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'silindirler-ve-kuadrik-yuzeyler'},
      en: {section: 'topics', slug: 'cylinders-and-quadric-surfaces'}
    }
  },
  {
    id: 'thomas-13-01-curves-in-space-and-their-tangents',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'uzayda-egriler-ve-tegetleri'},
      en: {section: 'topics', slug: 'curves-in-space-and-their-tangents'}
    }
  },
  {
    id: 'thomas-13-02-integrals-of-vector-functions-projectile-motion',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'vektor-fonksiyonlarinin-integralleri-ve-egik-atis'},
      en: {section: 'topics', slug: 'integrals-of-vector-functions-and-projectile-motion'}
    }
  },
  {
    id: 'thomas-13-03-arc-length-in-space',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'uzayda-yay-uzunlugu'},
      en: {section: 'topics', slug: 'arc-length-in-space'}
    }
  },
  {
    id: 'thomas-13-04-curvature-and-normal-vectors',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'egrilik-ve-normal-vektorler'},
      en: {section: 'topics', slug: 'curvature-and-normal-vectors'}
    }
  },
  {
    id: 'thomas-13-05-tangential-and-normal-components-of-acceleration',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'ivmenin-tegetsel-ve-normal-bilesenleri'},
      en: {section: 'topics', slug: 'tangential-and-normal-components-of-acceleration'}
    }
  },
  {
    id: 'thomas-13-06-velocity-and-acceleration-in-polar-coordinates',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'kutupsal-koordinatlarda-hiz-ve-ivme'},
      en: {section: 'topics', slug: 'velocity-and-acceleration-in-polar-coordinates'}
    }
  },
  {
    id: 'thomas-14-01-functions-of-several-variables',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'cok-degiskenli-fonksiyonlar'},
      en: {section: 'topics', slug: 'functions-of-several-variables'}
    }
  },
  {
    id: 'thomas-14-02-limits-and-continuity-in-higher-dimensions',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'yuksek-boyutlarda-limitler-ve-sureklilik'},
      en: {section: 'topics', slug: 'limits-and-continuity-in-higher-dimensions'}
    }
  },
  {
    id: 'thomas-14-03-partial-derivatives',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'kismi-turevler'},
      en: {section: 'topics', slug: 'partial-derivatives'}
    }
  },
  {
    id: 'thomas-14-04-the-chain-rule',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'cok-degiskenli-zincir-kurali'},
      en: {section: 'topics', slug: 'multivariable-chain-rule'}
    }
  },
  {
    id: 'thomas-14-05-directional-derivatives-and-gradient-vectors',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'yonlu-turevler-ve-gradyan-vektorleri'},
      en: {section: 'topics', slug: 'directional-derivatives-and-gradient-vectors'}
    }
  },
  {
    id: 'thomas-14-06-tangent-planes-and-differentials',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'teget-duzlemler-ve-diferansiyeller'},
      en: {section: 'topics', slug: 'tangent-planes-and-differentials'}
    }
  },
  {
    id: 'thomas-14-07-extreme-values-and-saddle-points',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'cok-degiskenli-ekstremum-ve-eyer-noktalari'},
      en: {section: 'topics', slug: 'extreme-values-and-saddle-points'}
    }
  },
  {
    id: 'thomas-14-08-lagrange-multipliers',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'lagrange-carpanlari'},
      en: {section: 'topics', slug: 'lagrange-multipliers'}
    }
  },
  {
    id: 'thomas-14-09-taylors-formula-for-two-variables',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'iki-degiskenli-taylor-formulu'},
      en: {section: 'topics', slug: 'taylors-formula-for-two-variables'}
    }
  },
  {
    id: 'thomas-14-10-partial-derivatives-with-constrained-variables',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'kisitli-degiskenlerle-kismi-turevler'},
      en: {section: 'topics', slug: 'partial-derivatives-with-constrained-variables'}
    }
  },
  {
    id: 'thomas-15-01-double-and-iterated-integrals-over-rectangles',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'dikdortgenler-uzerinde-cift-integraller'},
      en: {section: 'topics', slug: 'double-and-iterated-integrals-over-rectangles'}
    }
  },
  {
    id: 'thomas-15-02-double-integrals-over-general-regions',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'genel-bolgeler-uzerinde-cift-integraller'},
      en: {section: 'topics', slug: 'double-integrals-over-general-regions'}
    }
  },
  {
    id: 'thomas-15-03-area-by-double-integration',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'cift-integralle-alan'},
      en: {section: 'topics', slug: 'area-by-double-integration'}
    }
  },
  {
    id: 'thomas-15-04-double-integrals-in-polar-form',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'kutupsal-bicimde-cift-integraller'},
      en: {section: 'topics', slug: 'double-integrals-in-polar-form'}
    }
  },
  {
    id: 'thomas-15-05-triple-integrals-in-rectangular-coordinates',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'dikdortgen-koordinatlarda-uc-katli-integraller'},
      en: {section: 'topics', slug: 'triple-integrals-in-rectangular-coordinates'}
    }
  },
  {
    id: 'thomas-15-06-moments-and-centers-of-mass-3d',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'uc-boyutlu-momentler-ve-kutle-merkezleri'},
      en: {section: 'topics', slug: 'moments-and-centers-of-mass-3d'}
    }
  },
  {
    id: 'thomas-15-07-triple-integrals-in-cylindrical-and-spherical-coordinates',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'silindirik-ve-kuresel-koordinatlarda-uc-katli-integraller'},
      en: {section: 'topics', slug: 'triple-integrals-in-cylindrical-and-spherical-coordinates'}
    }
  },
  {
    id: 'thomas-15-08-substitutions-in-multiple-integrals',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'cok-katli-integrallerde-degisken-degistirme'},
      en: {section: 'topics', slug: 'substitutions-in-multiple-integrals'}
    }
  },
  {
    id: 'thomas-16-01-line-integrals',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'egrisel-integraller'},
      en: {section: 'topics', slug: 'line-integrals'}
    }
  },
  {
    id: 'thomas-16-02-vector-fields-work-circulation-and-flux',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'vektor-alanlari-is-dolasim-ve-aki'},
      en: {section: 'topics', slug: 'vector-fields-work-circulation-and-flux'}
    }
  },
  {
    id: 'thomas-16-03-path-independence-and-potential-functions',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'yoldan-bagimsizlik-ve-potansiyel-fonksiyonlar'},
      en: {section: 'topics', slug: 'path-independence-and-potential-functions'}
    }
  },
  {
    id: 'thomas-16-04-greens-theorem-in-the-plane',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'duzlemde-green-teoremi'},
      en: {section: 'topics', slug: 'greens-theorem-in-the-plane'}
    }
  },
  {
    id: 'thomas-16-05-surfaces-and-area',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'parametrik-yuzeyler-ve-yuzey-alani'},
      en: {section: 'topics', slug: 'surfaces-and-area'}
    }
  },
  {
    id: 'thomas-16-06-surface-integrals',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'yuzey-integralleri'},
      en: {section: 'topics', slug: 'surface-integrals'}
    }
  },
  {
    id: 'thomas-16-07-stokes-theorem',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'stokes-teoremi'},
      en: {section: 'topics', slug: 'stokes-theorem'}
    }
  },
  {
    id: 'thomas-16-08-the-divergence-theorem-and-a-unified-theory',
    sourceType: 'thomas-chapter',
    paths: {
      tr: {section: 'konular', slug: 'diverjans-teoremi-ve-birlesik-teori'},
      en: {
        section: 'topics',
        slug: 'the-divergence-theorem-and-a-unified-theory'
      }
    }
  }
];

export function topicPath(topicId: TopicId, locale: Locale): string {
  const topic = topics.find(({id}) => id === topicId);
  if (!topic) throw new Error(`Unknown topic: ${topicId}`);
  const path = topic.paths[locale];
  return `/${locale}/${path.section}/${path.slug}`;
}

export function resolveTopicPath(locale: Locale, section: string, slug: string): TopicDefinition | undefined {
  return topics.find((topic) => {
    const path = topic.paths[locale];
    return path.section === section && path.slug === slug;
  });
}

export function topicStaticParams() {
  return topics.flatMap((topic) =>
    (Object.entries(topic.paths) as [Locale, TopicPath][]).map(([locale, path]) => ({
      locale,
      section: path.section,
      topicSlug: path.slug
    }))
  );
}
