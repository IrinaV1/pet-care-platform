"use client";

import { useState } from "react";
import NoticesItem from "../NoticesItem/NoticesItem";
import css from "./MyNotices.module.css";
import { Notice } from "@/types/notices";

type NoticesTab = "favorites" | "viewed";

export default function MyNotices() {
  const [activeTab, setActiveTab] = useState<NoticesTab>("favorites");
  const favoriteNotices: Notice[] = [];
  const viewedNotices: Notice[] = [];
  return (
    <section className={`${css.myNotices} myNoticesSection`}>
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
      <div className={css.noticesList}>
        {activeTab === "favorites" ? (
          favoriteNotices.length > 0 ? (
            favoriteNotices.map((notice) => (
              <NoticesItem
                key={notice._id}
                notice={notice}
                variant="profile"
                isFavorite
                onDelete={() => console.log("Delete favorite")}
              />
            ))
          ) : (
            <p className={css.emptyMessage}>
              Oops, looks like there aren&apos;t any furries on our adorable
              page yet. Do not worry! View your pets on the &quot;find your
              favorite pet&quot; page and add them to your favorites.
            </p>
          )
        ) : viewedNotices.length > 0 ? (
          viewedNotices.map((notice) => (
            <NoticesItem
              key={notice._id}
              notice={notice}
              isViewed
              variant="profile"
            />
          ))
        ) : (
          <p className={css.emptyMessage}>
            Oops, looks like there aren&apos;t any furries on our adorable page
            yet. Do not worry! View your pets on the &quot;find your favorite
            pet&quot; page and add them to your favorites.
          </p>
        )}
      </div>
    </section>
  );
}
