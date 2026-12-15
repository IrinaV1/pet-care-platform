"use client";

import Link from "next/link";
import Button from "../Button/Button";
import css from "./LoginForm.module.css";
import { FormEvent, useState } from "react";

export default function LoginForm() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <div className={css.formContent}>
      <div className={css.copy}>
        <h1 className={css.title}>Log in</h1>
        <p className={css.description}>
          Welcome! Please enter your credentials to login to the platform:
        </p>
      </div>

      <div className={css.formBlock}>
        <form className={css.form} onSubmit={handleSubmit}>
          <div className={css.fields}>
            <div className={css.fieldGroup}>
              <label className={`${css.field} ${css.error}`}>
                <span className={css.visuallyHidden}>Email</span>
                <input
                  className={css.input}
                  type="email"
                  name="email"
                  placeholder="Email"
                  autoComplete="email"
                />
                <svg
                  className={css.statusIcon}
                  aria-hidden="true"
                  width={18}
                  hanging={18}
                >
                  <use href="/icons.svg#icon-cross-small" />
                </svg>
              </label>
              <p className={css.errorMessage}>Enter a valid Email</p>
            </div>
            <div className={css.fieldGroup}>
              <label
                className={`${css.field} ${css.passwordField} ${css.success}`}
              >
                <span className={css.visuallyHidden}>Password</span>
                <input
                  className={css.input}
                  type={isPasswordVisible ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  autoComplete="current-password"
                />
                <svg className={css.passwordSuccess} aria-hidden="true">
                  <use href="/icons.svg#icon-check" />
                </svg>
                <button
                  className={css.eyeButton}
                  type="button"
                  aria-label={
                    isPasswordVisible ? "Hide password" : "Show password"
                  }
                  aria-pressed={isPasswordVisible}
                  onClick={() =>
                    setIsPasswordVisible((isVisible) => !isVisible)
                  }
                >
                  <svg aria-hidden="true">
                    <use
                      href={
                        isPasswordVisible
                          ? "/icons.svg#icon-eye"
                          : "/icons.svg#icon-eye-off"
                      }
                    />
                  </svg>
                </button>
              </label>
            </div>
          </div>

          <Button className={css.submitButton} type="submit" variant="primary">
            Log In
          </Button>
        </form>

        <p className={css.registerPrompt}>
          DonU+2019t have an account?{" "}
          <Link className={css.registerLink} href="/register">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
