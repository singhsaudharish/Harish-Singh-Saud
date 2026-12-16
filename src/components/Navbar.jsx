
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Sun, Moon, Menu, X } from "lucide-react";

export default function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Skills", path: "/skills" },
    { name: "Education", path: "/education" },
    { name: "Projects", path: "/projects" },
    { name: "Achievements", path: "/achievements" },
    { name: "Certificates", path: "/certificates" },
    { name: "Contact Me", path: "/contact" }
  ];

  return (
    <header className="site-navbar">
      <div className="navbar-content">

        {/* Brand */}
        <div className="navbar-brand">
          <Link to="/" className="navbar-logo">
            Harish<span>.</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="navbar-actions">

          <button
            className="navbar-theme-toggle"
            onClick={toggleTheme}
            type="button"
            aria-label="Toggle theme"
          >
            {theme === "dark"
              ? <Sun size={19} />
              : <Moon size={19} />
            }
          </button>

          <button
            className="navbar-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

        </div>

      </div>
    </header>
  );
}
