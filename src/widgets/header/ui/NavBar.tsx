import "./NavBar.scss";
import cn from "classnames";
import { nav } from "@/shared/config/content";
import { useActiveSection } from "@/shared/lib/hooks/useActiveSection";

type NavBarProps = {
  className?: string;
  onNavigate?: () => void;
};

const ids = nav.map((item) => item.href.replace("#", ""));

const NavBar = ({ className, onNavigate }: NavBarProps) => {
  const active = useActiveSection(ids);

  return (
    <nav className={cn("nav-bar", className)}>
      <ul className="nav-bar__list">
        {nav.map((item) => (
          <li key={item.href} className="nav-bar__item">
            <a
              href={item.href}
              onClick={onNavigate}
              className={cn("nav-bar__link", {
                "nav-bar__link--active": active === item.href.replace("#", ""),
              })}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default NavBar;
