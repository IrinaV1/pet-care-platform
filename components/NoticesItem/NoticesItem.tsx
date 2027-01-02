"use client";

import Image from "next/image";
import css from "./NoticesItem.module.css";
import Button from "../Button/Button";

import { useState } from "react";
import Modal from "../Modal/Modal";
import ModalAttention from "../ModalAttention/ModalAttention";
import ModalNotice from "../ModalNotice/ModalNotice";
import { Notice, NoticeDetails } from "@/types/notices";
import { useAuthStore } from "@/lib/store/authStore";
import {
  addNoticeToFavorites,
  getCurrentUserFull,
  getNoticeById,
  removeNoticeFromFavorites,
} from "@/lib/api/clientApi";
import { isAxiosError } from "axios";
import { useFavoritesStore } from "@/lib/store/favoritesStore";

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
  const [selectedNotice, setSelectedNotice] = useState<NoticeDetails | null>(
    null,
  );
  const [isFavoriteLoading, setIsFavoriteLoading] = useState(false);
  const { isAuthenticated } = useAuthStore();
  const setUser = useAuthStore((state) => state.setUser);
  const isFavoriteState = useFavoritesStore((state) =>
    state.favoriteNotices.includes(notice._id),
  );
  const setFavorites = useFavoritesStore((state) => state.setFavorites);
  const addFavorite = useFavoritesStore((state) => state.addFavorite);

  const handleLearnMore = async () => {
    if (!isAuthenticated) {
      setIsAttentionOpen(true);
      return;
    }
    try {
      const data = await getNoticeById(notice._id);

      setSelectedNotice(data);
      setIsModalOpen(true);
      const currentUser = await getCurrentUserFull();
      setUser(currentUser);
    } catch (error) {
      console.error("Failed to update favorites:", error);
    }
  };
  const handleFavoriteClick = async () => {
    if (!isAuthenticated) {
      setIsAttentionOpen(true);
      return;
    }
    console.log({
      clickedNoticeId: notice._id,
      isFavoriteState,
    });
    if (isFavoriteLoading) return;

    try {
      setIsFavoriteLoading(true);

      const favorites = isFavoriteState
        ? await removeNoticeFromFavorites(notice._id)
        : await addNoticeToFavorites(notice._id);

      setFavorites(favorites);
      const currentUser = await getCurrentUserFull();
      setUser(currentUser);
      console.log("UPDATED FAVORITES:", currentUser.noticesFavorites);
      console.log("UPDATED VIEWED:", currentUser.noticesViewed);
      console.log("Favorites from server:", favorites);
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 409) {
        addFavorite(notice._id);
        return;
      }

      console.error("Failed to update favorites:", error);
    } finally {
      setIsFavoriteLoading(false);
    }
  };
  const rating = Math.min(5, Math.max(1, Math.ceil(notice.popularity / 2600)));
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
            <span
              className={css.popularity}
              role="img"
              aria-label={`Rating: ${rating} out of 5`}
            >
              <svg className={css.ratingIcon} width={16} height={16}>
                <use href="/icons.svg#icon-star" />
              </svg>
              {rating}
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
                !isFavoriteState ? css.fullWidthBtn : ""
              }`}
            >
              Learn more
            </Button>
            {!isViewed && (
              <button
                className={css.favoriteBtn}
                type="button"
                aria-label={
                  isFavoriteState ? "Remove from favorites" : "Add to favorites"
                }
                onClick={
                  variant === "profile" && isFavorite
                    ? onDelete
                    : handleFavoriteClick
                }
              >
                <svg className={css.favoriteIcon} width={18} height={18}>
                  <use
                    href={
                      variant === "profile" && isFavorite
                        ? "/icons.svg#icon-trash"
                        : isFavoriteState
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
      {isModalOpen && selectedNotice && (
        <Modal onClose={() => setIsModalOpen(false)} size="notice">
          <ModalNotice
            notice={selectedNotice}
            isFavorite={isFavoriteState}
            onToggleFavorite={handleFavoriteClick}
          />
        </Modal>
      )}
    </>
  );
}
