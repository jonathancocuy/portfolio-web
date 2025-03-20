import "./footer-style.scss";
import { Icons } from "../components/home/home";

import DATA from "../translation/translate-es.json";
import PHONE_ICON from "../images/phone.webp";
import EMAIL_ICON from "../images/email.webp";
import LOCATION_ICON from "../images/location.webp";
import PORFOLIO_ICON from "../images/portfolio-logo.webp";

export function Footer() {
  const FOOTER = DATA.footer;

  return (
    <div className="container_footer">
      {FOOTER.map((text, index) => (
        <div key={index} className="footer_content">
          <div className="phrase">
            <img src={PORFOLIO_ICON} alt="Portfolio Logo" className="logo" />
            <p className="text">{text.phrase}</p>
          </div>
          <div className="contact">
            <h3 className="title">{text.contact.title}</h3>
            <div className="contact_text">
              <p className="text">
                <img src={PHONE_ICON} alt="Phone Icon" className="icon" />
                {text.contact.phone_number}
              </p>
              <p className="text">
                <img src={EMAIL_ICON} alt="Email Icon" className="icon" />
                {text.contact.email}
              </p>
              <p className="text">
                <img src={LOCATION_ICON} alt="Location Icon" className="icon" />
                {text.contact.location}
              </p>
            </div>
          </div>
          <div className="follow">
            <h3 className="title">{text.follow}</h3>
            <Icons />
          </div>
        </div>
      ))}
      <div className="copyright">
        <p className="text">
          &copy;{new Date().getFullYear()} &nbsp; {FOOTER[0].description}
        </p>
      </div>
    </div>
  );
}
