import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <style>{`
  /* NAVBAR */
  .nav {
    width: 100%;
    background: #0f172a;
    color: white;
    position: fixed;   /* 🔥 sticky → fixed */
    top: 0;
    left: 0;
    z-index: 1000;
  }

  /* CONTAINER */
  .nav-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 25px;
  }

  .logo {
    font-size: 18px;
    font-weight: bold;
  }

  .nav-links {
    display: flex;
    gap: 100px;
  }

  .nav-links a {
    text-decoration: none;
    color: white;
    font-size: 14px;
    position: relative;
    transition: 0.3s;
  }

  .nav-links a::after {
    content: "";
    position: absolute;
    width: 0%;
    height: 2px;
    background: #38bdf8;
    left: 0;
    bottom: -4px;
    transition: 0.3s;
  }

  .nav-links a:hover::after {
    width: 100%;
  }

  .hamburger {
    display: none;
    font-size: 24px;
    cursor: pointer;
  }

  /* MOBILE */
  @media (max-width: 768px) {
    .nav-container {
      padding: 10px 20px;
    }

    .nav-links {
      position: absolute;
      top: 55px;
      right: 0;
      width: 100%;
      background: #0f172a;
      flex-direction: column;
      align-items: center;
      gap: 20px;
      padding: 15px 0;
      display: none;
    }

    .nav-links.active {
      display: flex;
    }

    .hamburger {
      display: block;
    }
  }
`}</style>

      <nav className="nav">
        <div className="nav-container">
          <h2 className="logo">Saumya Maurya</h2>

          <div className={`nav-links ${menuOpen ? "active" : ""}`}>
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </div>

          <div
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;