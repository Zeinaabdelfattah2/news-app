// src/pages/NotFound.jsx
import { Link } from 'react-router-dom'
import '../styles/pages.css'

const NotFound = () => {
  return (
    <div className="not-found-container" role="alert">
      <h1 className="not-found-title">404 - Page Not Found</h1>
      <p className="not-found-text">
        Oops! The page you're looking for doesn’t exist or may have been moved.
      </p>
      <Link to="/" className="home-link">
        ⬅ Back to Home
      </Link>
    </div>
  )
}

export default NotFound
