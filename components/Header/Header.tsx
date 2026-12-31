"use client";

import { usePathname } from "next/navigation";
import AuthNav from "../AuthNav/AuthNav";
import Logo from "../Logo/Logo";

import css from "./Header.module.css";
import { useEffect, useState } from "react";
import MobileMenu from "./MobileMenu";
import Nav from "../Nav/Nav";
import UserNav from "../UserNav/UserNav";
import { useAuthStore } from "@/lib/store/authStore";
import { getCurrentUser } from "@/lib/api/clientApi";
import UserAvatar from "../UserAvatar/UserAvatar";

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { user, setUser } = useAuthStore();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const user = await getCurrentUser();
        setUser(user);
      } catch {
        setUser(null);
      }
    };

    checkAuth();
  }, [setUser]);

  const isAuthenticated = Boolean(user);
  if (pathname === "/") {
    return null;
  }
  const variant = pathname === "/home" ? "home" : "default";

  return (
    <header className={`${css.header} ${css[variant]}`}>
      <div className={`${css.containerHeader} container`}>
        <Logo variant={variant} />
        <Nav variant={variant === "home" ? "home" : "default"} />
        <div className={css.headerActions}>
          <div className={css.desktopAuth}>
            {isAuthenticated ? <UserNav variant={variant} /> : <AuthNav />}
          </div>
          <div className={css.mobileActions}>
            {user && (
              <div className={css.mobileAvatar}>
                <UserAvatar />
              </div>
            )}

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
      </div>
      <MobileMenu
        isOpen={isMenuOpen}
        isAuthenticated={isAuthenticated}
        onClose={() => setIsMenuOpen(false)}
      />
    </header>
  );
}
