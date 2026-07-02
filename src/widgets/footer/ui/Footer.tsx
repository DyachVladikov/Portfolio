import "./Footer.scss";
import { Github, Send } from "lucide-react";
import { contacts, profile } from "@/shared/config/content";

const year = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <p className="footer__copy">
          © {year} {profile.firstName} {profile.lastName}
        </p>

        <div className="footer__socials">
          <a
            className="footer__social"
            href={contacts.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            className="footer__social"
            href={contacts.telegramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Telegram"
          >
            <Send size={18} />
          </a>
        </div>

        <p className="footer__made">Сделано на React + TypeScript</p>
      </div>
    </footer>
  );
};

export default Footer;
