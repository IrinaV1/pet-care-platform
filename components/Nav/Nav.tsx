import AuthLink from "../AuthLink/AuthLink";
import css from "./Nav.module.css";

type NavProps = {
  variant?: "default" | "home" | "aside";
};

export default function Nav({ variant = "default" }: NavProps) {
  return (
    <nav className={`${css.nav} ${css[variant]}`}>
      <AuthLink
        href="/news"
        variant={variant === "default" ? "outline" : "whiteOutline"}
      >
        News
      </AuthLink>
      <AuthLink
        href="/notices"
        variant={variant === "default" ? "outline" : "whiteOutline"}
      >
        Find pet
      </AuthLink>
      <AuthLink
        href="/friends"
        variant={variant === "default" ? "outline" : "whiteOutline"}
      >
        Our friends
      </AuthLink>
    </nav>
  );
}
