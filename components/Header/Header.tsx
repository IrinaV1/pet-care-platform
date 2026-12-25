"use client";

import { usePathname } from "next/navigation";
import AuthNav from "../AuthNav/AuthNav";
import Logo from "../Logo/Logo";

import css from "./Header.module.css";
import { useState } from "react";
import MobileMenu from "./MobileMenu";
import Nav from "../Nav/Nav";
import UserNav from "../UserNav/UserNav";
// type HeaderProps = {
//   variant?: "main" | "default" | "home";
// };

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  if (pathname === "/") {
    return null;
  }
  const variant = pathname === "/home" ? "home" : "default";

  const isAuthenticated = false;
  return (
    <header className={`${css.header} ${css[variant]}`}>
      <div className={`${css.containerHeader} container`}>
        <Logo variant={variant} />
        <Nav />
        <div className={css.headerActions}>
          <div className={css.desktopAuth}>
            <AuthNav />
            {/* <UserNav /> */}
          </div>
          <button
            className={css.burger}
            type="button"
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(true)}
          >
            <svg width="32" height="32" aria-hidden="true">
              <use href="/icons.svg#icon-menu" />
            </svg>
          </button>
        </div>
      </div>
      <MobileMenu
        isOpen={isMenuOpen}
        isAuthenticated={isAuthenticated}
        onClose={() => setIsMenuOpen(false)}
      />
    </header>
  );
}
