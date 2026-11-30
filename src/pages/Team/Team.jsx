import PageHeader from '../../components/PageHeader/PageHeader'
import TeamCard from '../../components/TeamCard/TeamCard'
import { team } from '../../data/team'
import './Team.css'

function Team() {
  return (
    <div className="team-page">
      <PageHeader 
        title="OUR TEAM" 
        subtitle="Meet the People Behind J&D General Trading"
      />

      <section className="section">
        <div className="container">
          <div className="team-intro">
            <h2>J&amp;D Team</h2>
            <div className="divider"></div>
            <p>
              A hands-on team of trading, procurement, and logistics professionals with 
              practical experience across South Sudan and East Africa. We work directly with 
              suppliers, retailers, contractors, and institutions to keep goods moving.
            </p>
          </div>

          <div className="team-grid">
            {team.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      <section className="section team-values-section">
        <div className="container">
          <div className="section-title">
            <h2>OUR APPROACH</h2>
            <p>What sets our team apart</p>
          </div>

          <div className="grid grid-3">
            <div className="approach-card">
              <div className="approach-number">01</div>
              <h3>Experience</h3>
              <p>
                Our team brings practical knowledge of regional supply chains, import 
                procedures, and wholesale distribution.
              </p>
            </div>

            <div className="approach-card">
              <div className="approach-number">02</div>
              <h3>Client-Centric</h3>
              <p>
                We listen to your requirements and tailor sourcing, pricing, and delivery 
                to fit your operations.
              </p>
            </div>

            <div className="approach-card">
              <div className="approach-number">03</div>
              <h3>Results-Driven</h3>
              <p>
                We measure success by reliable delivery, consistent quality, and long-term 
                client relationships.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Team
