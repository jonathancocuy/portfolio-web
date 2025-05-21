import React, { useRef, useState } from "react";
import "./contact-style.scss";
import emailjs from "@emailjs/browser";
import DATA from "../../translation/translate-es.json";
import CONTACT_SECTION from "../../images/contact-section.webp";
import Swal from 'sweetalert2'

export const Contact = () => {
  const CONTACT = DATA.contact;
  const FORM_DATA = CONTACT.gmail;
  const FORM_INFO = CONTACT.info;

  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [number, setNumber] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  function lineBreak(text: string) {
    const parts = text.split("<br>");
    const formattedParts = parts.map((part: string, index: number) => (
      <div key={index}>
        {part}
        <br />
      </div>
    ));
    return formattedParts;
  }

  function spanStyle(text: string) {
    const part = text.split("<span>");
    const style = {
      padding: "6px",
      fontSize: "25px",
      marginRight: "16px",
      borderRadius: "100%",
      border: "2px solid #C184FC",
    };
    const partSpan = part.map((part: string, id: number) => {
      if (id !== 0) {
        const txt = part.split("</span>")[0];
        return (
          <div key={id}>
            <span style={style}>{txt}</span>
            {part.slice(txt.length + 7)}
          </div>
        );
      }

      return part;
    });

    return partSpan;
  }

  const FORM = useRef<HTMLFormElement>(null);
  const SERVICE_ID = "service_jmrx9rp";
  const TEMPLATE_ID = "template_rx05zaa";
  const PUBLIC_KEY = "vGInZFuKaMkMkBIGr";

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!FORM.current) return;
    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, FORM.current, {
        publicKey: PUBLIC_KEY,
      })
      .then(
        () => {
          Swal.fire({
            title: "Mensaje enviado",
            text: "Me contactaré lo más pronto posible",
            showConfirmButton: false,
            timer: 1250,
            icon: "success"
          });
          setName("");
          setEmail("")
          setNumber("")
          setMessage("")
        },
        (error) => {
          console.log("FAILED", error.text);
        }
      );
  };

  return (
    <div className="contact_container">
      <h1 className="contact_title">{CONTACT.title}</h1>
      <h3 className="contact_description">{lineBreak(CONTACT.description)}</h3>
      <div className="contact_section">
        <div className="contact_info">
          <img
            className="image_info"
            src={CONTACT_SECTION}
            alt={CONTACT.title_info}
          />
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
          <form ref={FORM} key={id} className="contact_form" onSubmit={sendEmail} >
            <input
              id="name"
              type="text"
              name="user_name"
              className="input_form"
              value={name}
              placeholder={text.name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              id="email"
              type="email"
              name="user_email"
              className="input_form"
              value={email}
              placeholder={text.email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              id="number"
              type="number"
              name="user_number"
              className="input_form"
              value={number}
              placeholder={text.number}
              onChange={(e) => setNumber((e.target.value))}
              required
            />
            <textarea
              id="message"
              name="user_message"
              className="input_form"
              value={message}
              placeholder={text.message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
            <button className="button" type="submit">{ CONTACT.send }</button>
          </form>
        ))}
      </div>
    </div>
  );
};
