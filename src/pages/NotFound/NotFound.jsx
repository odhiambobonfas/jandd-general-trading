import { Link } from 'react-router-dom'
import Button from '../../components/UI/Button'
import './NotFound.css'

function NotFound() {
  return (
    <div className="not-found-page">
      <div className="container">
        <div className="not-found-content">
          <div className="not-found-number">404</div>
          <h2>Page Not Found</h2>
          <p>
            The page you’re looking for doesn’t exist or has been moved. 
            Let’s get you back on track.
          </p>
          <div className="not-found-actions">
            <Link to="/">
              <Button size="large">Go to Homepage</Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="large">Contact Us</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFound
