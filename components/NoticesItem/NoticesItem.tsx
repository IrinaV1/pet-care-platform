"use client";

import Image from "next/image";
import css from "./NoticesItem.module.css";
import Button from "../Button/Button";

import { useState } from "react";
import Modal from "../Modal/Modal";
import ModalAttention from "../ModalAttention/ModalAttention";
import ModalNotice from "../ModalNotice/ModalNotice";

export default function NoticesItem() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAttentionOpen, setIsAttentionOpen] = useState(false);

  const isAuthenticated = false;
  const handleFavoriteClick = () => {
    if (!isAuthenticated) {
      setIsAttentionOpen(true);
      return;
    }

    // Здесь будет добавление объявления в избранное
  };
  return (
    <>
      <article className={css.card}>
        <div className={css.imageWrapper}>
          <Image
            className={css.images}
            src="/images/notices.jpg"
            alt="Pet"
            width={287}
            height={178}
            loading="eager"
          />
        </div>

        <div className={css.containerNotices}>
          <div className={css.headerWrapper}>
            <h2 className={css.title}>Lost Gecko</h2>
            <span className={css.popularity}>
              <svg className={css.ratingIcon} width={16} height={16}>
                <use href="/icons.svg#icon-star" />
              </svg>
              12
            </span>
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

          <p className={css.comment}>
            Friendly gecko lost around the park. Reward offered.
          </p>
          <p className={css.price}>$81.99</p>
          <div className={css.actions}>
            <Button
              onClick={() => setIsModalOpen(true)}
              type="button"
              variant="primary"
              className={css.learnMoreBtn}
            >
              Learn more
            </Button>
            <button
              className={css.favoriteBtn}
              type="button"
              aria-label="Add to favorites"
              onClick={() => {
                setIsAttentionOpen(true);
              }}
            >
              <svg className={css.favoriteIcon} width={18} height={18}>
                <use href="/icons.svg#icon-heart" />
              </svg>
            </button>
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
