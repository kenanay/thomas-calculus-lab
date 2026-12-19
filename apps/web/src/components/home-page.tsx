import Link from 'next/link';

import {topicPath} from '@/content/topics';
import type {Locale} from '@/i18n/routing';
import {CurriculumDirectory} from './curriculum-directory';

type HomeCopy = {
  aboutBody: string;
  aboutTitle: string;
  developer: string;
  disclaimer: string;
  eyebrow: string;
  formulaAria: string;
  formulaLabel: string;
  formulaRelation: string;
  intro: string;
  languageAction: string;
  languageLabel: string;
  primaryAction: string;
  principleProof: string;
  principleSource: string;
  principleState: string;
  principlesTitle: string;
  privacy: string;
  statusBody: string;
  statusTitle: string;
  title: string;
};

type HomePageProps = {
  copy: HomeCopy;
  locale: Locale;
};

export function HomePage({copy, locale}: HomePageProps) {
  const alternateLocale: Locale = locale === 'tr' ? 'en' : 'tr';
  const localeLabel = locale.toLocaleUpperCase(locale === 'tr' ? 'tr-TR' : 'en-US');

  return (
    <main id="main-content" className="relative min-h-screen overflow-hidden">
      <div aria-hidden="true" className="ambient ambient-one" />
      <div aria-hidden="true" className="ambient ambient-two" />

      <header className="site-header shell">
        <Link className="brand" href={locale === 'tr' ? '/' : '/en'}>
          <span className="brand-mark" aria-hidden="true">∫</span>
          <span>Calculus Lab</span>
        </Link>
        <nav style={{display: 'flex', gap: '20px', alignItems: 'center'}} aria-label={copy.languageLabel}>
          <a
            className="nav-catalog-link"
            href="#curriculum"
            style={{fontWeight: 700, fontSize: '14px', textDecoration: 'none', color: 'var(--ink)'}}
          >
            {locale === 'tr' ? '📚 Konu Kataloğu' : '📚 Topic Directory'}
          </a>
          <Link className="language-link" href={`/${alternateLocale}`} hrefLang={alternateLocale}>
            <span aria-hidden="true">{localeLabel}</span>
            <span>{copy.languageAction}</span>
          </Link>
        </nav>
      </header>

      <section className="hero shell" aria-labelledby="page-title">
        <div className="hero-copy">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1 id="page-title">{copy.title}</h1>
          <p className="intro">{copy.intro}</p>
          <div style={{display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center'}}>
            <a className="primary-link" href="#curriculum">
              {locale === 'tr' ? '📚 Tüm Konuları Keşfet' : '📚 Explore All Topics'}<span aria-hidden="true">↓</span>
            </a>
            <Link
              className="primary-link"
              style={{background: 'transparent', color: 'var(--ink)', border: '1px solid currentColor'}}
              href={topicPath('thomas-03-01-tangents-and-derivative-at-a-point', locale)}
            >
              {locale === 'tr' ? '3.1 Türev Atölyesi' : '3.1 Derivative Lab'}<span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className="formula-card" aria-label={copy.formulaAria}>
          <span className="formula-label">{copy.formulaLabel}</span>
          <div className="formula" aria-hidden="true">F′(x) = f(x)</div>
          <div className="formula-rule" />
          <div className="formula formula-secondary" aria-hidden="true">F(x) = ∫ f(t) dt</div>
          <p>{copy.formulaRelation}</p>
        </div>
      </section>

      {/* Full Curriculum and Interactive Labs Directory */}
      <CurriculumDirectory locale={locale} />

      <section className="principles shell" aria-labelledby="principles-title">
        <div className="section-heading">
          <p className="section-index">01</p>
          <h2 id="principles-title">{copy.principlesTitle}</h2>
        </div>
        <div className="principle-grid">
          {[copy.principleSource, copy.principleState, copy.principleProof].map((principle, index) => (
            <article className="principle-card" key={principle}>
              <span aria-hidden="true">0{index + 1}</span>
              <p>{principle}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="foundation" className="foundation shell" aria-labelledby="foundation-title">
        <div>
          <p className="eyebrow">{locale === 'tr' ? 'ŞİMDİKİ AŞAMA' : 'CURRENT STAGE'}</p>
          <h2 id="foundation-title">{copy.statusTitle}</h2>
        </div>
        <p>{copy.statusBody}</p>
      </section>

      <footer className="footer shell">
        <div>
          <h2>{copy.aboutTitle}</h2>
          <p>{copy.aboutBody}</p>
        </div>
        <div className="footer-meta">
          <strong>{copy.developer}</strong>
          <span>{copy.privacy}</span>
        </div>
        <div className="footer-disclaimer">
          <p>{copy.disclaimer}</p>
        </div>
      </footer>
    </main>
  );
}
