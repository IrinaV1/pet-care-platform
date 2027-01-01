"use client";

import { useState } from "react";
import NoticesItem from "../NoticesItem/NoticesItem";
import css from "./MyNotices.module.css";
import { useAuthStore } from "@/lib/store/authStore";
import { useFavoritesStore } from "@/lib/store/favoritesStore";
import { removeNoticeFromFavorites } from "@/lib/api/clientApi";
import toast from "react-hot-toast";
import { isAxiosError } from "axios";
import NoticesList from "../NoticesList/NoticesList";

type NoticesTab = "favorites" | "viewed";

export default function MyNotices() {
  const [activeTab, setActiveTab] = useState<NoticesTab>("favorites");

  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);
  const removeFavorite = useFavoritesStore((state) => state.removeFavorite);

  const favoriteNotices = user?.noticesFavorites ?? [];
  const viewedNotices = user?.noticesViewed ?? [];

  const handleDelete = async (noticeId: string) => {
    try {
      await removeNoticeFromFavorites(noticeId);

      if (!user) return;

      setUser({
        ...user,
        noticesFavorites: favoriteNotices.filter(
          (notice) => notice._id !== noticeId,
        ),
      });

      removeFavorite(noticeId);
      toast.success("Notice removed from favorites");
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ??
            "Failed to remove notice from favorites",
        );
      } else {
        toast.error("Something went wrong");
      }
    }
  };
  const notices = activeTab === "favorites" ? favoriteNotices : viewedNotices;
  return (
    <section className={css.myNotices}>
      <div className={css.tabs}>
        <button
          type="button"
          className={`${css.tab} ${activeTab === "favorites" ? css.active : ""}`}
          onClick={() => setActiveTab("favorites")}
        >
          My favorites pets
        </button>

        <button
          type="button"
          className={`${css.tab} ${activeTab === "viewed" ? css.active : ""}`}
          onClick={() => setActiveTab("viewed")}
        >
          Viewed
        </button>
      </div>
      {notices.length > 0 ? (
        <ul className={css.noticesList}>
          {notices.map((notice) => (
            <li className={css.noticesItem} key={notice._id}>
              <NoticesItem
                notice={notice}
                variant="profile"
                isFavorite={activeTab === "favorites"}
                isViewed={activeTab === "viewed"}
                onDelete={() => handleDelete(notice._id)}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className={css.emptyMessage}>
          {activeTab === "favorites"
            ? "You don't have any favorite pets yet."
            : "You haven't viewed any pets yet."}
        </p>
      )}
    </section>
  );
}
