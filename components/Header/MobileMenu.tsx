"use client";

import css from "./MobileMenu.module.css";

import Nav from "../Nav/Nav";
import AuthNav from "../AuthNav/AuthNav";

import LogOutBtn from "../LogOutBtn/LogOutBtn";
import { usePathname } from "next/navigation";

type MobileMenuProps = {
  isOpen: boolean;
  isAuthenticated: boolean;
  onClose: () => void;
};

export default function MobileMenu({
  isOpen,
  isAuthenticated,
  onClose,
}: MobileMenuProps) {
  const pathname = usePathname();
  const isAuthPage = pathname === "/login" || pathname === "/register";

  if (!isOpen) return null;

  return (
    <div className={css.overlay} onClick={onClose}>
      <div className="container">
        <aside
          className={`${css.menu} ${isAuthPage ? css.authPage : css.defaultPage}`}
          onClick={(event) => event.stopPropagation()}
        >
          <button
            className={css.closeButton}
            type="button"
            aria-label="Close menu"
            onClick={onClose}
          >
            <svg width="24" height="24" aria-hidden="true">
              <use href="/icons.svg#icon-cross-small" />
            </svg>
          </button>

          <div className={css.navigation}>
            <Nav variant={isAuthPage ? "aside" : "default"} />
          </div>
          <div
            className={`${css.menuActions} ${
              isAuthPage ? css.authPageActions : css.defaultPageActions
            }`}
          >
            {isAuthenticated ? <LogOutBtn variant="aside" /> : <AuthNav />}
          </div>
        </aside>
      </div>
    </div>
  );
}
