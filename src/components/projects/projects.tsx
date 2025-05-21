import "./projects-style.scss";
import DND_GAME from "../../images/drag-and-drop-game.webp"
import GAME_EDU from "../../images/gameEdutech.jpg"
import PREVIEW from "../../images/preview.webp"
import DATA from "../../translation/translate-es.json";
import GH_BOX_ICON from "../../images/github-boxicon.webp"

export const Projects = () => {
  const DEVS = DATA.projects.devs;
  const GAMES = DATA.projects.games;
  const TITLES = DATA.projects.titles;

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
      <h1 className="title">{DATA.projects.title}</h1>
      <p className="description">{DATA.projects.description}</p>
      <div className="games_section">
        <h2 className="games_title">{TITLES.games}</h2>
        <div className="projects_grid">
          {GAMES.map((text) => (
            <div className="projects">
              <img className="project_image" src={DND_GAME} alt={text.title} />
              <h2 className="project_title">{text.title}</h2>
              <p className="project_description">{text.description}</p>
              <button className="link" onClick={() => linkGitHub(text.link)}>
                <img className="link_image" src={GH_BOX_ICON} alt={text.title_link}/>
                {text.title_link}
              </button>
              <button className="link" onClick={() => linkGitHub(text.link_preview)}>
                <img className="preview_image" src={PREVIEW} alt={text.preview}/>
                {text.preview }
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="other_projects">
        <h2 className="other_projects_title">{TITLES.devs}</h2>
        <div className="projects_grid">
          {DEVS.map((text) => (
            <div className="projects">
              <img className="project_image" src={GAME_EDU} alt={text.title} />
              <h2 className="project_title">{text.title}</h2>
              <p className="project_description">{text.description}</p>
              <button className="link" onClick={() => linkGitHub(text.link)}>
                <img className="link_image" src={GH_BOX_ICON} alt={text.title_link}/>
                {text.title_link}
              </button>
              <button className="link" onClick={() => linkGitHub(text.link_preview)}>
                <img className="preview_image" src={PREVIEW} alt={text.preview}/>
                {text.preview }
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
