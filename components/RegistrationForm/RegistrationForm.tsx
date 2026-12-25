"use client";

import Link from "next/link";
import Button from "../Button/Button";
import css from "./RegistrationForm.module.css";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import { RegisterRequest, registerUser } from "@/lib/api/clientApi";
import { ApiError } from "@/lib/api/api";

type RegistrationFormData = {
  name: string;
  email: string;
  password: string;
};

export default function RegistrationForm() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [serverError, setServerError] = useState("");
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, dirtyFields },
  } = useForm<RegistrationFormData>({
    mode: "onChange",
  });

  const onSubmit = async (data: RegisterRequest) => {
    setServerError("");
    try {
      const res = await registerUser(data);
      if (res) {
        router.push("/profile");
      }
    } catch (err) {
      const error = err as ApiError;
      setServerError(
        error.response?.data?.message ??
          error.response?.data?.error ??
          error.message ??
          "Oops... some error",
      );
    }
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
                  type="text"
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
              <label
                className={`${css.field} ${
                  errors.email
                    ? css.error
                    : dirtyFields.email
                      ? css.success
                      : ""
                }`}
              >
                <span className={css.visuallyHidden}>Email</span>
                <input
                  className={css.input}
                  type="email"
                  placeholder="Email"
                  autoComplete="email"
                  {...register("email", { required: "Email is required" })}
                />
                {errors.email && (
                  <svg
                    className={css.statusIcon}
                    aria-hidden="true"
                    width={18}
                    height={18}
                  >
                    <use href="/icons.svg#icon-cross-small" />
                  </svg>
                )}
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

          {serverError && <p className={css.errorMessage}>{serverError}</p>}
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
