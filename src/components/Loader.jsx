// src/components/Loader.jsx
import '../styles/pages.css'

const Loader = ({ text = 'Loading news...' }) => {
  return (
    <div className="loader-container">
      <div className="loader-spinner"></div>
      <p className="loader-text">{text}</p>
    </div>
  )
}

export default Loader
