import Logo from "../Logo/Logo";
import css from "./Header.module.css";
type HeaderProps = {
  variant?: "main" | "default" | "home";
};

export default function Header({ variant = "default" }: HeaderProps) {
  return (
    <header className={`${css.header} ${css[variant]}`}>
      <div className={`${css.containerHeader} container`}>
        <Logo />
        <svg className={css.burger} aria-hidden="true" width={32} height={32}>
          <use href="/icons.svg#icon-menu" />
        </svg>
      </div>
    </header>
  );
}
