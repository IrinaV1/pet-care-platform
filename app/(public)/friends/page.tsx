import Title from "@/components/Title/Title";
import css from "./page.module.css";
import FriendsItem from "@/components/FriendsItem/FriendsItem";

export default function Friends() {
  return (
    <main className={css.maim}>
      <section className={css.headerSection}>
        <div className={`${css.headerContainer} container`}>
          <Title>Our friends</Title>
        </div>
      </section>
      <FriendsItem />
    </main>
  );
}
