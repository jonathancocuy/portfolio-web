import { BrowserRouter as Router, Route, Routes, NavLink } from "react-router-dom"
import { Home } from "../components/home/home";
import { About } from "../components/about/about";
import { Projects } from "../components/projects/projects";
import { Experience } from "../components/experience/experience";
import { Contact } from "../components/contact/contact";

import data from "../translation/translate-es.json"
import "./navbar-style.scss"

export const Navbar = () => {

    const getNavLink = (content: string) => {
        switch (content) {
            case "Inicio":
            case "Home":
                return "/";
            case "Sobre Mí":
            case "About":
                return "/about";
            case "Proyectos":
            case "Projects":
                return "/projects";
            case "Experiencia":
            case "Experience":
                return "/experience";
            case "Contacto":
            case "Contact":
                return "/contact";
            default:
                return "/notfound";
        }
    };

    return (
      <Router>
        <ul>
          {data.header.map((item, index) => (
            <li key={index}>
              <NavLink to={getNavLink(item.content)}>{item.content}</NavLink>
            </li>
          ))}
        </ul>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Router>
    );
}