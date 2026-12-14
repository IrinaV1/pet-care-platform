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
            <label className={css.field}>
              <span className={css.visuallyHidden}>Email</span>
              <input
                className={css.input}
                type="email"
                name="email"
                placeholder="Email"
                autoComplete="email"
              />
            </label>

            <label className={`${css.field} ${css.passwordField}`}>
              <span className={css.visuallyHidden}>Password</span>
              <input
                className={css.input}
                type={isPasswordVisible ? "text" : "password"}
                name="password"
                placeholder="Password"
                autoComplete="current-password"
              />
              <button
                className={css.eyeButton}
                type="button"
                aria-label={
                  isPasswordVisible ? "Hide password" : "Show password"
                }
                aria-pressed={isPasswordVisible}
                onClick={() => setIsPasswordVisible((isVisible) => !isVisible)}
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
