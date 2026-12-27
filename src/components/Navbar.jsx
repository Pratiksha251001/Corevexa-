import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const dropdownMenus = [
  {
    id: "security-assessment",
    label: "Security Assessment",
    items: [
      { label: "Overview", to: "/security-assessment" },
      { label: "Web Security", to: "/security-assessment/web-security" },
      {
        label: "Network Security",
        to: "/security-assessment/network-security",
      },
      {
        label: "Infrastructure Assessment",
        to: "/security-assessment/infrastructure",
      },
      { label: "Mobile Security", to: "/security-assessment/mobile-security" },
      { label: "Cloud Security", to: "/security-assessment/cloud-security" },
      { label: "VAPT", to: "/security-assessment/vapt" },
    ],
  },
  {
    id: "services",
    label: "Services",
    items: [
      { label: "All Services", to: "/services" },
      { label: "Software Development", to: "/services/software-development" },
      { label: "Web Development", to: "/services/web-development" },
      { label: "Cybersecurity", to: "/services/cybersecurity" },
      { label: "IT Infrastructure", to: "/services/it-infrastructure" },
      { label: "Research & Innovation", to: "/services/research-innovation" },
    ],
  },
  {
    id: "research-intelligence",
    label: "Research & Intelligence",
    items: [
      { label: "Research Overview", to: "/research" },
      {
        label: "Digital Forensics & Investigation Technology",
        to: "/research/digital-investigation",
      },
    ],
  },
  {
    id: "dravox",
    label: "DRAVOX",
    items: [
      { label: "Overview", to: "/dravox" },
      { label: "Cyber Intelligence Unit", to: "/dravox/cyber-intelligence" },
      {
        label: "Digital Investigation Systems",
        to: "/dravox/investigation-systems",
      },
      { label: "Security Operations", to: "/dravox/security-operations" },
      { label: "Special Operations Research", to: "/dravox/special-research" },
    ],
  },
  {
    id: "work-with-us",
    label: "Work With Us",
    items: [
      { label: "Portfolio", to: "/portfolio" },
      { label: "Partnerships", to: "/partnerships" },
      { label: "Careers", to: "/careers" },
    ],
  },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState("");

  const { pathname } = useLocation();

  // Close mobile menu and dropdown
  function closeMenu() {
    setMenuOpen(false);
    setActiveDropdown("");
  }

  // Open or close dropdown
  function toggleDropdown(id) {
    if (activeDropdown === id) {
      setActiveDropdown("");
    } else {
      setActiveDropdown(id);
    }
  }

  // Check current page or dropdown
  function isActiveMenu(menu) {
    for (let item of menu.items) {
      if (pathname === item.to) {
        return true;
      }
    }

    return false;
  }

  return (
    <nav className="navbar" aria-label="Main navigation">
      {/* Mobile Menu Button */}
      <button
        className="menu-toggle"
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Navigation Links */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/about" onClick={closeMenu}>
            About Us
          </NavLink>
        </li>

        {/* Dropdown Menus */}
        {dropdownMenus.map((menu) => (
          <li
            className="dropdown"
            key={menu.id}
            onMouseEnter={() => setActiveDropdown(menu.id)}
            onMouseLeave={() => setActiveDropdown("")}
          >
            <button
              className={`dropdown-toggle ${isActiveMenu(menu) ? "active" : ""}`}
              type="button"
              onClick={() => toggleDropdown(menu.id)}
              aria-expanded={activeDropdown === menu.id}
              aria-controls={`dropdown-${menu.id}`}
            >
              {menu.label}
              <span className="dropdown-arrow" aria-hidden="true" />
            </button>

            {/* Show dropdown only when selected */}
            {activeDropdown === menu.id && (
              <ul className="dropdown-menu" id={`dropdown-${menu.id}`}>
                {menu.items.map((item) => (
                  <li key={item.to}>
                    <NavLink to={item.to} end onClick={closeMenu}>
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
