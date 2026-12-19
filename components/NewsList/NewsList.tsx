"use client";
import NewsItem from "../NewsItem/NewsItem";
import css from "./NewsList.module.css";

export default function NewsList() {
  return (
    <section className={css.newsListSection}>
      <div className={`${css.containerNewsList} container`}>
        <ul className={css.newsList}>
          <li className={css.newsItem}>
            <NewsItem />
          </li>
          <li className={css.newsItem}>
            <NewsItem />
          </li>
          <li className={css.newsItem}>
            <NewsItem />
          </li>
          <li className={css.newsItem}>
            <NewsItem />
          </li>
          <li className={css.newsItem}>
            <NewsItem />
          </li>
          <li className={css.newsItem}>
            <NewsItem />
          </li>
        </ul>
      </div>
    </section>
  );
}
