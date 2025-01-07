import "./projects-style.scss";
import data from "../../translation/translate-es.json";

export const Projects = () => {
  const project = data.projects.project;
  const linkGitHub = (url:string) => {
    if (url) {
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      console.error('URL no válida.');
    }
  };
  
  return (
    <div className="projects_container">
      <h1 className="title">{data.projects.title}</h1>
      <p className="description">{data.projects.description}</p>
      <div className="projects_grid">
        {project.map((text) => (
          <div className="projects">
            <img
              className="project_image"
              src="https://universidadeuropea.com/resources/media/images/juego-educacion-infantil-1200x630.original.jpg"
              alt={text.title}
            />
            <h2 className="project_title">{text.title}</h2>
            <p className="project_description">{text.description}</p>
            <button
              className="link"
              onClick={() => linkGitHub(text.link)}
            >
              {text.title_link}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
