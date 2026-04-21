import { useLocale } from '../contexts/LocaleContext';

export default function AboutPage() {
  const { t } = useLocale();

  return (
    <div className="container" style={{ paddingTop: 'var(--space-12)', paddingBottom: 'var(--space-20)', maxWidth: 800, marginInline: 'auto' }}>
      <div className="section-header">
        <h1>{t('about_title')}</h1>
      </div>

      <div style={{
        background: 'var(--color-bg-card)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-2xl)',
        padding: 'var(--space-8)',
      }}>
        <p style={{ fontSize: 'var(--text-lg)', lineHeight: 1.8, marginBottom: 'var(--space-8)' }}>
          {t('about_content')}
        </p>

        <h2 style={{ marginBottom: 'var(--space-4)' }}>{t('about_mission_title')}</h2>
        <p style={{ fontSize: 'var(--text-lg)', lineHeight: 1.8 }}>
          {t('about_mission')}
        </p>
      </div>
    </div>
  );
}
