"use client";
import AuthLink from "../AuthLink/AuthLink";
import css from "./AuthNavigation.module.css";

export default function AuthNavigation() {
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
