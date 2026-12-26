import Title from "@/components/Title/Title";
import css from "./page.module.css";

import FriendsList from "@/components/FriendsList/FriendsList";

export const revalidate = 3600;
export default function Friends() {
  return (
    <main className={css.main}>
      <section className={css.headerSection}>
        <div className={`${css.headerContainer} container`}>
          <Title>Our friends</Title>
        </div>
      </section>
      <FriendsList />
    </main>
  );
}
