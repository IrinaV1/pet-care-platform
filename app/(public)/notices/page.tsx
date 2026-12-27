import Title from "@/components/Title/Title";
import css from "./page.module.css";

import NoticesList from "@/components/NoticesList/NoticesList";
// import Pagination from "@/components/Pagination/Pagination";
import NoticesFilters from "@/components/NoticesFilters/NoticesFilters";

export default function Notices() {
  return (
    <main className={css.maim}>
      <section className={css.headerSection}>
        <div className={`${css.headerContainer} container`}>
          <Title>Find your favorite pet</Title>
        </div>
      </section>
      <NoticesFilters />
      <NoticesList />
      <section className={css.paginationSection}>
        <div className={`${css.paginationContainer} container`}>
          {/* <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          /> */}
        </div>
      </section>
    </main>
  );
}
