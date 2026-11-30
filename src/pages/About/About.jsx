import PageHeader from '../../components/PageHeader/PageHeader'
import Button from '../../components/UI/Button'
import { Link } from 'react-router-dom'
import './About.css'

function About() {
  return (
    <div className="about-page">
      <PageHeader 
        title="ABOUT US" 
        subtitle="Who We Are - Your Trusted Trading Partner"
      />

      <section className="section">
        <div className="container">
          <div className="about-intro">
            <h2>J&amp;D General Trading Company</h2>
            <div className="divider"></div>
            <p className="lead-text">
              J&amp;D General Trading Company is a trusted general trading and supply business 
              headquartered in Juba, South Sudan, with a network of suppliers and partners across 
              East Africa. We specialize in sourcing, importing, distributing, and delivering 
              quality goods for businesses, institutions, and projects.
            </p>
          </div>

          <div className="about-content-grid">
            <div className="about-text">
              <h3>Who We Are</h3>
              <p>
                J&amp;D General Trading Company is a full-service trading business based in Juba, 
                South Sudan, with supply partnerships across Kenya, Uganda, Tanzania, Rwanda, and 
                Ethiopia. We serve retailers, contractors, hotels, NGOs, government agencies, and 
                international organizations across multiple sectors.
              </p>
              <p>
                Our team combines local market knowledge with practical procurement and logistics 
                experience. We help clients source the right products, manage import documentation, 
                and get goods delivered safely and on time.
              </p>

              <h3>Our Mission</h3>
              <p>
                To supply quality goods reliably and at competitive prices, helping businesses and 
                institutions across South Sudan and East Africa operate without interruption.
              </p>

              <h3>Our Vision</h3>
              <p>
                To be the region’s most trusted general trading partner, recognized for dependable 
                supply, fair pricing, and professional service.
              </p>

              <h3>Our Core Values</h3>
              <ul className="features-list">
                <li><strong>Integrity</strong> - Honest dealing with clients, suppliers, and partners</li>
                <li><strong>Reliability</strong> - Delivering what we promise, when we promise it</li>
                <li><strong>Quality</strong> - Sourcing products that meet the agreed specification</li>
                <li><strong>Partnership</strong> - Building long-term relationships that help clients grow</li>
              </ul>

              <h3>Why Choose Us?</h3>
              <ul className="features-list">
                <li><strong>Local &amp; Regional Reach</strong> - Deep understanding of South Sudan and East African supply markets</li>
                <li><strong>Verified Supplier Network</strong> - Trusted manufacturers, producers, and distributors</li>
                <li><strong>Competitive Pricing</strong> - Practical value on bulk and repeat orders</li>
                <li><strong>End-to-End Support</strong> - Sourcing, documentation, freight, and delivery</li>
              </ul>
            </div>

            <div className="about-sidebar">
              <div className="stats-card">
                <div className="stat-item">
                  <div className="stats-number">10+</div>
                  <div className="stats-label">Years Experience</div>
                </div>
                <div className="stat-item">
                  <div className="stats-number">500+</div>
                  <div className="stats-label">Deliveries Completed</div>
                </div>
                <div className="stat-item">
                  <div className="stats-number">200+</div>
                  <div className="stats-label">Satisfied Clients</div>
                </div>
                <div className="stat-item">
                  <div className="stats-number">6</div>
                  <div className="stats-label">Product Categories</div>
                </div>
              </div>

              <div className="cta-card">
                <h4>Need a Reliable Supplier?</h4>
                <p>Contact us today for a quote on your next order</p>
                <Link to="/contact">
                  <Button size="large" variant="white">Request a Quote</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="container">
          <div className="section-title">
            <h2>OUR CORE VALUES</h2>
            <p>The principles that guide everything we do</p>
          </div>

          <div className="grid grid-3">
            <div className="value-card">
              <div className="value-number">01</div>
              <h3>Integrity</h3>
              <p>
                We deal honestly with clients, suppliers, and partners, and we are transparent 
                about pricing, availability, and lead times.
              </p>
            </div>

            <div className="value-card">
              <div className="value-number">02</div>
              <h3>Reliability</h3>
              <p>
                We plan carefully and communicate early, so our clients can depend on us to 
                deliver as agreed.
              </p>
            </div>

            <div className="value-card">
              <div className="value-number">03</div>
              <h3>Client Focus</h3>
              <p>
                Every client has different supply needs. We tailor our sourcing and delivery 
                approach to fit your business.
              </p>
            </div>

            <div className="value-card">
              <div className="value-number">04</div>
              <h3>Quality</h3>
              <p>
                We verify specifications and source from suppliers who can meet them consistently, 
                order after order.
              </p>
            </div>

            <div className="value-card">
              <div className="value-number">05</div>
              <h3>Professionalism</h3>
              <p>
                Clear documentation, proper coordination, and respectful communication are part 
                of every engagement.
              </p>
            </div>

            <div className="value-card">
              <div className="value-number">06</div>
              <h3>Partnership</h3>
              <p>
                We aim to be more than a supplier. We want to be a dependable partner in your 
                long-term growth.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
