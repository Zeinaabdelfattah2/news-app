// src/components/CountryMenu.jsx
import { Link } from 'react-router-dom'
import '../styles/navbar.css'

const CountryMenu = () => {
  const countries = [
    { code: 'eg', name: 'Egypt' },
    { code: 'sa', name: 'Saudi Arabia' },
    { code: 'ae', name: 'UAE' },
    { code: 'us', name: 'USA' },
    { code: 'gb', name: 'United Kingdom' },
    { code: 'de', name: 'Germany' },
    { code: 'fr', name: 'France' },
    { code: 'it', name: 'Italy' },
  ]

  return (
    <nav className="country-menu">
      {countries.map((country) => (
        <Link
          key={country.code}
          to={`/country/${country.code}`}
          className="country-link"
          aria-label={`View news from ${country.name}`}
        >
          {country.name}
        </Link>
      ))}
    </nav>
  )
}

export default CountryMenu
