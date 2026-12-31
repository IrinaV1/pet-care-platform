"use client";

import Image from "next/image";
import { useAuthStore } from "@/lib/store/authStore";
import css from "./UserAvatar.module.css";

export default function UserAvatar() {
  const user = useAuthStore((state) => state.user);

  return (
    <div className={css.userWrapper}>
      {user?.avatar ? (
        <Image
          src={user.avatar}
          alt="User avatar"
          width={40}
          height={40}
          className={css.userAvatar}
        />
      ) : (
        <svg className={css.userIcon} width={24} height={24}>
          <use href="/icons.svg#icon-user" />
        </svg>
      )}
    </div>
  );
}
