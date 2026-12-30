function Navbar({ menuOpen, setMenuOpen, activeSection, closeMenu, navigation }) {
  return (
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
  );
}

export default Navbar;