"use client";

import Image from "next/image";
import css from "./NoticesItem.module.css";
import Button from "../Button/Button";

import { useState } from "react";
import Modal from "../Modal/Modal";
import ModalAttention from "../ModalAttention/ModalAttention";
import ModalNotice from "../ModalNotice/ModalNotice";
import { Notice } from "@/types/notices";
import { useAuthStore } from "@/lib/store/authStore";

type NoticesItemProps = {
  notice: Notice;
  isFavorite?: boolean;
  isViewed?: boolean;
  onDelete?: () => void;
  variant?: "default" | "profile";
};
export default function NoticesItem({
  notice,
  isFavorite = false,
  isViewed = false,
  onDelete,
  variant = "default",
}: NoticesItemProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAttentionOpen, setIsAttentionOpen] = useState(false);

  const { isAuthenticated } = useAuthStore();
  const handleLearnMore = () => {
    if (!isAuthenticated) {
      setIsAttentionOpen(true);
      return;
    }

    setIsModalOpen(true);
  };
  const handleFavoriteClick = () => {
    if (!isAuthenticated) {
      setIsAttentionOpen(true);
      return;
    }
  };

  return (
    <>
      <article
        className={`${css.card} ${
          variant === "profile" ? css.profileCard : ""
        }`}
      >
        <div className={css.imageWrapper}>
          {notice.imgURL?.trim() ? (
            <Image
              className={css.images}
              src={notice.imgURL}
              alt={notice.name || "Pet"}
              width={287}
              height={178}
              loading="eager"
            />
          ) : null}
        </div>

        <div className={css.containerNotices}>
          <div className={css.headerWrapper}>
            <h2 className={css.title}>{notice.name}</h2>
            <span className={css.popularity}>
              <svg className={css.ratingIcon} width={16} height={16}>
                <use href="/icons.svg#icon-star" />
              </svg>
              {notice.popularity}
            </span>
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
              onClick={handleLearnMore}
              type="button"
              variant="primary"
              className={`${css.learnMoreBtn} ${
                !isFavorite ? css.fullWidthBtn : ""
              }`}
            >
              Learn more
            </Button>
            {!isViewed && (
              <button
                className={css.favoriteBtn}
                type="button"
                aria-label={
                  isFavorite ? "Remove from favorites" : "Add to favorites"
                }
                onClick={handleFavoriteClick}
              >
                <svg className={css.favoriteIcon} width={18} height={18}>
                  <use
                    href={
                      isFavorite
                        ? "/icons.svg#icon-trash"
                        : "/icons.svg#icon-heart"
                    }
                  />
                </svg>
              </button>
            )}
          </div>
        </div>
      </article>

      {isAttentionOpen && (
        <Modal onClose={() => setIsAttentionOpen(false)} size="attention">
          <ModalAttention />
        </Modal>
      )}
      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)} size="notice">
          <ModalNotice />
        </Modal>
      )}
    </>
  );
}
