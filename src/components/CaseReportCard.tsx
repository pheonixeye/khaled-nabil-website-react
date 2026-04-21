import { useState } from 'react';
import { useLocale } from '../contexts/LocaleContext';
import { getPBFileUrl } from '../hooks/usePocketBase';
import type { RecordModel } from 'pocketbase';
import './CaseReportCard.css';

interface Props {
  caseReport: RecordModel;
}

const categoryLabels: Record<string, Record<string, string>> = {
  hair_transplant: { en: 'Hair Transplant', ar: 'زراعة الشعر' },
  rhinoplasty: { en: 'Rhinoplasty', ar: 'تجميل الأنف' },
  facelift: { en: 'Facelift', ar: 'شد الوجه' },
  botox: { en: 'Botox', ar: 'البوتوكس' },
  prp: { en: 'PRP', ar: 'بلازما' },
  fue: { en: 'FUE', ar: 'FUE' },
  fut: { en: 'FUT', ar: 'FUT' },
};

export default function CaseReportCard({ caseReport }: Props) {
  const { locale, t, localizedField } = useLocale();
  const title = caseReport[localizedField('title')] || caseReport['title_en'];
  const description = caseReport[localizedField('description')] || caseReport['description_en'];

  // Support both old (single) and new (multi) field names
  const beforeImages: string[] = caseReport.before_images || (caseReport.before_image ? [caseReport.before_image] : []);
  const afterImages: string[] = caseReport.after_images || (caseReport.after_image ? [caseReport.after_image] : []);

  const [lightbox, setLightbox] = useState<{ type: 'before' | 'after'; index: number } | null>(null);

  const catLabel = caseReport.category
    ? categoryLabels[caseReport.category]?.[locale] || caseReport.category
    : null;

  const openLightbox = (type: 'before' | 'after', index: number) => {
    setLightbox({ type, index });
  };

  const closeLightbox = () => setLightbox(null);

  const lightboxImages = lightbox ? (lightbox.type === 'before' ? beforeImages : afterImages) : [];
  const lightboxUrl = lightbox ? getPBFileUrl(caseReport, lightboxImages[lightbox.index]) : '';

  const navLightbox = (dir: -1 | 1) => {
    if (!lightbox) return;
    const images = lightbox.type === 'before' ? beforeImages : afterImages;
    const next = (lightbox.index + dir + images.length) % images.length;
    setLightbox({ ...lightbox, index: next });
  };

  return (
    <>
      <div className="case-card">
        <div className="case-card-gallery">
          {/* Before column */}
          <div className="case-card-column">
            <div className="case-card-column-header before">{t('before')}</div>
            {beforeImages.length > 0 ? (
              <div
                className="case-card-img-wrapper"
                style={{ cursor: 'pointer' }}
                onClick={() => openLightbox('before', 0)}
              >
                <img
                  src={getPBFileUrl(caseReport, beforeImages[0])}
                  alt={`${title} - ${t('before')}`}
                  loading="lazy"
                />
                {beforeImages.length > 1 && (
                  <span className="case-card-img-count">+{beforeImages.length - 1}</span>
                )}
              </div>
            ) : (
              <div className="case-card-placeholder">{t('before')}</div>
            )}
          </div>

          {/* After column */}
          <div className="case-card-column">
            <div className="case-card-column-header after">{t('after')}</div>
            {afterImages.length > 0 ? (
              <div
                className="case-card-img-wrapper"
                style={{ cursor: 'pointer' }}
                onClick={() => openLightbox('after', 0)}
              >
                <img
                  src={getPBFileUrl(caseReport, afterImages[0])}
                  alt={`${title} - ${t('after')}`}
                  loading="lazy"
                />
                {afterImages.length > 1 && (
                  <span className="case-card-img-count">+{afterImages.length - 1}</span>
                )}
              </div>
            ) : (
              <div className="case-card-placeholder">{t('after')}</div>
            )}
          </div>
        </div>

        <div className="case-card-body">
          <h3 className="case-card-title">{title}</h3>
          {description && <p className="case-card-desc">{description}</p>}
          {catLabel && <span className="case-card-category">{catLabel}</span>}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="case-lightbox-overlay" onClick={closeLightbox}>
          <div className="case-lightbox" onClick={e => e.stopPropagation()}>
            <button className="case-lightbox-close" onClick={closeLightbox}>✕</button>
            <img src={lightboxUrl} alt="" />
            <div className="case-lightbox-nav">
              <button onClick={() => navLightbox(-1)}>←</button>
              <span className="case-lightbox-label">
                {lightbox.type === 'before' ? t('before') : t('after')} — {lightbox.index + 1} / {lightboxImages.length}
              </span>
              <button onClick={() => navLightbox(1)}>→</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
