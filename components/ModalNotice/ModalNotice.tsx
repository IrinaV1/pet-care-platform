import Image from "next/image";
import css from "./ModalNotice.module.css";
import Button from "../Button/Button";
import LinkButton from "../LinkButton/LinkButton";
// interface ModalNoticeProps {
//   notice: Notice;
// }
export default function ModalNotice() {
  const rating = 3;
  return (
    <div className={css.containerModal}>
      <div className={css.noticeContainer}>
        <Image
          alt="Golden Retriever puppies"
          src="/images/noticeModal.jpg"
          width={120}
          height={120}
          className={css.image}
        />
        <span className={css.categoryLabel}>Sell</span>
      </div>

      <h2 className={css.title}>Golden Retriever Puppies</h2>
      <div className={css.popularity}>
        <div
          role="img"
          aria-label="Rating: 5 out of 5"
          className={css.wrapperRating}
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <svg
              key={star}
              className={`${css.ratingIcon} ${star > rating ? css.inactive : ""}`}
              width={16}
              height={16}
              aria-hidden="true"
            >
              <use href="/icons.svg#icon-star" />
            </svg>
          ))}
        </div>
        <span>1</span>
      </div>

      <ul className={css.infoList}>
        <li className={css.infoItem}>
          <span className={css.infoLabel}>Name</span>
          <span className={css.infoValue}>Gizmo</span>
        </li>
        <li className={css.infoItem}>
          <span className={css.infoLabel}>Birthday</span>
          <span className={css.infoValue}>09.15.2020</span>
        </li>
        <li className={css.infoItem}>
          <span className={css.infoLabel}>Sex</span>
          <span className={css.infoValue}>Unknown</span>
        </li>
        <li className={css.infoItem}>
          <span className={css.infoLabel}>Species</span>
          <span className={css.infoValue}>Lizard</span>
        </li>
        <li className={css.infoItem}>
          <span className={css.infoLabel}>Category</span>
          <span className={css.infoValue}>Lost</span>
        </li>
      </ul>

      <p className={css.comment}>Adorable puppy looking for a loving home.</p>
      <p className={css.price}>$81.99</p>
      <div className={css.actions}>
        <Button type="button" variant="primary" className={css.addToBtn}>
          Add to
          <svg className={css.addToIcon} width={18} height={18}>
            <use href="/icons.svg#icon-heart" />
          </svg>
        </Button>
        <LinkButton
          className={css.contactBtn}
          href="mailto:example@email.com"
          variant="primary"
        >
          Contact
        </LinkButton>
      </div>
    </div>
  );
}
