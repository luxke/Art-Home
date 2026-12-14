
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [navSticky, setNavSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setNavSticky(window.scrollY >= 120);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`navbar ${navSticky ? "nav-sticky" : ""}`}>
      <Link to="/" className="brand-logo">
        <svg viewBox="0 0 100 45" aria-hidden="true">
          <path d="M8 20 L50 2 L92 20" />
        </svg>
        <span>ART</span>
        <span>HOME</span>
      </Link>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/#collections">
          Collections <span className="nav-arrow">⌄</span>
        </Link>
        <Link to="/our-story">Our Story</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/#contact">Contact</Link>
      </nav>

      <div className="nav-actions">
        <button aria-label="Search" className="nav-icon">
          &#9906;
        </button>
        <button aria-label="Shopping bag" className="nav-icon bag-icon">
          ♧
        </button>
      </div>
    </header>
  );
}

export default Navbar;
