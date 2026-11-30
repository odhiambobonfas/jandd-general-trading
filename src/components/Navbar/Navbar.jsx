import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'
import './Navbar.css'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-logo" onClick={closeMenu}>
            <img src="/logo.png" alt="J&D General Trading Company" />
            <div className="logo-text">
              <span className="logo-name">J&D General Trading</span>
              <span className="logo-tagline">Company</span>
            </div>
          </Link>

          <button 
            className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
            <li>
              <NavLink to="/" onClick={closeMenu}>Home</NavLink>
            </li>
            <li>
              <NavLink to="/about" onClick={closeMenu}>About</NavLink>
            </li>
            <li>
              <NavLink to="/services" onClick={closeMenu}>Services</NavLink>
            </li>
            <li>
              <NavLink to="/team" onClick={closeMenu}>Our Team</NavLink>
            </li>
            <li>
              <NavLink to="/blog" onClick={closeMenu}>Insights</NavLink>
            </li>
            <li>
              <NavLink to="/contact" onClick={closeMenu} className="nav-cta">Contact</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
