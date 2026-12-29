"use client";

import css from "./MobileMenu.module.css";

import Nav from "../Nav/Nav";
import AuthNav from "../AuthNav/AuthNav";

import LogOutBtn from "../LogOutBtn/LogOutBtn";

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
  if (!isOpen) return null;

  return (
    <div className={css.overlay} onClick={onClose}>
      <div className="container">
        <aside
          className={`${css.menu} ${
            isAuthenticated ? css.authenticated : css.guest
          }`}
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
            <Nav />
          </div>
          <div className={css.menuActions}>
            {isAuthenticated ? <LogOutBtn variant="aside" /> : <AuthNav />}
          </div>
        </aside>
      </div>
    </div>
  );
}
