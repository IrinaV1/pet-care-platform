import Logo from "../Logo/Logo";
import css from "./Header.module.css";
type HeaderProps = {
  variant?: "main" | "default" | "home";
};

export default function Header({ variant = "default" }: HeaderProps) {
  return (
    <header className={`${css.header} ${css[variant]}`}>
      <Logo />
    </header>
  );
}
