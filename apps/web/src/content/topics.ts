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
  | 'thomas-03-02-the-derivative-as-a-function';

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
