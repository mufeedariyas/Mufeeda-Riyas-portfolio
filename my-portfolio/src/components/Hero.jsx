function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-content">

        <div className="hero-text">
          <p className="eyebrow">
            HELLO, WELCOME
          </p>

          <h1>
            I'm <span>Mufeeda Riyas</span>
          </h1>

          <h2>Full Stack Developer | React · Laravel · MERN</h2>

          <p className="hero-description">
            I build responsive, user-friendly websites with clean design.
             A fresher with internship experience at Square Bracket Innovation LLP,
              where I worked on live website content and page development. 
              Eager to learn and grow.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              Explore My Work <span>↗</span>
            </a>

            <a href="#contact" className="btn btn-outline">
              Let's Connect
            </a>
          </div>

          <div className="hero-location">
            <span>⌖</span> Edakkara, Malappuram, Kerala
          </div>
        </div>

        <div className="hero-image-area">
          <div className="image-decoration"></div>

          <div className="image-frame">
            <img
              src="/myphoto.png"
              alt="Mufeeda Riyas"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          </div>

          <div className="floating-card">
            <span className="floating-dot"></span>
            Open to Opportunities
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;