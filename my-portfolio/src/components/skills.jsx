function Skills({ skills }) {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">

        <div className="section-heading">
          <p>WHAT I WORK WITH</p>
          <h2>Technical <span>Skills</span></h2>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              <span className="skill-dot"></span>
              {skill}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;