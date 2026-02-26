import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleNavbar = () => setIsOpen(!isOpen)
  const closeNavbar = () => setIsOpen(false)

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/" style={{ color: '#4f46e5' }}>
          React<span className="fw-normal text-dark">API</span>
        </Link>
        <button 
          className="navbar-toggler border-0" 
          type="button" 
          onClick={toggleNavbar}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto gap-1">
            <li className="nav-item">
              <NavLink className="nav-link text-secondary" to="/" onClick={closeNavbar}>Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-secondary" to="/about" onClick={closeNavbar}>About</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-secondary" to="/products" onClick={closeNavbar}>Products</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-secondary" to="/weather" onClick={closeNavbar}>Weather</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-secondary" to="/recipes" onClick={closeNavbar}>Recipes</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-secondary" to="/contact" onClick={closeNavbar}>Contact</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
