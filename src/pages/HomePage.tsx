import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLocale } from '../contexts/LocaleContext';
import { useLatestArticles, useLatestCases, useBranches, useHeroSlides, useServices } from '../hooks/usePocketBase';
import type { TranslationKey } from '../i18n/en';
import ArticleCard from '../components/ArticleCard';
import CaseReportCard from '../components/CaseReportCard';
import BranchCard from '../components/BranchCard';
import HeroCarousel from '../components/HeroCarousel';
import './HomePage.css';

export default function HomePage() {
  const { locale, t, localizedField } = useLocale();
  const prefix = `/${locale}`;
  const { articles, loading: articlesLoading } = useLatestArticles(3);
  const { cases, loading: casesLoading } = useLatestCases(4);
  const { branches, loading: branchesLoading } = useBranches();
  const { slides } = useHeroSlides();
  const { services } = useServices();
  const [currentSlide, setCurrentSlide] = useState(0);

  const activeSlide = slides[currentSlide];
  const slideTitle = activeSlide ? (activeSlide[localizedField('title')] || activeSlide['title_en']) : null;
  const slideSubtitle = activeSlide ? (activeSlide[localizedField('subtitle')] || activeSlide['subtitle_en']) : null;
  const previewServices = services.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className={`hero ${slides.length > 0 ? 'has-carousel' : ''}`}>
        <HeroCarousel slides={slides} currentSlide={currentSlide} onSlideChange={setCurrentSlide} />
        <div className="hero-decor hero-decor-1" />
        <div className="hero-decor hero-decor-2" />
        <div className="hero-content">
          <div className="hero-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            {t('clinic_tagline')}
          </div>
          <h1>
            <span className="text-gradient">
              {slideTitle || t('hero_title')}
            </span>
          </h1>
          <p className="hero-subtitle">
            {slideSubtitle || t('hero_subtitle')}
          </p>
          <div className="hero-actions">
            <Link to={`${prefix}/book`} className="btn btn-primary btn-lg">
              {t('hero_cta')}
            </Link>
            <Link to={`${prefix}/cases`} className="btn btn-secondary btn-lg">
              {t('hero_cta_secondary')}
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="home-section">
        <div className="container">
          <div className="section-header">
            <h2>{t('section_services')}</h2>
            <p>{t('section_services_sub')}</p>
          </div>
          <div className="articles-grid">
            {previewServices.length > 0 ? (
              previewServices.map(service => {
                const title =
                  service[localizedField('title')] ||
                  service.title_en ||
                  (service.key ? t(`service_${service.key}` as TranslationKey) : '');
                const description =
                  service[localizedField('description')] ||
                  service.description_en ||
                  (service.key ? t(`service_${service.key}_desc` as TranslationKey) : '');
                const iconPath = service.icon || 'M22 12h-4l-3 9L9 3l-3 9H2';

                return (
                  <div key={service.id} className="glass-card" style={{ padding: 'var(--space-6)' }}>
                    <div style={{
                      width: 48, height: 48, borderRadius: 'var(--radius-lg)',
                      background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      marginBottom: 'var(--space-4)', color: 'white'
                    }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d={iconPath} />
                      </svg>
                    </div>
                    <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-2)' }}>
                      {title}
                    </h3>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-light)' }}>
                      {description}
                    </p>
                  </div>
                );
              })
            ) : (
              (['hair_transplant', 'fue', 'rhinoplasty'] as const).map(key => (
                <div key={key} className="glass-card" style={{ padding: 'var(--space-6)' }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 'var(--radius-lg)',
                    background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: 'var(--space-4)', color: 'white'
                  }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                    </svg>
                  </div>
                  <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-2)' }}>
                    {t(`service_${key}` as const)}
                  </h3>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-light)' }}>
                    {t(`service_${key}_desc` as const)}
                  </p>
                </div>
              ))
            )}
          </div>
          <div className="section-footer">
            <Link to={`${prefix}/services`} className="btn btn-secondary">
              {t('view_all')} →
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="home-section">
        <div className="container">
          <div className="section-header">
            <h2>{t('section_latest_articles')}</h2>
            <p>{t('section_latest_articles_sub')}</p>
          </div>
          {articlesLoading ? (
            <div className="articles-grid">
              {[1, 2, 3].map(i => (
                <div key={i} className="skeleton" style={{ height: 320, borderRadius: 'var(--radius-xl)' }} />
              ))}
            </div>
          ) : articles.length > 0 ? (
            <div className="articles-grid">
              {articles.map(article => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <p className="text-center" style={{ color: 'var(--color-text-light)' }}>
              {t('no_articles')}
            </p>
          )}
          {articles.length > 0 && (
            <div className="section-footer">
              <Link to={`${prefix}/articles`} className="btn btn-secondary">
                {t('view_all')} →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Latest Case Reports */}
      <section className="home-section">
        <div className="container">
          <div className="section-header">
            <h2>{t('section_case_reports')}</h2>
            <p>{t('section_case_reports_sub')}</p>
          </div>
          {casesLoading ? (
            <div className="cases-grid">
              {[1, 2].map(i => (
                <div key={i} className="skeleton" style={{ height: 340, borderRadius: 'var(--radius-xl)' }} />
              ))}
            </div>
          ) : cases.length > 0 ? (
            <div className="cases-grid">
              {cases.map(c => (
                <CaseReportCard key={c.id} caseReport={c} />
              ))}
            </div>
          ) : (
            <p className="text-center" style={{ color: 'var(--color-text-light)' }}>
              {t('no_cases')}
            </p>
          )}
          {cases.length > 0 && (
            <div className="section-footer">
              <Link to={`${prefix}/cases`} className="btn btn-secondary">
                {t('view_all')} →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Branch Locations */}
      <section className="home-section">
        <div className="container">
          <div className="section-header">
            <h2>{t('section_locations')}</h2>
            <p>{t('section_locations_sub')}</p>
          </div>
          {branchesLoading ? (
            <div className="branches-grid">
              {[1, 2].map(i => (
                <div key={i} className="skeleton" style={{ height: 200, borderRadius: 'var(--radius-xl)' }} />
              ))}
            </div>
          ) : (
            <div className="branches-grid">
              {branches.map(branch => (
                <BranchCard key={branch.id} branch={branch} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
