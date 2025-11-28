import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import DATA from "../translation/translate-es.json";
import PORTFOLIO_LOGO from "../images/portfolio-logo.webp";
import "./navbar-style.scss";

export const Navbar = () => {
  const HEADER = DATA.header;
  const location = useLocation();
  const [active, setActive] = useState("/");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const path = location.pathname;
    const activeItem = HEADER.find(item => {
      const link = getNavLink(item.content);
      return link === path;
    });
    
    if (path === "/") setActive("Inicio");
    else if (activeItem) setActive(activeItem.content);
  }, [location.pathname, HEADER]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  };

  const closeMenu = (itemName: string) => {
    setIsMenuOpen(false);
    document.body.style.overflow = "unset";
    setActive(itemName);
  };

  const getNavLink = (content: string) => {
    const lowerContent = content.toLowerCase();
    if (lowerContent.includes("inicio") || lowerContent.includes("home")) return "/";
    if (lowerContent.includes("sobre") || lowerContent.includes("about")) return "/about";
    if (lowerContent.includes("contact") || lowerContent.includes("contáctame")) return "/contact";
    if (lowerContent.includes("proyectos") || lowerContent.includes("projects")) return "/projects";
    if (lowerContent.includes("experiencia") || lowerContent.includes("experience")) return "/experience";
    return "/";
  };

  return (
    <nav className={`navbar_container ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar_content">
        <Link to="/" className="logo_link" onClick={() => closeMenu("Inicio")}>
          <img src={PORTFOLIO_LOGO} alt="Portfolio Logo" className="logo" />
        </Link>

        <button 
          className={`menu_toggle ${isMenuOpen ? "is-active" : ""}`} 
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        <ul className={`nav_menu ${isMenuOpen ? "active" : ""}`}>
          {HEADER.map((item, index) => (
            <li className="nav_item" key={index}>
              <Link
                to={getNavLink(item.content)}
                className={`nav_link ${active === item.content ? "active" : ""}`}
                onClick={() => closeMenu(item.content)}
              >
                {item.content}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};
