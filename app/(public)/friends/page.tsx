import Title from "@/components/Title/Title";
import css from "./page.module.css";

import FriendsList from "@/components/FriendsList/FriendsList";

export default function Friends() {
  return (
    <main className={css.maim}>
      <section className={css.headerSection}>
        <div className={`${css.headerContainer} container`}>
          <Title>Our friends</Title>
        </div>
      </section>
      <FriendsList />
    </main>
  );
}
