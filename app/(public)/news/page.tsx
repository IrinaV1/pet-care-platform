import NewsList from "@/components/NewsList/NewsList";
import SearchField from "@/components/SearchField/SearchField";
import css from "./page.module.css";
import Title from "@/components/Title/Title";
import Pagination from "@/components/Pagination/Pagination";

export default function NewsPage() {
  return (
    <main className={css.main}>
      <section className={css.headerSection}>
        <div className={`${css.headerContainer} container`}>
          <Title>News</Title>
          <SearchField />
        </div>
      </section>

      <NewsList />
      <section className={css.paginationSection}>
        <div className={`${css.paginationContainer} container`}>
          <Pagination />
        </div>
      </section>
    </main>
  );
}
