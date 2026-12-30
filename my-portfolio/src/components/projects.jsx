function Projects({ projects }) {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">

        <div className="section-heading">
          <p>SELECTED WORK</p>
          <h2>My <span>Projects</span></h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.name}>

              <div className="project-top">
                <span className="project-number">
                  0{index + 1}
                </span>
                <span className="project-symbol">↗</span>
              </div>

              <h3>{project.name}</h3>

              <h4>{project.category}</h4>

              <p>{project.description}</p>

              <div className="technology-list">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View Project <span>↗</span>
                </a>
              )}

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;