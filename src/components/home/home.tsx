import data from "../../translation/translate-es.json";
import GithubImg from "../../images/github.png";
import LinkedInImg from "../../images/linkedin.png";
import "./home-style.scss";

export const Home = () => {
  const home = data.home;
  const githubURL = "https://github.com/jonathanCocuy";
  const linkedInURL = "https://www.linkedin.com/in/jonathan-cocuy-bbb952212/";
  return (
    <div className="container_home">
      <section className="text">
        {home.map((text, index) => (
          <div className="">
            <p key={index}>{text.title}</p>
            <span key={index}>{text.subtitle}</span>
            <p key={index}>{}</p>
            <div>
              <a href={githubURL}>
                <img src={GithubImg} alt="Github Icon" className="" width={30}/>
              </a>
              <a href={linkedInURL}>
                <img src={LinkedInImg} alt="LinkedIn Icon" className="" width={30}/>
              </a>
            </div>
          </div>
        ))}
      </section>
      <aside className="three">
        <h1>This is the THREE container</h1>
      </aside>
    </div>
  );
};
