// src/components/Navbar.jsx
import { useState, useEffect } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import CountryMenu from './CountryMenu'
import '../styles/navbar.css'

const Navbar = () => {
  const [isAuthed, setIsAuthed] = useState(!!localStorage.getItem('authUser'))
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    setIsAuthed(!!localStorage.getItem('authUser'))
  }, [location])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`)
      setSearchTerm('')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('authUser')
    navigate('/register', { replace: true })
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <Link to="/"><h1>TrendyNews</h1></Link>
        </div>

        <div className="nav-center">
          {isAuthed && <CountryMenu />}
        </div>

        <div className="nav-right">
          {isAuthed && (
            <form className="nav-search" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search news..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit">Search</button>
            </form>
          )}

          <div className="auth-links">
            {!isAuthed ? (
              <>
                <Link to="/register" className="auth-link">Register</Link>
                <Link to="/login" className="auth-link">Login</Link>
              </>
            ) : (
              <button onClick={handleLogout} className="auth-link auth-primary">Logout</button>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
