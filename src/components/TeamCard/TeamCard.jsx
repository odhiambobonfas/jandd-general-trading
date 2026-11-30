import './TeamCard.css'

function TeamCard({ member }) {
  return (
    <div className="team-card">
      <div className="team-image">
        <img src={member.image} alt={member.name} />
      </div>
      <div className="team-info">
        <h3>{member.name}</h3>
        <p className="team-title">{member.title}</p>
        <p className="team-specialty">{member.specialty}</p>
        <p className="team-description">{member.description}</p>
        <div className="team-contact">
          {member.email && <a href={`mailto:${member.email}`}>Email: {member.email}</a>}
          {member.phone && <a href={`tel:${member.phone}`}>Tel: {member.phone}</a>}
        </div>
      </div>
    </div>
  )
}

export default TeamCard
