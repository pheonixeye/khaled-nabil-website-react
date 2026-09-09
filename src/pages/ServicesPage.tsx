import { Link } from 'react-router-dom';
import { useLocale } from '../contexts/LocaleContext';
import { useServices, getPBFileUrl } from '../hooks/usePocketBase';
import type { TranslationKey } from '../i18n/en';
import './ServicesPage.css';

const DEFAULT_ICON = 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z';

export default function ServicesPage() {
  const { locale, t, localizedField } = useLocale();
  const prefix = `/${locale}`;
  const { services, loading } = useServices();

  return (
    <div className="services-page container">
      <div className="section-header">
        <h1>{t('section_services')}</h1>
        <p>{t('section_services_sub')}</p>
      </div>

      {loading ? (
        <div className="services-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="skeleton"
              style={{ height: 220, borderRadius: 'var(--radius-xl)' }}
            />
          ))}
        </div>
      ) : (
        <div className="services-grid">
          {services.map(service => {
            const title =
              service[localizedField('title')] ||
              service.title_en ||
              service.title_ar ||
              (service.key ? t(`service_${service.key}` as TranslationKey) : '');

            const description =
              service[localizedField('description')] ||
              service.description_en ||
              service.description_ar ||
              (service.key ? t(`service_${service.key}_desc` as TranslationKey) : '');

            const imageUrl = service.image ? getPBFileUrl(service, service.image) : null;
            const iconPath = service.icon || DEFAULT_ICON;

            return (
              <div key={service.id || service.key} className="service-card">
                <div className="service-card-icon">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={title}
                      style={{ width: 28, height: 28, objectFit: 'contain' }}
                    />
                  ) : (
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={iconPath} />
                    </svg>
                  )}
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            );
          })}
        </div>
      )}

      <div style={{ textAlign: 'center', marginTop: 'var(--space-12)' }}>
        <Link to={`${prefix}/book`} className="btn btn-primary btn-lg">
          {t('hero_cta')}
        </Link>
      </div>
    </div>
  );
}
