import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import { Home } from "../components/home/home";
import { About } from "../components/about/about";
import { Projects } from "../components/projects/projects";
import { Experience } from "../components/experience/experience";
import { Contact } from "../components/contact/contact";

import data from "../translation/translate-es.json";
import "./Navbar-style.scss";

export const Navbar = () => {

  const getNavLink = (content: string) => {
    if (content === "Inicio" || content === "Home") return "/";
    if (content === "Sobre Mí" || content === "About") return "/about";
    if (content === "Contacto" || content === "Contact") return "/contact";
    if (content === "Proyectos" || content === "Projects") return "/projects";
    if (content === "Experiencia" || content === "Experience")return "/experience";
    return "/notfound";
  };

  return (
    <Router>
      <div className="navbar_container">
        <ul className="navbar_list">
          {data.header.map((item, index) => (
            <li className="list" key={index}>
              <Link className="navbar_option" to={getNavLink(item.content)}>
                {item.content.toUpperCase()}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
};
