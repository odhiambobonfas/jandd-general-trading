import { Link } from 'react-router-dom'
import Button from '../UI/Button'
import './HeroSection.css'

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">South Sudan &amp; East Africa</div>
          <h1 className="hero-title">J&amp;D General<br />Trading Company</h1>
          <p className="hero-subtitle">
            Your trusted general trading partner in Juba, South Sudan. We supply quality goods, 
            commodities, and construction materials across East Africa with reliable procurement, 
            logistics, and wholesale distribution.
          </p>
          <div className="hero-features">
            <div className="hero-feature">Import &amp; Export</div>
            <div className="hero-feature">Wholesale Distribution</div>
            <div className="hero-feature">Reliable Regional Logistics</div>
            <div className="hero-feature">Quality You Can Trust</div>
          </div>
          <div className="hero-buttons">
            <Link to="/contact">
              <Button size="large">Request a Quote</Button>
            </Link>
            <Link to="/services">
              <Button size="large" variant="outline-white">Our Services</Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
