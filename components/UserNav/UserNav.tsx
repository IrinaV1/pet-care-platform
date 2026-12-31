"use client";

import { useAuthStore } from "@/lib/store/authStore";
import LogOutBtn from "../LogOutBtn/LogOutBtn";
import css from "./UserNav.module.css";
import UserAvatar from "../UserAvatar/UserAvatar";

type UserNavProps = {
  variant?: "default" | "home";
};

export default function UserNav({ variant = "default" }: UserNavProps) {
  const user = useAuthStore((state) => state.user);

  return (
    <div
      className={`${css.userNavigation} ${variant === "home" ? css.home : ""}`}
    >
      <div className={css.userContainer}>
        <div className={css.logoutWrapper}>
          <LogOutBtn />
        </div>

        <UserAvatar />
        <p className={css.userName}>{user?.name ?? "User"}</p>
      </div>
    </div>
  );
}
