import PageHeader from '../../components/PageHeader/PageHeader'
import ServiceCard from '../../components/ServiceCard/ServiceCard'
import RecentProjects from '../../components/RecentProjects/RecentProjects'
import { services } from '../../data/services'
import './Services.css'

function Services() {
  return (
    <div className="service-areas-page">
      <PageHeader 
        title="OUR SERVICES" 
        subtitle="Trading, Supply & Logistics Solutions Across Multiple Industries"
      />

      <section className="section">
        <div className="container">
          <div className="service-intro">
            <h2>Our Trading Services</h2>
            <div className="divider"></div>
            <p>
              Your gateway to reliable sourcing, supply, and distribution in South Sudan &amp; 
              East Africa. From a single bulk order to an ongoing supply contract, our team 
              manages the details from sourcing to delivery.
            </p>
          </div>

          <div className="grid grid-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section industries-section">
        <div className="container">
          <div className="section-title">
            <h2>INDUSTRIES WE SERVE</h2>
            <p>Practical Supply Solutions Across Key Sectors</p>
          </div>

          <div className="business-detail-content">
            <p>
              At J&amp;D General Trading Company, we support organizations that depend on 
              reliable goods and materials. Our sourcing and logistics network is built to 
              serve the sectors that keep the region moving.
            </p>
          </div>

          <div className="services-grid">
            <div className="service-detail-card">
              <div className="service-detail-number">01</div>
              <h3>Construction &amp; Real Estate</h3>
              <p>
                Cement, steel, timber, hardware, and site essentials supplied to contractors 
                and developers with planned deliveries.
              </p>
            </div>

            <div className="service-detail-card">
              <div className="service-detail-number">02</div>
              <h3>Retail &amp; FMCG</h3>
              <p>
                Wholesale supply and replenishment of fast-moving consumer goods for shops, 
                supermarkets, and distributors.
              </p>
            </div>

            <div className="service-detail-card">
              <div className="service-detail-number">03</div>
              <h3>Agriculture &amp; Agro-processing</h3>
              <p>
                Sourcing and trading of coffee, sesame, cereals, and other agricultural 
                commodities from regional producers.
              </p>
            </div>

            <div className="service-detail-card">
              <div className="service-detail-number">04</div>
              <h3>Energy, Oil &amp; Gas</h3>
              <p>
                Supply of industrial consumables, safety items, and general materials for 
                energy and oilfield operations.
              </p>
            </div>

            <div className="service-detail-card">
              <div className="service-detail-number">05</div>
              <h3>Government &amp; NGOs</h3>
              <p>
                Transparent procurement, quotation support, and dependable delivery for 
                institutions and development programmes.
              </p>
            </div>

            <div className="service-detail-card">
              <div className="service-detail-number">06</div>
              <h3>Hospitality &amp; Institutions</h3>
              <p>
                Food supplies, household products, furniture, and operational essentials for 
                hotels, schools, and healthcare facilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <RecentProjects />
    </div>
  )
}

export default Services
