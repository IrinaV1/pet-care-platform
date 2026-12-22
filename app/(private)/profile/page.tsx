import UserCard from "@/components/UserCard/UserCard";
import css from "./page.module.css";
import MyNotices from "@/components/MyNotices/MyNotices";

export default function Profile() {
  return (
    <main className={css.main}>
      <div className={`${css.profileContent} container`}>
        <UserCard />

        <MyNotices />
      </div>
    </main>
  );
}
