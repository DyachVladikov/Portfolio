import "./Header.scss";
import cn from "classnames";
import { useState } from "react";
import { Github, Send, Menu, X } from "lucide-react";
import { contacts } from "@/shared/config/content";
import Button from "@/shared/ui/Button";
import NavBar from "./NavBar";

const Header = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className={cn("header", { "header--open": open })}>
      <div className="header__inner container">
        <a className="header__logo" href="#hero" onClick={close} aria-label="Vladislav Dyachkov">
          DV
        </a>

        <button
          type="button"
          className="header__burger"
          aria-label="Меню"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className="header__menu">
          <NavBar className="header__nav" onNavigate={close} />

          <div className="header__actions">
            <a
              className="header__social"
              href={contacts.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              className="header__social"
              href={contacts.telegramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
            >
              <Send size={18} />
            </a>
            <Button href="#contact" variant="primary" className="header__cta" onClick={close}>
              Связаться
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
