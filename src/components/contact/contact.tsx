import React from "react";
import "./contact-style.scss";
/* import sweetAlert from "sweetalert"; */
import data from "../../translation/translate-es.json";
import ContactSection from "../../images/contact-section.webp"

export const Contact = () => {
  const contact = data.contact;
  const formData = contact.gmail;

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

  return (
    <div className="contact_container">
      <h1 className="contact_title">{contact.title}</h1>
      <div className="contact_section">
        <div className="contact_info">
          <h3 className="contact_description">{lineBreak(contact.description)}</h3>
          <img src={ContactSection} alt="" width={300}/>
          <ul>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
          </ul>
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
