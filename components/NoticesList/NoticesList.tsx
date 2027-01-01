"use client";
import { Notice } from "@/types/notices";
import NoticesItem from "../NoticesItem/NoticesItem";
import css from "./NoticesList.module.css";
type NoticesListProps = {
  notices: Notice[];
  variant?: "default" | "profile";
  isFavorite?: boolean;
  isViewed?: boolean;
  onDelete?: (noticeId: string) => void;
};

export default function NoticesList({
  notices,
  variant,
  isFavorite,
  isViewed,
  onDelete,
}: NoticesListProps) {
  return (
    <section className={css.noticesListSection}>
      <div className={`${css.containerNoticesList} container`}>
        <ul className={css.noticesList}>
          {notices.map((notice) => (
            <li className={css.noticesItem} key={notice._id}>
              <NoticesItem
                notice={notice}
                variant={variant}
                isFavorite={isFavorite}
                isViewed={isViewed}
                onDelete={() => onDelete?.(notice._id)}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
