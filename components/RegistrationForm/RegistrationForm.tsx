"use client";

import Link from "next/link";
import Button from "../Button/Button";
import css from "./RegistrationForm.module.css";
import { useState } from "react";
import { useForm } from "react-hook-form";

type RegistrationFormData = {
  name: string;
  email: string;
  password: string;
};

export default function RegistrationForm() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegistrationFormData>();
  const onSubmit = (data: RegistrationFormData) => {
    console.log(data);
  };

  return (
    <div className={css.formContent}>
      <div className={css.copy}>
        <h1 className={css.title}>Registration</h1>
        <p className={css.description}>
          Thank you for your interest in our platform.
        </p>
      </div>

      <div className={css.formBlock}>
        <form className={css.form} onSubmit={handleSubmit(onSubmit)}>
          <div className={css.fields}>
            <div className={css.fieldGroup}>
              <label className={`${css.field} ${css.error}`}>
                <span className={css.visuallyHidden}>Name</span>
                <input
                  className={css.input}
                  type="name"
                  placeholder="Name"
                  autoComplete="name"
                  {...register("name", { required: "Name is required" })}
                />
              </label>
              {errors.name && (
                <p className={css.errorMessage}>{errors.name.message}</p>
              )}
            </div>

            <div className={css.fieldGroup}>
              <label className={`${css.field} ${css.error}`}>
                <span className={css.visuallyHidden}>Email</span>
                <input
                  className={css.input}
                  type="email"
                  placeholder="Email"
                  autoComplete="email"
                  {...register("email", { required: "Email is required" })}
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
              {errors.email && (
                <p className={css.errorMessage}>{errors.email.message}</p>
              )}
            </div>
            <div className={css.fieldGroup}>
              <label
                className={`${css.field} ${css.passwordField} ${css.success}`}
              >
                <span className={css.visuallyHidden}>Password</span>
                <input
                  className={css.input}
                  type={isPasswordVisible ? "text" : "password"}
                  placeholder="Password"
                  autoComplete="new-password"
                  {...register("password", {
                    required: "Password is required",
                  })}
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
              {errors.password && (
                <p className={css.errorMessage}>{errors.password.message}</p>
              )}
            </div>
          </div>

          <Button className={css.submitButton} type="submit" variant="primary">
            Registration
          </Button>
        </form>

        <p className={css.registerPrompt}>
          Already have an account?{" "}
          <Link className={css.registerLink} href="/register">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
