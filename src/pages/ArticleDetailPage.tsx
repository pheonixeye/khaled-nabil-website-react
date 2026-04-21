import { useParams, Link } from 'react-router-dom';
import { useLocale } from '../contexts/LocaleContext';
import { useArticle, getPBFileUrl } from '../hooks/usePocketBase';
import './ArticleDetailPage.css';

export default function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, t, localizedField } = useLocale();
  const prefix = `/${locale}`;
  const { article, loading } = useArticle(slug || '');

  if (loading) {
    return (
      <div className="article-detail container">
        <div className="skeleton" style={{ height: 400, borderRadius: 'var(--radius-xl)', marginBottom: 'var(--space-8)' }} />
        <div className="skeleton" style={{ height: 40, width: '60%', marginBottom: 'var(--space-4)' }} />
        <div className="skeleton" style={{ height: 20, width: '30%', marginBottom: 'var(--space-6)' }} />
        <div className="skeleton" style={{ height: 300 }} />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="article-detail container text-center" style={{ paddingTop: 'var(--space-20)' }}>
        <h1>{t('not_found_title')}</h1>
        <p>{t('not_found_message')}</p>
        <Link to={`${prefix}/articles`} className="btn btn-primary" style={{ marginTop: 'var(--space-6)' }}>
          ← {t('nav_articles')}
        </Link>
      </div>
    );
  }

  const title = article[localizedField('title')] || article['title_en'];
  const content = article[localizedField('content')] || article['content_en'];
  const coverUrl = article.cover_image ? getPBFileUrl(article, article.cover_image) : null;
  const date = new Date(article.created).toLocaleDateString(
    locale === 'ar' ? 'ar-EG' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );

  return (
    <div className="article-detail container">
      <Link to={`${prefix}/articles`} className="article-detail-back">
        ← {t('nav_articles')}
      </Link>

      {coverUrl && (
        <img src={coverUrl} alt={title} className="article-detail-cover" />
      )}

      <p className="article-detail-meta">{date}</p>
      <h1>{title}</h1>

      <div
        className="article-detail-content"
        dangerouslySetInnerHTML={{ __html: content || '' }}
      />
    </div>
  );
}
