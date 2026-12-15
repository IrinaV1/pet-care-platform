"use client";

import { usePathname } from "next/navigation";
import AuthNavigation from "../AuthNavigation/AuthNavigation";
import Logo from "../Logo/Logo";
import Navigation from "../Navigation/Navigation";
import UserNavigation from "../UserNavigation/UserNavigation";
import css from "./Header.module.css";
// type HeaderProps = {
//   variant?: "main" | "default" | "home";
// };

export default function Header() {
  const pathname = usePathname();
  if (pathname === "/") {
    return null;
  }
  const variant = pathname === "/home" ? "home" : "default";
  return (
    <header className={`${css.header} ${css[variant]}`}>
      <div className={`${css.containerHeader} container`}>
        <Logo variant={variant} />
        {/* <Navigation /> */}
        <div className={css.headerActions}>
          <div className={css.desktopAuth}>
            <AuthNavigation />
            {/* <UserNavigation /> */}
          </div>
          <svg className={css.burger} aria-hidden="true">
            <use href="/icons.svg#icon-menu" />
          </svg>
        </div>
      </div>
    </header>
  );
}
