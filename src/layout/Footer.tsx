import data from "../translation/translate-es.json";
import "./footer-style.scss";
import { Icons } from "../components/home/home";
import PhoneIcon from "../images/phone.webp";
import EmailIcon from "../images/email.webp";
import LocationIcon from "../images/location.webp";
import PortfolioLogo from "../images/portfolio-logo.webp";

export function Footer() {
  const footer = data.footer;

  return (
    <div className="container_footer">
      {footer.map((text, index) => (
        <div key={index} className="footer_content">
          <div className="phrase">
            <img src={PortfolioLogo} alt="Portfolio Logo" className="logo" />
            <p className="text">{text.phrase}</p>
          </div>
          <div className="contact">
            <h3 className="title">{text.contact.title}</h3>
            <div className="contact_text">
              <p className="text">
                <img src={PhoneIcon} alt="Phone Icon" className="icon" />
                {text.contact.phone_number}
              </p>
              <p className="text">
                <img src={EmailIcon} alt="Email Icon" className="icon" />
                {text.contact.email}
              </p>
              <p className="text">
                <img src={LocationIcon} alt="Location Icon" className="icon" />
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
          &copy; {new Date().getFullYear()} &nbsp; {footer[0].description}
        </p>
      </div>
    </div>
  );
}
