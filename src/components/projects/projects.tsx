import "./projects-style.scss";
import data from "../../translation/translate-es.json";
import GHBoxIcon from "../../images/github-boxicon.webp"

export const Projects = () => {
  const devs = data.projects.devs;
  const games = data.projects.games;
  const titles = data.projects.titles;
  const linkGitHub = (url:string) => {
    if (url) {
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.click();
    }
  };
  
  return (
    <div className="projects_container">
      <h1 className="title">{data.projects.title}</h1>
      <p className="description">{data.projects.description}</p>
      <div className="games_section">
        <h2 className="games_title">{titles.games}</h2>
        <div className="projects_grid">
          {games.map((text) => (
            <div className="projects">
              <img className="project_image" src="https://universidadeuropea.com/resources/media/images/juego-educacion-infantil-1200x630.original.jpg" alt={text.title} />
              <h2 className="project_title">{text.title}</h2>
              <p className="project_description">{text.description}</p>
              <button className="link" onClick={() => linkGitHub(text.link)}>
                <img className="link_image" src={GHBoxIcon} alt={text.title_link}/>
                {text.title_link}
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="other_projects">
        <h2 className="other_projects_title">{titles.devs}</h2>
        <div className="projects_grid">
          {devs.map((text) => (
            <div className="projects">
              <img className="project_image" src="https://universidadeuropea.com/resources/media/images/juego-educacion-infantil-1200x630.original.jpg" alt={text.title} />
              <h2 className="project_title">{text.title}</h2>
              <p className="project_description">{text.description}</p>
              <button className="link" onClick={() => linkGitHub(text.link)}>
                <img className="link_image" src={GHBoxIcon} alt={text.title_link}/>
                {text.title_link}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
