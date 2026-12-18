import Image from "next/image";
import css from "./NoticesItem.module.css";

export default function NoticesItem() {
  return (
    <article className={css.card}>
      <div className={css.imageWrapper}>
        <Image src="/images/notices.jpg" alt="Pet" width={287} height={178} />
      </div>

      <div className={css.header}>
        <h2 className={css.title}>Lost Gecko</h2>
        <span className={css.popularity}>
          <svg width={16} height={16}>
            <use href="/icons.svg#icon-star" />
          </svg>
          12
        </span>
      </div>

      <ul className={css.infoList}>
        <li className={css.infoItem}>
          <span>Name</span>
          <span>Gizmo</span>
        </li>
        <li className={css.infoItem}>
          <span>Birthday</span>
          <span>09.15.2020</span>
        </li>
        <li className={css.infoItem}>
          <span>Sex</span>
          <span>Unknown</span>
        </li>
        <li className={css.infoItem}>
          <span>Species</span>
          <span>Lizard</span>
        </li>
        <li className={css.infoItem}>
          <span>Category:</span>
          <span>Lost</span>
        </li>
      </ul>

      <p className={css.comment}>
        Friendly gecko lost around the park. Reward offered.
      </p>
      <p className={css.price}>$81.99</p>
      <div className={css.actions}>
        <button type="button">Learn more</button>
        <button type="button" aria-label="Add to favorites">
          <svg width={18} height={18}>
            <use href="/icons.svg#icon-heart" />
          </svg>
        </button>
      </div>
    </article>
  );
}
