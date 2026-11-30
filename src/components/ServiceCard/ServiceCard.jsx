import { Link } from 'react-router-dom'
import './ServiceCard.css'

function ServiceCard({ service }) {
  return (
    <div className="service-card">
      <div className="service-icon">
        <img src={service.icon || '/images/icons/default.svg'} alt={service.title} />
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <Link to="/contact" className="service-link">
        Learn More →
      </Link>
    </div>
  )
}

export default ServiceCard
