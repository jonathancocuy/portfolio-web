import data from "../translation/translate-es.json";
import "./footer-style.scss";

export function Footer() {
  const footer = data.footer;

  return (
    <div className="container-footer">
      {footer.map((text, index) => (
        <p key={index}>{text.title}</p>
      ))}
    </div>
  );
}
