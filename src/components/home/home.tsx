import React from "react";
import GithubImg from "../../images/github.png";
import LinkedInImg from "../../images/linkedin.png";
import data from "../../translation/translate-es.json";
import "./home-style.scss";

export const Home = () => {
  const home = data.home;
  const URL = data.urls
  return (
    <div className="home_container">
      <section className="content_section">
        <div className="texts_container">
          {home.map((text, index) => (
            <React.Fragment key={index}>
              <p className="title">{text.title}</p>
              <span className="subtitle">{text.subtitle}</span>
              <p className="paragraph">{text.paragraph}</p>
            </React.Fragment>
          ))}
        </div>
        <div className="icons_container">
          <a href={URL.github} className="url_icon" target="_blank" rel="noopener noreferrer">
            <img src={GithubImg} alt="Github Icon" className="icon" width={30}/>
          </a>
          <a href={URL.linkedin} className="url_icon" target="_blank" rel="noopener noreferrer">
            <img src={LinkedInImg} alt="LinkedIn Icon" className="ucon" width={30}/>
          </a>
        </div>
      </section>
      <aside className="three">
        <h1>This is the THREE container</h1>
      </aside>
    </div>
  );
};
