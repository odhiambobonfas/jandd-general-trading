import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section footer-brand">
            <div className="footer-logo">
              <img src="/logo.png" alt="J&D General Trading Company" />
              <div>
                <h3>J&D General Trading</h3>
                <span className="footer-logo-sub">Company</span>
              </div>
            </div>
            <p>Your trusted general trading partner in Juba, South Sudan & East Africa.</p>
            <div className="social-links">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <span>in</span>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <span>X</span>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <span>f</span>
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Our Services</Link></li>
              <li><Link to="/team">Our Team</Link></li>
              <li><Link to="/blog">Insights</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Our Services</h4>
            <ul>
              <li><Link to="/services">Import &amp; Export</Link></li>
              <li><Link to="/services">Wholesale &amp; Distribution</Link></li>
              <li><Link to="/services">Procurement &amp; Supply</Link></li>
              <li><Link to="/services">Logistics &amp; Freight</Link></li>
              <li><Link to="/services">Commodity Trading</Link></li>
              <li><Link to="/services">Construction Materials</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <ul className="contact-info">
              <li>Juba, South Sudan</li>
              <li><a href="tel:+211000000000">+211 XXX XXX XXX</a></li>
              <li><a href="mailto:info@janddgeneral.com">info@janddgeneral.com</a></li>
              <li>Mon - Fri: 8am - 5pm</li>
              <li>Sat: By appointment</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} J&amp;D General Trading Company. All Rights Reserved.</p>
          <div className="footer-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
