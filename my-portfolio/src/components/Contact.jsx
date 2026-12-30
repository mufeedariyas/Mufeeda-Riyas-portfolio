function Contact({ handleContactSubmit }) {
  return (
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
                <a href="mailto:mufeedariyasedk@gmail.com">
                  mufeedariyasedk@gmail.com
                </a>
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
  );
}

export default Contact;