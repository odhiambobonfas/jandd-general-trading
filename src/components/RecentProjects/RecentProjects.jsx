import { projects } from '../../data/projects'
import './RecentProjects.css'

function RecentProjects() {
  return (
    <section className="section recent-projects-section">
      <div className="container">
        <div className="section-title">
          <h2>RECENT PROJECTS</h2>
          <p>Selected work delivered for clients in South Sudan</p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-number">
                {String(project.id).padStart(2, '0')}
              </div>
              <div className="project-top">
                <span className="project-client">{project.client}</span>
                <span className="project-year">{project.year}</span>
              </div>
              <span className="project-category">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default RecentProjects
