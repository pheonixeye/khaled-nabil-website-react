import { Link } from 'react-router-dom';
import { useLocale } from '../contexts/LocaleContext';
import { getPBFileUrl } from '../hooks/usePocketBase';
import type { RecordModel } from 'pocketbase';
import './ArticleCard.css';

interface Props {
  article: RecordModel;
}

export default function ArticleCard({ article }: Props) {
  const { locale, t, localizedField } = useLocale();
  const prefix = `/${locale}`;
  const title = article[localizedField('title')] || article['title_en'];
  const excerpt = article[localizedField('excerpt')] || article['excerpt_en'];
  const coverUrl = article.cover_image
    ? getPBFileUrl(article, article.cover_image)
    : null;

  const date = new Date(article.created).toLocaleDateString(
    locale === 'ar' ? 'ar-EG' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );

  return (
    <Link to={`${prefix}/articles/${article.slug}`} className="article-card">
      {coverUrl ? (
        <img src={coverUrl} alt={title} className="article-card-image" loading="lazy" />
      ) : (
        <div className="article-card-image-placeholder" />
      )}
      <div className="article-card-body">
        <span className="article-card-date">{date}</span>
        <h3 className="article-card-title">{title}</h3>
        {excerpt && <p className="article-card-excerpt">{excerpt}</p>}
        <span className="article-card-link">
          {t('read_more')}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
