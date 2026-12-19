import Title from "@/components/Title/Title";
import css from "./page.module.css";

import NoticesList from "@/components/NoticesList/NoticesList";
import Pagination from "@/components/Pagination/Pagination";

export default function Notices() {
  return (
    <main className={css.maim}>
      <section className={css.headerSection}>
        <div className={`${css.headerContainer} container`}>
          <Title>Find your favorite pet</Title>
        </div>
      </section>
      <NoticesList />
      <section className={css.paginationSection}>
        <div className={`${css.paginationContainer} container`}>
          <Pagination />
        </div>
      </section>
    </main>
  );
}
