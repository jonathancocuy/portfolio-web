import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import data from "../translation/translate-es.json";
import "./Navbar-style.scss";

export const Navbar = () => { 
  const location = useLocation();
  const [active, setActive] = useState("");
  
  useEffect(() => {
    const activeItem = data.header.find(item => getNavLink(item.content) === location.pathname);
    setActive(activeItem ? activeItem.content : "/");
  }, [location.pathname]);
  
  const text = data.header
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
        {text.map((item, index) => (
          <li className="list" key={index}>
            <Link
              className={`navbar_option ${active === item.content ? "active" : ""}`}
              to={getNavLink(item.content)}
              onClick={() => itemClick(item.content)}
            >
              {item.content.toUpperCase()}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
