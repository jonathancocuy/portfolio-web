import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import DATA from "../translation/translate-es.json";
import PORTFOLIO_LOGO from "../images/portfolio-logo.webp"
import "./navbar-style.scss";

export const Navbar = () => { 
  const HEADER = DATA.header;
  const HEADER_TITLE = DATA.header_title;
  const location = useLocation();
  const [ active, setActive ] = useState("");
  const [ isMenuOpen, setIsMenuOpen ] = useState(false);
  
  useEffect(() => {
    const activeItem = DATA.header.find(item => getNavLink(item.content) === location.pathname);
    setActive(activeItem ? activeItem.content : "/");
  }, [location.pathname]);

  const sideBar = () => {
    const nav: any = document.querySelector(".navbar_list");
    nav.classList.toggle("open");
    setIsMenuOpen(!isMenuOpen);
  };

  const closeAutoSB = () => {
    const nav: any = document.querySelector(".navbar_list");
    nav.classList.remove("open");
    setIsMenuOpen(false);
  };

  const itemClick = (item: string) => {
    closeAutoSB();
    setActive(item)
  };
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
      <div className={isMenuOpen ? "menu_toggle_close" : "menu_toggle_open"} onClick={sideBar}>
        <span className="toggle">
          { isMenuOpen ? "✖" : "☰" }
        </span>
      </div>
      <ul className="navbar_list">
        <a href="/" className="logo_container">
          <img src={PORTFOLIO_LOGO} alt="Portfolio Logo" className="logo" />
        </a>
        <div className="container_title"> 
          <p className="navbar_list_title">{HEADER_TITLE}</p>
        </div>
        {HEADER.map((text, index) => (
          <li className={`list ${isMenuOpen ? "open" : ""}`} key={index}>
            <Link
              id={text.content === "Contacto" ? "contact" : text.content === "Contact" ? "contact" : ""}
              className={`option ${active === text.content ? "active" : ""}`}
              onClick={() => itemClick(text.content)}
              to={getNavLink(text.content)}
            >
              {text.content}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
