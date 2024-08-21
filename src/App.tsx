import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Home } from "./components/home/home";
import { About } from "./components/about/about";
import { Projects } from "./components/projects/projects";
import { Experience } from "./components/experience/experience";
import { Contact } from "./components/contact/contact";
import { Navbar } from "./layout/Navbar";
import { NotFound } from "./components/notfound/notfound";

function App () {
  const { t } = useTranslation() 

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default App;