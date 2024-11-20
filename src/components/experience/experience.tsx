import React from "react";
import "./experience-style.scss";
import data from "../../translation/translate-es.json";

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

  return (
    <div className="experience_container">
      <h1>{data.experience.title}</h1>
      {experience.map((text, id) => (
        <div key={id} className="jobs_container">
          <div className="title_container">
            <h3 className="job_title">{text.titleJob}</h3>
            <p className="job_date">{text.dateJob}</p>
          </div>
          <p className="description">{formatText(text.textJob)}</p>
        </div>
      ))}
    </div>
  );
};
