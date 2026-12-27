import Image from "next/image";
import css from "./NewsItem.module.css";
import Link from "next/link";
import { News } from "@/types/new";

type NewsItemProps = {
  item: News;
};
export default function NewsItem({ item }: NewsItemProps) {
  return (
    <article className={css.card}>
      <div className={css.imageWrapper}>
        <Image
          src={item.imgUrl}
          alt={item.title}
          width={670}
          height={380}
          sizes="(min-width: 1280px) 361px, (min-width: 768px) 340px, 335px"
          loading="eager"
          className={css.image}
        />
      </div>
      <div className={css.wrapperText}>
        <h2 className={css.title}>{item.title}</h2>
        <p className={css.text}>{item.text}</p>
      </div>

      <div className={css.wrapperMore}>
        <time dateTime="2023-03-15" className={css.time}>
          {item.date}
        </time>

        <Link
          href={item.url}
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
