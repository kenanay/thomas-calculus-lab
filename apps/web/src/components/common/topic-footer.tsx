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
      <p className="topic-footer-disclaimer">
        {isTr
          ? 'Bağımsız Açık Eğitim Projesi: Bu platform Kenan AY tarafından geliştirilmiş bağımsız bir açık öğrenme laboratuvarıdır. "Thomas’ Calculus" Pearson Education\'ın tescilli ticari markasıdır; bu projenin Pearson veya yazarlarıyla kurumsal bir bağı, resmi sponsorluğu veya onayı bulunmamaktadır. Tüm anlatım, simülasyon ve kodlar özgün olarak üretilmiştir.'
          : 'Independent Open Educational Project: This platform is an independent open learning lab developed by Kenan AY. "Thomas’ Calculus" is a registered trademark of Pearson Education; this project is not affiliated with, sponsored, or endorsed by Pearson or the authors. All instructional texts, simulations, and code are originally authored.'}
      </p>
    </footer>
  );
}
