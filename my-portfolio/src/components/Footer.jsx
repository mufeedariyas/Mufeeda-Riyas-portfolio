function Footer() {
  return (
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
  );
}

export default Footer;