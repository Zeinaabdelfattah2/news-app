import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const Logout = () => {
  const navigate = useNavigate()
  useEffect(() => {
    localStorage.removeItem('authUser')
    alert('You have been logged out.')
    navigate('/register', { replace: true })
  }, [navigate])

  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <h1>Logging out...</h1>
    </div>
  )
}

export default Logout
