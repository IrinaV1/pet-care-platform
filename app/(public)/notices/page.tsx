import Title from "@/components/Title/Title";
import css from "./page.module.css";
import NoticesItem from "@/components/NoticesItem/NoticesItem";

export default function Notices() {
  return (
    <main className={css.maim}>
      <section className={css.headerSection}>
        <div className={`${css.headerContainer} container`}>
          <Title>Find your favorite pet</Title>
        </div>
      </section>
      <NoticesItem />
    </main>
  );
}
