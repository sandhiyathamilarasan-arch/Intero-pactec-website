
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", link: "/" },
    { name: "About Us", link: "/about" },
    { name: "Products", link: "/products" },
    { name: "Schemes", link: "/schemes" },
    { name: "Customers", link: "/customers" }
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <img
            src="/images/intero-logo.png"
            alt="Intero Pactec"
            className="company-logo"
          />
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <nav className={`nav-menu ${menuOpen ? "active" : ""}`}>
          {navLinks.map((item) => (
            <Link
              key={item.name}
              to={item.link}
              onClick={closeMenu}
              className={`nav-link ${
                location.pathname === item.link ? "active-link" : ""
              }`}
            >
              {item.name}
            </Link>
          ))}

          <Link
            to="/contact"
            className="nav-enquiry-btn"
            onClick={closeMenu}
          >
            Get In Touch <ArrowUpRight size={17} />
          </Link>
        </nav>

      </div>
    </header>
  );
};

export default Navbar;
