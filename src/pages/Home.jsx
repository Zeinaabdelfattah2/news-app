// src/pages/Home.jsx
import { useState, useEffect } from 'react'
import ArticleCard from '../components/ArticleCard'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import { getTopHeadlinesByCountry, searchArticles } from '../services/api'
import '../styles/pages.css'

const countries = [
  { code: 'eg', name: 'Egypt' },
  { code: 'sa', name: 'Saudi Arabia' },
  { code: 'ae', name: 'UAE' },
  { code: 'us', name: 'USA' },
  { code: 'gb', name: 'United Kingdom' },
  { code: 'de', name: 'Germany' },
  { code: 'fr', name: 'France' },
  { code: 'it', name: 'Italy' }
]

const Home = () => {
  const [newsByCountry, setNewsByCountry] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchAllHeadlines()
  }, [])

  const fetchAllHeadlines = async () => {
    try {
      setLoading(true)
      setError(null)
      const results = {}

      for (const country of countries) {
        try {
          let data = await getTopHeadlinesByCountry(country.code)
          let articles = data.articles || []
          if (articles.length === 0) {
            const s = await searchArticles(country.name)
            articles = s.articles || []
          }
          results[country.code] = articles
        } catch {
          results[country.code] = []
        }
        await new Promise(r => setTimeout(r, 500))
      }

      setNewsByCountry(results)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error} onRetry={fetchAllHeadlines} />

  return (
    <div className="page-container">
      <h1 className="page-title">Top Headlines by Country</h1>
      {countries.map((country) => (
        <section key={country.code} style={{ marginBottom: '3rem' }}>
          <h2 className="page-subtitle">{country.name}</h2>
          <div className="articles-grid">
            {newsByCountry[country.code]?.length > 0 ? (
              newsByCountry[country.code].map((article, index) => (
                <ArticleCard key={article.url || index} article={article} />
              ))
            ) : (
              <p className="no-articles">No articles found for {country.name}.</p>
            )}
          </div>
        </section>
      ))}
    </div>
  )
}

export default Home
