import Image from "next/image";
import css from "./NewsItem.module.css";
import Link from "next/link";

export default function NewsItem() {
  return (
    <article className={css.card}>
      <div className={css.imageWrapper}>
        <picture>
          <source media="(min-width: 1280px)" srcSet="/images/news.jpg" />
          <source media="(min-width: 768px)" srcSet="/images/news.jpg" />
          <Image
            src="/images/news.jpg"
            alt="News"
            width={670}
            height={380}
            sizes="(min-width: 1280px) 361px, (min-width: 768px) 340px, 335px"
            loading="eager"
            className={css.image}
          />
        </picture>
      </div>
      <div className={css.wrapperText}>
        <h2 className={css.title}>On Pets, Moral Logic and Love</h2>
        <p className={css.text}>
          In January, I fell in love with someone. It was the last thing I’d
          expect and caught me completely off guard. He has sandy blond hair
          with flecks of gray and gorgeous, sad eyes.
        </p>
      </div>

      <div className={css.wrapperMore}>
        <time dateTime="2023-03-15" className={css.time}>
          15/03/2023
        </time>

        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className={css.linkReadMore}
        >
          Read more
        </Link>
      </div>
    </article>
  );
}
