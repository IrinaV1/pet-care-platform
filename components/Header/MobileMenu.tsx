"use client";

import css from "./MobileMenu.module.css";
import UserNavigation from "../UserNav/UserNav";
import AuthNavigation from "../AuthNav/AuthNav";
import Nav from "../Nav/Nav";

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
          {isAuthenticated ? <UserNavigation /> : <AuthNavigation />}
        </div>
      </aside>
    </div>
  );
}
