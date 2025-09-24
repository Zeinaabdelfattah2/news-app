// src/pages/Search.jsx
import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import ArticleCard from '../components/ArticleCard'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import { searchArticles } from '../services/api'
import '../styles/pages.css'

const Search = () => {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)

  const fetchSearchResults = useCallback(
    async (pageNum, reset = false) => {
      const controller = new AbortController()
      const signal = controller.signal

      try {
        setLoading(true)
        setError(null)

        const data = await searchArticles(query, pageNum, { signal })
        const newArticles = data?.articles || []

        setArticles((prev) => (reset ? newArticles : [...prev, ...newArticles]))
        setHasMore(newArticles.length > 0)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Failed to fetch search results.')
        }
      } finally {
        setLoading(false)
      }

      return () => controller.abort()
    },
    [query]
  )

  useEffect(() => {
    setArticles([])
    setPage(1)

    if (query) {
      fetchSearchResults(1, true)
    } else {
      setLoading(false)
    }
  }, [query, fetchSearchResults])

  const loadMore = () => {
    const nextPage = page + 1
    setPage(nextPage)
    fetchSearchResults(nextPage)
  }

  if (!query) {
    return (
      <div className="page-container">
        <h1 className="page-title">Search News</h1>
        <p>Please enter a search term in the navbar to find news articles.</p>
      </div>
    )
  }

  if (loading && articles.length === 0) return <Loader />
  if (error && articles.length === 0) {
    return (
      <ErrorMessage message={error} onRetry={() => fetchSearchResults(1, true)} />
    )
  }

  return (
    <div className="page-container">
      <h1 className="page-title">Search Results for "{query}"</h1>

      {error && (
        <ErrorMessage message={error} onRetry={() => fetchSearchResults(page, true)} />
      )}

      {articles.length === 0 && !loading ? (
        <p>No articles found for "{query}". Try another keyword.</p>
      ) : (
        <>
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
        </>
      )}
    </div>
  )
}

export default Search
