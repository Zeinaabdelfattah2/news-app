import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/auth.css'

const Register = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' })
  const navigate = useNavigate()

  useEffect(() => {
    if (localStorage.getItem('authUser')) navigate('/', { replace: true })
  }, [navigate])

  const handleChange = (e) => {
    setFormData(p => ({ ...p, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    localStorage.setItem('registeredUser', JSON.stringify(formData))
    alert('Registration successful! Please login.')
    navigate('/login', { replace: true })
  }

  return (
    <div className="auth-container">
      <h1 className="auth-title">Register</h1>
      <form onSubmit={handleSubmit} className="auth-form">
        <input name="username" placeholder="Username" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit">Register</button>
      </form>
    </div>
  )
}

export default Register
