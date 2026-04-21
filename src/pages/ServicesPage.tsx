import { Link } from 'react-router-dom';
import { useLocale } from '../contexts/LocaleContext';
import type { TranslationKey } from '../i18n/en';
import './ServicesPage.css';

const services = [
  { key: 'hair_transplant', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' },
  { key: 'fue', icon: 'M22 12h-4l-3 9L9 3l-3 9H2' },
  { key: 'fut', icon: 'M22 12h-4l-3 9L9 3l-3 9H2' },
  { key: 'prp', icon: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' },
  { key: 'rhinoplasty', icon: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z' },
  { key: 'facelift', icon: 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z' },
  { key: 'botox', icon: 'M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2' },
];

export default function ServicesPage() {
  const { locale, t } = useLocale();
  const prefix = `/${locale}`;

  return (
    <div className="services-page container">
      <div className="section-header">
        <h1>{t('section_services')}</h1>
        <p>{t('section_services_sub')}</p>
      </div>

      <div className="services-grid">
        {services.map(service => (
          <div key={service.key} className="service-card">
            <div className="service-card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={service.icon} />
              </svg>
            </div>
            <h3>{t(`service_${service.key}` as TranslationKey)}</h3>
            <p>{t(`service_${service.key}_desc` as TranslationKey)}</p>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: 'var(--space-12)' }}>
        <Link to={`${prefix}/book`} className="btn btn-primary btn-lg">
          {t('hero_cta')}
        </Link>
      </div>
    </div>
  );
}
