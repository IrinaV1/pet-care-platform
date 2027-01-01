"use client";

import Link from "next/link";
import Button from "../Button/Button";
import css from "./RegistrationForm.module.css";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import { yupResolver } from "@hookform/resolvers/yup";
import { registrationSchema } from "./RegistrationForm.schema";
import { registerUser } from "@/lib/api/clientApi";
import { ApiError } from "@/lib/api/api";
import { InferType } from "yup";
import toast from "react-hot-toast";
import { useAuthStore } from "@/lib/store/authStore";

type RegistrationFormData = InferType<typeof registrationSchema>;

export default function RegistrationForm() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);

  const setUser = useAuthStore((state) => state.setUser);

  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: {
      errors,
      isSubmitting,
      touchedFields,
      dirtyFields,
      isSubmitted,
    },
  } = useForm<RegistrationFormData>({
    resolver: yupResolver(registrationSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
  });
  const password = watch("password");
  const confirmPassword = watch("confirmPassword");

  useEffect(() => {
    if (dirtyFields.confirmPassword) {
      trigger("confirmPassword");
    }
  }, [password, dirtyFields.confirmPassword, trigger]);

  const onSubmit = async (data: RegistrationFormData) => {
    try {
      const registerData = {
        name: data.name,
        email: data.email,
        password: data.password,
      };
      const res = await registerUser(registerData);
      setUser(res);
      router.push("/profile");
    } catch (error) {
      const apiError = error as ApiError;

      if (apiError.response?.status === 409) {
        toast.error("This email is already registered. Please log in.");
        return;
      }

      toast.error(
        apiError.response?.data?.message ??
          "Registration failed. Please try again.",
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
        <form className={css.form} onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className={css.fields}>
            <div className={css.fieldGroup}>
              <label
                className={`${css.field} ${
                  errors.name
                    ? css.error
                    : touchedFields.name && !errors.name
                      ? css.success
                      : ""
                }`}
              >
                <span className={css.visuallyHidden}>Name</span>
                <input
                  className={css.input}
                  type="text"
                  placeholder="Name"
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  {...register("name")}
                />
              </label>
              {errors.name && (
                <p id="name-error" className={css.errorMessage}>
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className={css.fieldGroup}>
              <label
                className={`${css.field} ${
                  errors.email
                    ? css.error
                    : touchedFields.email && !errors.email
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
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  {...register("email")}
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
                <p id="email-error" className={css.errorMessage}>
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className={css.fieldGroup}>
              <label
                className={`${css.field} ${css.passwordField} ${
                  errors.password
                    ? css.error
                    : touchedFields.password && password?.length >= 7
                      ? css.success
                      : ""
                }`}
              >
                <span className={css.visuallyHidden}>Password</span>
                <input
                  className={css.input}
                  type={isPasswordVisible ? "text" : "password"}
                  placeholder="Password"
                  autoComplete="new-password"
                  aria-invalid={!!errors.password}
                  aria-describedby={
                    errors.password ? "password-error" : undefined
                  }
                  {...register("password")}
                />
                {touchedFields.password &&
                  password?.length >= 7 &&
                  !errors.password && (
                    <svg className={css.passwordSuccess} aria-hidden="true">
                      <use href="/icons.svg#icon-check" />
                    </svg>
                  )}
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
              {password?.length >= 7 &&
                dirtyFields.password &&
                !errors.password && (
                  <p className={css.successMessage}>Password is secure</p>
                )}
              {errors.password && (
                <p id="password-error" className={css.errorMessage}>
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className={css.fieldGroup}>
              <label
                className={`${css.field} ${css.passwordField} ${
                  errors.confirmPassword
                    ? css.error
                    : touchedFields.confirmPassword &&
                        password?.length >= 7 &&
                        confirmPassword === password
                      ? css.success
                      : ""
                }`}
              >
                <span className={css.visuallyHidden}>Confirm password</span>
                <input
                  className={css.input}
                  type={isConfirmPasswordVisible ? "text" : "password"}
                  placeholder="Confirm password"
                  autoComplete="new-password"
                  aria-invalid={!!errors.confirmPassword}
                  aria-describedby={
                    errors.confirmPassword
                      ? "confirm-password-error"
                      : undefined
                  }
                  {...register("confirmPassword")}
                />
                {touchedFields.confirmPassword &&
                  password?.length >= 7 &&
                  !errors.confirmPassword &&
                  watch("confirmPassword") === password && (
                    <svg className={css.passwordSuccess} aria-hidden="true">
                      <use href="/icons.svg#icon-check" />
                    </svg>
                  )}
                <button
                  className={css.eyeButton}
                  type="button"
                  aria-label={
                    isConfirmPasswordVisible ? "Hide password" : "Show password"
                  }
                  aria-pressed={isConfirmPasswordVisible}
                  onClick={() =>
                    setIsConfirmPasswordVisible((isVisible) => !isVisible)
                  }
                >
                  <svg aria-hidden="true">
                    <use
                      href={
                        isConfirmPasswordVisible
                          ? "/icons.svg#icon-eye"
                          : "/icons.svg#icon-eye-off"
                      }
                    />
                  </svg>
                </button>
              </label>
              {(dirtyFields.confirmPassword || isSubmitted) &&
                errors.confirmPassword && (
                  <p id="confirm-password-error" className={css.errorMessage}>
                    {errors.confirmPassword.message}
                  </p>
                )}
            </div>
          </div>

          <Button
            className={css.submitButton}
            type="submit"
            variant="primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Registering..." : "Registration"}
          </Button>
        </form>

        <p className={css.registerPrompt}>
          Already have an account?{" "}
          <Link className={css.registerLink} href="/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
