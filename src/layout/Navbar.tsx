import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import data from "../translation/translate-es.json";
import "./navbar-style.scss";

export const Navbar = () => { 
  const header = data.header
  const location = useLocation();
  const [active, setActive] = useState("");
  
  useEffect(() => {
    const activeItem = data.header.find(item => getNavLink(item.content) === location.pathname);
    setActive(activeItem ? activeItem.content : "/");
  }, [location.pathname]);
  
  const itemClick = (item: string) => setActive(item);
  const getNavLink = (content: string) => {
    if (content === "Inicio" || content === "Home") return "/";
    if (content === "Sobre Mí" || content === "About") return "/about";
    if (content === "Contacto" || content === "Contact") return "/contact";
    if (content === "Proyectos" || content === "Projects") return "/projects";
    if (content === "Experiencia" || content === "Experience")return "/experience";
    return "/notfound";
  };
  
  return (
    <div className="navbar_container">
      <ul className="navbar_list">
        {header.map((text, index) => (
          <li className="list" key={index}>
            <Link
              className={`navbar_option ${active === text.content ? "active" : ""}`}
              to={getNavLink(text.content)}
              onClick={() => itemClick(text.content)}
            >
              {text.content.toUpperCase()}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
