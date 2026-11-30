import { Link } from 'react-router-dom'
import HeroSection from '../../components/HeroSection/HeroSection'
import Button from '../../components/UI/Button'
import ServiceCard from '../../components/ServiceCard/ServiceCard'
import RecentProjects from '../../components/RecentProjects/RecentProjects'
import BlogCard from '../../components/BlogCard/BlogCard'
import { services } from '../../data/services'
import { blogPosts } from '../../data/blogPosts'
import './Home.css'

function Home() {
  const featuredServices = services.slice(0, 6)
  const featuredBlogs = blogPosts.slice(0, 3)

  return (
    <div className="home-page">
      <HeroSection />

      {/* Quick Actions Section */}
      <section className="quick-actions-section">
        <div className="container">
          <div className="quick-actions-grid">
            <Link to="/services" className="quick-action-card">
              <div className="quick-action-top">
                <div className="action-number">01</div>
                <div className="action-icon-box">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 3v18h18" />
                    <path d="M7 14l4-4 3 3 5-6" />
                  </svg>
                </div>
              </div>
              <h3>Source Quality</h3>
              <h4>Products &amp; Goods</h4>
              <p>Reliable sourcing and supply of goods from trusted manufacturers and producers</p>
              <span className="action-link">View Services →</span>
            </Link>
            <Link to="/contact" className="quick-action-card">
              <div className="quick-action-top">
                <div className="action-number">02</div>
                <div className="action-icon-box">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                </div>
              </div>
              <h3>Request a</h3>
              <h4>Supply Quote</h4>
              <p>Get competitive pricing on bulk orders and corporate supply contracts</p>
              <span className="action-link">Contact Us →</span>
            </Link>
            <Link to="/team" className="quick-action-card">
              <div className="quick-action-top">
                <div className="action-number">03</div>
                <div className="action-icon-box">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="9" cy="8" r="3.5" />
                    <circle cx="17" cy="9" r="2.5" />
                    <path d="M2.5 19c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5" />
                    <path d="M16 14c3 0 5.5 1.5 5.5 5" />
                  </svg>
                </div>
              </div>
              <h3>Partner With</h3>
              <h4>Trusted Experts</h4>
              <p>Work with J&amp;D General Trading for dependable supply and delivery</p>
              <span className="action-link">Meet The Team →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section about-home-section">
        <div className="container">
          <div className="about-home-grid">
            <div className="about-home-image">
              <img src="/images/hero/about-trading.jpg" alt="J&D General Trading warehouse operations" />
            </div>
            <div className="about-home-content">
              <span className="section-label">About Us</span>
              <h2>J&amp;D General Trading Company</h2>
              <div className="divider"></div>
              <p>
                A trusted general trading company headquartered in Juba, South Sudan, with a 
                supply network stretching across East Africa. We source, supply, and distribute 
                quality goods for businesses, institutions, and projects of every size.
              </p>
              <p>
                From fast-moving consumer goods and agricultural commodities to construction 
                materials and equipment, we combine local market knowledge with dependable 
                procurement and logistics to keep our clients supplied and on schedule.
              </p>
              <Link to="/about">
                <Button>Learn More About Us</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section service-home-section">
        <div className="container">
          <div className="section-title">
            <h2>OUR SERVICES</h2>
            <p>
              Practical trading, supply, and logistics solutions for businesses across 
              South Sudan &amp; East Africa. Our team is ready to support your next order.
            </p>
          </div>
          <div className="grid grid-3">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="section-cta">
            <Link to="/services">
              <Button variant="outline">Explore All Services</Button>
            </Link>
          </div>
        </div>
      </section>

      <RecentProjects />

      {/* Team Section */}
      <section className="section team-home-section">
        <div className="container">
          <div className="team-home-grid">
            <div className="team-home-content">
              <span className="section-label">Our Team</span>
              <h2>Expert Team</h2>
              <div className="divider"></div>
              <p>
                Meet the J&amp;D team, a group of experienced trading, procurement, and logistics 
                professionals. We work closely with suppliers, retailers, contractors, NGOs, and 
                government agencies to deliver the right products at the right time.
              </p>
              <p>
                From sourcing and quality checks to customs coordination and last-mile delivery, 
                our team manages the details so your operations keep moving.
              </p>
              <Link to="/team">
                <Button>Meet Our Team</Button>
              </Link>
            </div>
            <div className="team-home-image">
              <img src="/images/hero/team-trading.jpg" alt="J&D General Trading team" />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section why-choose-section">
        <div className="container">
          <div className="why-choose-content">
            <span className="section-label-light">Why Choose Us</span>
            <h2>Your Reliable Partner for Supply &amp; Trade</h2>
            <div className="divider-light"></div>
            <p>
              At J&amp;D General Trading Company, we understand that dependable supply is critical 
              to your operations. We combine competitive pricing, verified quality, and practical 
              logistics to help businesses across South Sudan and East Africa trade with confidence.
            </p>
            <div className="why-choose-stats">
              <div className="why-stat">
                <span className="why-stat-number">10+</span>
                <span className="why-stat-label">Years Experience</span>
              </div>
              <div className="why-stat">
                <span className="why-stat-number">500+</span>
                <span className="why-stat-label">Deliveries Completed</span>
              </div>
              <div className="why-stat">
                <span className="why-stat-number">200+</span>
                <span className="why-stat-label">Satisfied Clients</span>
              </div>
              <div className="why-stat">
                <span className="why-stat-number">6</span>
                <span className="why-stat-label">Product Categories</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insights Section */}
      <section className="section blog-home-section">
        <div className="container">
          <div className="section-title">
            <h2>LATEST INSIGHTS</h2>
            <p>
              Practical guidance on imports, procurement, distribution, logistics, and 
              commodity trading across East Africa.
            </p>
          </div>
          <div className="grid grid-3">
            {featuredBlogs.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
          <div className="section-cta">
            <Link to="/blog">
              <Button variant="outline">Read More Insights</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container">
          <div className="cta-section">
            <h2>Ready to Secure Your Next Supply?</h2>
            <p>Contact us today for a quote or to discuss your procurement requirements</p>
            <Link to="/contact">
              <Button size="large" variant="white">Request a Quote</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
