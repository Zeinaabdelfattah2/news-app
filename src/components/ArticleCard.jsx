// src/components/ArticleCard.jsx
import '../styles/cards.css'

const ArticleCard = ({ article }) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown date'
    const options = { year: 'numeric', month: 'short', day: 'numeric' }
    return new Date(dateString).toLocaleDateString(undefined, options)
  }

  // Unsplash placeholder (random news-related image)
  const placeholder =
    'https://source.unsplash.com/600x400/?news,world'

  return (
    <article className="article-card">
      {/* Image */}
      <div className="article-image">
        <img
          src={article?.urlToImage || placeholder}
          alt={article?.title || 'News Image'}
          onError={(e) => {
            e.target.src = 'https://source.unsplash.com/600x400/?breaking-news'
          }}
        />
      </div>

      {/* Content */}
      <div className="article-content">
        <h2 className="article-title">
          {article?.title || 'Untitled Article'}
        </h2>

        <div className="article-meta">
          <span className="article-source">
            {article?.source?.name || 'Unknown Source'}
          </span>
          <time className="article-date">
            {formatDate(article?.publishedAt)}
          </time>
        </div>

        <p className="article-description">
          {article?.description || 'No description available.'}
        </p>

        <a
          href={article?.url || '#'}
          target="_blank"
          rel="noopener noreferrer"
          className="article-link"
          aria-label={`Read full article: ${article?.title || 'Untitled'}`}
        >
          Read more →
        </a>
      </div>
    </article>
  )
}

export default ArticleCard
