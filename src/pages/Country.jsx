// src/pages/Country.jsx
import { useState, useEffect, useCallback } from 'react'
import { useParams } from 'react-router-dom'
import ArticleCard from '../components/ArticleCard'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import { getTopHeadlinesByCountry, searchArticles } from '../services/api'
import '../styles/pages.css'

const Country = () => {
  const { code } = useParams()
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)

  const countryNames = {
    eg: 'Egypt',
    sa: 'Saudi Arabia',
    ae: 'United Arab Emirates',
    us: 'United States',
    gb: 'United Kingdom',
    de: 'Germany',
    fr: 'France',
    it: 'Italy',
  }

  const fetchHeadlines = useCallback(
    async (pageNum, reset = false) => {
      const controller = new AbortController()
      const signal = controller.signal

      try {
        setLoading(true)
        setError(null)

        
        let data = await getTopHeadlinesByCountry(code, pageNum, { signal })
        let newArticles = data?.articles || []

        
        if (newArticles.length === 0 && countryNames[code]) {
          data = await searchArticles(countryNames[code], pageNum)
          newArticles = data?.articles || []
        }

        setArticles((prev) => (reset ? newArticles : [...prev, ...newArticles]))
        setHasMore(newArticles.length > 0)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Failed to fetch news.')
        }
      } finally {
        setLoading(false)
      }

      return () => controller.abort()
    },
    [code]
  )

  useEffect(() => {
    setArticles([])
    setPage(1)
    fetchHeadlines(1, true)
  }, [code, fetchHeadlines])

  const loadMore = () => {
    const nextPage = page + 1
    setPage(nextPage)
    fetchHeadlines(nextPage)
  }

  if (loading && articles.length === 0) return <Loader />
  if (error && articles.length === 0) {
    return (
      <ErrorMessage
        message={error}
        onRetry={() => fetchHeadlines(1, true)}
      />
    )
  }

  return (
    <div className="page-container">
      <h1 className="page-title">
        Top Headlines in {countryNames[code] || code.toUpperCase()}
      </h1>

      {error && (
        <ErrorMessage message={error} onRetry={() => fetchHeadlines(page, true)} />
      )}

      <div className="articles-grid">
        {articles.map((article, index) => (
          <ArticleCard key={article.url || index} article={article} />
        ))}
      </div>

      {loading && <Loader />}

      {hasMore && !loading && (
        <div className="load-more-container">
          <button onClick={loadMore} className="load-more-button">
            Load More
          </button>
        </div>
      )}
    </div>
  )
}

export default Country
