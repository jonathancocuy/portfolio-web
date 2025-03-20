import React from "react";
import "./contact-style.scss";
import DATA from "../../translation/translate-es.json";
import CONTACT_SECTION from "../../images/contact-section.webp"

export const Contact = () => {
  const CONTACT = DATA.contact;
  const FORM_DATA = CONTACT.gmail;
  const FORM_INFO = CONTACT.info;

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

  function spanStyle(text: string) {
    const part = text.split("<span>");
    const style = {
      padding: "6px",
      fontSize: "25px",
      marginRight: "16px" ,
      borderRadius: "100%",
      border: "2px solid #C184FC"
    }
    const partSpan = part.map((part: string, id: number) => {
      if (id !== 0) {
        const txt = part.split("</span>")[0];
        return (
          <React.Fragment key={id}>
            <span style={style}>{txt}</span>
            {part.slice(txt.length + 7)}
          </React.Fragment>
        );
      }

      return part;
    });

    return partSpan;
  }

  return (
    <div className="contact_container">
      <h1 className="contact_title">{CONTACT.title}</h1>
      <h3 className="contact_description">{lineBreak(CONTACT.description)}</h3>
      <div className="contact_section">
        <div className="contact_info">
          <img className="image_info" src={CONTACT_SECTION} alt={CONTACT.title_info} />
          <h3 className="contact_title_info">{CONTACT.title_info}</h3> 
          <div className="contact_form_info">
            <hr /> 
            {FORM_INFO.map((info, id) => (
              <ul className="list_container" key={id}>
                <li className="list">{spanStyle(info.data)}</li>
              </ul>
            ))}
          </div>
        </div>
        {FORM_DATA.map((text, id) => (
          <form key={id} className="contact_form">
            <input className="input_form" id="name" type="text" placeholder={text.name} required />
            <input className="input_form" id="email" type="email" placeholder={text.email} required />
            <input className="input_form" id="number" type="number" placeholder={text.number} required />
            <textarea className="input_form" id="message" placeholder={text.message} required />
            <button className="button">{ CONTACT.send }</button>
          </form>
        ))}
      </div>
    </div>
  );
};
