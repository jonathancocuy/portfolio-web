import React from "react";
import XImg from "../../images/x.webp"
import GithubImg from "../../images/github.webp";
import LinkedInImg from "../../images/linkedin.webp";
import data from "../../translation/translate-es.json";
import ImagePrincipal from "../../images/image-principal.webp"
import "./home-style.scss";

const home = data.home;
const URL = data.urls;

export const Icons = () => {
  return (
    <div className="icons_container">
      <a href={URL.github} className="url_icon" target="_blank" rel="noopener noreferrer">
        <img src={GithubImg} alt="Github Icon" className="icon" />
      </a>
      <a href={URL.linkedin} className="url_icon" target="_blank" rel="noopener noreferrer">
        <img src={LinkedInImg} alt="LinkedIn Icon" className="icon" />
      </a>
      <a href={URL.x} className="url_icon" target="_blank" rel="noopener noreferrer">
        <img src={XImg} alt="X Icon" className="icon" />
      </a>
    </div>
  )
}

export const Home = () => {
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
        <Icons />
      </section>
      
      <aside className="image_container">
        <img className="image_principal" src={ImagePrincipal} alt="principal" />
      </aside>
    </div>
  );
};
