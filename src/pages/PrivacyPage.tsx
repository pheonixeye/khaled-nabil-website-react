import { useLocale } from '../contexts/LocaleContext';

export default function PrivacyPage() {
  const { t } = useLocale();

  return (
    <div className="container" style={{ paddingTop: 'var(--space-12)', paddingBottom: 'var(--space-20)', maxWidth: 800, marginInline: 'auto' }}>
      <div className="section-header">
        <h1>{t('privacy_title')}</h1>
      </div>

      <div style={{
        background: 'var(--color-bg-card)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-2xl)',
        padding: 'var(--space-8)',
        lineHeight: 1.8,
        fontSize: 'var(--text-base)',
      }}>
        <p>{t('privacy_content')}</p>
      </div>
    </div>
  );
}
