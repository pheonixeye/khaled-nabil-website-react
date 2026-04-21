import { useLocale } from '../contexts/LocaleContext';

export default function LanguageSwitcher() {
  const { locale, switchLocale } = useLocale();

  return (
    <button
      onClick={switchLocale}
      aria-label={locale === 'en' ? 'Switch to Arabic' : 'Switch to English'}
      style={{
        background: 'none',
        border: '1.5px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
        cursor: 'pointer',
        padding: '6px 10px',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--color-text)',
        fontSize: 'var(--text-sm)',
        fontWeight: 600,
        fontFamily: locale === 'en' ? 'var(--font-arabic)' : 'var(--font-sans)',
        transition: 'all var(--transition-fast)',
      }}
    >
      {locale === 'en' ? 'عربي' : 'EN'}
    </button>
  );
}
