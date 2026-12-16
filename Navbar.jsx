
import React from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Customers", path: "/customers" },
    { name: "Enquiry", path: "/enquiry" }
  ];

  return (
    <header className="navbar">

      {/* LEFT SIDE INTENTIONALLY BLANK */}
      <div className="navbar-space"></div>

      <button
        className="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <nav className={`nav-links ${menuOpen ? "open" : ""}`}>

        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/"}
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </NavLink>
        ))}

        <NavLink
          to="/enquiry"
          className="nav-enquiry"
          onClick={() => setMenuOpen(false)}
        >
          Get In Touch <ArrowUpRight size={16} />
        </NavLink>

      </nav>

    </header>
  );
}

export default Navbar;
