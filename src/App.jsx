// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import './styles/globals.css'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Country from './pages/Country'
import Search from './pages/Search'
import NotFound from './pages/NotFound'
import Register from './pages/Register'
import Login from './pages/Login'
import Logout from './pages/Logout'

const isAuthed = () => !!localStorage.getItem('authUser')
const isRegistered = () => !!localStorage.getItem('registeredUser')

function PrivateRoute({ children }) {
  return isAuthed() ? children : <Navigate to="/register" replace />
}

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<PrivateRoute><Home /></PrivateRoute>} />
            <Route path="/country/:code" element={<PrivateRoute><Country /></PrivateRoute>} />
            <Route path="/search" element={<PrivateRoute><Search /></PrivateRoute>} />

            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/logout" element={<Logout />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
