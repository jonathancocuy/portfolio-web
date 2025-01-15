import React from "react";
import "./contact-style.scss";
/* import sweetAlert from "sweetalert"; */
import data from "../../translation/translate-es.json";
import ContactSection from "../../images/contact-section.webp"

export const Contact = () => {
  const contact = data.contact;
  const formData = contact.gmail;
  const formInfo = contact.info;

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
      fontSize: "25px",
      border: "2px solid #C184FC",
      borderRadius: "100%",
      padding: "6px",
      marginRight: "16px" 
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
      <h1 className="contact_title">{contact.title}</h1>
      <h3 className="contact_description">{lineBreak(contact.description)}</h3>
      <div className="contact_section">
        <div className="contact_info">
          <img className="image_info" src={ContactSection} alt={contact.title_info} />
          <h3 className="contact_title_info">{contact.title_info}</h3> 
          <div className="contact_form_info">
            <hr /> 
            {formInfo.map((info, id) => (
              <ul className="list_container" key={id}>
                <li className="list">{spanStyle(info.data)}</li>
              </ul>
            ))}
          </div>
        </div>
        {formData.map((text, id) => (
          <form key={id} className="contact_form">
            <input className="input_form" id="name" type="text" placeholder={text.name} required />
            <input className="input_form" id="email" type="email" placeholder={text.email} required />
            <input className="input_form" id="number" type="number" placeholder={text.number} required />
            <textarea className="input_form" id="message" placeholder={text.message} required />
            <button className="button">{contact.send}</button>
          </form>
        ))}
      </div>
    </div>
  );
};
