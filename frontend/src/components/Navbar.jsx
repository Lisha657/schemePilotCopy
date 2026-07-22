import "./Navbar.css";

function Navbar() {
  return (
    <section className="hero-section">
      <header className="navbar">
        <div className="navbar-logo">
          <div className="logo-icon">🏛</div>

          <div className="logo-text">
            <h2>SchemePilot</h2>
            <p>Government Benefits, Simplified</p>
          </div>
        </div>
      </header>

      <div className="hero-content">
        <h1>Discover What's Yours</h1>
        <p>Powered by AI. Built for India.</p>
      </div>
    </section>
  );
}

export default Navbar;