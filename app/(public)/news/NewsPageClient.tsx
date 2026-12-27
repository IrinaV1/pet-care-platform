"use client";
import NewsList from "@/components/NewsList/NewsList";
import { useQuery } from "@tanstack/react-query";
import css from "./page.module.css";
import Title from "@/components/Title/Title";
import Pagination from "@/components/Pagination/Pagination";
import NewsSearch from "@/components/NewsSearch/NewsSearch";
import { useState } from "react";
import { getNews } from "@/lib/api/clientApi";
import Loader from "@/components/Loader/Loader";

const limit = 6;

export default function NewsPageClient() {
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["news", currentPage, limit],
    queryFn: () => getNews({ page: currentPage, limit }),
    refetchOnMount: false,
  });

  if (isLoading) return <Loader />;
  if (isError) return <p>Something went wrong. Please try again.</p>;
  return (
    <main className={css.main}>
      <section className={css.headerSection}>
        <div className={`${css.headerContainer} container`}>
          <Title>News</Title>
          <NewsSearch />
        </div>
      </section>

      <NewsList news={data?.results ?? []} />
      <section className={css.paginationSection}>
        <div className={`${css.paginationContainer} container`}>
          <Pagination
            currentPage={currentPage}
            totalPages={data?.totalPages ?? 1}
            onPageChange={setCurrentPage}
          />
        </div>
      </section>
    </main>
  );
}
