// src/components/Footer.jsx
import '../styles/footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-text">
          © {currentYear} <span className="brand">TrendyNews</span> — Powered by Free News API
        </p>
        <div className="footer-links">
          <a 
            href="https://newsapi.org/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="footer-link"
          >
            NewsAPI
          </a>
          <a 
            href="https://github.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="footer-link"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
