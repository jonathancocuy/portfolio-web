import React from "react";
import X_IMG from "../../images/x.webp"
import GITHUB_IMG from "../../images/github.webp";
import LINKEDIN_IMG from "../../images/linkedin.webp";
import DATA from "../../translation/translate-es.json";
import IMAGE_PRINCIPAL from "../../images/image-principal.webp"
import "./home-style.scss";

const HOME = DATA.home;
const URL = DATA.urls;

export const Icons = () => {
  return (
    <div className="icons_container">
      <a href={URL.github} className="url_icon" target="_blank" rel="noopener noreferrer">
        <img src={GITHUB_IMG} alt="Github Icon" className="icon" />
      </a>
      <a href={URL.linkedin} className="url_icon" target="_blank" rel="noopener noreferrer">
        <img src={LINKEDIN_IMG} alt="LinkedIn Icon" className="icon" />
      </a>
      <a href={URL.x} className="url_icon" target="_blank" rel="noopener noreferrer">
        <img src={X_IMG} alt="X Icon" className="icon" />
      </a>
    </div>
  )
}

export const Home = () => {
  return (
    <div className="home_container">
      <section className="content_section">
        <div className="texts_container">
          {HOME.map((text, index) => (
            <React.Fragment key={index}>
              <p className="title">{text.title}</p>
              <span className="subtitle">{text.subtitle}</span>
              <p className="paragraph">{text.paragraph}</p>
            </React.Fragment>
          ))}
        </div>
        <Icons />
      </section>
      <aside className="image_container">
        <img className="image_principal" src={IMAGE_PRINCIPAL} alt="principal" />
      </aside>
    </div>
  );
};
