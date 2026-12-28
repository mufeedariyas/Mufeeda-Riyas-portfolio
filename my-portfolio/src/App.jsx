import { useEffect, useState } from "react";
import "./App.css";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "PHP",
  "Laravel",
  "MySQL",
  "MongoDB",
  "WordPress",
  "Elementor",
];

const projects = [
  {
    name: "Bikeleague",
    category: "WordPress Website Editing",
    description:
      "Built and updated individual bike model pages with the latest features, specifications, images and colour options, keeping each page complete and up to date.",
    technologies: ["WordPress","Content Management"],
     link: "https://WWW.bikeleague.in/",
  },
  {
    name: "WELVET SKIE",
    category: "WordPress & Elementor",
    description:
      "Designed and developed the complete About Us page independently using Elementor. Arranged the layout, added images and content, and made the page fully responsive across mobile, tablet and desktop.",
    technologies: ["WordPress", "Elementor"],
    link: "https://welvetskie.com/about-us/",
  },
  {
    name: "Night VFX Studio",
    category: "Website Content Management",
    description:
      "Updated and edited content on a React-based website using VS Code, making changes according to client requirements while keeping the layout clean and consistent.",
    technologies: ["VS Code"],
  },
];

const education = [
     {
    title: "Bachelor of Commerce",
    description:
      "Completed my Bachelor's degree in Commerce from Bharathiar University. Developed a strong foundation in business, analytical thinking, and problem-solving skills.",
  },
  {
    title: "Full Stack Development",
    description:
      "Successfully completed training in frontend and backend web development, covering HTML, CSS, JavaScript, React, PHP, Laravel and MySQL, with a focus on building responsive web applications.",
  },
 
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section[id]");

      sections.forEach((section) => {
        const top = section.offsetTop - 150;
        const bottom = top + section.offsetHeight;

        if (window.scrollY >= top && window.scrollY < bottom) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);

    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const subject = encodeURIComponent(
      `Portfolio Contact from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:mufeedariyasedk@gmail.com?subject=${subject}&body=${body}`;
  };

  const navigation = [
    "home",
    "about",
    "skills",
    "experience",
    "projects",
    "education",
    "contact",
  ];

  return (
    <div className="portfolio">

      {/* Navbar */}
      <header className="navbar">
        <div className="container nav-container">

          <a href="#home" className="logo" onClick={closeMenu}>
            Mufeeda TP<span>.</span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav className={menuOpen ? "nav-links active" : "nav-links"}>
            {navigation.map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className={
                  activeSection === item ? "active-link" : ""
                }
                onClick={closeMenu}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            ))}
          </nav>

        </div>
      </header>

      <main>

        {/* Home */}
        <section id="home" className="hero">
          <div className="container hero-content">

            <div className="hero-text">
              <p className="eyebrow">
                HELLO, WELCOME 
              </p>

              <h1>
                I'm <span>Mufeeda Riyas</span>
              </h1>

              <h2>Full Stack Developer</h2>

              <p className="hero-description">
              Dedicated to building responsive, 
              user-friendly websites that combine clean design with reliable performance.
               A fresher with internship experience at Square Bracket Innovation LLP, 
                including live website content and page development. Eager to learn,
                 grow and deliver meaningful digital solutions.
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

        {/* About */}
        <section id="about" className="section">
          <div className="container">

            <div className="section-heading">
              <p>INTRODUCTION</p>
              <h2>About <span>Me</span></h2>
            </div>

            <div className="about-content">

              <div className="about-card">
                <span className="small-label">A LITTLE ABOUT ME</span>

                <h3>Learning, Building and Growing.</h3>

                <p>
                  I am a fresher Full Stack Developer
                   who enjoys bringing ideas to life through clean,
                    responsive and user-friendly websites. My skills include HTML,
                     CSS, JavaScript, React, PHP, Laravel and MySQL.
                </p>

                <p>
                 During my internship at Square Bracket Innovation LLP, 
                 I designed and completed the About Us page for Welvet Skie using Elementor,
                  and managed website content for Bikeleague and Night VFX Studio.
                </p>

                <p>
                 I am a quick learner with strong attention to detail, 
                 looking for an opportunity to grow as a developer and contribute to a creative team.
                </p>
              </div>

              <div className="about-details">
                <div className="detail-item">
                  <span>Experience</span>
                  <strong>Wordpress & Content management</strong>
                </div>

                <div className="detail-item">
                  <span>Status</span>
                  <strong>Fresher, Open to Opportunities</strong>
                </div>

                <div className="detail-item">
                  <span>Location</span>
                  <strong>Malappuram, Kerala</strong>
                </div>

                <div className="detail-item">
                  <span>Focus</span>
                  <strong>Full stack Web Development</strong>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Skills */}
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

        {/* Experience */}
        <section id="experience" className="section">
          <div className="container">

            <div className="section-heading">
              <p>MY JOURNEY</p>
              <h2>Work <span>Experience</span></h2>
            </div>

            <div className="experience-card">
              <div className="experience-marker"></div>

              <div className="experience-content">
                <span className="small-label">
                  INTERNSHIP EXPERIENCE
                </span>

                <h3>Web Development Intern</h3>

                <p>
                Completed my internship at Square Bracket Innovation LLP,
                 gaining practical experience on live client websites.
                  Designed and developed the responsive About Us page for Welvet Skie using Elementor,
                   built and updated bike model pages for Bikeleague, and implemented content changes on the React-based Night VFX Studio website.
                    This experience strengthened my attention to detail, problem-solving skills and ability to deliver work that meets client requirements.
                </p>

                <div className="technology-list">
                  <span>WordPress</span>
                  <span>Elementor</span>
                  <span>Content Management & Publishing</span>
                  <span>Responsive Design</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Projects */}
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

        {/* Education */}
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

        {/* Contact */}
        <section id="contact" className="section contact-section">
          <div className="container">

            <div className="section-heading">
              <p>GET IN TOUCH</p>
              <h2>Let's <span>Connect</span></h2>
            </div>

            <div className="contact-content">

              <div className="contact-info">
                <span className="small-label">CONTACT ME</span>

                <h3>Looking for a Dedicated Developer?</h3>

                <p>
                 I am an enthusiastic Full Stack Developer seeking 
                 exciting career opportunities to apply my technical skills and grow professionally. 
                 I am eager to contribute to a team, learn from experienced developers,
                  and build innovative and user-friendly web applications. 
                  I would love to connect and explore opportunities to grow together.
                </p>

                <div className="contact-detail">
                  <span>⌖</span>
                  <div>
                    <strong>Location</strong>
                    <p>Edakkara, Malappuram, Kerala</p>
                  </div>
                </div>

                <div className="contact-detail">
                  <span>✉</span>
                  <div>
                    <strong>Email</strong>
                    <a href="mailto:mufeedariyasedk@gmail.com">mufeedariyasedk@gmail.com</a>
                  </div>
                </div>

                <div className="social-links">
                  <a
                    href="https://www.linkedin.com/in/mufeeda-riyas-2b2635456/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn ↗
                  </a>

                  <a
                    href="https://github.com/mufeedariyas/Mufeeda-Riyas-portfolio"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>

              <form
                className="contact-form"
                onSubmit={handleContactSubmit}
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  required
                />

                <textarea
                  name="message"
                  placeholder="Tell me about your project..."
                  rows="5"
                  required
                ></textarea>

                <button type="submit" className="btn btn-primary">
                  Send Message <span>↗</span>
                </button>
              </form>

            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <a href="#home" className="footer-logo">
            Mufeeda TP<span>.</span>
          </a>

          <p>
            © {new Date().getFullYear()} Mufeeda Riyas.
            Crafted with care.
          </p>

          <a href="#home" className="footer-top">
            Back to Top ↑
          </a>
        </div>
      </footer>

    </div>
  );
}

export default App;