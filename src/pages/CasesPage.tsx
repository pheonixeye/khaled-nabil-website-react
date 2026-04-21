import { useLocale } from '../contexts/LocaleContext';
import { useCaseReports } from '../hooks/usePocketBase';
import CaseReportCard from '../components/CaseReportCard';
import '../pages/ArticlesPage.css';

export default function CasesPage() {
  const { t } = useLocale();
  const { cases, loading } = useCaseReports();

  return (
    <div className="articles-page container">
      <div className="section-header">
        <h1>{t('cases_title')}</h1>
        <p>{t('cases_subtitle')}</p>
      </div>

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-6)' }}>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton" style={{ height: 340, borderRadius: 'var(--radius-xl)' }} />
          ))}
        </div>
      ) : cases.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: 'var(--space-6)' }}>
          {cases.map(c => (
            <CaseReportCard key={c.id} caseReport={c} />
          ))}
        </div>
      ) : (
        <p className="text-center" style={{ color: 'var(--color-text-light)', padding: 'var(--space-12)' }}>
          {t('no_cases')}
        </p>
      )}
    </div>
  );
}
