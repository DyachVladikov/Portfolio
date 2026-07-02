import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import cn from "classnames";
import "./Button.scss";

type Variant = "primary" | "ghost";

type ButtonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
} & (
  | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
  | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
);

const Button = ({ variant, className, children, ...rest }: ButtonProps) => {
  const cls = cn("button", variant && `button--${variant}`, className);

  if (typeof rest.href === "string") {
    return (
      <a className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
};

export default Button;
