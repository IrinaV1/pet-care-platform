"use client";

import NewsItem from "../NewsItem/NewsItem";
import css from "./NewsList.module.css";

import { News } from "@/types/new";
type NewsListProps = {
  news: News[];
};

export default function NewsList({ news }: NewsListProps) {
  return (
    <section className={css.newsListSection}>
      <div className={`${css.containerNewsList} container`}>
        <ul className={css.newsList}>
          {news?.map((item) => (
            <li className={css.newsItem} key={item._id}>
              <NewsItem item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
