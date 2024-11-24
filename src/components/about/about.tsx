import React, { useState, useEffect } from "react";
import data from "../../translation/translate-es.json";
import "./about-style.scss";

export const About = () => {
  const about = data.about[0];
  const [age, setAge] = useState(0);

  // Función para calcular la edad
  const calculateAge = (birthDate: any) => {
    const today = new Date();
    const birthDateObj = new Date(birthDate);
    let age = today.getFullYear() - birthDateObj.getFullYear();
    const monthDifference = today.getMonth() - birthDateObj.getMonth();
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDateObj.getDate())) {
      age--;
    }
    return age;
  };

  useEffect(() => {
    setAge(calculateAge(about.birthDate));
  }, [about.birthDate]);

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
    const url = '/Jonathan-Cocuy-CVH.pdf';
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Jonathan Cocuy CV';
    link.click();
  };

  return (
    <div className="about_container">
      <img
        className="image_about"
        src="https://media.revistagq.com/photos/5ca5fa83f4648860e1f49d9d/master/w_1600,c_limit/neymar_6785.jpg"
        alt="Jonathan Cocuy"
      />
      <div className="text_container">
        <div className="text">
          <h3 className="title">{about.title}</h3>
          <h5 className="subtitle">{about.subtitle}</h5>
          <p className="paragraph">{lineBreak(about.paragraph)}</p>
          <hr />
          <div className="items_container">
            <p className="item">{textBold(about.item1)}</p>
            <p className="item">{textBold(about.item2)}</p>
            <p className="item">Edad: <span style={{ fontWeight: "600", color: "#C184FC" }}>{age}</span></p>
            <p className="item">{textBold(about.item4)}</p>
          </div>
        </div>
        <div className="button_container">
          <button className="button" onClick={downloadCV}>{about.button}</button>
        </div>
      </div>
    </div>
  );
};