"use client";

import Image from "next/image";
import css from "./UserBlock.module.css";
import EditUserBtn from "../EditUserBtn/EditUserBtn";

type UserBlockProps = {
  user: {
    avatar: string | null;
    name: string;
    email: string;
    phone: string;
  };
};
export default function UserBlock({ user }: UserBlockProps) {
  return (
    <div className={css.containerUserBlock}>
      <div className={css.userBlockAccent}>
        <p>User</p>
        <svg width="18" height="18">
          <use href="/icons.svg#icon-user" />
        </svg>
      </div>
      <div className={css.avatarWrapper}>
        <div className={css.avatarContainer}>
          {user.avatar && user.avatar.trim() !== "" ? (
            <Image
              src={user.avatar}
              alt="User avatar"
              width={94}
              height={94}
              className={css.avatar}
            />
          ) : (
            <svg className={css.avatarIcon} width="40" height="40">
              <use href="/icons.svg#icon-user" />
            </svg>
          )}
        </div>
        {!user.avatar?.trim() && <EditUserBtn user={user} />}
      </div>

      <h1 className={css.title}>My information</h1>
      <div className={css.userInfo}>
        <div className={css.userField}>
          <p className={css.userName}>{user.name}</p>
        </div>

        <div className={css.userField}>
          <p className={css.userEmail}>{user.email}</p>
        </div>

        <div className={css.userField}>
          <p className={css.userPhone}>{user.phone}</p>
        </div>
      </div>
    </div>
  );
}
