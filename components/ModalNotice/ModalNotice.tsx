import Image from "next/image";
import css from "./ModalNotice.module.css";
import Button from "../Button/Button";
import LinkButton from "../LinkButton/LinkButton";
import { NoticeDetails } from "@/types/notices";

interface ModalNoticeProps {
  notice: NoticeDetails;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}
export default function ModalNotice({
  notice,
  isFavorite,
  onToggleFavorite,
}: ModalNoticeProps) {
  const rating = Math.min(5, Math.max(1, Math.ceil(notice.popularity / 2600)));

  const contactHref = notice.user.email
    ? `mailto:${notice.user.email}`
    : notice.user.phone
      ? `tel:${notice.user.phone}`
      : null;

  console.log("Notice:", notice._id, notice.user.email);
  return (
    <div className={css.containerModal}>
      <div className={css.noticeContainer}>
        <Image
          alt={notice.title}
          src={notice.imgURL}
          width={120}
          height={120}
          className={css.image}
        />
        <span className={css.categoryLabel}>{notice.category}</span>
      </div>

      <h2 className={css.title}>{notice.title}</h2>
      <div className={css.popularity}>
        <div
          role="img"
          aria-label={`Rating: ${rating} out of 5`}
          className={css.wrapperRating}
        >
          {Array.from({ length: 5 }, (_, index) => (
            <svg
              key={index}
              className={`${css.ratingIcon} ${
                index >= rating ? css.inactive : ""
              }`}
              width={16}
              height={16}
              aria-hidden="true"
            >
              <use href="/icons.svg#icon-star" />
            </svg>
          ))}
        </div>
        <span>{rating}</span>
      </div>

      <ul className={css.infoList}>
        <li className={css.infoItem}>
          <span className={css.infoLabel}>Name</span>
          <span className={css.infoValue}>{notice.name}</span>
        </li>
        <li className={css.infoItem}>
          <span className={css.infoLabel}>Birthday</span>
          <span className={css.infoValue}>{notice.birthday}</span>
        </li>
        <li className={css.infoItem}>
          <span className={css.infoLabel}>Sex</span>
          <span className={css.infoValue}>{notice.sex}</span>
        </li>
        <li className={css.infoItem}>
          <span className={css.infoLabel}>Species</span>
          <span className={css.infoValue}>{notice.species}</span>
        </li>
        <li className={css.infoItem}>
          <span className={css.infoLabel}>Category</span>
          <span className={css.infoValue}>{notice.category}</span>
        </li>
      </ul>

      <p className={css.comment}>{notice.comment}</p>
      <p className={css.price}>${notice.price}</p>
      <div className={css.actions}>
        <Button
          type="button"
          variant="primary"
          className={css.addToBtn}
          onClick={onToggleFavorite}
        >
          {isFavorite ? "Remove from" : "Add to"}
          <svg className={css.addToIcon} width={18} height={18}>
            <use
              href={
                isFavorite ? "/icons.svg#icon-trash" : "/icons.svg#icon-heart"
              }
            />
          </svg>
        </Button>
        {contactHref && (
          <LinkButton
            className={css.contactBtn}
            href={contactHref}
            variant="primary"
            target="_blank"
          >
            Contact
          </LinkButton>
        )}
      </div>
    </div>
  );
}
