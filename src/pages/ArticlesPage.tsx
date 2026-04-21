import { useState } from 'react';
import { useLocale } from '../contexts/LocaleContext';
import { useArticles } from '../hooks/usePocketBase';
import ArticleCard from '../components/ArticleCard';
import './ArticlesPage.css';

export default function ArticlesPage() {
  const { t } = useLocale();
  const [page, setPage] = useState(1);
  const { articles, totalPages, loading } = useArticles(page, 9);

  return (
    <div className="articles-page container">
      <div className="section-header">
        <h1>{t('articles_title')}</h1>
        <p>{t('articles_subtitle')}</p>
      </div>

      {loading ? (
        <div className="articles-page-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="skeleton" style={{ height: 320, borderRadius: 'var(--radius-xl)' }} />
          ))}
        </div>
      ) : articles.length > 0 ? (
        <>
          <div className="articles-page-grid">
            {articles.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="articles-pagination">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page <= 1}
              >
                ←
              </button>
              <span>{page} / {totalPages}</span>
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
              >
                →
              </button>
            </div>
          )}
        </>
      ) : (
        <p className="text-center" style={{ color: 'var(--color-text-light)', padding: 'var(--space-12)' }}>
          {t('no_articles')}
        </p>
      )}
    </div>
  );
}
