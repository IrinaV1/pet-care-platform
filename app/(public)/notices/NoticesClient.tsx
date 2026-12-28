"use client";

import Title from "@/components/Title/Title";
import css from "./page.module.css";
import { useQuery } from "@tanstack/react-query";
import NoticesList from "@/components/NoticesList/NoticesList";
import Pagination from "@/components/Pagination/Pagination";
import NoticesFilters from "@/components/NoticesFilters/NoticesFilters";
import { useState } from "react";
import Loader from "@/components/Loader/Loader";
import { getNotices } from "@/lib/api/clientApi";
import { GetNoticesParams } from "@/types/notices";

const limit = 6;
export default function NoticesClient() {
  const [currentPage, setCurrentPage] = useState(1);

  const [filters, setFilters] = useState<GetNoticesParams>({
    page: 1,
    limit,
    byDate: true,
  });

  const { data, isLoading, isError } = useQuery({
    queryKey: ["notices", currentPage, filters],
    queryFn: () =>
      getNotices({
        ...filters,
        page: currentPage,
        limit,
      }),
  });

  const totalPages = data?.totalPages ?? 1;
  if (isLoading) return <Loader />;
  if (isError) return <p>Something went wrong. Please try again.</p>;
  return (
    <main className={css.maim}>
      <section className={css.headerSection}>
        <div className={`${css.headerContainer} container`}>
          <Title>Find your favorite pet</Title>
        </div>
      </section>
      <NoticesFilters setFilters={setFilters} setCurrentPage={setCurrentPage} />
      <NoticesList notices={data?.results ?? []} />
      <section className={css.paginationSection}>
        <div className={`${css.paginationContainer} container`}>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </section>
    </main>
  );
}
