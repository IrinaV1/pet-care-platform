"use client";
import Button from "../Button/Button";
import LogOutBtn from "../LogOutBtn/LogOutBtn";
// import { User } from "@/types/user";
import css from "./UserNav.module.css";
// import { useAuthStore } from "@/lib/store/authStore";
// import { useRouter } from "next/navigation";
// import { logoutUser } from "@/lib/firebase/auth";

// interface UserNavigationProps {
//   userName: User;
// }

export default function UserNav() {
  // { userName }: UserNavigationProps
  //   const clearUser = useAuthStore((state) => state.clearUser);

  //   const router = useRouter();

  //   const handleLogout = async () => {
  //     try {
  //       await logoutUser();
  //       clearUser();
  //       router.push("/");
  //     } catch (error) {
  //       console.error("Logout failed:", error);
  //     }
  //   };

  return (
    <div className={css.userNavigation}>
      <div className={css.userContainer}>
        {/* <Button
          className={css.userBtn}
          type="button"
          //   onClick={handleLogout}
          variant="primary"
        >
          Log out
        </Button> */}
        <LogOutBtn />
        <div className={css.userWrapper}>
          <svg className={css.userIcon} width="24" height="24">
            <use href="/icons.svg#icon-user" />
          </svg>
        </div>
        <p className={css.userName}>Name</p>
      </div>
    </div>
  );
}
