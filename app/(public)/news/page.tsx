import NewsList from "@/components/NewsList/NewsList";
import SearchField from "@/components/SearchField/SearchField";
import css from "./page.module.css";
import Title from "@/components/Title/Title";

export default function NewsPage() {
  return (
    <main>
      <section className={css.headerSection}>
        <div className={`${css.headerContainer} container`}>
          <Title>News</Title>
          <SearchField />
        </div>
      </section>

      <NewsList />
    </main>
  );
}
