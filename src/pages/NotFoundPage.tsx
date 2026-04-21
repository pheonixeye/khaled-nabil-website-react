import { Link, useParams } from 'react-router-dom';
import { useLocale } from '../contexts/LocaleContext';

export default function NotFoundPage() {
  const { t } = useLocale();
  const { lang } = useParams<{ lang: string }>();
  const prefix = `/${lang || 'en'}`;

  return (
    <div className="container text-center" style={{ paddingTop: 'var(--space-24)', paddingBottom: 'var(--space-24)' }}>
      <h1 style={{ fontSize: 'var(--text-6xl)', marginBottom: 'var(--space-4)' }}>
        <span className="text-gradient">404</span>
      </h1>
      <h2 style={{ marginBottom: 'var(--space-3)' }}>{t('not_found_title')}</h2>
      <p style={{ color: 'var(--color-text-light)', marginBottom: 'var(--space-8)' }}>
        {t('not_found_message')}
      </p>
      <Link to={prefix} className="btn btn-primary btn-lg">
        {t('not_found_cta')}
      </Link>
    </div>
  );
}
