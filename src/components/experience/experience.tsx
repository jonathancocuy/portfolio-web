import React from "react";
import data from "../../translation/translate-es.json";
import { imageMap } from "../image";
import "./experience-style.scss";

import Kuepa from "../../images/kuepa.webp"
import DapMarket from "../../images/dapmarket.webp"
import Valemas from "../../images/valemas.webp"

export const Experience = () => {
  const experience = data.experience.jobs;

  function formatText(text: string) {
    const parts = text.split("<br>");
    const formattedParts = parts.map((part: string, index: number) => {
      if (!part.includes("<b>")) {
        return (
          <React.Fragment key={index}>
            {part}
            <br />
          </React.Fragment>
        );
      } else {
        const boldIndex = part.indexOf("<b>");
        const textBeforeBold = part.slice(0, boldIndex);
        const boldText = part.slice(boldIndex + 3, part.indexOf("</b>"));
        const textAfterBold = part.slice(part.indexOf("</b>") + 4);
        return (
          <React.Fragment key={index}>
            {textBeforeBold}
            <span style={{ fontWeight: "600", color: "#C184FC" }}>{boldText}</span>
            {textAfterBold}
            <br />
          </React.Fragment>
        );
      }
    });

    return formattedParts;
  }

  const imgJobs = (id: number) => {
    switch (id) {
      case 0: return Kuepa;
      case 1: return DapMarket;
      case 2: return Valemas;
      default: return undefined;
    }
  };

  const urlJob = (id: number) => {
    return experience[id]?.urlJob || "#";
  };
  
  return (
    <div className="experience_container">
      <div className="knowledge_container">
        <h2 className="knowledge_title">{data.experience.title1}</h2>
        <div className="knowledge_items_container">
          {imageMap.map((item, index) => (
            <div key={index} className="items_container">
              <img src={item.image}  alt={item.text} className="image_logo" style={{ borderRadius: item.borderRadius }} />
              <p className="item_text">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
  
      <div className="job_experience_container">
        <h2 className="experience_title">{data.experience.title2}</h2>
        {experience.map((text, id) => (
          <div key={id} className="jobs_container">
            <div className="title_container">
            <a className="url_title" href={urlJob(id)} target="_blank" rel="noopener noreferrer">
              <h3 className="job_title">{text.titleJob}</h3>  
            </a>
              <p className="job_date">{text.dateJob}</p>
              <a className="url_image_job" href={urlJob(id)} target="_blank" rel="noopener noreferrer">
                <img className="image_job" src={imgJobs(id)} alt={text.titleJob} />
              </a>
            </div>
            <div className="description_container">
              <a className="url_image_job" href={urlJob(id)} target="_blank" rel="noopener noreferrer">
                <img className="image_job" src={imgJobs(id)} alt={text.titleJob} />
              </a>
              <p className="description">{formatText(text.textJob)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
