function Education({ education }) {
  return (
    <section id="education" className="section">
      <div className="container">

        <div className="section-heading">
          <p>MY ACADEMIC QUALIFICATIONS AND PROFESSIONAL DEVELOPMENT JOURNEY</p>
          <h2>My Education & <span>Qualification</span></h2>
        </div>

        <div className="education-grid">
          {education.map((item) => (
            <div className="education-card" key={item.title}>
              <div className="education-icon">✦</div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Education;