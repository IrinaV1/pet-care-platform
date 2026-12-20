import type { AnchorHTMLAttributes } from "react";
import css from "./LinkButton.module.css";

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "secondary";
}

export default function LinkButton({
  children,
  variant = "primary",
  className = "",
  ...props
}: LinkButtonProps) {
  return (
    <a className={`${css.linkButton} ${css[variant]} ${className}`} {...props}>
      {children}
    </a>
  );
}
