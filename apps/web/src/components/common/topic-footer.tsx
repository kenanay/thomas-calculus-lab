import Link from 'next/link';

type TopicFooterProps = Readonly<{
  locale: string;
}>;

export function TopicFooter({locale}: TopicFooterProps) {
  const isTr = locale === 'tr';

  return (
    <footer
      className="topic-footer"
      aria-label={isTr ? 'Sayfa altbilgisi ve yasal bildirim' : 'Page footer and legal notice'}
    >
      <nav className="topic-footer-nav" aria-label={isTr ? 'Sayfa içi gezinme' : 'Page navigation'}>
        <Link
          href={isTr ? '/#curriculum' : '/en#curriculum'}
          className="topic-footer-link"
        >
          <span aria-hidden="true">←</span>
          <span>{isTr ? 'Tüm Konular ve Müfredat Kataloğu' : 'All Topics & Curriculum Catalog'}</span>
        </Link>
        <span className="topic-footer-separator" aria-hidden="true">·</span>
        <Link
          href={isTr ? '/' : '/en'}
          className="topic-footer-home-link"
        >
          {isTr ? 'Ana Sayfa' : 'Home'}
        </Link>
      </nav>
      <p className="topic-footer-meta">
        {isTr ? 'Geliştirici:' : 'Developed by:'} <strong>Kenan AY</strong> · Calculus Lab ·{' '}
        {isTr
          ? 'İzleme veya kayıt tutulmaz (RAM belleğinde çalışır)'
          : 'No tracking or storage (Runs in volatile RAM)'}
      </p>
    </footer>
  );
}
