import css from "./Logo.module.css";
import Link from "next/link";

type LogoProps = {
  variant?: "default" | "hero" | "home";
};

export default function Logo({ variant = "default" }: LogoProps) {
  return (
    <Link
      href="/home"
      className={`${css.logo} ${css[variant]}`}
      aria-label="Petlove — home"
    >
      petl
      <svg className={css.heart} aria-hidden="true">
        <use href="/icons.svg#icon-heart" />
      </svg>
      ve
    </Link>
  );
}
