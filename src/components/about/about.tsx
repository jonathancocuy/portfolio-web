import React from "react";
import data from "../../translation/translate-es.json";
import "./about-style.scss";

export const About = () => {
  const about = data.about;

  function lineBreak(text: string) {
    const parts = text.split("<br>");
    const formattedParts = parts.map((part: string, index: number) => (
      <React.Fragment key={index}>
        {part}
        <br />
      </React.Fragment>
    ));
    return formattedParts;
  }

  function textBold(text: string) {
    const part = text.split("<b>");
    const partStrong = part.map((part: string, index: number) => {
      if (index !== 0) {
        const textoSinB = part.split("</b>")[0];
        return (
          <React.Fragment key={index}>
            <span style={{ fontWeight: "600", color: "#C184FC" }}>
              {textoSinB}
            </span>
            {part.slice(textoSinB.length + 4)}
          </React.Fragment>
        );
      }
      return part;
    });
    return partStrong;
  }

  const downloadCV = () => {
    const url = '/Jonathan-Cocuy-CVH.pdf'
    const link = document.createElement('a');
    link.href = url
    link.download = 'Jonathan Cocuy CV'
    link.click()
  }

  return (
    <div className="about_container">
      <img
        className="image_about"
        src="https://media.revistagq.com/photos/5ca5fa83f4648860e1f49d9d/master/w_1600,c_limit/neymar_6785.jpg"
        alt="Jonathan Cocuy"
      />
      {about.map((text, id) => (
        <div key={id} className="text_container">
          <div className="text">
            <h3 className="title">{text.title}</h3>
            <h5 className="subtitle">{text.subtitle}</h5>
            <p className="paragraph">{lineBreak(text.paragraph)}</p>
            <hr />
            <div className="items_container">
              <p className="item">{textBold(text.item1)}</p>
              <p className="item">{textBold(text.item2)}</p>
              <p className="item">{textBold(text.item3)}</p>
              <p className="item">{textBold(text.item4)}</p>
            </div>
          </div>
          <div className="button_container">
            <button className="button" onClick={downloadCV}>{text.button}</button>
          </div>
        </div>
      ))}
    </div>
  );
};
