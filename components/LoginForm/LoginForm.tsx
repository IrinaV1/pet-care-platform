"use client";

import Link from "next/link";
import Button from "../Button/Button";
import css from "./LoginForm.module.css";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";
import { useForm } from "react-hook-form";
import { LoginRequest } from "@/lib/api/api";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "./LoginFormSchema";
import { getCurrentUserFull, loginUser } from "@/lib/api/clientApi";
import { isAxiosError } from "axios";
import toast from "react-hot-toast";

export default function LoginForm() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, dirtyFields, touchedFields },
  } = useForm<LoginRequest>({
    resolver: yupResolver(loginSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
  });
  const password = watch("password");
  const email = watch("email");

  const onSubmit = async (data: LoginRequest) => {
    try {
      await loginUser(data);

      const user = await getCurrentUserFull();
      console.log("FULL USER AFTER LOGIN:", user);
      console.log("PETS AFTER LOGIN:", user.pets);
      console.log("AVATAR AFTER LOGIN:", user.avatar);
      setUser(user);
      router.push("/profile");
    } catch (error) {
      let message = "Something went wrong. Please try again.";

      if (isAxiosError(error)) {
        message =
          error.response?.data?.error ??
          error.response?.data?.message ??
          message;
      }

      toast.error(message);
    }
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
        <form className={css.form} onSubmit={handleSubmit(onSubmit)}>
          <div className={css.fields}>
            <div className={css.fieldGroup}>
              <label
                className={`${css.field} ${
                  errors.email
                    ? css.error
                    : touchedFields.email && email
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
                  {...register("email")}
                />

                <svg
                  className={css.statusIcon}
                  aria-hidden="true"
                  width={18}
                  height={18}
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
                className={`${css.field} ${css.passwordField} ${
                  errors.password
                    ? css.error
                    : touchedFields.password &&
                        password?.length >= 7 &&
                        !errors.password
                      ? css.success
                      : ""
                }`}
              >
                <span className={css.visuallyHidden}>Password</span>
                <input
                  className={css.input}
                  type={isPasswordVisible ? "text" : "password"}
                  placeholder="Password"
                  autoComplete="current-password"
                  {...register("password")}
                />
                {dirtyFields.password &&
                  password?.length >= 7 &&
                  !errors.password && (
                    <svg
                      className={css.passwordSuccess}
                      aria-hidden="true"
                      width={18}
                      height={18}
                    >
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
                {errors.password && (
                  <p className={css.errorMessage}>{errors.password.message}</p>
                )}
              </label>
            </div>
          </div>

          <Button className={css.submitButton} type="submit" variant="primary">
            Log In
          </Button>
        </form>

        <p className={css.registerPrompt}>
          DonU+2019t have an account?
          <Link className={css.registerLink} href="/register">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
