import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import data from "../translation/translate-es.json";
import ContactIconWhite from "../images/contact-icon-white.webp"
import ContactIconBlack from "../images/contact-icon-black.webp"
import PortfolioLogo from "../images/portfolio-logo.webp"
import "./navbar-style.scss";

export const Navbar = () => { 
  const header = data.header
  const contact = data.contact_navbar
  const location = useLocation();
  const [active, setActive] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  
  useEffect(() => {
    const activeItem = data.header.find(item => getNavLink(item.content) === location.pathname);
    setActive(activeItem ? activeItem.content : "/");
  }, [location.pathname]);
  
  const itemClick = (item: string) => setActive(item);
  const getNavLink = (content: string) => {
    if (content === "Inicio" || content === "Home") return "/";
    if (content === "Sobre Mí" || content === "About") return "/about";
    if (content === "Contáctame" || content === "Contact") return "/contact";
    if (content === "Proyectos" || content === "Projects") return "/projects";
    if (content === "Experiencia" || content === "Experience")return "/experience";
    return "/notfound";
  };
  
  return (
    <div className="navbar_container">
      <ul className="navbar_list">
        <a href="/" className="logo_container">
          <img src={PortfolioLogo} alt="Portfolio Logo" className="logo" />
        </a>
        {header.map((text, index) => (
          <li className="list" key={index}>
            <Link
              id={text.content === "Contacto" ? "contact" : text.content === "Contact" ? "contact" : ""}
              className={`option ${active === text.content ? "active" : ""}`}
              onClick={() => itemClick(text.content)}
              to={getNavLink(text.content)}
            >
              {text.content.toUpperCase()}
            </Link>
          </li>
        ))}
        {contact.map((text, index) => (
          <li className="contact_list" key={index}>
            <Link
              className={`contact_option ${active === text.content ? "active" : ""}`}
              onClick={() => itemClick(text.content)}
              to={getNavLink(text.content)}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <img
                src={isHovered ? ContactIconWhite : ContactIconBlack}
                alt="Contact Icon"
                className="contact_icon"
              />
              {text.content.toUpperCase()}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
