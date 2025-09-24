// src/pages/Login.jsx
import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import '../styles/auth.css'

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const navigate = useNavigate()

  useEffect(() => {
    if (localStorage.getItem('authUser')) navigate('/', { replace: true })
  }, [navigate])

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const saved = JSON.parse(localStorage.getItem('registeredUser') || '{}')
    if (saved.email === formData.email && saved.password === formData.password) {
      localStorage.setItem('authUser', JSON.stringify(saved))
      alert('Login successful!')
      navigate('/', { replace: true })
    } else {
      alert('Invalid email or password')
    }
  }

  return (
    <div className="auth-container">
      <h1 className="auth-title">Login</h1>
      <form onSubmit={handleSubmit} className="auth-form">
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />
        <button type="submit">Login</button>
      </form>

      <p style={{ marginTop: '1rem', textAlign: 'center' }}>
        Don’t have an account? <Link to="/register">Register</Link>
      </p>
    </div>
  )
}

export default Login
