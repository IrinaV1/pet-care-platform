"use client";
import AuthLink from "../AuthLink/AuthLink";
import css from "./AuthNav.module.css";

export default function AuthNav() {
  return (
    <div className={css.authNavigation}>
      <AuthLink variant="dark" href="/login">
        Log In
      </AuthLink>
      <AuthLink variant="light" href="/register">
        Registration
      </AuthLink>
    </div>
  );
}
