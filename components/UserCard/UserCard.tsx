"use client";

import { useAuthStore } from "@/lib/store/authStore";
import EditUserBtn from "../EditUserBtn/EditUserBtn";
import LogOutBtn from "../LogOutBtn/LogOutBtn";
import PetsBlock from "../PetsBlock/PetsBlock";
import UserBlock from "../UserBlock/UserBlock";
import css from "./UserCard.module.css";

export default function UserCard() {
  const user = useAuthStore((state) => state.user);
  if (!user) return null;
  return (
    <div className={css.userCard}>
      <div className={css.editWrapper}>
        <EditUserBtn user={user} variant="edit" />
      </div>
      <UserBlock user={user} />
      <PetsBlock />
      <LogOutBtn variant="profile" />
    </div>
  );
}
