// src/components/ErrorMessage.jsx
import '../styles/pages.css'

const ErrorMessage = ({ message = 'An unexpected error occurred.', onRetry }) => {
  return (
    <div className="error-container" role="alert">
      <h2 className="error-title">Something went wrong</h2>
      <p className="error-text">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="retry-button"
          aria-label="Retry loading content"
        >
          Try Again
        </button>
      )}
    </div>
  )
}

export default ErrorMessage
