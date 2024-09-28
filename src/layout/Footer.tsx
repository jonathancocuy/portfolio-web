import data from "../translation/translate-es.json";
import "./footer-style.scss";
import { Icons } from "../components/home/home";

export function Footer() {
  const footer = data.footer;

  return (
    <div className="container-footer">
      {footer.map((text, index) => (
        <div key={index}>
          <p>{text.description}</p>
          <p>{text.phone_number}</p>
          <p>{text.email}</p>
        </div>
      ))}
      <Icons />
      <div className="content">
        
      </div>
    </div>
  );
}
